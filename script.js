// Dannachi Earn - main script (loaded by index.html)

// ---- Settings: change numbers here and they update everywhere on the site ----
const POINTS_PER_USD = 7000;   // 7,000 pts = $1
const MIN_WITHDRAW_USD = 2;    // must match the Terms page
const MIN_WITHDRAW_PTS = MIN_WITHDRAW_USD * POINTS_PER_USD;
const DAILY_BONUS = 10;
const PROFILE_BONUS = 20;

const CURRENCIES = {
  'Nigeria': {sym: '₦', rate: 1500},
  'Ghana': {sym: 'GH₵', rate: 15},
  'Kenya': {sym: 'KSh ', rate: 130},
  'South Africa': {sym: 'R ', rate: 18},
  'USA': {sym: '$', rate: 1},
  'United Kingdom': {sym: '£', rate: 0.79},
  'Canada': {sym: 'CA$', rate: 1.36},
  'India': {sym: '₹', rate: 83},
  'Philippines': {sym: '₱', rate: 58},
  'Brazil': {sym: 'R$ ', rate: 5},
  'Germany': {sym: '€', rate: 0.92},
  'France': {sym: '€', rate: 0.92},
  'Spain': {sym: '€', rate: 0.92}
};

// Minimum age: USA 14+, Europe 16+, everywhere else 18+ (same as the Terms page)
const EUROPE_16 = ['Germany', 'France', 'Spain', 'United Kingdom'];
function minAge(country) {
  if (country === 'USA') return 14;
  if (EUROPE_16.includes(country)) return 16;
  return 18;
}

// Headline in each language (please have a native speaker check Hausa, Yoruba and Igbo)
const TITLES = {
  en: 'Earn Rewards For Your Opinion, Anywhere In The World',
  fr: 'Gagnez des recompenses pour votre opinion, partout dans le monde',
  ha: 'Sami lada don raayinka, a ko ina a duniya',
  yo: 'Gba ere fun ero re, nibikibi ni agbaye',
  ig: 'Nweta ugwo maka echiche gi, ebe obula n uwa'
};

// ---- Helpers ----
const $ = id => document.getElementById(id);

function readJSON(key, fallback) {
  try {
    const v = localStorage.getItem(key);
    return v ? JSON.parse(v) : fallback;
  } catch (e) {
    return fallback;
  }
}
function writeJSON(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
}

let toastTimer;
function toast(text, isError) {
  let t = $('toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'toast';
    document.body.appendChild(t);
  }
  t.className = 'toast' + (isError ? ' error' : '');
  t.textContent = text;
  t.style.display = 'block';
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { t.style.display = 'none'; }, 5000);
}

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

// ---- User and saved data (kept per email, on this device) ----
let user = readJSON('dnc_user', null);
// Old sign-ins from before real accounts existed have no uid: they must log in again.
if (user && (!user.email || !user.uid)) user = null;
let data = null;

function makeCode(name) {
  const letters = (name || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4).padEnd(4, 'X');
  return 'DNC-' + letters + '-' + Math.floor(1000 + Math.random() * 9000);
}
function newData(name) {
  return {points: 0, done: 0, lastBonusDay: -1, lastQuizDay: -1, profile: null, profileBonus: false,
          referral: makeCode(name), referredBy: '', payout: 'PayPal', account: '', bank: '',
          welcomed: false, shared: false, banned: false, lastWithdrawalId: ''};
}
function dataKey() { return 'dnc_data_' + user.email.toLowerCase(); }

// Cloud (Firestore) holds the real copy. The browser keeps a quick copy for fast loading.
let cloudOK = false;
function utcDay() { return Math.floor(Date.now() / 86400000); }
function toDoc() {
  return {name: user.name, email: user.email, age: user.age, country: user.country,
          points: data.points, done: data.done, lastBonusDay: data.lastBonusDay,
          lastQuizDay: typeof data.lastQuizDay === 'number' ? data.lastQuizDay : -1,
          profile: data.profile || null, profileBonus: !!data.profileBonus,
          referral: data.referral, referredBy: data.referredBy || '',
          payout: data.payout || 'PayPal', account: data.account || '', bank: data.bank || '',
          welcomed: !!data.welcomed, shared: !!data.shared,
          lastWithdrawalId: data.lastWithdrawalId || ''};
}
function fromDoc(d) {
  return {points: d.points || 0, done: d.done || 0,
          lastBonusDay: typeof d.lastBonusDay === 'number' ? d.lastBonusDay : -1,
          lastQuizDay: typeof d.lastQuizDay === 'number' ? d.lastQuizDay : -1,
          profile: d.profile || null, profileBonus: !!d.profileBonus,
          referral: d.referral || makeCode(d.name), referredBy: d.referredBy || '',
          payout: d.payout || 'PayPal', account: d.account || '', bank: d.bank || '',
          welcomed: !!d.welcomed, shared: !!d.shared,
          banned: !!d.banned, lastWithdrawalId: d.lastWithdrawalId || ''};
}
function saveLocal() {
  if (!user || !data) return;
  try { localStorage.setItem(dataKey(), JSON.stringify(data)); } catch (e) {}
}
async function pushCloud() {
  if (!cloudOK || !window.cloud || !user) return;
  await window.cloud.save(user.uid, toDoc());
}
// Saves here and in the cloud without waiting (for small things like "welcome read")
function saveData() {
  saveLocal();
  pushCloud().catch(function (e) { console.warn('Cloud save failed', e); });
}
// Saves and waits. If the cloud refuses, the change is undone (used for points)
async function persist(backup) {
  try {
    await pushCloud();
    saveLocal();
    return true;
  } catch (e) {
    console.warn('Cloud save failed', e);
    data = backup;
    updateUI();
    fillForms();
    const code = (e && e.code) || '';
    if (code === 'permission-denied') toast('Could not save. Check that your phone date and time are correct, then try again.', true);
    else toast('Could not save. Check your internet connection and try again.', true);
    return false;
  }
}
function loadLocalData() {
  if (!user) { data = null; return; }
  data = readJSON(dataKey(), null);
  if (data && typeof data.lastBonusDay !== 'number') data.lastBonusDay = -1;
  if (!data) { data = newData(user.name); saveLocal(); }
}

