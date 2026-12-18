// Dannachi Earn - main script (loaded by index.html)

// ---- Settings: change numbers here and they update everywhere on the site ----
const POINTS_PER_USD = 7000;   // 7,000 pts = $1 (about the same as the old 500 pts = $0.07)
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
  toastTimer = setTimeout(function () { t.style.display = 'none'; }, 4500);
}

// ---- User and saved data (kept per email, on this device) ----
let user = readJSON('dnc_user', null);
if (user && !user.email) user = null;
let data = null;

function makeCode(name) {
  const letters = (name || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4).padEnd(4, 'X');
  return 'DNC-' + letters + '-' + Math.floor(1000 + Math.random() * 9000);
}
function newData(name) {
  return {points: 0, done: 0, lastBonus: '', profile: null, profileBonus: false,
          referral: makeCode(name), referredBy: '', payout: 'PayPal', account: '', bank: ''};
}
function dataKey() { return 'dnc_data_' + user.email.toLowerCase(); }
function saveData() {
  if (!user || !data) return;
  try { localStorage.setItem(dataKey(), JSON.stringify(data)); } catch (e) {}
}
function loadData() {
  if (!user) { data = null; return; }
  data = readJSON(dataKey(), null);
  if (!data) { data = newData(user.name); saveData(); }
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
function fillForms() {
  const p = (data && data.profile) || {};
  $('pAge').value = p.age || (user ? user.age : '') || '';
  $('pGender').value = p.gender || '';
  $('pJob').value = p.job || '';
  $('pEducation').value = p.education || '';
  $('pInterests').value = p.interests || '';
  $('payout').value = (data && data.payout) || 'PayPal';
  $('payoutAccount').value = (data && data.account) || '';
  $('bankSelect').value = (data && data.bank) || 'Select Your Bank';
}

// ---- Pages ----
function showPage(id) {
  if (id === 'dashboardPage' && !user) id = 'loginPage';
  document.querySelectorAll('.page').forEach(function (p) { p.classList.remove('active'); });
  $('loginPage').classList.remove('active');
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
}
function openMenu() { $('drawer').classList.add('open'); $('overlay').classList.add('show'); }
function closeMenu() { $('drawer').classList.remove('open'); $('overlay').classList.remove('show'); }
function toggleGroup(id) { $(id).classList.toggle('open'); }
function openDash(view) {
  dashView = view || 'overview';
  closeMenu();
  showPage('dashboardPage');
  if (user) applyDashView();
}
function goHome() { closeMenu(); showPage('homePage'); }
function menuUser() { if (user) openDash('profile'); else { closeMenu(); showPage('loginPage'); } }
function comingSoon(what) {
  toast(what + ' is coming soon. It needs secure accounts, which come with the database upgrade.');
}
function updateMenu() {
  const name = user ? user.name : 'Guest User';
  $('menuName').textContent = name;
  $('menuEmail').textContent = user ? user.email : 'Join free to get started';
  $('menuAvatar').textContent = name.split(/\s+/).map(function (w) { return w[0]; }).join('').slice(0, 2).toUpperCase();
  $('drawerLogout').style.display = user ? 'flex' : 'none';
  $('drawerLogin').style.display = user ? 'none' : 'flex';
  $('verifyTag').textContent = user ? 'Pending' : 'Login first';
}
document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });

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
  try { localStorage.setItem('dnc_lang', v); } catch (e) {}
}

// ---- Sign up / log in ----
// Checks age and country (used by both the email form and Google login)
function readAgeCountry() {
  const age = Number($('signupAge').value);
  const country = $('country').value;
  if (!age) { toast('Please enter your age.', true); return null; }
  const need = minAge(country);
  if (age < need) { toast('The minimum age in ' + country + ' is ' + need + '.', true); return null; }
  return {age: age, country: country};
}

