// Dannachi Earn - Cloudflare Worker.
// It only answers /api/* ; every other address is served by the normal website files.
//
// /api/adgem  = AdGem "postback". AdGem calls it (GET) when a user finishes an offer.
//   1. Check the "verifier" (HMAC-SHA256 of the URL, made with your secret Postback Key)
//   2. Write ONE "credit" record for that transaction (the database refuses duplicates)
//   3. The user's own browser then collects the credit and the points are added
//      (firestore.rules only allow that for a real, pending credit that belongs to the user)
//
// Secrets (set in Cloudflare, never in GitHub):
//   ADGEM_POSTBACK_KEY          the Postback Key from the AdGem dashboard
//   FIREBASE_SERVICE_ACCOUNT    the whole service-account JSON file from Firebase
// Optional plain variable: POINTS_PER_USD (default 7000)

const POINTS_PER_USD_DEFAULT = 7000;
const MAX_POINTS_PER_CREDIT = 350000; // $50 - anything bigger is held for the admin to check

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/adgem') return handleAdgem(request, env);
    return new Response('Not found', {status: 404});
  }
};

// ---------------------------------------------------------------- helpers
const enc = new TextEncoder();

function hex(buf) {
  return Array.from(new Uint8Array(buf)).map(function (b) { return b.toString(16).padStart(2, '0'); }).join('');
}

async function hmacHex(key, message) {
  const k = await crypto.subtle.importKey('raw', enc.encode(key), {name: 'HMAC', hash: 'SHA-256'}, false, ['sign']);
  return hex(await crypto.subtle.sign('HMAC', k, enc.encode(message)));
}

function safeEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}

// The URL exactly as AdGem sent it, with the verifier parameter taken out
function withoutVerifier(rawUrl) {
  return rawUrl
    .replace(/([?&])verifier=[^&]*&/, '$1')
    .replace(/[?&]verifier=[^&]*$/, '');
}
// Same URL rebuilt with standard encoding (in case a proxy changed the spelling)
function rebuiltUrl(rawUrl) {
  const u = new URL(rawUrl);
  const parts = [];
  u.searchParams.forEach(function (v, k) {
    if (k !== 'verifier') parts.push(encodeURIComponent(k) + '=' + encodeURIComponent(v));
  });
  return u.origin + u.pathname + (parts.length ? '?' + parts.join('&') : '');
}

async function verifierOk(rawUrl, verifier, key) {
  if (!verifier || !key) return false;
  const want = verifier.toLowerCase();
  const candidates = [withoutVerifier(rawUrl), rebuiltUrl(rawUrl)];
  for (const c of candidates) {
    if (safeEqual(await hmacHex(key, c), want)) return true;
  }
  return false;
}

function text(body, status) {
  return new Response(body, {status: status || 200, headers: {'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store'}});
}

// ------------------------------------------------------- Google / Firestore
let tokenCache = {token: '', exp: 0};