function blockedIfBanned() {
  if (data && data.banned) {
    toast('Your account is restricted. Please contact support.', true);
    return true;
  }
  return false;
}

// ---- Money display ----
function currentCurrency() {
  const country = user ? user.country : 'Nigeria';
  return CURRENCIES[country] || {sym: '$', rate: 1};
}
function fmt(points) {
  const cur = currentCurrency();
  const usd = points / POINTS_PER_USD;
  const opts = {minimumFractionDigits: 2, maximumFractionDigits: 2};
  return cur.sym + (usd * cur.rate).toLocaleString('en', opts) + ' = $' + usd.toLocaleString('en', opts);
}

function updateUI() {
  if (window.dncQuizRefresh) setTimeout(window.dncQuizRefresh, 0);
  const pts = data ? data.points : 0;
  const country = user ? user.country : 'Nigeria';
  $('pointsDisplay').textContent = pts.toLocaleString() + ' pts';
  $('moneyDisplay').textContent = 'Approx ' + fmt(pts);
  $('doneCount').textContent = data ? data.done : 0;
  $('earnedDisplay').textContent = fmt(pts);
  $('dashPoints').textContent = pts.toLocaleString() + ' pts';
  $('dashMoney').textContent = fmt(pts);
  $('dashCountry').textContent = 'Country: ' + country;
  $('minWithdrawText').textContent = MIN_WITHDRAW_PTS.toLocaleString() + ' pts = ' + fmt(MIN_WITHDRAW_PTS);
  $('hundredText').textContent = fmt(100);

  if (user) {
    $('userName').textContent = 'Hi, ' + user.name;
    $('dashName').textContent = 'Welcome, ' + user.name;
    $('referralDisplay').textContent = 'Your Referral Code: ' + data.referral + ' - Share your link with friends!';
    $('joinBtn').style.display = 'none';
    $('loginBtn').style.display = 'none';
  } else {
    $('userName').textContent = 'Hi, Guest';
    $('dashName').textContent = 'My Dashboard';
    $('referralDisplay').textContent = 'Join free to get your referral code.';
    $('joinBtn').style.display = 'inline-block';
    $('loginBtn').style.display = 'inline-block';
  }
  updateMenu();
}

// Fill the dashboard forms with what was saved
// ---- Payout methods: Nigeria = bank transfer, airtime, crypto. Everyone else = crypto only ----
const NG_BANKS = ['Access Bank', 'GTBank', 'First Bank', 'UBA', 'Zenith Bank', 'OPay', 'PalmPay', 'Moniepoint', 'Kuda', 'Other Bank'];
const NG_NETWORKS = ['MTN', 'Airtel', 'Glo', '9mobile'];
const CRYPTO_NETWORKS = ['USDT TRC20 (TRON)', 'USDT BEP20 (BNB Chain)'];
function payoutMethods() {
  return (user && user.country !== 'Nigeria') ? ['Crypto'] : ['Bank Transfer', 'Airtime', 'Crypto'];
}
function fillSelect(sel, placeholder, items, keep) {
  sel.innerHTML = '';
  const first = document.createElement('option');
  first.value = 'Select Your Bank';
  first.textContent = placeholder;
  sel.appendChild(first);
  items.forEach(function (t) {
    const o = document.createElement('option');
    o.textContent = t;
    sel.appendChild(o);
  });
  sel.value = items.indexOf(keep) >= 0 ? keep : 'Select Your Bank';
}
function onPayoutChange(keepBank) {
  const m = $('payout').value;
  const acc = $('payoutAccount');
  const bank = $('bankSelect');
  const hint = $('payoutHint');
  if (m === 'Bank Transfer') {
    acc.placeholder = 'Account number (10 digits)';
    fillSelect(bank, 'Select your bank', NG_BANKS, keepBank);
    hint.textContent = 'Naira bank transfer to a Nigerian account. The account name must match your name.';
  } else if (m === 'Airtime') {
    acc.placeholder = 'Phone number (11 digits, e.g. 08012345678)';
    fillSelect(bank, 'Select network', NG_NETWORKS, keepBank);
    hint.textContent = 'Airtime top-up to a Nigerian phone number. Airtime cannot be taken back, so check the number.';
  } else {
    acc.placeholder = 'Your USDT wallet address';
    fillSelect(bank, 'Select network', CRYPTO_NETWORKS, keepBank);
    hint.textContent = 'USDT only. Send to the right network: a wrong network or address means lost money. Crypto payments are sent in USDT.';
  }
}
function setupPayoutForm() {
  const allowed = payoutMethods();
  const sel = $('payout');
  sel.innerHTML = '';
  allowed.forEach(function (m) {
    const o = document.createElement('option');
    o.value = m;
    o.textContent = m === 'Crypto' ? 'Crypto (USDT)' : m;
    sel.appendChild(o);
  });
  const saved = data && data.payout;
  sel.value = allowed.indexOf(saved) >= 0 ? saved : allowed[0];
  onPayoutChange(data && data.bank);
  $('payoutAccount').value = (data && allowed.indexOf(saved) >= 0 && data.account) || '';
}
function payoutProblem(m, acct, sub) {
  if (payoutMethods().indexOf(m) < 0) return 'This payment method is not available in your country.';
  if (sub === 'Select Your Bank') return m === 'Bank Transfer' ? 'Please choose your bank.' : 'Please choose the network.';
  if (m === 'Bank Transfer' && !/^\d{10}$/.test(acct)) return 'A Nigerian bank account number has 10 digits.';
  if (m === 'Airtime' && !/^0\d{10}$/.test(acct)) return 'Enter an 11-digit Nigerian phone number starting with 0.';
  if (m === 'Crypto') {
    if (sub.indexOf('TRC20') >= 0 && !/^T[1-9A-HJ-NP-Za-km-z]{33}$/.test(acct)) return 'A TRON (TRC20) address starts with T and has 34 characters.';
    if (sub.indexOf('BEP20') >= 0 && !/^0x[0-9a-fA-F]{40}$/.test(acct)) return 'A BNB Chain (BEP20) address starts with 0x and has 42 characters.';
  }
  return '';
}

