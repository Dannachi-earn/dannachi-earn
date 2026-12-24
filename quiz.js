/* Daily Quiz: 3 questions a day, the same for everyone (one from each topic).
   2 right = +5 pts, 3 right = +10 pts, once a day (the points are saved by script.js).
   30 questions per topic = 30 days before it starts again.
   To add questions, add lines to the lists below: [question, [4 answers], index of the right answer (0-3)]. */
(function () {
  'use strict';
  var TOPICS = [
    { name: 'Africa & the World', q: [
      ['What is the capital city of Nigeria?', ['Lagos', 'Abuja', 'Kano', 'Port Harcourt'], 1],
      ['Which is the longest river in Africa?', ['Congo', 'Niger', 'Nile', 'Zambezi'], 2],
      ['Which is the largest country in Africa by area?', ['Nigeria', 'Algeria', 'DR Congo', 'Sudan'], 1],
      ['What is the capital city of Ghana?', ['Kumasi', 'Accra', 'Tamale', 'Takoradi'], 1],
      ['What is the capital city of Kenya?', ['Mombasa', 'Kisumu', 'Nairobi', 'Nakuru'], 2],
      ['Which is the largest ocean in the world?', ['Atlantic', 'Indian', 'Pacific', 'Arctic'], 2],
      ['What is the capital city of France?', ['Lyon', 'Paris', 'Marseille', 'Nice'], 1],
      ['Mount Kilimanjaro is in which country?', ['Kenya', 'Uganda', 'Tanzania', 'Ethiopia'], 2],
      ['Which country has the most people in Africa?', ['Ethiopia', 'Egypt', 'Nigeria', 'South Africa'], 2],
      ['What is the capital city of Egypt?', ['Alexandria', 'Cairo', 'Luxor', 'Giza'], 1],
      ['On which continent is Brazil?', ['Africa', 'Europe', 'South America', 'Asia'], 2],
      ['What is the money of the United Kingdom called?', ['Euro', 'Dollar', 'Pound sterling', 'Rand'], 2],
      ['What is the capital city of Senegal?', ['Dakar', 'Abidjan', 'Bamako', 'Accra'], 0],
      ['Which is the biggest hot desert in the world?', ['Kalahari', 'Namib', 'Sahara', 'Gobi'], 2],
      ['Which country has the most people in the world today?', ['China', 'India', 'USA', 'Indonesia'], 1],
      ['What is the capital city of Japan?', ['Osaka', 'Kyoto', 'Tokyo', 'Seoul'], 2],
      ['Which of these countries touches Lake Victoria?', ['Ghana', 'Uganda', 'Mali', 'Chad'], 1],
      ['In which country are the pyramids of Giza?', ['Sudan', 'Egypt', 'Libya', 'Morocco'], 1],
      ['What is the capital city of Ethiopia?', ['Nairobi', 'Addis Ababa', 'Kampala', 'Khartoum'], 1],
      ['Victoria Falls is on the border of Zambia and which country?', ['Zimbabwe', 'Kenya', 'Angola', 'Namibia'], 0],
      ['What is the capital city of Uganda?', ['Entebbe', 'Kampala', 'Jinja', 'Gulu'], 1],
      ['Which is the smallest country in Africa by area?', ['Seychelles', 'Gambia', 'Mauritius', 'Djibouti'], 0],
      ['Which ocean is next to the coast of Nigeria?', ['Indian', 'Atlantic', 'Pacific', 'Arctic'], 1],
      ['What is the capital city of Morocco?', ['Casablanca', 'Rabat', 'Marrakech', 'Fes'], 1],
      ['What is the capital city of Australia?', ['Sydney', 'Melbourne', 'Canberra', 'Perth'], 2],
      ['Which is the highest mountain in the world?', ['K2', 'Mount Everest', 'Kilimanjaro', 'Mont Blanc'], 1],
      ['Which European country is shaped like a boot?', ['Spain', 'Italy', 'Greece', 'Portugal'], 1],
      ['What is the capital city of Cameroon?', ['Douala', 'Yaounde', 'Garoua', 'Bamenda'], 1],
      ['In which country is the old city of Timbuktu?', ['Niger', 'Mali', 'Chad', 'Senegal'], 1],
      ['Which is the largest continent in the world?', ['Africa', 'Asia', 'Europe', 'North America'], 1]
    ] },
    { name: 'Football', q: [
      ['Which country won the 2022 FIFA World Cup?', ['France', 'Argentina', 'Brazil', 'Croatia'], 1],
      ['How many players does each team have on the pitch in a normal match?', ['9', '10', '11', '12'], 2],
      ['Which country has won the most World Cups?', ['Germany', 'Brazil', 'Italy', 'Argentina'], 1],
      ['Which country hosted the 2010 World Cup?', ['Nigeria', 'South Africa', 'Brazil', 'Germany'], 1],
      ['How many minutes is a normal football match?', ['80', '90', '100', '120'], 1],
      ['What colour card sends a player off the pitch?', ['Yellow', 'Red', 'Blue', 'Green'], 1],
      ['Who has won the Ballon d\'Or the most times?', ['Cristiano Ronaldo', 'Lionel Messi', 'Pele', 'Maradona'], 1],
      ['Which African country reached the 2022 World Cup semi-final?', ['Senegal', 'Ghana', 'Morocco', 'Cameroon'], 2],
      ['What is the nickname of the Nigerian national team?', ['Black Stars', 'Super Eagles', 'Indomitable Lions', 'Pharaohs'], 1],
      ['What is the nickname of the Ghanaian national team?', ['Black Stars', 'Super Eagles', 'Elephants', 'Lions of Teranga'], 0],
      ['What is the kick from the spot called, given for a foul in the box?', ['Corner', 'Penalty', 'Throw-in', 'Offside'], 1],
      ['Which club plays its home games at Camp Nou?', ['Real Madrid', 'Barcelona', 'Sevilla', 'Valencia'], 1],
      ['Which country won the first Africa Cup of Nations in 1957?', ['Ghana', 'Egypt', 'Nigeria', 'Cameroon'], 1],
      ['Which country has won the Africa Cup of Nations the most times?', ['Cameroon', 'Ghana', 'Egypt', 'Nigeria'], 2],
      ['What is it called when a player scores three goals in one match?', ['A double', 'A hat-trick', 'A triple', 'A treble kick'], 1],
      ['Which country won the 2018 World Cup?', ['Croatia', 'France', 'Belgium', 'Germany'], 1],
      ['How many times has Nigeria won the Africa Cup of Nations?', ['2', '3', '4', '5'], 1],
      ['Which colour shirt is the Brazil team famous for?', ['Blue', 'Green', 'Yellow', 'Red'], 2],
      ['Which part of the body can a normal player NOT use to touch the ball?', ['Head', 'Hands', 'Knees', 'Chest'], 1],
      ['Who scored the famous "Hand of God" goal in 1986?', ['Pele', 'Maradona', 'Zidane', 'Cruyff'], 1],
      ['What is it called when the ball is thrown back in from the side line?', ['Corner', 'Throw-in', 'Goal kick', 'Free kick'], 1],
      ['Which country hosted the 2014 World Cup?', ['Russia', 'Brazil', 'Germany', 'Qatar'], 1],
      ['Which country hosted the 2022 World Cup?', ['Qatar', 'Russia', 'UAE', 'Saudi Arabia'], 0],
      ['Which English club is nicknamed the Red Devils?', ['Liverpool', 'Manchester United', 'Arsenal', 'Chelsea'], 1],
      ['In which area can the goalkeeper use his hands?', ['Centre circle', 'Penalty area', 'Touchline', 'Corner arc'], 1],
      ['In which year did Nigeria last win the Africa Cup of Nations?', ['2010', '2013', '2019', '2006'], 1],
      ['Which country won the Africa Cup of Nations played in 2024 (the 2023 edition)?', ['Nigeria', 'Ivory Coast', 'Egypt', 'Senegal'], 1],
      ['What does VAR stand for in football?', ['Video Assistant Referee', 'Very Active Referee', 'Visual Aid Review', 'Video Action Replay'], 0],
      ['Which country won the 2014 World Cup?', ['Brazil', 'Germany', 'Argentina', 'Spain'], 1],
      ['What is the governing body of African football called?', ['FIFA', 'CAF', 'UEFA', 'CONMEBOL'], 1]
    ] },
    { name: 'Fun & General Knowledge', q: [
      ['How many days are in a leap year?', ['364', '365', '366', '367'], 2],
      ['Which planet is closest to the sun?', ['Venus', 'Mercury', 'Earth', 'Mars'], 1],
      ['How many continents are there?', ['5', '6', '7', '8'], 2],
      ['What colour do you get when you mix blue and yellow?', ['Green', 'Purple', 'Orange', 'Brown'], 0],
      ['What is the largest animal that lives on land?', ['Lion', 'Giraffe', 'African elephant', 'Hippo'], 2],
      ['How many letters are in the English alphabet?', ['24', '25', '26', '28'], 2],
      ['Which animal is called the king of the jungle?', ['Tiger', 'Lion', 'Elephant', 'Leopard'], 1],
      ['At what temperature does water boil at sea level?', ['90 C', '100 C', '110 C', '120 C'], 1],
      ['How many hours are in one day?', ['12', '20', '24', '48'], 2],
      ['Which gas do humans need to breathe to live?', ['Carbon dioxide', 'Nitrogen', 'Oxygen', 'Helium'], 2],
      ['Which is the fastest land animal?', ['Lion', 'Cheetah', 'Horse', 'Leopard'], 1],
      ['How many sides does a hexagon have?', ['5', '6', '7', '8'], 1],
      ['Which is the tallest animal in the world?', ['Elephant', 'Giraffe', 'Camel', 'Ostrich'], 1],
      ['Which is the biggest planet in our solar system?', ['Saturn', 'Jupiter', 'Neptune', 'Earth'], 1],
      ['How many colours are in a rainbow?', ['5', '6', '7', '8'], 2],
      ['What do bees make?', ['Milk', 'Honey', 'Silk', 'Sugar'], 1],
      ['What is 12 x 12?', ['124', '132', '144', '148'], 2],
      ['Which part of the body do you use to smell?', ['Ears', 'Nose', 'Tongue', 'Hands'], 1],
      ['Which of these is the hardest natural material?', ['Gold', 'Iron', 'Diamond', 'Quartz'], 2],
      ['Which organ pumps blood around the body?', ['Lungs', 'Heart', 'Liver', 'Kidney'], 1],
      ['How many legs does a spider have?', ['6', '8', '10', '12'], 1],
      ['Which animal gives us wool?', ['Cow', 'Sheep', 'Dog', 'Hen'], 1],
      ['What shape is a stop sign?', ['Circle', 'Hexagon', 'Octagon', 'Square'], 2],
      ['How many months of the year have 31 days?', ['6', '7', '8', '5'], 1],
      ['Which is the only mammal that can truly fly?', ['Bat', 'Flying squirrel', 'Penguin', 'Ostrich'], 0],
      ['Which is the largest animal in the ocean?', ['Shark', 'Blue whale', 'Octopus', 'Dolphin'], 1],
      ['What do we call a baby cat?', ['Puppy', 'Kitten', 'Cub', 'Calf'], 1],
      ['Which is the hottest planet in our solar system?', ['Mercury', 'Venus', 'Mars', 'Jupiter'], 1],
      ['How many zeros are in the number one thousand?', ['2', '3', '4', '5'], 1],
      ['Which fruit is said to keep the doctor away?', ['Banana', 'Apple', 'Orange', 'Mango'], 1]
    ] }
  ];

  var box = document.getElementById('quizCard');
  if (!box) return;
  var elProg = document.getElementById('quizProgress'), elTopic = document.getElementById('quizTopic'),
      elQ = document.getElementById('quizQuestion'), elOpts = document.getElementById('quizOptions'),
      elMsg = document.getElementById('quizMsg'), elBtn = document.getElementById('quizBtn'),
      elBack = document.getElementById('quizBack'), elHome = document.getElementById('quizHome');

  var day = Math.floor(Date.now() / 86400000);                 // same day number the server uses (UTC)
  var todays = TOPICS.map(function (t) { return { topic: t.name, item: t.q[day % t.q.length] }; });
  var key = 'dnc_quiz3_' + day, adKey = 'dnc_quiz3ad_' + day;
  var picks = [];                                              // answers chosen so far today
  try { var raw = JSON.parse(localStorage.getItem(key) || '[]'); if (Array.isArray(raw)) picks = raw.slice(0, 3); } catch (e) {}
  var adSeen = false;
  try { adSeen = localStorage.getItem(adKey) === '1'; } catch (e) {}
  var busy = false, mode = '';

  function score() { var n = 0; picks.forEach(function (p, i) { if (p === todays[i].item[2]) n++; }); return n; }
  function reward(n) { return n >= 3 ? 10 : n === 2 ? 5 : 0; }
  function save() { try { localStorage.setItem(key, JSON.stringify(picks)); } catch (e) {} }

  function render() {
    var done = picks.length >= 3;
    elOpts.innerHTML = ''; elBtn.style.display = 'none'; elBack.style.display = 'none'; mode = '';
    var who = window.dncQuizInfo ? window.dncQuizInfo() : { signedIn: false, claimedDay: -1 };
    if (!who.signedIn) {                                       // the quiz is for members only
      elProg.textContent = '3 questions a day';
      elTopic.textContent = '';
      elQ.textContent = 'Join free or log in to play today\'s quiz and win up to 10 pts.';
      elMsg.textContent = 'Get 2 right to win 5 pts, or all 3 to win 10 pts. One quiz a day.';
      elBtn.style.display = ''; elBtn.textContent = 'Join Free To Play'; mode = 'join';
      return;
    }
    if (!done && picks.length === 2 && !adSeen) {              // break after question 2
      elProg.textContent = 'Quick break';
      elTopic.textContent = '';
      elQ.textContent = 'Sponsor message';
      var ad = document.createElement('div');
      ad.className = 'ad'; ad.setAttribute('translate', 'no');
      ad.innerHTML = '<b>ADVERTISE HERE</b><br><small>Contact: support@dannachiearn.com</small>';
      elOpts.appendChild(ad);
      elMsg.textContent = 'Tap Continue when you are ready for question 3. If a page opens, press Back to return. Your answers are saved.';
      elBtn.style.display = ''; elBtn.textContent = 'Continue to question 3'; mode = 'continue';
      elBack.style.display = ''; elBack.textContent = 'Back';
      if (window.dncQuizAdBreak) { try { window.dncQuizAdBreak(elOpts); } catch (e) {} }
      return;
    }
    if (!done) {
      var i = picks.length, cur = todays[i];
      elProg.textContent = 'Question ' + (i + 1) + ' of 3';
      elTopic.textContent = cur.topic;
      elQ.textContent = cur.item[0];
      cur.item[1].forEach(function (text, k) {
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'btn pollbtn'; b.textContent = text; b.setAttribute('translate', 'no');
        b.addEventListener('click', function () { answer(k); });
        elOpts.appendChild(b);
      });
      elMsg.textContent = 'Get 2 right to win 5 pts, or all 3 to win 10 pts. One quiz a day.';
      if (i > 0) { elBack.style.display = ''; elBack.textContent = 'Back'; }
      return;
    }
    var n = score(), r = reward(n), info = who;
    elProg.textContent = 'Today\'s quiz is done';
    elTopic.textContent = '';
    elQ.textContent = 'You got ' + n + ' out of 3 right.';
    todays.forEach(function (t, i) {
      var p = document.createElement('p'); p.className = 'small'; p.style.margin = '4px 0'; p.setAttribute('translate', 'no');
      p.textContent = (picks[i] === t.item[2] ? '\u2705 ' : '\u274C ') + t.item[0] + ' ' + t.item[1][t.item[2]];
      elOpts.appendChild(p);
    });
    if (r === 0) elMsg.textContent = 'No points this time. Come back tomorrow for 3 new questions.';
    else if (info.claimedDay >= day) elMsg.textContent = 'You won +' + r + ' pts today. Come back tomorrow for 3 new questions.';
    else { elMsg.textContent = 'You won ' + r + ' pts! Tap the button to claim them.'; elBtn.style.display = ''; elBtn.textContent = 'Claim +' + r + ' pts'; mode = 'claim'; }
  }
  function answer(k) { picks.push(k); save(); render(); }

  elBack.addEventListener('click', function () {               // go back one step (only while the quiz is not finished)
    if (picks.length >= 3 || picks.length === 0) return;
    picks.pop(); save(); render();
  });
  elHome.addEventListener('click', function () { if (window.openDash) window.openDash('overview'); });
  elBtn.addEventListener('click', function () {
    if (busy) return;
    if (mode === 'continue') { adSeen = true; try { localStorage.setItem(adKey, '1'); } catch (e) {} render(); return; }
    if (mode === 'join') { if (window.openLogin) window.openLogin('signup'); return; }
    if (mode !== 'claim') return;
    busy = true;
    Promise.resolve(window.dncQuizClaim(day, reward(score()))).then(function () { busy = false; render(); }, function () { busy = false; render(); });
  });

  render();
  window.dncQuizRefresh = render;
  window.dncQuizDay = function () { return day; };
})();
