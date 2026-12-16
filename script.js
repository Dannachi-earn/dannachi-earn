// DANNACHI EARN V2 - FINAL
let points = Number(localStorage.getItem('dnc_points') || 0);
let done = Number(localStorage.getItem('dnc_done') || 0);
let myReferral = localStorage.getItem('dnc_myReferral') || '';
let currency = localStorage.getItem('dnc_currency') || 'USD';
let user = JSON.parse(localStorage.getItem('dnc_user') || 'null');
let withdraws = JSON.parse(localStorage.getItem('dnc_withdraws') || '[]');
let lastBonus = localStorage.getItem('dnc_lastBonus') || '';

const RATES = {USD:1, NGN:1500, GHS:15, KES:130, ZAR:18, GBP:0.79, EUR:0.92, INR:83, BRL:5, PHP:58};
const SYMBOLS = {USD:'$', NGN:'₦', GHS:'GH₵', KES:'KSh ', ZAR:'R ', GBP:'£', EUR:'€', INR:'₹', BRL:'R$ ', PHP:'₱'};
const MIN_WITHDRAW_USD = 2;

function updateUI(){
  document.getElementById('pointsDisplay').textContent = points + ' pts';
  let usd = points / 100;
  let converted = usd * (RATES[currency] || 1);
  document.getElementById('moneyDisplay').textContent = 'Approx ' + (SYMBOLS[currency]||'$') + converted.toFixed(2) + ' (' + currency + ')';
  document.getElementById('earnedDisplay').textContent = '$' + usd.toFixed(2);
  document.getElementById('doneCount').textContent = done;
  if(myReferral){
    document.getElementById('referralDisplay').textContent = 'Your Referral Code: ' + myReferral + ' - Share and earn 50 pts per friend!';
  }
  if(user){
    document.getElementById('userName').textContent = 'Hi, ' + user.name;
    document.getElementById('joinBtn').textContent = 'My Account';
  }
  localStorage.setItem('dnc_points', points);
  localStorage.setItem('dnc_done', done);
}

function openSignup(){ document.getElementById('signupModal').style.display='block'; }
function closeSignup(){ document.getElementById('signupModal').style.display='none'; }
function openProfile(){ document.getElementById('profileModal').style.display='block'; }

function saveUser(){
  let name = document.getElementById('fullName').value.trim();
  let email = document.getElementById('email').value.trim();
  let pass = document.getElementById('password').value;
  let age = Number(document.getElementById('signupAge').value);
  let country = document.getElementById('country').value;
  if(!name || !email || !pass){ alert('Please fill Name, Email and Password'); return; }
  if(pass.length < 6){ alert('Password must be at least 6 characters'); return; }
  if(!age){ alert('Please enter your Age'); return; }
  // Age rules
  if(country === 'USA' && age < 14){ alert('USA minimum age is 14'); return; }
  if(['Germany','France','Spain','United Kingdom'].includes(country) && age < 16){ alert('Europe minimum age is 16'); return; }
  if(!['USA','Germany','France','Spain','United Kingdom'].includes(country) && age < 18){ alert('Your country minimum age is 18'); return; }
  let code = 'DNC-' + name.toUpperCase().replace(/[^A-Z]/g,'').slice(0,4) + '-' + Math.floor(1000 + Math.random()*9000);
  myReferral = code;
  localStorage.setItem('dnc_myReferral', code);
  user = {name:name, email:email, country:country, age:age, payout:document.getElementById('payout').value, account:document.getElementById('payoutAccount').value, phone:document.getElementById('phone').value};
  localStorage.setItem('dnc_user', JSON.stringify(user));
  // Referral bonus for the person who invited
  let ref = document.getElementById('referralInput').value.trim();
  if(ref){ points += 10; alert('Referral code applied! You got +10 pts bonus. Your inviter will get 50 pts after your first survey.'); }
  closeSignup();
  updateUI();
  alert('Welcome to Dannachi Earn, ' + name + '! Your Referral Code is ' + code);
}

function saveProfile(){
  let pAge = document.getElementById('pAge').value;
  let pGender = document.getElementById('pGender').value;
  if(!pAge || !pGender){ alert('Please fill Age and Gender'); return; }
  let profile = {age:pAge, gender:pGender, job:document.getElementById('pJob').value, edu:document.getElementById('pEducation').value, income:document.getElementById('pIncome').value, marital:document.getElementById('pMarital').value, kids:document.getElementById('pKids').value, interests:document.getElementById('pInterests').value};
  localStorage.setItem('dnc_profile', JSON.stringify(profile));
  document.getElementById('profileModal').style.display='none';
  points += 20;
  updateUI();
  alert('Profile saved! +20 pts bonus. Now surveys will match you better.');
}

function googleLogin(){
  alert('Google Login: Firebase needed. For now, please Join with Email + Password. After you add Firebase config, Google Login will work automatically.');
  openSignup();
}