function fillForms() {
  const p = (data && data.profile) || {};
  $('pAge').value = p.age || (user ? user.age : '') || '';
  $('pGender').value = p.gender || '';
  $('pJob').value = p.job || '';
  $('pEducation').value = p.education || '';
  $('pInterests').value = p.interests || '';
  setupPayoutForm();
}

// ---- Pages ----
// The home page is the base. The login window opens on top of it and closes back to it.
function openLogin(mode) {
  closeMenu();
  if (mode && authMode !== 'finish') setAuthMode(mode);
  $('loginPage').classList.add('active');
}
function closeLogin() { $('loginPage').classList.remove('active'); }
function showPage(id) {
  if (id === 'loginPage') { openLogin(); return; }
  if (id === 'dashboardPage' && !user) { openLogin(); return; }
  closeLogin();
  document.querySelectorAll('.page').forEach(function (p) { p.classList.remove('active'); });
  $(id).classList.add('active');
  if (id === 'dashboardPage') applyDashView();
  window.scrollTo(0, 0);
}

// ---- Slide-out menu ----
let dashView = 'overview';
function applyDashView() {
  document.querySelectorAll('#dashboardPage [data-sec]').forEach(function (el) {
    el.style.display = el.getAttribute('data-sec') === dashView ? '' : 'none';
  });
  document.querySelectorAll('.sub-item[data-view]').forEach(function (b) {
    b.classList.toggle('active', b.getAttribute('data-view') === dashView);
  });
  if (dashView === 'pin') renderPin();
  if (dashView === 'password') renderPassword();
  if (dashView === 'verify') renderVerify();
  if (dashView === 'cashout') loadWithdrawals();
  if (dashView === 'overview') loadPoll();
  if (dashView === 'quiz' && window.dncQuizRefresh) window.dncQuizRefresh();
  if (dashView === 'offers') showOffers();
  else if (dashView === 'overview') claimCredits();
}
function openMenu() { $('drawer').classList.add('open'); $('overlay').classList.add('show'); }
function closeMenu() { $('drawer').classList.remove('open'); $('overlay').classList.remove('show'); }
function toggleGroup(id) { $(id).classList.toggle('open'); }
function openDash(view) {
  dashView = view || 'overview';
  closeMenu();
  showPage('dashboardPage');
}
function joinOrDash() { if (user) openDash('overview'); else openLogin('signup'); }
function goHome() { closeMenu(); showPage('homePage'); }
function menuUser() { if (user) openDash('profile'); else openLogin('login'); }
function emailVerified() { return !!(window.fb && window.fb.verified()); }
function updateMenu() {
  const name = user ? user.name : 'Guest User';
  $('menuName').textContent = name;
  $('menuEmail').textContent = user ? user.email : 'Join free to get started';
  $('menuAvatar').textContent = name.split(/\s+/).map(function (w) { return w[0]; }).join('').slice(0, 2).toUpperCase();
  $('drawerLogout').style.display = user ? 'flex' : 'none';
  $('drawerLogin').style.display = user ? 'none' : 'flex';
  $('drawer').classList.toggle('guest', !user);
  const tag = $('verifyTag');
  const ok = !!user && emailVerified();
  tag.textContent = user ? (ok ? 'Verified' : 'Pending') : 'Login first';
  tag.classList.toggle('ok', ok);
  renderStart();
}
document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeMenu(); closeLogin(); } });

function toggleDark() {
  document.body.classList.toggle('dark');
  try { localStorage.setItem('dnc_dark', document.body.classList.contains('dark')); } catch (e) {}
}

function toggleFaq(el) {
  const a = el.nextElementSibling;
  const wasOpen = a.classList.contains('open');
  document.querySelectorAll('.faq-a').forEach(function (x) { x.classList.remove('open'); });
  if (!wasOpen) a.classList.add('open');
}

function changeLang(v) {
  $('heroTitle').textContent = TITLES[v] || TITLES.en;
  if (window.dncSetLang) window.dncSetLang(v);
  try { localStorage.setItem('dnc_lang', v); } catch (e) {}
}