function b64url(input) {
  const bytes = typeof input === 'string' ? enc.encode(input) : new Uint8Array(input);
  let s = '';
  for (let i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

async function getAccessToken(sa) {
  const now = Math.floor(Date.now() / 1000);
  if (tokenCache.token && tokenCache.exp - 60 > now) return tokenCache.token;
  const header = b64url(JSON.stringify({alg: 'RS256', typ: 'JWT'}));
  const claims = b64url(JSON.stringify({
    iss: sa.client_email,
    scope: 'https://www.googleapis.com/auth/datastore',
    aud: 'https://oauth2.googleapis.com/token',
    iat: now,
    exp: now + 3600
  }));
  const pem = String(sa.private_key).replace(/-----[A-Z ]+-----/g, '').replace(/\s+/g, '');
  const der = Uint8Array.from(atob(pem), function (c) { return c.charCodeAt(0); });
  const key = await crypto.subtle.importKey('pkcs8', der.buffer, {name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256'}, false, ['sign']);
  const sig = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', key, enc.encode(header + '.' + claims));
  const jwt = header + '.' + claims + '.' + b64url(sig);
  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: {'content-type': 'application/x-www-form-urlencoded'},
    body: 'grant_type=' + encodeURIComponent('urn:ietf:params:oauth:grant-type:jwt-bearer') + '&assertion=' + encodeURIComponent(jwt)
  });
  if (!res.ok) throw new Error('token ' + res.status);
  const j = await res.json();
  tokenCache = {token: j.access_token, exp: now + (j.expires_in || 3600)};
  return tokenCache.token;
}

function fsBase(sa) {
  return 'https://firestore.googleapis.com/v1/projects/' + sa.project_id + '/databases/(default)/documents';
}
async function fs(sa, method, path, body) {
  const token = await getAccessToken(sa);
  const res = await fetch(fsBase(sa) + path, {
    method: method,
    headers: {'authorization': 'Bearer ' + token, 'content-type': 'application/json'},
    body: body ? JSON.stringify(body) : undefined
  });
  return res;
}

// ----------------------------------------------------------------- AdGem
async function handleAdgem(request, env) {
  if (request.method !== 'GET') return text('Method not allowed', 405);
  if (!env.ADGEM_POSTBACK_KEY || !env.FIREBASE_SERVICE_ACCOUNT) return text('Server not configured', 500);

  const url = new URL(request.url);
  const q = url.searchParams;

  // 1. Is it really AdGem?
  if (!(await verifierOk(request.url, q.get('verifier'), env.ADGEM_POSTBACK_KEY))) return text('Bad verifier', 403);

  // 2. Read and check the values
  const uid = q.get('player_id') || '';
  const txid = q.get('transaction_id') || '';
  const amount = Number(q.get('amount'));
  const payout = Number(q.get('payout'));
  if (!/^[A-Za-z0-9]{20,40}$/.test(uid)) return text('Bad player_id', 400);
  if (!/^[A-Za-z0-9_-]{1,100}$/.test(txid)) return text('Bad transaction_id', 400);
  if (!isFinite(amount) || !isFinite(payout)) return text('Bad amount', 400);

  let sa;
  try { sa = JSON.parse(env.FIREBASE_SERVICE_ACCOUNT); } catch (e) { return text('Server not configured', 500); }
  const perUsd = Number(env.POINTS_PER_USD) || POINTS_PER_USD_DEFAULT;

  try {
    if (amount < 0 || payout < 0) return await reverseCredit(sa, txid, q);

    const points = Math.round(amount);
    if (points < 1) return text('OK (nothing to credit)', 200);

    // 3. Does this player exist, and is the amount sensible?
    const userRes = await fs(sa, 'GET', '/users/' + uid);
    let status = 'pending';
    if (userRes.status === 404) status = 'orphan';
    else if (!userRes.ok) return text('Database error', 500);
    else {
      const u = await userRes.json();
      const banned = u.fields && u.fields.banned && u.fields.banned.booleanValue === true;
      if (banned) status = 'held';
    }
    // never give a user more than the offer paid us, and hold unusually large amounts
    if (status === 'pending' && (points > MAX_POINTS_PER_CREDIT || points > payout * perUsd * 1.01 + 1)) status = 'held';

    // 4. One credit per transaction (the database refuses a second one)
    const now = new Date().toISOString();
    const body = {fields: {
      uid: {stringValue: uid},
      points: {integerValue: String(points)},
      usd: {doubleValue: payout},
      status: {stringValue: status},
      offerId: {stringValue: String(q.get('offer_id') || '').slice(0, 60)},
      country: {stringValue: String(q.get('country') || '').slice(0, 4)},
      requestId: {stringValue: String(q.get('request_id') || '').slice(0, 60)},
      source: {stringValue: 'adgem'},
      createdAt: {timestampValue: now}
    }};
    const res = await fs(sa, 'POST', '/credits?documentId=' + encodeURIComponent(txid), body);
    if (res.status === 409) return text('OK (already received)', 200);
    if (!res.ok) return text('Database error', 500);
    return text('OK', 200);
  } catch (e) {
    return text('Server error', 500);
  }
}

// A reversal (the advertiser took the reward back)
async function reverseCredit(sa, txid, q) {
  const get = await fs(sa, 'GET', '/credits/' + txid);
  if (get.status === 404) return text('OK (nothing to reverse)', 200);
  if (!get.ok) return text('Database error', 500);
  const d = await get.json();
  const st = d.fields && d.fields.status && d.fields.status.stringValue;
  const now = new Date().toISOString();
  let fields, mask;
  if (st === 'pending' || st === 'held') {
    fields = {status: {stringValue: 'void'}, reversedAt: {timestampValue: now}};
    mask = ['status', 'reversedAt'];
  } else if (st === 'claimed') {
    // points were already added: flag it so the admin can deduct them
    fields = {reversedAfterClaim: {booleanValue: true}, reversedAt: {timestampValue: now}};
    mask = ['reversedAfterClaim', 'reversedAt'];
  } else {
    return text('OK', 200);
  }
  const qs = mask.map(function (m) { return 'updateMask.fieldPaths=' + m; }).join('&') + '&currentDocument.exists=true';
  const res = await fs(sa, 'PATCH', '/credits/' + txid + '?' + qs, {fields: fields});
  if (!res.ok) return text('Database error', 500);
  return text('OK', 200);
}