function signIn(p) {
  user = {name: p.name, email: p.email, age: p.age, country: p.country};
  try { localStorage.setItem('dnc_user', JSON.stringify(user)); } catch (e) {}
  loadData();
  if (p.referredBy && !data.referredBy) {
    data.referredBy = p.referredBy.slice(0, 40);
    saveData();
  }
  fillForms();
  updateUI();
  dashView = 'overview';
  showPage('dashboardPage');
}

function saveUser() {
  const name = $('fullName').value.trim();
  const email = $('email').value.trim();
  if (!name) { toast('Please enter your full name.', true); return; }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { toast('Please enter a valid email address.', true); return; }
  const ac = readAgeCountry();
  if (!ac) return;
  signIn({name: name, email: email, age: ac.age, country: ac.country, referredBy: $('referralInput').value.trim()});
  toast('Welcome, ' + name + '!');
}

function logout() {
  closeMenu();
  user = null;
  data = null;
  try { localStorage.removeItem('dnc_user'); } catch (e) {}
  if (window.firebaseLogout) window.firebaseLogout();
  fillForms();
  updateUI();
  showPage('homePage');
  toast('You are logged out.');
}

// ---- Earning ----
function dailyBonus() {
  if (!user) {
    toast('Join free or log in to claim your daily bonus.', true);
    showPage('loginPage');
    return;
  }
  const today = new Date().toDateString();
  if (data.lastBonus === today) {
    $('bonusMsg').textContent = 'You already claimed today. Come back tomorrow!';
    toast('You already claimed your bonus today. Come back tomorrow!', true);
    return;
  }
  data.lastBonus = today;
  data.points += DAILY_BONUS;
  saveData();
  updateUI();
  $('bonusMsg').textContent = '+' + DAILY_BONUS + ' pts added! Come back tomorrow.';
  toast('You got +' + DAILY_BONUS + ' pts!');
}

function saveProfile() {
  if (!user) { showPage('loginPage'); return; }
  const p = {
    age: $('pAge').value,
    gender: $('pGender').value,
    job: $('pJob').value,
    education: $('pEducation').value,
    interests: $('pInterests').value.trim()
  };
  if (!p.age || !p.gender) { toast('Please fill Age and Gender.', true); return; }
  data.profile = p;
  let extra = '';
  if (!data.profileBonus) {
    data.profileBonus = true;
    data.points += PROFILE_BONUS;
    extra = ' +' + PROFILE_BONUS + ' pts bonus!';
  }
  saveData();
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
      function () { toast('Link copied: ' + link); },
      function () { prompt('Copy your referral link:', link); }
    );
  } else {
    prompt('Copy your referral link:', link);
  }
}

// ---- Withdrawals ----
// Payouts are not open yet. This only checks the details and saves them.
function redeem() {
  const msg = $('redeemMsg');
  if (!user) { toast('Join free first.', true); showPage('loginPage'); return; }
  data.payout = $('payout').value;
  data.account = $('payoutAccount').value.trim();
  data.bank = $('bankSelect').value;
  saveData();
  if (data.points < MIN_WITHDRAW_PTS) {
    msg.textContent = 'You need ' + MIN_WITHDRAW_PTS.toLocaleString() + ' pts (' + fmt(MIN_WITHDRAW_PTS) + ') to withdraw. You have ' + data.points.toLocaleString() + ' pts.';
    return;
  }
  if (!data.account) {
    msg.textContent = 'Please enter your payout account first.';
    return;
  }
  msg.textContent = 'Your payout details are saved. Withdrawals are not open yet - we will announce when payouts start.';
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

loadData();
fillForms();
updateUI();

// Used by the Google login code at the bottom of index.html
window.dncReadAgeCountry = readAgeCountry;
window.dncSignIn = signIn;
window.dncToast = toast;

// Fallback so the Google button still gives a clear message if Firebase could not load.
// index.html replaces this with the real Google login when Firebase loads.
if (!window.googleLogin) {
  window.googleLogin = function () {
    if (!readAgeCountry()) return;
    toast('Google login could not load. Check your internet connection or use the email form.', true);
  };
}