// ---- Sign up / log in ----
let authMode = 'login';     // 'login' | 'signup' | 'finish'
let pendingAuth = null;     // a signed-in person who still needs to give age and country
let authBusy = false;
const ALL_FIELDS = ['fullName', 'email', 'password', 'signupAge', 'country', 'referralInput', 'consentBox'];
const MODE_FIELDS = {
  login: ['email', 'password'],
  signup: ['fullName', 'email', 'password', 'signupAge', 'country', 'referralInput', 'consentBox'],
  finish: ['signupAge', 'country', 'referralInput', 'consentBox']
};
const MODE_TEXT = {
  login: ['Welcome Back', 'Log in to keep earning.', 'Log In'],
  signup: ['Join Dannachi Earn', 'Create your free account to start collecting points.', 'Create Free Account'],
  finish: ['One last step', 'Tell us your age and country to finish.', 'Finish']
};
// ---- Strong password rules ----
function passwordProblems(pw) {
  const p = [];
  if (pw.length < 8) p.push('at least 8 characters');
  if (!/[A-Z]/.test(pw)) p.push('a capital letter (A-Z)');
  if (!/[a-z]/.test(pw)) p.push('a small letter (a-z)');
  if (!/[0-9]/.test(pw)) p.push('a number (0-9)');
  if (!/[^A-Za-z0-9]/.test(pw)) p.push('a special character (! @ # $ % & *)');
  return p;
}
function renderPwRules(boxId, pw) {
  const box = $(boxId);
  if (!box) return;
  const rules = [
    ['8+ characters', pw.length >= 8],
    ['Capital letter', /[A-Z]/.test(pw)],
    ['Small letter', /[a-z]/.test(pw)],
    ['Number', /[0-9]/.test(pw)],
    ['Special character', /[^A-Za-z0-9]/.test(pw)]
  ];
  box.innerHTML = '';
  rules.forEach(function (r) {
    const sp = document.createElement('span');
    sp.className = r[1] ? 'ok' : '';
    sp.textContent = (r[1] ? '\u2705 ' : '\u2B1C ') + r[0];
    box.appendChild(sp);
  });
}
function strongPwMessage(pw) {
  const p = passwordProblems(pw);
  return p.length ? 'Use a strong password. It still needs: ' + p.join(', ') + '.' : '';
}

function setAuthMode(m) {
  authMode = m;
  ALL_FIELDS.forEach(function (id) {
    $(id).style.display = MODE_FIELDS[m].indexOf(id) >= 0 ? '' : 'none';
  });
  $('authTitle').textContent = MODE_TEXT[m][0];
  $('authSub').textContent = MODE_TEXT[m][1];
  $('authBtn').textContent = MODE_TEXT[m][2];
  $('tabLogin').classList.toggle('on', m === 'login');
  $('tabSignup').classList.toggle('on', m === 'signup');
  $('authTabs').style.display = m === 'finish' ? 'none' : 'flex';
  $('forgotLink').style.display = m === 'login' ? 'block' : 'none';
  $('googleBtn').style.display = m === 'finish' ? 'none' : '';
  $('password').autocomplete = m === 'signup' ? 'new-password' : 'current-password';
  $('password').placeholder = m === 'signup' ? 'Create a strong password *' : 'Password *';
  $('pwRules').style.display = m === 'signup' ? 'flex' : 'none';
  renderPwRules('pwRules', $('password').value);
}

function setBusy(b) {
  authBusy = b;
  $('authBtn').disabled = b;
  $('googleBtn').disabled = b;
}

function needService() {
  if (window.fb) return false;
  toast('The login service could not load. Check your internet connection and refresh the page.', true);
  return true;
}

// Checks age and country
function readAgeCountry() {
  const age = Number($('signupAge').value);
  const country = $('country').value;
  if (!age) { toast('Please enter your age.', true); return null; }
  if (!$('consent').checked) { toast('Please tick the box to agree to the Terms and Privacy Policy.', true); return null; }
  const need = minAge(country);
  if (age < need) { toast('The minimum age in ' + country + ' is ' + need + '.', true); return null; }
  return {age: age, country: country};
}

// Puts a signed-in person into the site, loading (or creating) their cloud record.
// info: {name, age, country, referredBy} - needed only if they have no cloud record yet
async function enter(uid, email, info, pre) {
  let doc = pre ? pre.doc : null;
  cloudOK = pre ? pre.ok : false;
  if (!pre && window.cloud) {
    try { doc = await window.cloud.load(uid); cloudOK = true; } catch (e) { console.warn('Cloud load failed', e); }
  }
  if (doc) {
    user = {name: doc.name || info.name, email: email, age: doc.age, country: doc.country, uid: uid};
    data = fromDoc(doc);
  } else {
    user = {name: info.name, email: email, age: info.age, country: info.country, uid: uid};
    const cached = cloudOK ? null : readJSON('dnc_data_' + email.toLowerCase(), null);
    data = cached || newData(info.name);
    if (typeof data.lastBonusDay !== 'number') data.lastBonusDay = -1;
    if (info.referredBy && !data.referredBy) data.referredBy = info.referredBy.slice(0, 40);
    if (cloudOK) {
      try { await window.cloud.create(uid, toDoc()); }
      catch (e) { console.warn('Cloud create failed', e); cloudOK = false; }
    }
  }
  writeJSON('dnc_user', user);
  writeJSON('dnc_acct_' + email.toLowerCase(), {name: user.name, age: user.age, country: user.country});
  saveLocal();
  fillForms();
  dashView = 'overview';
  updateUI();
  showPage('homePage');
  if (data.banned) toast('Your account is restricted. Please contact support.', true);
  else if (!cloudOK) toast('Warning: the database is not connected, so your points are saved on this device only.', true);
}

// After Firebase says the password / Google account is right
async function afterAuth(u) {
  const email = u.email;
  let pre = {doc: null, ok: false};
  if (window.cloud) {
    try { pre = {doc: await window.cloud.load(u.uid), ok: true}; } catch (e) { console.warn('Cloud load failed', e); }
  }
  const local = readJSON('dnc_acct_' + email.toLowerCase(), null);
  const name = (pre.doc && pre.doc.name) || (local && local.name) || u.displayName || email.split('@')[0];
  if (pre.doc || (local && local.age && local.country)) {
    await enter(u.uid, email, {name: name, age: local && local.age, country: local && local.country}, pre);
    if (user && cloudOK && !data.banned) toast('Welcome back, ' + user.name + '!');
  } else {
    pendingAuth = {name: name, email: email, uid: u.uid, pre: pre};
    setAuthMode('finish');
    openLogin();
    toast('Welcome! Please enter your age and country to finish.');
  }
}