function claimDailyBonus(){
  let today = new Date().toDateString();
  if(lastBonus === today){ alert('You already claimed Daily Bonus today. Come back tomorrow!'); return; }
  // Open ad - replace with your Adsterra link later
  window.open('https://www.google.com', '_blank');
  lastBonus = today;
  localStorage.setItem('dnc_lastBonus', today);
  points += 10;
  updateUI();
  alert('Daily Bonus claimed! +10 pts. Watch ad fully to keep bonus.');
}

function copyReferral(){
  if(!myReferral){
    alert('Please Join Free first to get your referral code');
    openSignup(); return;
  }
  let link = window.location.href.split('?')[0] + '?ref=' + myReferral;
  if(navigator.clipboard){ navigator.clipboard.writeText(link); }
  alert('Referral link copied: ' + link + '\nShare it on WhatsApp, Facebook, TikTok!');
}

function redeem(){
  if(!user){ alert('Please Join Free first'); openSignup(); return; }
  let usd = points / 100;
  if(usd < MIN_WITHDRAW_USD){
    document.getElementById('redeemMsg').textContent = 'Minimum withdraw is $2 / ₦1000. You have $' + usd.toFixed(2) + '. Keep earning!';
    document.getElementById('redeemMsg').style.color = 'red';
    return;
  }
  let w = {name:user.name, email:user.email, points:points, usd:usd, payout:user.payout, account:user.account, date:new Date().toLocaleString(), status:'Pending'};
  withdraws.push(w);
  localStorage.setItem('dnc_withdraws', JSON.stringify(withdraws));
  points = 0;
  updateUI();
  document.getElementById('redeemMsg').textContent = 'Withdraw request sent! $' + usd.toFixed(2) + ' - Pending. Daniel will pay you in 1-7 days via ' + user.payout + '.';
  document.getElementById('redeemMsg').style.color = 'green';
}

function openAdmin(){
  let pass = prompt('Admin Password (Only Daniel):');
  if(pass !== 'DANIEL123'){
    alert('Wrong password. Only Daniel can open Admin.');
    return;
  }
  let html = 'Total Withdraw Requests: ' + withdraws.length + '<br><br>';
  if(withdraws.length === 0) html += 'No withdraw requests yet.';
  withdraws.forEach(function(w,i){
    html += '<div style="border:1px solid #ddd;padding:10px;margin:8px 0;border-radius:8px"><b>' + w.name + '</b> - $' + w.usd.toFixed(2) + ' - ' + w.payout + ' - ' + w.account + '<br>' + w.date + ' - ' + w.status + '</div>';
  });
  document.getElementById('adminInfo').innerHTML = html;
  document.getElementById('adminPanel').style.display='block';
}

function toggleDark(){
  document.body.classList.toggle('dark');
  let btn = document.getElementById('darkBtn');
  btn.textContent = document.body.classList.contains('dark') ? 'Light' : 'Dark';
}

function changeLang(v){
  let titles = {en:'Earn Rewards For Your Opinion, Anywhere In The World', fr:'Gagnez des recompenses pour votre opinion, partout dans le monde', es:'Gana recompensas por tu opinion, en cualquier parte del mundo', ha:'Sami lada don raayinka, a ko ina a duniya', yo:'Gba ere fun ero re, nibikibi ni agbaye', ig:'Nweta ugwo maka echiche gi, ebe obula n uwa'};
  if(titles[v]) document.getElementById('t-title').textContent = titles[v];
}

function changeCurrency(v){
  currency = v;
  localStorage.setItem('dnc_currency', v);
  updateUI();
  alert('Currency changed to ' + v + '. Minimum withdraw is $2 / equivalent in your currency.');
}

function checkVPN(){
  // Simple check - real VPN detection is done by CPX/BitLabs
  if(navigator.userAgent.includes('VPN')){ document.getElementById('vpnWarning').style.display='block'; document.getElementById('vpnWarning').textContent='VPN Detected! Turn OFF VPN to earn.'; }
}

function openCPX(){
  if(!user){ alert('Join Free first to take surveys'); openSignup(); return; }
  alert('CPX: Paste your CPX App ID in script.js. After CPX approves you, surveys will open here.');
  window.open('https://cpx-research.com', '_blank');
}
function openBitLabs(){
  if(!user){ alert('Join Free first to take surveys'); openSignup(); return; }
  alert('BitLabs: Paste your BitLabs Token in script.js. After BitLabs approves you, surveys will open here.');
  window.open('https://bitlabs.ai', '_blank');
}
function openTheoremReach(){
  if(!user){ alert('Join Free first'); openSignup(); return; }
  alert('TheoremReach coming soon - Apply at theoremreach.com');
  window.open('https://theoremreach.com', '_blank');
}
function openPollfish(){
  if(!user){ alert('Join Free first'); openSignup(); return; }
  alert('Pollfish coming soon - Apply at pollfish.com');
  window.open('https://pollfish.com', '_blank');
}

// Check referral from URL
let params = new URLSearchParams(window.location.search);
if(params.get('ref')){
  let refBox = document.getElementById('referralInput');
  if(refBox) refBox.value = params.get('ref');
}

document.getElementById('currencySelect').value = currency;
checkVPN();
updateUI();