async function finishAuth() {
  if (!pendingAuth) { setAuthMode('login'); return; }
  const ac = readAgeCountry();
  if (!ac) return;
  const pa = pendingAuth;
  setBusy(true);
  await enter(pa.uid, pa.email, {name: pa.name, age: ac.age, country: ac.country,
                                 referredBy: $('referralInput').value.trim()}, pa.pre);
  setBusy(false);
  pendingAuth = null;
  toast('Welcome, ' + user.name + '!');
}

async function submitAuth() {
  if (authBusy) return;
  if (authMode === 'finish') { await finishAuth(); return; }
  const email = $('email').value.trim();
  const pw = $('password').value;
  if (!EMAIL_RE.test(email)) { toast('Please enter a valid email address.', true); return; }
  if (!pw) { toast('Please enter your password.', true); return; }
  if (needService()) return;

  if (authMode === 'signup') {
    const name = $('fullName').value.trim();
    if (!name) { toast('Please enter your full name.', true); return; }
    { const m = strongPwMessage(pw); if (m) { toast(m, true); return; } }
    const ac = readAgeCountry();
    if (!ac) return;
    setBusy(true);
    try {
      const u = await window.fb.signup(email, pw, name);
      await enter(u.uid, email, {name: name, age: ac.age, country: ac.country,
                                 referredBy: $('referralInput').value.trim()});
      $('password').value = '';
      toast('Account created! We sent a verification link to ' + email + '.');
    } catch (e) {
      toast(window.fb.err(e), true);
    }
    setBusy(false);
  } else {
    setBusy(true);
    try {
      const u = await window.fb.login(email, pw);
      $('password').value = '';
      await afterAuth(u);
    } catch (e) {
      toast(window.fb.err(e), true);
    }
    setBusy(false);
  }
}

async function googleLogin() {
  if (authBusy || needService()) return;
  setBusy(true);
  try {
    const u = await window.fb.google();
    await afterAuth(u);
  } catch (e) {
    toast(window.fb.err(e), true);
  }
  setBusy(false);
}

async function forgotPassword() {
  const email = $('email').value.trim();
  if (!EMAIL_RE.test(email)) { toast('Type your email above first, then tap Forgot password.', true); return; }
  if (needService()) return;
  try {
    await window.fb.reset(email);
    toast('If an account exists for ' + email + ', a password reset link is on its way. Check your inbox and spam.');
  } catch (e) {
    toast(window.fb.err(e), true);
  }
}

function logout() {
  closeMenu();
  user = null;
  data = null;
  pendingAuth = null;
  cloudOK = false;
  try { localStorage.removeItem('dnc_user'); } catch (e) {}
  if (window.fb) window.fb.logout();
  $('lockScreen').style.display = 'none';
  fillForms();
  setAuthMode('login');
  updateUI();
  showPage('homePage');
  toast('You are logged out.');
}

// Called by Firebase when the sign-in state changes (also once when the page opens)
window.dncAuthChanged = function (u) {
  if (!u && user) {           // the Firebase session ended (for example it expired)
    user = null;
    data = null;
    try { localStorage.removeItem('dnc_user'); } catch (e) {}
    $('lockScreen').style.display = 'none';
    fillForms();
    showPage('homePage');
  }
  updateUI();
  if (dashView === 'verify' && user) renderVerify();
  // The session came back (page reopened): load the latest data from the cloud
  if (u && user && window.cloud && user.uid === u.uid) {
    window.cloud.load(u.uid).then(function (doc) {
      if (!doc || !user) return;
      cloudOK = true;
      data = fromDoc(doc);
      saveLocal();
      fillForms();
      updateUI();
    }).catch(function (e) { console.warn('Cloud load failed', e); });
  }
};

// ---- Email verification ----
function renderVerify() {
  if (!user) return;
  const ok = emailVerified();
  const usesPassword = !!(window.fb && window.fb.isPasswordUser());
  $('verifyStatus').textContent = ok ? '✅ Verified' : '⏳ Pending';
  $('verifyText').textContent = ok
    ? 'Your email ' + user.email + ' is verified.'
    : 'We sent a verification link to ' + user.email + '. Open it, then tap the second button below.';
  $('verifySend').style.display = (!ok && usesPassword) ? '' : 'none';
  $('verifyCheck').style.display = ok ? 'none' : '';
}
async function sendVerify() {
  if (needService()) return;
  try {
    await window.fb.resend();
    toast('Verification link sent to ' + user.email + '. Check your inbox and spam folder.');
  } catch (e) {
    toast(window.fb.err(e), true);
  }
}
async function checkVerified() {
  if (needService()) return;
  try {
    const ok = await window.fb.refresh();
    updateMenu();
    renderVerify();
    toast(ok ? 'Your email is verified!' : 'Not verified yet. Open the link in the email first.', !ok);
  } catch (e) {
    toast(window.fb.err(e), true);
  }
}

// ---- Change password ----
function renderPassword() {
  const usesPassword = !!(window.fb && window.fb.isPasswordUser());
  $('pwForm').style.display = usesPassword ? '' : 'none';
  $('pwGoogle').style.display = usesPassword ? 'none' : '';
}
async function changePassword() {
  if (needService()) return;
  const oldPw = $('pwOld').value;
  const newPw = $('pwNew').value;
  const again = $('pwNew2').value;
  if (!oldPw) { toast('Enter your old password.', true); return; }
  { const m = strongPwMessage(newPw); if (m) { toast(m, true); return; } }
  if (newPw !== again) { toast('The two new passwords do not match.', true); return; }
  if (newPw === oldPw) { toast('Your new password must be different from the old one.', true); return; }
  try {
    await window.fb.changePassword(oldPw, newPw);
    $('pwOld').value = ''; $('pwNew').value = ''; $('pwNew2').value = '';
    toast('Your password was changed.');
  } catch (e) {
    toast(window.fb.err(e), true);
  }
}
async function resetToSelf() {
  if (needService() || !user) return;
  try {
    await window.fb.reset(user.email);
    toast('A password reset link was sent to ' + user.email + '.');
  } catch (e) {
    toast(window.fb.err(e), true);
  }
}

// ---- PIN lock (locks the site on this device only) ----
function pinKey() { return 'dnc_pin_' + user.email.toLowerCase(); }
function hasPin() { return !!(user && readJSON(pinKey(), null)); }
async function hashPin(pin, salt) {
  const text = salt + ':' + pin;
  try {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
    return Array.from(new Uint8Array(buf)).map(function (b) { return b.toString(16).padStart(2, '0'); }).join('');
  } catch (e) {
    let h = 5381;
    for (let i = 0; i < text.length; i++) h = ((h << 5) + h + text.charCodeAt(i)) | 0;
    return 'x' + h;
  }
}
async function pinMatches(pin) {
  const stored = readJSON(pinKey(), null);
  if (!stored) return false;
  return (await hashPin(pin, stored.salt)) === stored.hash;
}
function renderPin() {
  const has = hasPin();
  $('pinStatus').textContent = has ? '✅ PIN is ON for this device.' : 'No PIN set yet.';
  $('pinCurrent').style.display = has ? '' : 'none';
  $('pinRemove').style.display = has ? '' : 'none';
  $('pinLockNow').style.display = has ? '' : 'none';
}
async function savePin() {
  if (!user) return;
  if (hasPin() && !(await pinMatches($('pinCurrent').value))) { toast('Your current PIN is wrong.', true); return; }
  const pin = $('pinNew').value;
  if (!/^\d{4}$/.test(pin)) { toast('Your PIN must be exactly 4 digits.', true); return; }
  if (pin !== $('pinConfirm').value) { toast('The two PINs do not match.', true); return; }
  const salt = Math.random().toString(36).slice(2) + Date.now().toString(36);
  writeJSON(pinKey(), {salt: salt, hash: await hashPin(pin, salt)});
  $('pinCurrent').value = ''; $('pinNew').value = ''; $('pinConfirm').value = '';
  renderPin();
  renderStart();
  toast('PIN saved. The site will ask for it when you open it on this device.');
}
async function removePin() {
  if (!(await pinMatches($('pinCurrent').value))) { toast('Enter your current PIN to remove it.', true); return; }
  try { localStorage.removeItem(pinKey()); } catch (e) {}
  $('pinCurrent').value = '';
  renderPin();
  renderStart();
  toast('PIN removed.');
}
function lockNow() {
  if (!hasPin()) return;
  $('lockPin').value = '';
  $('lockMsg').textContent = '';
  $('lockScreen').style.display = 'flex';
  $('lockPin').focus();
}
async function tryUnlock() {
  if (await pinMatches($('lockPin').value)) {
    $('lockScreen').style.display = 'none';
    $('lockPin').value = '';
  } else {
    $('lockMsg').textContent = 'Wrong PIN. Try again.';
    $('lockPin').value = '';
  }
}
function forgotPin() {
  logout();
  toast('You are logged out. Log in again with your password or Google.');
}


// ---- Welcome guide and "Get started" checklist (shown on Home after login) ----
function startItems() {
  const today = utcDay();
  return [
    {id: 'profile', label: 'Complete your profile', hint: 'Earn +20 pts and match better surveys', done: !!data.profile},
    {id: 'bonus', label: 'Claim today\'s daily bonus', hint: '+10 pts every day', done: data.lastBonusDay === today},
    {id: 'verify', label: 'Verify your email', hint: 'Keeps your account safe', done: emailVerified()},
    {id: 'payout', label: 'Add your payout details', hint: 'So you are ready when payouts open', done: !!data.account},
    {id: 'pin', label: 'Set a PIN lock (optional)', hint: 'Locks the site on this device', done: hasPin()},
    {id: 'share', label: 'Share your referral link', hint: 'Earn 50 pts per friend when surveys go live', done: !!data.shared}
  ];
}
function renderStart() {
  const card = $('startCard');
  if (!user || !data) { card.style.display = 'none'; return; }
  const items = startItems();
  const doneCount = items.filter(function (i) { return i.done; }).length;
  const showWelcome = !data.welcomed;
  $('wlName').textContent = user.name;
  $('welcomeBox').style.display = showWelcome ? '' : 'none';
  // Hide the whole card once everything is done and the welcome was read
  card.style.display = (doneCount === items.length && !showWelcome) ? 'none' : '';
  $('startProgress').textContent = doneCount + ' of ' + items.length + ' done';
  $('startList').innerHTML = items.map(function (i) {
    return '<div class="start-item' + (i.done ? ' done' : '') + '"><div class="lbl">' + (i.done ? '✅ ' : '⬜ ') + i.label +
           '<small>' + i.hint + '</small></div>' +
           (i.done ? '' : '<button class="btn btn-sm" onclick="startAction(\'' + i.id + '\')">Do it</button>') + '</div>';
  }).join('');
}
function startAction(id) {
  if (id === 'profile') openDash('profile');
  else if (id === 'bonus') dailyBonus();
  else if (id === 'verify') openDash('verify');
  else if (id === 'payout') openDash('cashout');
  else if (id === 'pin') openDash('pin');
  else if (id === 'share') copyReferral();
}
function dismissWelcome() {
  if (!data) return;
  data.welcomed = true;
  saveData();
  renderStart();
}

// ---- Earning ----
async function dailyBonus() {
  if (!user) {
    toast('Join free or log in to claim your daily bonus.', true);
    showPage('loginPage');
    return;
  }
  if (blockedIfBanned()) return;
  const today = utcDay();
  if (data.lastBonusDay >= today) {
    $('bonusMsg').textContent = 'You already claimed today. Come back tomorrow!';
    toast('You already claimed your bonus today. Come back tomorrow!', true);
    return;
  }
  const backup = JSON.parse(JSON.stringify(data));
  data.lastBonusDay = today;
  data.points += DAILY_BONUS;
  if (!(await persist(backup))) return;
  updateUI();
  $('bonusMsg').textContent = '+' + DAILY_BONUS + ' pts added! Come back tomorrow.';
  toast('You got +' + DAILY_BONUS + ' pts!');
}

// ---- Daily quiz reward (quiz.js shows the questions) ----
async function claimQuiz(day, reward) {
  if (!user) { toast('Join free or log in to claim your quiz points.', true); showPage('loginPage'); return false; }
  if (blockedIfBanned()) return false;
  if (reward !== 5 && reward !== 10) return false;
  if (day !== utcDay()) { toast('The quiz changed. Please reload the page.', true); return false; }
  if ((typeof data.lastQuizDay === 'number' ? data.lastQuizDay : -1) >= day) { toast('You already claimed your quiz points today.', true); return false; }
  const backup = JSON.parse(JSON.stringify(data));
  data.lastQuizDay = day;
  data.points += reward;
  if (!(await persist(backup))) return false;
  updateUI();
  toast('Quiz points added: +' + reward + ' pts!');
  return true;
}
window.dncQuizInfo = function () {
  return {signedIn: !!user, claimedDay: (user && data && typeof data.lastQuizDay === 'number') ? data.lastQuizDay : -1};
};
window.dncQuizClaim = claimQuiz;

// ---- Offer rewards (AdGem). The server writes a "credit" when an offer is finished;
// here the user's own browser collects it. The database only accepts a real, pending credit.
const OFFERWALL = {live: false, appId: '34343'}; // change live to true once AdGem approves the property
let claimingCredits = false;
async function claimCredits() {
  if (claimingCredits || !user || !data || !cloudOK || !window.cloud || !window.cloud.pendingCredits || data.banned) return;
  claimingCredits = true;
  try {
    const list = await window.cloud.pendingCredits(user.uid);
    let total = 0;
    for (const c of list) {
      const pts = Number(c.points);
      if (!(pts > 0) || pts > 350000) continue;
      const backup = JSON.parse(JSON.stringify(data));
      data.points += pts;
      try { await window.cloud.claimCredit(user.uid, c.id, data.points); }
      catch (e) { console.warn('Credit claim failed', e); data = backup; break; }
      saveLocal();
      total += pts;
    }
    if (total > 0) { updateUI(); toast('Offer reward added: +' + total.toLocaleString() + ' pts!'); }
  } catch (e) { console.warn('Credit check failed', e); }
  claimingCredits = false;
}
function showOffers() {
  const live = OFFERWALL.live && user && emailVerified();
  $('offersSoon').style.display = OFFERWALL.live ? 'none' : '';
  $('offersLive').style.display = live ? '' : 'none';
  if (OFFERWALL.live && user && !emailVerified()) { $('offersSoon').style.display = ''; $('offersSoon').textContent = 'Please verify your email first (Menu > Verify Email), then the offers will open here.'; }
  if (live) {
    const f = $('offersFrame');
    const src = 'https://adunits.adgem.com/wall?appid=' + encodeURIComponent(OFFERWALL.appId) + '&playerid=' + encodeURIComponent(user.uid);
    if (f.getAttribute('src') !== src) f.setAttribute('src', src);
  }
  claimCredits();
}
setInterval(claimCredits, 45000);
setTimeout(claimCredits, 4000);


// ---- Weekly poll ----
let pollState = null, pollBusy = false;
async function loadPoll() {
  const card = $('pollCard');
  if (!card) return;
  // The card is hidden unless the cloud has an open poll
  card.style.display = 'none';
  pollState = null;
  if (!user || !cloudOK || !window.cloud || !window.cloud.latestPoll) return;
  try {
    pollState = await window.cloud.latestPoll(user.uid);
  } catch (e) { console.warn('Poll load failed', e); return; }
  renderPoll();
}
function renderPoll() {
  const card = $('pollCard');
  if (!pollState) { card.style.display = 'none'; return; }
  card.style.display = '';
  $('pollQuestion').textContent = pollState.question;
  const box = $('pollOptions');
  box.textContent = '';
  if (pollState.voted) {
    $('pollMsg').textContent = 'Thanks for answering this poll. A new one comes soon!';
    return;
  }
  $('pollMsg').textContent = 'Answer once and get +' + pollState.reward + ' pts.';
  pollState.options.forEach(function (text, i) {
    const b = document.createElement('button');
    b.className = 'btn pollbtn';
    b.textContent = text;
    b.addEventListener('click', function () { votePoll(i); });
    box.appendChild(b);
  });
}
async function votePoll(choice) {
  if (pollBusy || !pollState || pollState.voted || !user) return;
  if (blockedIfBanned()) return;
  pollBusy = true;
  const backup = JSON.parse(JSON.stringify(data));
  const p = pollState;
  try {
    data.points += p.reward;
    await window.cloud.vote(user.uid, p.id, choice, data.points);
    saveLocal();
    p.voted = true;
    updateUI();
    renderPoll();
    toast('Thanks! +' + p.reward + ' pts added.');
  } catch (e) {
    console.warn('Vote failed', e);
    data = backup;
    updateUI();
    toast('Could not send your answer. The poll may have closed. Please try again later.', true);
    loadPoll();
  }
  pollBusy = false;
}

async function saveProfile() {
  if (!user) { showPage('loginPage'); return; }
  const p = {
    age: $('pAge').value,
    gender: $('pGender').value,
    job: $('pJob').value,
    education: $('pEducation').value,
    interests: $('pInterests').value.trim()
  };
  if (!p.age || !p.gender) { toast('Please fill Age and Gender.', true); return; }
  if (blockedIfBanned()) return;
  const backup = JSON.parse(JSON.stringify(data));
  data.profile = p;
  let extra = '';
  if (!data.profileBonus) {
    data.profileBonus = true;
    data.points += PROFILE_BONUS;
    extra = ' +' + PROFILE_BONUS + ' pts bonus!';
  }
  if (!(await persist(backup))) return;
  updateUI();
  toast('Profile saved!' + extra);
}

function copyReferral() {
  if (!user) {
    toast('Join free first to get your referral link.', true);
    showPage('loginPage');
    return;
  }
  const link = location.href.split('#')[0].split('?')[0] + '?ref=' + encodeURIComponent(data.referral);
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(link).then(
      function () { data.shared = true; saveData(); renderStart(); toast('Link copied: ' + link); },
      function () { prompt('Copy your referral link:', link); }
    );
  } else {
    prompt('Copy your referral link:', link);
  }
}

// ---- Withdrawals ----
// A request is checked by the owner, who pays manually and marks it paid.
let myWithdrawals = [];

function statusLabel(s) {
  return s === 'paid' ? '✅ Paid' : s === 'rejected' ? '❌ Rejected' : '⏳ Pending';
}
function renderWithdrawals() {
  const box = $('wdHistory');
  box.textContent = '';
  if (!myWithdrawals.length) { box.textContent = 'No withdrawals yet.'; return; }
  myWithdrawals.slice().sort(function (a, b) { return b.createdAt - a.createdAt; }).forEach(function (w) {
    const row = document.createElement('div');
    row.className = 'start-item';
    const left = document.createElement('div');
    left.className = 'lbl';
    left.textContent = Number(w.amountPts).toLocaleString() + ' pts ($' + Number(w.amountUsd).toFixed(2) + ') - ' + w.method;
    const small = document.createElement('small');
    small.textContent = (w.createdAt ? new Date(w.createdAt).toLocaleDateString() : '') + (w.note ? ' - ' + w.note : '');
    left.appendChild(small);
    const right = document.createElement('div');
    right.textContent = statusLabel(w.status);
    row.appendChild(left);
    row.appendChild(right);
    box.appendChild(row);
  });
}
async function loadWithdrawals() {
  if (!user || !window.cloud || !cloudOK) return;
  try {
    myWithdrawals = await window.cloud.myWithdrawals(user.uid);
    renderWithdrawals();
  } catch (e) { console.warn('Could not load withdrawals', e); }
}

async function redeem() {
  const msg = $('redeemMsg');
  if (!user) { toast('Join free first.', true); showPage('loginPage'); return; }
  data.payout = $('payout').value;
  data.account = $('payoutAccount').value.trim();
  data.bank = $('bankSelect').value;
  saveData();
  renderStart();
  if (blockedIfBanned()) return;
  if (data.points < MIN_WITHDRAW_PTS) {
    msg.textContent = 'You need ' + MIN_WITHDRAW_PTS.toLocaleString() + ' pts (' + fmt(MIN_WITHDRAW_PTS) + ') to withdraw. You have ' + data.points.toLocaleString() + ' pts. Your payout details are saved.';
    return;
  }
  if (!data.account) { msg.textContent = 'Please enter your payout account first.'; return; }
  { const prob = payoutProblem(data.payout, data.account, data.bank); if (prob) { msg.textContent = prob; return; } }
  if (!emailVerified()) { msg.textContent = 'Please verify your email first (menu, then Email Verification).'; return; }
  if (!cloudOK || !window.cloud) { msg.textContent = 'The database is not connected. Please try again later.'; return; }
  await loadWithdrawals();
  if (myWithdrawals.some(function (w) { return w.status === 'pending'; })) {
    msg.textContent = 'You already have a withdrawal waiting to be paid. Please wait for it to be processed.';
    return;
  }
  const amount = data.points;
  const usd = amount / POINTS_PER_USD;
  const method = data.payout + (data.bank && data.bank !== 'Select Your Bank' ? ' (' + data.bank + ')' : '');
  if (!confirm('Withdraw ' + amount.toLocaleString() + ' pts ($' + usd.toFixed(2) + ') to ' + method + ' - ' + data.account + '?')) return;
  const id = user.uid + '_' + Date.now();
  const wd = {uid: user.uid, email: user.email, name: user.name, country: user.country,
              amountPts: amount, amountUsd: Math.round(usd * 100) / 100,
              method: method, account: data.account, bank: data.bank === 'Select Your Bank' ? '' : data.bank};
  try {
    await window.cloud.withdraw(user.uid, id, wd, 0);
    data.points = 0;
    data.lastWithdrawalId = id;
    saveLocal();
    updateUI();
    msg.textContent = 'Request sent! We will check it and pay you. You can follow it below.';
    toast('Withdrawal request sent.');
    await loadWithdrawals();
  } catch (e) {
    console.warn('Withdrawal failed', e);
    msg.textContent = 'The request could not be sent (' + ((e && e.code) || 'error') + '). Make sure your email is verified and try again.';
  }
}

// ---- Start-up ----
if (localStorage.getItem('dnc_dark') === 'true') document.body.classList.add('dark');

const savedLang = localStorage.getItem('dnc_lang');
if (savedLang && TITLES[savedLang]) {
  $('langSelect').value = savedLang;
  changeLang(savedLang);
}

// A friend's referral link (?ref=CODE) is remembered until they sign up
const refParam = new URLSearchParams(location.search).get('ref');
if (refParam) {
  try { localStorage.setItem('dnc_ref', refParam.slice(0, 40)); } catch (e) {}
}
$('referralInput').value = localStorage.getItem('dnc_ref') || '';

loadLocalData();
fillForms();
setAuthMode('login');
$('password').addEventListener('input', function () { renderPwRules('pwRules', this.value); });
$('pwNew').addEventListener('input', function () { renderPwRules('pwRules2', this.value); });
renderPwRules('pwRules2', '');
updateUI();
if (hasPin()) lockNow();
$('lockPin').addEventListener('keydown', function (e) { if (e.key === 'Enter') tryUnlock(); });
