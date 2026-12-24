/* Dannachi Earn - full page translation (French, Hausa, Yoruba, Igbo).
   English is the source text. Every visible English phrase is looked up here,
   so any text that is not in the list simply stays in English.
   Row format: [English, French, Hausa, Yoruba, Igbo]
   Hausa, Yoruba and Igbo are written without special letters on purpose, so they show on every phone. */
(function () {
  'use strict';
  var LANGS = ['fr', 'ha', 'yo', 'ig'];

  var E = [
    ['Play Daily Quiz', 'Jouer au quiz du jour', 'Yi tambayoyin yau', 'Ṣe ìdánwò òní', 'Gwuo ajụjụ taa'],
    ['3 quick questions a day. Get 2 right to win 5 pts, or all 3 to win 10 pts.', '3 questions rapides par jour. 2 bonnes réponses = 5 pts, les 3 = 10 pts.', 'Tambayoyi 3 masu sauri a rana. Ka amsa 2 daidai don maki 5, ko duka 3 don maki 10.', 'Ìbéèrè mẹ́ta kíákíá lójoojúmọ́. 2 tọ́ = ojú ìwọ̀n 5, gbogbo 3 = 10.', 'Ajụjụ 3 ngwa ngwa kwa ụbọchị. 2 ziri ezi = akara 5, 3 niile = 10.'],
    ['← Back to Overview', '← Retour à l\'aperçu', '← Koma zuwa Bayani', '← Padà sí Àkópọ̀', '← Laghachi na Nchịkọta'],
    ['Back', 'Retour', 'Komawa', 'Padà', 'Laghachi'],
    ['Quick break', 'Petite pause', 'Ɗan hutu', 'Ìsinmi kékeré', 'Ezumike obere'],
    ['Sponsor message', 'Message du sponsor', 'Saƙon mai tallafi', 'Ìkéde onígbọ̀wọ́', 'Ozi onye na-akwado'],
    ['Continue to question 3', 'Continuer vers la question 3', 'Ci gaba zuwa tambaya ta 3', 'Tẹ̀síwájú sí ìbéèrè 3', 'Gaa n\'ihu na ajụjụ 3'],
    ['Tap Continue when you are ready for question 3. If a page opens, press Back to return. Your answers are saved.', 'Appuyez sur Continuer quand vous êtes prêt pour la question 3. Si une page s\'ouvre, appuyez sur Retour. Vos réponses sont enregistrées.', 'Danna Ci gaba idan kun shirya tambaya ta 3. Idan shafi ya buɗe, danna Komawa. An adana amsoshinku.', 'Tẹ Tẹ̀síwájú nígbà tí o bá ṣetán fún ìbéèrè 3. Bí ojú-ewé bá ṣí, tẹ Padà. A ti fi ìdáhùn rẹ pamọ́.', 'Pịa Gaa n\'ihu mgbe ị dị njikere maka ajụjụ 3. Ọ bụrụ na ibe meghere, pịa Laghachi. Echekwara azịza gị.'],
    ['3 questions a day', '3 questions par jour', 'Tambayoyi 3 a rana', 'Ìbéèrè mẹ́ta lójoojúmọ́', 'Ajụjụ 3 kwa ụbọchị'],
    ['Join free or log in to play today\'s quiz and win up to 10 pts.', 'Inscrivez-vous gratuitement ou connectez-vous pour jouer au quiz du jour et gagner jusqu\'à 10 pts.', 'Shiga kyauta ko ku shiga don yin tambayoyin yau ku ci har maki 10.', 'Darapọ̀ lọ́fẹ̀ẹ́ tàbí wọlé láti ṣe ìdánwò òní kí o sì gba tó ojú ìwọ̀n 10.', 'Sonye n\'efu ma ọ bụ banye ka ị zaa ajụjụ taa ma nweta ruo akara 10.'],
    ['Join Free To Play', 'Rejoignez gratuitement pour jouer', 'Shiga kyauta don yin wasa', 'Darapọ̀ lọ́fẹ̀ẹ́ láti ṣeré', 'Sonye n\'efu ka ị gwa egwuregwu'],
    ['Get 2 right to win 5 pts, or all 3 to win 10 pts. One quiz a day.', 'Trouvez 2 bonnes réponses pour gagner 5 pts, ou les 3 pour gagner 10 pts. Un quiz par jour.', 'Ka amsa 2 daidai don samun maki 5, ko duka 3 don maki 10. Tambaya ɗaya a rana.', 'Dá 2 lóhùn dáadáa láti gba ojú ìwọ̀n 5, tàbí gbogbo 3 láti gba 10. Ìdánwò kan lójoojúmọ́.', 'Zaa 2 n\'ụzọ ziri ezi iji nweta akara 5, ma ọ bụ 3 niile iji nweta 10. Ajụjụ otu ụbọchị.'],
    ['Today\'s quiz is done', 'Le quiz du jour est terminé', 'An gama tambayoyin yau', 'Ìdánwò òní ti parí', 'Ajụjụ taa agwụla'],
    ['No points this time. Come back tomorrow for 3 new questions.', 'Pas de points cette fois. Revenez demain pour 3 nouvelles questions.', 'Babu maki a wannan karon. Ku dawo gobe don sabbin tambayoyi 3.', 'Kò sí ojú ìwọ̀n lọ́tẹ̀ yìí. Padà wá lọ́la fún ìbéèrè tuntun mẹ́ta.', 'Enweghị akara oge a. Laghachi echi maka ajụjụ ọhụrụ 3.'],
    ['Join Free To Claim', 'Rejoignez gratuitement pour réclamer', 'Shiga kyauta don karɓa', 'Darapọ̀ lọ́fẹ̀ẹ́ láti gbà á', 'Sonye n\'efu ka ịnweta ya'],
    ['Daily Quiz', 'Quiz du jour', 'Tambayar yau da kullum', 'Ìbéèrè ojoojúmọ́', 'Ajụjụ kwa ụbọchị'],
    ['Today\'s topic:', 'Thème du jour :', 'Taken yau:', 'Àkòrí òní:', 'Isiokwu taa:'],
    ['Just for fun - no points. One new question every day.', 'Juste pour le plaisir - pas de points. Une nouvelle question chaque jour.', 'Don nishadi kawai - babu maki. Sabuwar tambaya kowace rana.', 'Fún ìgbádùn nìkan - kò sí ojú ìwọ̀n. Ìbéèrè tuntun lójoojúmọ́.', 'Maka ọ̀ṅụ naanị - enweghị isi ahịa. Ajụjụ ọhụrụ kwa ụbọchị.'],
    ['Correct! Well done. Come back tomorrow for a new question.', 'Correct ! Bravo. Revenez demain pour une nouvelle question.', 'Daidai! Aikin kirki. Ku dawo gobe don sabuwar tambaya.', 'Ó tọ́! O ṣeun. Padà wá lọ́la fún ìbéèrè tuntun.', 'Ọ ziri ezi! Ọ dị mma. Laghachi echi maka ajụjụ ọhụrụ.'],
    ['Not quite. The right answer is in green. Come back tomorrow for a new question.', 'Pas tout à fait. La bonne réponse est en vert. Revenez demain pour une nouvelle question.', 'Ba daidai ba. Amsar da ta dace tana kore. Ku dawo gobe don sabuwar tambaya.', 'Kò tọ́. Ìdáhùn tó tọ́ wà ní àwọ̀ ewé. Padà wá lọ́la fún ìbéèrè tuntun.', 'Ọ bụghị. Azịza ziri ezi bụ akwụkwọ ndụ. Laghachi echi maka ajụjụ ọhụrụ.'],
    // ---------- header, drawer, general ----------
    ['Open menu', 'Ouvrir le menu', 'Bude menu', 'Si menu', 'Mepee menu'],
    ['Close menu', 'Fermer le menu', 'Rufe menu', 'Ti menu', 'Mechie menu'],
    ['Close', 'Fermer', 'Rufe', 'Ti', 'Mechie'],
    ['Earn Worldwide', 'Gagnez partout dans le monde', 'Samu kudi a ko ina a duniya', 'Jere nibikibi ni agbaye', 'Nweta ego ebe obula n uwa'],
    ['Toggle dark mode', 'Basculer le mode sombre', 'Canza yanayin duhu', 'Yipada si ipo okunkun', 'Gbanwee ọnọdụ ọchịchịrị'],
    ['Join Free', 'Rejoindre gratuitement', 'Shiga kyauta', 'Darapo ni ofe', 'Sonye n efu'],
    ['Login', 'Connexion', 'Shiga', 'Wole', 'Banye'],
    ['Guest', 'Invité', 'Bako', 'Alejo', 'Obia'],
    ['Guest User', 'Utilisateur invité', 'Bako', 'Alejo', 'Onye obia'],
    ['Work. Earn. Grow.', 'Travaillez. Gagnez. Progressez.', 'Yi aiki. Samu. Girma.', 'Sise. Jere. Dagba.', 'Rụọ ọrụ. Nweta. Too.'],
    ['Welcome back', 'Bon retour', 'Barka da dawowa', 'Kaabo pada', 'Nnoo ọzọ'],
    ['Join free to get started', 'Rejoignez gratuitement pour commencer', 'Shiga kyauta don farawa', 'Darapo ni ofe lati bere', 'Sonye n efu iji bido'],
    ['MENU', 'MENU', 'MENU', 'MENU', 'MENU'],
    ['Menu', 'Menu', 'Menu', 'Menu', 'Menu'],
    ['Home', 'Accueil', 'Gida', 'Ile', 'Ulo'],
    ['Overview', 'Aperçu', 'Bayani gaba daya', 'Akopo', 'Nchikota'],
    ['Profile', 'Profil', 'Bayanin ka', 'Profaili', 'Profaili'],
    ['Cashout', 'Retrait', 'Cire kudi', 'Gbigba owo', 'Iwepụ ego'],
    ['Login Option', 'Options de connexion', 'Zabin shiga', 'Aṣayan iwole', 'Nhọrọ ịbanye'],
    ['Add PIN', 'Ajouter un code PIN', 'Saka PIN', 'Fi PIN kun', 'Tinye PIN'],
    ['Old Password', 'Ancien mot de passe', 'Tsohuwar kalmar sirri', 'Ọrọigbaniwọle atijọ', 'Okwuntughe ochie'],
    ['Email Verification', 'Vérification de l\'e-mail', 'Tabbatar da imel', 'Ifidimule imeeli', 'Nkwenye email'],
    ['Pending', 'En attente', 'Ana jira', 'Nduro', 'Na-eche'],
    ['Verified', 'Vérifié', 'An tabbatar', 'A ti jerisi', 'Ekwenyela'],
    ['Login first', 'Connectez-vous d\'abord', 'Fara shiga tukuna', 'Wole na akoko', 'Banye mbụ'],
    ['↪ Logout', '↪ Déconnexion', '↪ Fita', '↪ Jade', '↪ Pụọ'],
    ['Join Free / Login', 'Rejoindre gratuitement / Connexion', 'Shiga kyauta / Shiga', 'Darapo ni ofe / Wole', 'Sonye n efu / Banye'],
    ['Got it', 'Compris', 'Na gane', 'Mo ti gba', 'Aghọtara m'],
    ['Help', 'Aide', 'Taimako', 'Iranlowo', 'Enyemaka'],
    ['Contact', 'Contact', 'Tuntuba', 'Kan si wa', 'Kpọtụrụ anyị'],
    ['Earn', 'Gagnez', 'Samu', 'Jere', 'Nweta'],

    // ---------- welcome guide ----------
    ['Here is everything you need to know:', 'Voici tout ce qu\'il faut savoir :', 'Ga duk abin da kuke bukatar sani:', 'Eyi ni gbogbo ohun ti o nilo lati mo:', 'Lee ihe niile ịchọrọ ịma:'],
    ['Points:', 'Points :', 'Maki:', 'Ami:', 'Akara:'],
    ['you collect points, and 7,000 pts = $1. Your balance shows in your own currency.', 'vous collectez des points, et 7 000 pts = 1 $. Votre solde s\'affiche dans votre monnaie.', 'kuna tara maki, kuma maki 7,000 = $1. Ana nuna ma\'aunin ku da kudin ku.', 'o n ko ami jo, ami 7,000 si je $1. Iye re yoo han ni owo orile-ede re.', 'ị na-achikọta akara, akara 7,000 bụ $1. A na-egosi ego gị n ego obodo gị.'],
    ['Daily bonus:', 'Bonus quotidien :', 'Kyautar yau da kullum:', 'Ebun ojoojumo:', 'Onyinye kwa ụbọchị:'],
    ['claim +10 pts once every day.', 'réclamez +10 pts une fois par jour.', 'karbi +10 maki sau daya kowace rana.', 'gba +10 ami lekan lojoojumo.', 'nara +10 akara otu ugboro kwa ụbọchị.'],
    ['Profile:', 'Profil :', 'Bayanin ka:', 'Profaili:', 'Profaili:'],
    ['fill it in once for +20 pts, so surveys can match you.', 'remplissez-le une fois pour +20 pts, afin que les sondages vous correspondent.', 'cika shi sau daya don +20 maki, domin bincike ya dace da kai.', 'kun un lekan fun +20 ami, ki awon iwadii le baa mu e.', 'dejupụta ya otu ugboro maka +20 akara, ka nchọpụta kwekọọ gị.'],
    ['Surveys:', 'Sondages :', 'Bincike:', 'Iwadii:', 'Nchọpụta:'],
    ['our partners are coming soon. Your profile and points will be ready.', 'nos partenaires arrivent bientôt. Votre profil et vos points seront prêts.', 'abokan huldar mu suna zuwa nan ba da jimawa ba. Bayanin ka da maki zasu kasance a shirye.', 'awon alabaṣepo wa n bo laipe. Profaili ati ami re yoo ti setan.', 'ndị mmekọ anyị na-abịa n oge adịghị anya. Profaili na akara gị ga-adị njikere.'],
    ['Referrals:', 'Parrainages :', 'Gayyata:', 'Referral:', 'Referral:'],
    ['share your link. You earn 50 pts when a friend joins and finishes a survey (when surveys are live).', 'partagez votre lien. Vous gagnez 50 pts quand un ami s\'inscrit et termine un sondage (quand les sondages seront actifs).', 'raba hanyar ka. Zaka samu maki 50 idan aboki ya shiga ya kammala bincike (idan bincike ya fara).', 'pin ọna asopọ re. O gba ami 50 nigba ti ore ba darapo ti o si pari iwadii (nigba ti iwadii ba bere).', 'kerịta njikọ gị. Ị ga-enweta akara 50 mgbe enyi sonyere ma mechaa nchọpụta (mgbe nchọpụta malitere).'],
    ['Cashout:', 'Retrait :', 'Cire kudi:', 'Gbigba owo:', 'Iwepụ ego:'],
    ['minimum $2. Add your payout details now. Payouts open soon.', 'minimum 2 $. Ajoutez vos informations de paiement dès maintenant. Les paiements ouvriront bientôt.', 'mafi karanci $2. Saka bayanan biyan ka yanzu. Biyan kudi zai bude nan ba da jimawa ba.', 'o kere ju $2. Fi alaye isanwo re kun bayii. Isanwo yoo si laipe.', 'opekata $2. Tinye nkọwa ịkwụ ụgwọ gị ugbu a. Ịkwụ ụgwọ ga-emeghe n oge adịghị anya.'],
    ['Menu:', 'Menu :', 'Menu:', 'Menu:', 'Menu:'],
    ['tap ☰ at the top left for your dashboard, PIN lock, password and email verification.', 'touchez ☰ en haut à gauche pour votre tableau de bord, le verrou PIN, le mot de passe et la vérification de l\'e-mail.', 'danna ☰ a sama hagu don dashbod, makullin PIN, kalmar sirri da tabbatar da imel.', 'te ☰ ni oke osi fun dashboodu, titiipa PIN, ọrọigbaniwọle ati ifidiimeeli mule.', 'pịa ☰ n elu aka ekpe maka dashboard, mkpọchi PIN, okwuntughe na nkwenye email.'],
    ['Get started', 'Pour commencer', 'Fara anan', 'Bere nibi', 'Bido ebe a'],

    // ---------- home page ----------
    ['Early access - survey partners coming soon', 'Accès anticipé - partenaires de sondages bientôt disponibles', 'Samun farko - abokan bincike suna zuwa nan ba da jimawa ba', 'Wiwole ni kutukutu - awon alabaṣepo iwadii n bo laipe', 'Nnweta mbụ - ndị mmekọ nchọpụta na-abịa n oge adịghị anya'],
    ['Share your opinion and get rewarded. Nigeria, Ghana, Kenya, USA, UK, India or anywhere - join free and be ready when surveys go live.', 'Partagez votre opinion et soyez récompensé. Nigeria, Ghana, Kenya, États-Unis, Royaume-Uni, Inde ou ailleurs - inscrivez-vous gratuitement et soyez prêt dès que les sondages seront en ligne.', 'Bayyana ra\'ayin ka a samu lada. Najeriya, Ghana, Kenya, Amurka, Birtaniya, Indiya ko ko ina - shiga kyauta ka kasance a shirye idan bincike ya fara.', 'Sọ ero re ki o si gba ere. Naijiria, Ghana, Kenya, Amerika, Britain, India tabi nibikibi - darapo ni ofe ki o si mura nigba ti iwadii ba bere.', 'Kọwaa echiche gị nweta ugwo. Naijiria, Ghana, Kenya, America, UK, India ma ọ bụ ebe ọbụla - sonye n efu ma dị njikere mgbe nchọpụta malitere.'],
    ['Start Earning Now', 'Commencer à gagner', 'Fara samun kudi yanzu', 'Bere si i jere bayii', 'Bido ịnweta ugbu a'],
    ['🎁 Daily Bonus +10 pts', '🎁 Bonus quotidien +10 pts', '🎁 Kyautar yau da kullum +10 maki', '🎁 Ebun ojoojumo +10 ami', '🎁 Onyinye kwa ụbọchị +10 akara'],
    ['Free to join - Worldwide - Early access', 'Inscription gratuite - Dans le monde entier - Accès anticipé', 'Shiga kyauta - A duniya baki daya - Samun farko', 'Ofe lati darapo - Jakejado agbaye - Wiwole ni kutukutu', 'Ọ bụ n efu isonye - N uwa niile - Nnweta mbụ'],
    ['Your Dashboard', 'Votre tableau de bord', 'Dashbod din ka', 'Dashboodu re', 'Dashboard gị'],
    ['Points Balance', 'Solde de points', 'Ma\'aunin maki', 'Iye ami', 'Ọnụọgụ akara'],
    ['Surveys Done:', 'Sondages terminés :', 'Binciken da aka kammala:', 'Iwadii ti a pari:', 'Nchọpụta emechara:'],
    ['Total Earned:', 'Total gagné :', 'Jimillar da aka samu:', 'Apapo ti o jere:', 'Ngụkọta enwetara:'],
    ['Join free to get your referral code.', 'Rejoignez gratuitement pour obtenir votre code de parrainage.', 'Shiga kyauta don samun lambar gayyata.', 'Darapo ni ofe lati gba koodu referral re.', 'Sonye n efu iji nweta koodu referral gị.'],
    ['Copy Referral Link', 'Copier le lien de parrainage', 'Kwafi hanyar gayyata', 'Daakọ ọna asopọ referral', 'Detuo njikọ referral'],
    ['Go To Dashboard', 'Aller au tableau de bord', 'Je zuwa dashbod', 'Lọ si dashboodu', 'Gaa na dashboard'],
    ['ADVERTISE HERE', 'FAITES VOTRE PUBLICITÉ ICI', 'YI TALLA A NAN', 'POLONGO NIBI', 'KWADO ASỊ ỌZỌ N OGE A'],
    ['Contact: support@dannachiearn.com', 'Contact : support@dannachiearn.com', 'Tuntuba: support@dannachiearn.com', 'Kan si: support@dannachiearn.com', 'Kpọtụrụ: support@dannachiearn.com'],
    ['More Survey Partners', 'Plus de partenaires de sondages', 'Karin abokan bincike', 'Awon alabaṣepo iwadii diẹ sii', 'Ndị mmekọ nchọpụta ọzọ'],
    ['Coming soon', 'Bientôt disponible', 'Nan ba da jimawa ba', 'N bo laipe', 'Na-abịa n oge adịghị anya'],
    ['We are working to add more global survey partners. Join free and we will announce when they go live.', 'Nous travaillons à ajouter d\'autres partenaires de sondages internationaux. Inscrivez-vous gratuitement et nous annoncerons leur lancement.', 'Muna aiki don kara abokan bincike na duniya. Shiga kyauta kuma zamu sanar idan sun fara.', 'A n sise lati fi awon alabaṣepo iwadii agbaye kun. Darapo ni ofe, a o si kede nigba ti won ba bere.', 'Anyị na-arụ ọrụ itinye ndị mmekọ nchọpụta ụwa ọzọ. Sonye n efu anyị ga-ekwupụta mgbe ha malitere.'],
    ['Short Surveys', 'Sondages courts', 'Gajerun bincike', 'Awon iwadii kukuru', 'Nchọpụta mkpirikpi'],
    ['Quick surveys on music, football, games and tech.', 'Sondages rapides sur la musique, le football, les jeux et la technologie.', 'Gajerun bincike akan kida, kwallon kafa, wasanni da fasaha.', 'Awon iwadii kiakia lori orin, boolu afesegba, ere ati imo ero.', 'Nchọpụta ngwa ngwa gbasara egwu, bọọlụ, egwuregwu na teknụzụ.'],
    ['Premium Surveys', 'Sondages premium', 'Bincike mai tsada', 'Awon iwadii to san ju', 'Nchọpụta ụgwọ ka elu'],
    ['Higher-paying surveys for USA, UK and Europe.', 'Sondages mieux rémunérés pour les États-Unis, le Royaume-Uni et l\'Europe.', 'Bincike mai biyan kudi mai yawa na Amurka, Birtaniya da Turai.', 'Awon iwadii ti o san ju fun Amerika, Britain ati Europe.', 'Nchọpụta ụgwọ ka elu maka America, UK na Europe.'],
    ['Quick Polls', 'Sondages éclair', 'Gajerun zabe', 'Awon ibo kiakia', 'Votu ngwa ngwa'],
    ['Polls of 1-3 minutes.', 'Sondages de 1 à 3 minutes.', 'Zabe na minti 1-3.', 'Awon ibo iseju 1-3.', 'Votu nke nkeji 1-3.'],
    ['Referral - Earn More', 'Parrainage - Gagnez plus', 'Gayyata - Samu karin kudi', 'Referral - Jere diẹ sii', 'Referral - Nweta ọzọ'],
    ['Share your link. When a friend joins and completes 1 survey you get 50 pts (starts when surveys go live).', 'Partagez votre lien. Quand un ami s\'inscrit et termine 1 sondage, vous gagnez 50 pts (dès que les sondages seront en ligne).', 'Raba hanyar ka. Idan aboki ya shiga ya kammala bincike 1 zaka samu maki 50 (zai fara idan bincike ya fara).', 'Pin ọna asopọ re. Nigba ti ore kan ba darapo ti o pari iwadii 1, o gba ami 50 (yoo bere nigba ti iwadii ba bere).', 'Kerịta njikọ gị. Mgbe enyi sonyere mechaa nchọpụta 1 ị ga-enweta akara 50 (ga-amalite mgbe nchọpụta malitere).'],
    ['Copy My Referral Link', 'Copier mon lien de parrainage', 'Kwafi hanyar gayyata ta', 'Daakọ ọna asopọ referral mi', 'Detuo njikọ referral m'],
    ['3 Steps To Get Paid', '3 étapes pour être payé', 'Matakai 3 don a biya ka', 'Awon igbese 3 lati gba owo', 'Usoro 3 iji nweta ụgwọ'],
    ['1. Join Free', '1. Rejoignez gratuitement', '1. Shiga kyauta', '1. Darapo ni ofe', '1. Sonye n efu'],
    ['2. Take surveys (when live)', '2. Répondez aux sondages (quand ils seront actifs)', '2. Yi bincike (idan ya fara)', '2. Se iwadii (nigba ti o ba bere)', '2. Mee nchọpụta (mgbe malitere)'],
    ['3. Get paid', '3. Soyez payé', '3. A biya ka', '3. Gba owo', '3. Nweta ụgwọ'],
    ['Payouts: Nigeria - Bank Transfer, Airtime, Crypto (USDT). Other countries - Crypto (USDT).', 'Paiements : Nigeria - Virement bancaire, Crédit téléphonique, Crypto (USDT). Autres pays - Crypto (USDT).', 'Biyan kudi: Najeriya - Aika banki, Katin waya, Crypto (USDT). Sauran kasashe - Crypto (USDT).', 'Isanwo: Naijiria - Gbigbe banki, Airtime, Crypto (USDT). Awon orile-ede miiran - Crypto (USDT).', 'Ịkwụ ụgwọ: Naijiria - Nnyefe ụlọ akụ, Airtime, Crypto (USDT). Mba ndị ọzọ - Crypto (USDT).'],
    ['Join Free Now', 'Rejoindre gratuitement maintenant', 'Shiga kyauta yanzu', 'Darapo ni ofe bayii', 'Sonye n efu ugbu a'],
    ['Nigeria', 'Nigeria', 'Najeriya', 'Naijiria', 'Naijiria'],
    ['Ghana', 'Ghana', 'Ghana', 'Ghana', 'Ghana'],
    ['Kenya', 'Kenya', 'Kenya', 'Kenya', 'Kenya'],
    ['South Africa', 'Afrique du Sud', 'Afirka ta Kudu', 'South Afrika', 'South Afrika'],
    ['USA', 'États-Unis', 'Amurka', 'Amerika', 'America'],
    ['United Kingdom', 'Royaume-Uni', 'Birtaniya', 'Britain', 'United Kingdom'],
    ['Canada', 'Canada', 'Kanada', 'Kanada', 'Canada'],
    ['India', 'Inde', 'Indiya', 'India', 'India'],
    ['Philippines', 'Philippines', 'Filipin', 'Philippines', 'Philippines'],
    ['Brazil', 'Brésil', 'Brazil', 'Brazil', 'Brazil'],
    ['Germany', 'Allemagne', 'Jamus', 'Jamani', 'Germany'],
    ['France', 'France', 'Faransa', 'Faranse', 'France'],
    ['Spain', 'Espagne', 'Sipaniya', 'Spain', 'Spain'],
    ['Referral Code (Optional)', 'Code de parrainage (facultatif)', 'Lambar gayyata (na zabi)', 'Koodu referral (aṣayan)', 'Koodu referral (nhọrọ)'],

    // ---------- login popup ----------
    ['Log In', 'Se connecter', 'Shiga', 'Wole', 'Banye'],
    ['Sign Up', 'S\'inscrire', 'Yi rajista', 'Forukosile', 'Debanye aha'],
    ['Welcome Back', 'Bon retour', 'Barka da dawowa', 'Kaabo pada', 'Nnoo ọzọ'],
    ['Log in to keep earning.', 'Connectez-vous pour continuer à gagner.', 'Shiga don ci gaba da samun kudi.', 'Wole lati tesiwaju ninu jijere.', 'Banye ka ị nọgide na-enweta.'],
    ['Join Dannachi Earn', 'Rejoignez Dannachi Earn', 'Shiga Dannachi Earn', 'Darapo mo Dannachi Earn', 'Sonye na Dannachi Earn'],
    ['Create your free account to start collecting points.', 'Créez votre compte gratuit pour commencer à collecter des points.', 'Kirkiri asusun ka kyauta don fara tara maki.', 'Se akọọlẹ ofe re lati bere si ni ko ami jo.', 'Mepụta akaụntụ gị n efu ka ịmalite ichikọta akara.'],
    ['Create Free Account', 'Créer un compte gratuit', 'Kirkiri asusun kyauta', 'Se akọọlẹ ofe', 'Mepụta akaụntụ n efu'],
    ['One last step', 'Une dernière étape', 'Mataki na karshe', 'Igbese ikẹhin', 'Otu nzọụkwụ ikpeazụ'],
    ['Tell us your age and country to finish.', 'Indiquez votre âge et votre pays pour terminer.', 'Fada mana shekarun ka da kasar ka don gamawa.', 'So ọjọ ori ati orile-ede re fun wa lati pari.', 'Gwa anyị afọ gị na obodo gị ka ị mechaa.'],
    ['Finish', 'Terminer', 'Kammala', 'Pari', 'Mechaa'],
    ['Full Name *', 'Nom complet *', 'Cikakken suna *', 'Oruko kikun *', 'Aha zuru ezu *'],
    ['Email Address *', 'Adresse e-mail *', 'Adireshin imel *', 'Adiresi imeeli *', 'Adreesị email *'],
    ['Password *', 'Mot de passe *', 'Kalmar sirri *', 'Ọrọigbaniwọle *', 'Okwuntughe *'],
    ['Create a strong password *', 'Créez un mot de passe fort *', 'Kirkiri kalmar sirri mai karfi *', 'Se ọrọigbaniwọle to lagbara *', 'Mepụta okwuntughe siri ike *'],
    ['Age *', 'Âge *', 'Shekaru *', 'Ọjọ ori *', 'Afọ *'],
    ['I agree to the', 'J\'accepte les', 'Na amince da', 'Mo gba si', 'Ekwenyere m na'],
    ['Terms', 'Conditions', 'Sharuddan', 'Awon ofin', 'Usoro'],
    ['and', 'et la', 'da', 'ati', 'na'],
    ['Privacy Policy', 'Politique de confidentialité', 'Manufar Sirri', 'Ilana Asiri', 'Iwu Nzuzo'],
    ['Forgot password?', 'Mot de passe oublié ?', 'Ka manta kalmar sirri?', 'Gbagbe ọrọigbaniwọle?', 'Chefuola okwuntughe?'],
    ['G Continue with Google', 'G Continuer avec Google', 'G Ci gaba da Google', 'G Tesiwaju pelu Google', 'G Gaa n ihu na Google'],
    ['New Google users are asked for their age and country after signing in.', 'Les nouveaux utilisateurs Google doivent indiquer leur âge et leur pays après la connexion.', 'Ana tambayar sabbin masu amfani da Google shekarunsu da kasarsu bayan shiga.', 'A o beere ọjọ ori ati orile-ede awon olumulo Google tuntun leyin ti won ba wole.', 'A ga-ajụ ndị ọhụrụ na-eji Google afọ na obodo ha mgbe ha banyechara.'],
    ['← Back to Home', '← Retour à l\'accueil', '← Koma gida', '← Pada si ile', '← Laghachi n ulo'],
    ['Questions? Email', 'Des questions ? Écrivez à', 'Tambayoyi? Aika imel zuwa', 'Awon ibeere? Fi imeeli ranse si', 'Ajụjụ? Zipu email na'],

    // ---------- start guide card ----------
    ['Complete your profile', 'Complétez votre profil', 'Cika bayanin ka', 'Pari profaili re', 'Mezue profaili gị'],
    ['Earn +20 pts and match better surveys', 'Gagnez +20 pts et recevez de meilleurs sondages', 'Samu +20 maki ka sami bincike mafi dacewa', 'Jere +20 ami ki o si gba awon iwadii to dara ju', 'Nweta +20 akara ma nweta nchọpụta kwesịrị ekwesị'],
    ['Claim today\'s daily bonus', 'Réclamez le bonus quotidien d\'aujourd\'hui', 'Karbi kyautar yau', 'Gba ebun ojoojumo oni', 'Nara onyinye taa'],
    ['+10 pts every day', '+10 pts chaque jour', '+10 maki kowace rana', '+10 ami lojoojumo', '+10 akara kwa ụbọchị'],
    ['Verify your email', 'Vérifiez votre e-mail', 'Tabbatar da imel din ka', 'Jerisi imeeli re', 'Kwenye email gị'],
    ['Keeps your account safe', 'Protège votre compte', 'Yana kare asusun ka', 'O n dabobo akọọlẹ re', 'Na-echekwa akaụntụ gị'],
    ['Add your payout details', 'Ajoutez vos informations de paiement', 'Saka bayanan biyan ka', 'Fi alaye isanwo re kun', 'Tinye nkọwa ịkwụ ụgwọ gị'],
    ['So you are ready when payouts open', 'Pour être prêt à l\'ouverture des paiements', 'Domin ka kasance a shirye idan biyan kudi ya bude', 'Ki o le setan nigba ti isanwo ba si', 'Ka ị dị njikere mgbe ịkwụ ụgwọ meghere'],
    ['Set a PIN lock (optional)', 'Définir un verrou PIN (facultatif)', 'Saka makullin PIN (na zabi)', 'Ṣeto titiipa PIN (aṣayan)', 'Tọọ mkpọchi PIN (nhọrọ)'],
    ['Locks the site on this device', 'Verrouille le site sur cet appareil', 'Yana kulle shafin a wannan na\'ura', 'O n ti oju opo wẹẹbu lori ẹrọ yii', 'Na-akpọchi saịtị na ngwaọrụ a'],
    ['Share your referral link', 'Partagez votre lien de parrainage', 'Raba hanyar gayyata ta ka', 'Pin ọna asopọ referral re', 'Kerịta njikọ referral gị'],
    ['Earn 50 pts per friend when surveys go live', 'Gagnez 50 pts par ami quand les sondages seront actifs', 'Samu maki 50 ga kowane aboki idan bincike ya fara', 'Jere ami 50 fun ore kookan nigba ti iwadii ba bere', 'Nweta akara 50 maka enyi ọbụla mgbe nchọpụta malitere'],
    ['Do it', 'Faites-le', 'Yi shi', 'Se e', 'Mee ya'],

    // ---------- dashboard ----------
    ['My Dashboard', 'Mon tableau de bord', 'Dashbod dina', 'Dashboodu mi', 'Dashboard m'],
    ['This is your private dashboard. Only you can see this.', 'Ceci est votre tableau de bord privé. Vous seul pouvez le voir.', 'Wannan dashbod dinka ne na sirri. Kai kadai ke iya gani.', 'Eyi ni dashboodu aladani re. Iwo nikan ni o le ri i.', 'Nke a bụ dashboard nzuzo gị. Naanị gị nwere ike ịhụ ya.'],
    ['Points', 'Points', 'Maki', 'Ami', 'Akara'],
    ['Balance', 'Solde', 'Ma\'auni', 'Iye', 'Ọnụọgụ'],
    ['Claim Daily Bonus +10 pts', 'Réclamer le bonus quotidien +10 pts', 'Karbi kyautar yau da kullum +10 maki', 'Gba ebun ojoojumo +10 ami', 'Nara onyinye kwa ụbọchị +10 akara'],
    ['Join free or log in to claim your daily bonus.', 'Inscrivez-vous ou connectez-vous pour réclamer votre bonus quotidien.', 'Shiga kyauta ko ka shiga don karbar kyautar yau da kullum.', 'Darapo ni ofe tabi wole lati gba ebun ojoojumo re.', 'Sonye n efu ma ọ bụ banye iji nara onyinye kwa ụbọchị gị.'],
    ['You already claimed today. Come back tomorrow!', 'Vous avez déjà réclamé aujourd\'hui. Revenez demain !', 'Ka riga ka karba yau. Ka dawo gobe!', 'O ti gba loni. Pada wa ola!', 'Anarala gị taa. Laghachi echi!'],
    ['You already claimed your bonus today. Come back tomorrow!', 'Vous avez déjà réclamé votre bonus aujourd\'hui. Revenez demain !', 'Ka riga ka karbi kyautar ka yau. Ka dawo gobe!', 'O ti gba ebun re loni. Pada wa ola!', 'Anarala gị onyinye taa. Laghachi echi!'],
    ['Join free first to get your referral link.', 'Inscrivez-vous d\'abord pour obtenir votre lien de parrainage.', 'Fara shiga kyauta don samun hanyar gayyata.', 'Darapo ni ofe na akoko lati gba ọna asopọ referral re.', 'Buru ụzọ sonye n efu iji nweta njikọ referral gị.'],
    ['Join free first.', 'Inscrivez-vous d\'abord.', 'Fara shiga kyauta.', 'Darapo ni ofe na akoko.', 'Buru ụzọ sonye n efu.'],
    ['Copy your referral link:', 'Copiez votre lien de parrainage :', 'Kwafi hanyar gayyata ta ka:', 'Daakọ ọna asopọ referral re:', 'Detuo njikọ referral gị:'],
    ['🗳️ Weekly Poll', '🗳️ Sondage de la semaine', '🗳️ Zaben mako', '🗳️ Ibo osẹ', '🗳️ Votu izu'],
    ['Thanks for answering this poll. A new one comes soon!', 'Merci d\'avoir répondu à ce sondage. Un nouveau arrive bientôt !', 'Na gode da amsa wannan zabe. Sabo yana zuwa nan ba da jimawa ba!', 'O seun fun didahun ibo yii. Omiran n bo laipe!', 'Daalụ maka ịza votu a. Nke ọhụrụ na-abịa n oge adịghị anya!'],
    ['Could not send your answer. The poll may have closed. Please try again later.', 'Impossible d\'envoyer votre réponse. Le sondage est peut-être fermé. Réessayez plus tard.', 'Ba a iya aika amsar ka ba. Wataƙila zaben ya rufe. Ka sake gwadawa nan gaba.', 'A ko le fi esi re ranse. Ibo naa le ti ti. Jowo tun gbiyanju nigba diẹ.', 'Enweghị ike izipu azịza gị. Votu a nwere ike ịmechiri. Biko nwaa ọzọ ma emechaa.'],
    ['💳 Cashout - Payment Method', '💳 Retrait - Mode de paiement', '💳 Cire kudi - Hanyar biya', '💳 Gbigba owo - Ọna isanwo', '💳 Iwepụ ego - Ụzọ ịkwụ ụgwọ'],
    ['Choose how you want to be paid. Withdrawal requests are checked by our team and paid manually. Your email must be verified.', 'Choisissez comment être payé. Les demandes de retrait sont vérifiées par notre équipe et payées manuellement. Votre e-mail doit être vérifié.', 'Zabi yadda kake so a biya ka. Tawagar mu na duba bukatun cire kudi kuma ana biya da hannu. Dole imel din ka ya zama an tabbatar.', 'Yan bi o se fe ki a san owo fun e. Egbe wa n ṣayẹwo awon ibeere gbigba owo, a si n san an pelu owo. Imeeli re gbodo jẹ jijerisi.', 'Họrọ ka e si kwụọ gị ụgwọ. Otu anyị na-enyocha arịrịọ iwepụ ego ma kwụọ aka. Email gị aghaghị ịbụ nke ekwenyere.'],
    ['Bank Transfer', 'Virement bancaire', 'Aika banki', 'Gbigbe banki', 'Nnyefe ụlọ akụ'],
    ['Airtime', 'Crédit téléphonique', 'Katin waya', 'Airtime', 'Airtime'],
    ['Crypto', 'Crypto', 'Crypto', 'Crypto', 'Crypto'],
    ['Payout account', 'Compte de paiement', 'Asusun biyan kudi', 'Akọọlẹ isanwo', 'Akaụntụ ịkwụ ụgwọ'],
    ['Select your bank', 'Sélectionnez votre banque', 'Zabi bankin ka', 'Yan banki re', 'Họrọ ụlọ akụ gị'],
    ['Select Your Bank', 'Sélectionnez votre banque', 'Zabi bankin ka', 'Yan banki re', 'Họrọ ụlọ akụ gị'],
    ['Select network', 'Sélectionnez le réseau', 'Zabi hanyar sadarwa', 'Yan nẹtiwọki', 'Họrọ netwọk'],
    ['Other Bank', 'Autre banque', 'Wani banki', 'Banki miiran', 'Ụlọ akụ ọzọ'],
    ['Account number (10 digits)', 'Numéro de compte (10 chiffres)', 'Lambar asusu (lamba 10)', 'Nomba akọọlẹ (nomba 10)', 'Nọmba akaụntụ (ọnụọgụ 10)'],
    ['Phone number (11 digits, e.g. 08012345678)', 'Numéro de téléphone (11 chiffres, ex. 08012345678)', 'Lambar waya (lamba 11, misali 08012345678)', 'Nomba foonu (nomba 11, fun apere 08012345678)', 'Nọmba ekwentị (ọnụọgụ 11, dịka 08012345678)'],
    ['Your USDT wallet address', 'Votre adresse de portefeuille USDT', 'Adireshin walat din USDT naka', 'Adiresi apamowo USDT re', 'Adreesị akpa USDT gị'],
    ['Minimum withdrawal:', 'Retrait minimum :', 'Mafi karancin cirewa:', 'Gbigba owo ti o kere ju:', 'Opekata mpe iwepụ:'],
    ['. 100 pts =', '. 100 pts =', '. Maki 100 =', '. Ami 100 =', '. Akara 100 ='],
    ['Save & Request Withdrawal', 'Enregistrer et demander le retrait', 'Ajiye kuma nemi cire kudi', 'Fi pamọ ki o si beere gbigba owo', 'Chekwaa ma rịọ iwepụ ego'],
    ['My withdrawals', 'Mes retraits', 'Cire kudi na', 'Awon gbigba owo mi', 'Iwepụ ego m'],
    ['No withdrawals yet.', 'Aucun retrait pour le moment.', 'Babu cire kudi tukuna.', 'Ko si gbigba owo sibẹsibẹ.', 'Enwebeghị iwepụ ego ọ bụla.'],
    ['Naira bank transfer to a Nigerian account. The account name must match your name.', 'Virement bancaire en naira vers un compte nigérian. Le nom du compte doit correspondre à votre nom.', 'Aika banki da Naira zuwa asusun Najeriya. Sunan asusun dole ya yi daidai da sunan ka.', 'Gbigbe banki ni Naira si akọọlẹ Naijiria. Oruko akọọlẹ gbodo baamu oruko re.', 'Nnyefe ụlọ akụ na Naira gaa akaụntụ Naijiria. Aha akaụntụ aghaghị ịdị ka aha gị.'],
    ['Airtime top-up to a Nigerian phone number. Airtime cannot be taken back, so check the number.', 'Recharge téléphonique vers un numéro nigérian. Le crédit ne peut pas être repris, vérifiez donc le numéro.', 'Cika katin waya zuwa lambar waya ta Najeriya. Ba za a iya dawo da katin waya ba, don haka duba lambar.', 'Atunkun airtime si nomba foonu Naijiria. A ko le gba airtime pada, nitorina se ayẹwo nomba naa.', 'Itinye airtime na nọmba ekwentị Naijiria. Enweghị ike iwepụghachi airtime, ya mere lelee nọmba ahụ.'],
    ['USDT only. Send to the right network: a wrong network or address means lost money. Crypto payments are sent in USDT.', 'USDT uniquement. Envoyez vers le bon réseau : un mauvais réseau ou une mauvaise adresse signifie de l\'argent perdu. Les paiements crypto sont envoyés en USDT.', 'USDT kawai. Aika zuwa hanyar sadarwa daidai: kuskuren hanya ko adireshi na nufin asarar kudi. Ana aika biyan crypto da USDT.', 'USDT nikan. Fi ranse si nẹtiwọki to tọ: nẹtiwọki tabi adiresi ti ko tọ tumo si owo ti o sọnu. A n fi USDT san owo crypto.', 'USDT naanị. Zipu na netwọk ziri ezi: netwọk ma ọ bụ adreesị na-ezighi ezi pụtara ego furu efu. A na-ezipụ ịkwụ ụgwọ crypto na USDT.'],
    ['This payment method is not available in your country.', 'Ce mode de paiement n\'est pas disponible dans votre pays.', 'Wannan hanyar biya ba ta samuwa a kasar ka.', 'Ọna isanwo yii ko si ni orile-ede re.', 'Ụzọ ịkwụ ụgwọ a adịghị n obodo gị.'],
    ['Please enter your payout account first.', 'Veuillez d\'abord saisir votre compte de paiement.', 'Da fatan ka saka asusun biyan ka tukuna.', 'Jowo te akọọlẹ isanwo re sii na akoko.', 'Biko buru ụzọ tinye akaụntụ ịkwụ ụgwọ gị.'],
    ['Please choose your bank.', 'Veuillez choisir votre banque.', 'Da fatan ka zabi bankin ka.', 'Jowo yan banki re.', 'Biko họrọ ụlọ akụ gị.'],
    ['Please choose the network.', 'Veuillez choisir le réseau.', 'Da fatan ka zabi hanyar sadarwa.', 'Jowo yan nẹtiwọki.', 'Biko họrọ netwọk.'],
    ['A Nigerian bank account number has 10 digits.', 'Un numéro de compte bancaire nigérian comporte 10 chiffres.', 'Lambar asusun banki na Najeriya na da lamba 10.', 'Nomba akọọlẹ banki Naijiria ni nomba 10.', 'Nọmba akaụntụ ụlọ akụ Naijiria nwere ọnụọgụ 10.'],
    ['Enter an 11-digit Nigerian phone number starting with 0.', 'Saisissez un numéro de téléphone nigérian à 11 chiffres commençant par 0.', 'Saka lambar waya ta Najeriya mai lamba 11 da ke farawa da 0.', 'Te nomba foonu Naijiria oni nomba 11 ti o bere pelu 0.', 'Tinye nọmba ekwentị Naijiria nke ọnụọgụ 11 malite na 0.'],
    ['A TRON (TRC20) address starts with T and has 34 characters.', 'Une adresse TRON (TRC20) commence par T et comporte 34 caractères.', 'Adireshin TRON (TRC20) na farawa da T kuma yana da haruffa 34.', 'Adiresi TRON (TRC20) bere pelu T o si ni awon ami 34.', 'Adreesị TRON (TRC20) na-amalite na T ma nwee mkpụrụedemede 34.'],
    ['A BNB Chain (BEP20) address starts with 0x and has 42 characters.', 'Une adresse BNB Chain (BEP20) commence par 0x et comporte 42 caractères.', 'Adireshin BNB Chain (BEP20) na farawa da 0x kuma yana da haruffa 42.', 'Adiresi BNB Chain (BEP20) bere pelu 0x o si ni awon ami 42.', 'Adreesị BNB Chain (BEP20) na-amalite na 0x ma nwee mkpụrụedemede 42.'],
    ['Please verify your email first (menu, then Email Verification).', 'Veuillez d\'abord vérifier votre e-mail (menu, puis Vérification de l\'e-mail).', 'Da fatan ka tabbatar da imel din ka tukuna (menu, sai Tabbatar da imel).', 'Jowo jerisi imeeli re na akoko (menu, lẹhinna Ifidiimeeli mule).', 'Biko kwenye email gị buru ụzọ (menu, wee Nkwenye email).'],
    ['You already have a withdrawal waiting to be paid. Please wait for it to be processed.', 'Vous avez déjà un retrait en attente de paiement. Veuillez attendre son traitement.', 'Kana da cire kudi da ke jiran biya. Da fatan ka jira a kammala shi.', 'O ti ni gbigba owo kan ti o n duro de isanwo. Jowo duro de ki a ṣe e.', 'Ị nwere iwepụ ego na-eche ịkwụ ụgwọ. Biko chere ka e mezue ya.'],
    ['Withdrawal request sent.', 'Demande de retrait envoyée.', 'An aika bukatar cire kudi.', 'A ti fi ibeere gbigba owo ranse.', 'E zigara arịrịọ iwepụ ego.'],
    ['Request sent! We will check it and pay you. You can follow it below.', 'Demande envoyée ! Nous la vérifierons et vous paierons. Vous pouvez la suivre ci-dessous.', 'An aika bukata! Zamu duba mu biya ka. Zaka iya bin sa a kasa.', 'A ti fi ibeere ranse! A o se ayẹwo re a o si san owo fun e. O le tele e ni isalẹ.', 'E zigara arịrịọ! Anyị ga-enyocha ya kwụọ gị ụgwọ. Ị nwere ike soro ya n okpuru.'],
    ['Your account is restricted. Please contact support.', 'Votre compte est restreint. Veuillez contacter le support.', 'An takaita asusun ka. Da fatan ka tuntubi tallafi.', 'A ti din akọọlẹ re ku. Jowo kan si atilẹyin.', 'Akaụntụ gị nwere mgbochi. Biko kpọtụrụ nkwado.'],
    ['✅ Paid', '✅ An biya', '✅ An biya', '✅ A ti san', '✅ Akwụọla'],
    ['❌ Rejected', '❌ Refusé', '❌ An ki', '❌ A ti kọ', '❌ Ajụrụ'],
    ['⏳ Pending', '⏳ En attente', '⏳ Ana jira', '⏳ Nduro', '⏳ Na-eche'],
    ['Paid', 'Payé', 'An biya', 'A ti san', 'Akwụọla'],
    ['Rejected', 'Refusé', 'An ki', 'A ti kọ', 'Ajụrụ'],

    // ---------- profile ----------
    ['📝 Profile', '📝 Profil', '📝 Bayanin ka', '📝 Profaili', '📝 Profaili'],
    ['Answer honestly so surveys match you. First time saving gives +20 pts.', 'Répondez honnêtement pour que les sondages vous correspondent. Le premier enregistrement donne +20 pts.', 'Amsa da gaskiya domin bincike ya dace da kai. Ajiyewa na farko yana ba da +20 maki.', 'Dahun ni otito ki awon iwadii le baa mu e. Fifi pamọ akoko akọkọ fun e ni +20 ami.', 'Zaa n eziokwu ka nchọpụta kwekọọ gị. Ichekwa nke mbụ na-enye +20 akara.'],
    ['Age', 'Âge', 'Shekaru', 'Ọjọ ori', 'Afọ'],
    ['Gender', 'Genre', 'Jinsi', 'Abo', 'Okike'],
    ['Male', 'Homme', 'Namiji', 'Okunrin', 'Nwoke'],
    ['Female', 'Femme', 'Mace', 'Obinrin', 'Nwanyị'],
    ['Other', 'Autre', 'Wani', 'Omiran', 'Ọzọ'],
    ['Job / Occupation', 'Profession / Emploi', 'Aiki / Sana\'a', 'Iṣẹ / Oojọ', 'Ọrụ / Ọrụ ọbụla'],
    ['Student', 'Étudiant', 'Dalibi', 'Akeko', 'Nwa akwụkwọ'],
    ['Employed', 'Employé', 'Ma\'aikaci', 'Oṣiṣẹ', 'Onye ọrụ'],
    ['Self-Employed', 'Indépendant', 'Mai sana\'ar kansa', 'Alaiṣẹ ara-ẹni', 'Onye ọrụ onwe ya'],
    ['Unemployed', 'Sans emploi', 'Ba shi da aiki', 'Alainiṣẹ', 'Enweghị ọrụ'],
    ['Business Owner', 'Chef d\'entreprise', 'Mai kasuwanci', 'Onise okowo', 'Onye nwe azụmahịa'],
    ['Education', 'Éducation', 'Ilimi', 'Eto-ẹkọ', 'Agụmakwụkwọ'],
    ['Primary', 'Primaire', 'Firamare', 'Alakọbẹrẹ', 'Praịmarị'],
    ['Secondary', 'Secondaire', 'Sakandare', 'Girama', 'Sekọndrị'],
    ['University', 'Université', 'Jami\'a', 'Ile-ẹkọ giga', 'Mahadum'],
    ['Postgraduate', 'Troisième cycle', 'Digiri na biyu', 'Ẹkọ giga julọ', 'Agụmakwụkwọ elu'],
    ['Interests - e.g. Football, Music, Tech', 'Centres d\'intérêt - ex. Football, Musique, Technologie', 'Abubuwan sha\'awa - misali Kwallon kafa, Kida, Fasaha', 'Awon ifẹ - fun apere Boolu afesegba, Orin, Imo ero', 'Mmasị - dịka Bọọlụ, Egwu, Teknụzụ'],
    ['Save Profile', 'Enregistrer le profil', 'Ajiye bayanin', 'Fi profaili pamọ', 'Chekwaa profaili'],
    ['Profile saved!', 'Profil enregistré !', 'An ajiye bayanin!', 'A ti fi profaili pamọ!', 'Echekwara profaili!'],
    ['Please fill Age and Gender.', 'Veuillez renseigner l\'âge et le genre.', 'Da fatan ka cika shekaru da jinsi.', 'Jowo kun ọjọ ori ati abo.', 'Biko dejupụta afọ na okike.'],

    // ---------- PIN ----------
    ['🔢 PIN Lock', '🔢 Verrou PIN', '🔢 Makullin PIN', '🔢 Titiipa PIN', '🔢 Mkpọchi PIN'],
    ['No PIN set yet.', 'Aucun PIN défini pour le moment.', 'Ba a saka PIN ba tukuna.', 'A ko ti ṣeto PIN sibẹsibẹ.', 'Etọbeghị PIN ọ bụla.'],
    ['✅ PIN is ON for this device.', '✅ Le PIN est ACTIVÉ sur cet appareil.', '✅ PIN yana aiki a wannan na\'ura.', '✅ PIN wa ni sise lori ẹrọ yii.', '✅ PIN na-arụ ọrụ na ngwaọrụ a.'],
    ['A 4-digit PIN that locks Dannachi Earn on this device when you open the site. It is an extra lock for this device only. It does not replace your password.', 'Un code PIN à 4 chiffres qui verrouille Dannachi Earn sur cet appareil à l\'ouverture du site. C\'est un verrou supplémentaire pour cet appareil uniquement. Il ne remplace pas votre mot de passe.', 'PIN mai lamba 4 da ke kulle Dannachi Earn a wannan na\'ura idan ka bude shafin. Karin makulli ne na wannan na\'ura kawai. Baya maye gurbin kalmar sirri ka.', 'PIN oni nomba 4 ti o n ti Dannachi Earn lori ẹrọ yii nigba ti o ba si oju opo wẹẹbu. O je titiipa afikun fun ẹrọ yii nikan. Ko rọpo ọrọigbaniwọle re.', 'PIN nke ọnụọgụ 4 nke na-akpọchi Dannachi Earn na ngwaọrụ a mgbe ị megheere saịtị. Ọ bụ mkpọchi ọzọ maka ngwaọrụ a naanị. Ọ naghị anọchi okwuntughe gị.'],
    ['Current PIN', 'PIN actuel', 'PIN na yanzu', 'PIN lọwọlọwọ', 'PIN ugbu a'],
    ['New 4-digit PIN', 'Nouveau PIN à 4 chiffres', 'Sabon PIN mai lamba 4', 'PIN tuntun oni nomba 4', 'PIN ọhụrụ nke ọnụọgụ 4'],
    ['Confirm new PIN', 'Confirmez le nouveau PIN', 'Tabbatar da sabon PIN', 'Jẹrisi PIN tuntun', 'Kwenye PIN ọhụrụ'],
    ['Save PIN', 'Enregistrer le PIN', 'Ajiye PIN', 'Fi PIN pamọ', 'Chekwaa PIN'],
    ['Lock now', 'Verrouiller maintenant', 'Kulle yanzu', 'Ti bayii', 'Kpọchie ugbu a'],
    ['Remove PIN', 'Supprimer le PIN', 'Cire PIN', 'Yọ PIN kuro', 'Wepụ PIN'],
    ['Enter your current PIN to remove it.', 'Saisissez votre PIN actuel pour le supprimer.', 'Saka PIN na yanzu don cire shi.', 'Te PIN lọwọlọwọ re lati yọ kuro.', 'Tinye PIN gị ugbu a iji wepụ ya.'],
    ['Your PIN must be exactly 4 digits.', 'Votre PIN doit comporter exactement 4 chiffres.', 'PIN dinka dole ya zama lamba 4 daidai.', 'PIN re gbodo je nomba 4 gangan.', 'PIN gị aghaghị ịbụ ọnụọgụ 4 kpọmkwem.'],
    ['The two PINs do not match.', 'Les deux PIN ne correspondent pas.', 'PIN din biyu ba su daidai ba.', 'Awon PIN meji ko baramu.', 'PIN abụọ ahụ adabaghị.'],
    ['Your current PIN is wrong.', 'Votre PIN actuel est incorrect.', 'PIN na yanzu ba daidai bane.', 'PIN lọwọlọwọ re ko tọ.', 'PIN gị ugbu a ezighi ezi.'],
    ['PIN removed.', 'PIN supprimé.', 'An cire PIN.', 'A ti yọ PIN kuro.', 'Ewepụla PIN.'],
    ['PIN saved. The site will ask for it when you open it on this device.', 'PIN enregistré. Le site vous le demandera à l\'ouverture sur cet appareil.', 'An ajiye PIN. Shafin zai nemi shi idan ka bude shi a wannan na\'ura.', 'A ti fi PIN pamọ. Oju opo wẹẹbu yoo beere fun un nigba ti o ba si lori ẹrọ yii.', 'Echekwara PIN. Saịtị ga-ajụ ya mgbe ị megheere ya na ngwaọrụ a.'],
    ['🔒 Enter your PIN', '🔒 Saisissez votre PIN', '🔒 Saka PIN din ka', '🔒 Te PIN re', '🔒 Tinye PIN gị'],
    ['Dannachi Earn is locked on this device.', 'Dannachi Earn est verrouillé sur cet appareil.', 'An kulle Dannachi Earn a wannan na\'ura.', 'Dannachi Earn ti wa ni titiipa lori ẹrọ yii.', 'Akpọchiri Dannachi Earn na ngwaọrụ a.'],
    ['Unlock', 'Déverrouiller', 'Bude', 'Ṣii', 'Meghee'],
    ['Forgot PIN? Log out', 'PIN oublié ? Déconnexion', 'Ka manta PIN? Fita', 'Gbagbe PIN? Jade', 'Chefuola PIN? Pụọ'],
    ['Wrong PIN. Try again.', 'PIN incorrect. Réessayez.', 'PIN ba daidai ba. Sake gwadawa.', 'PIN ko tọ. Tun gbiyanju.', 'PIN adịghị mma. Nwaa ọzọ.'],

    // ---------- password / email ----------
    ['🔒 Change Password', '🔒 Changer le mot de passe', '🔒 Canza kalmar sirri', '🔒 Yi ọrọigbaniwọle pada', '🔒 Gbanwee okwuntughe'],
    ['Enter your old password, then choose a new one.', 'Saisissez votre ancien mot de passe, puis choisissez-en un nouveau.', 'Saka tsohuwar kalmar sirri, sannan ka zabi sabuwa.', 'Te ọrọigbaniwọle atijọ re, lẹhinna yan titun.', 'Tinye okwuntughe gị ochie, wee họrọ nke ọhụrụ.'],
    ['Old password', 'Ancien mot de passe', 'Tsohuwar kalmar sirri', 'Ọrọigbaniwọle atijọ', 'Okwuntughe ochie'],
    ['New strong password', 'Nouveau mot de passe fort', 'Sabuwar kalmar sirri mai karfi', 'Ọrọigbaniwọle tuntun to lagbara', 'Okwuntughe ọhụrụ siri ike'],
    ['Repeat new password', 'Répétez le nouveau mot de passe', 'Maimaita sabuwar kalmar sirri', 'Tun ọrọigbaniwọle tuntun te', 'Megharịa okwuntughe ọhụrụ'],
    ['Change Password', 'Changer le mot de passe', 'Canza kalmar sirri', 'Yi ọrọigbaniwọle pada', 'Gbanwee okwuntughe'],
    ['Forgot your old password?', 'Mot de passe oublié ?', 'Ka manta tsohuwar kalmar sirri?', 'Gbagbe ọrọigbaniwọle atijọ re?', 'Chefuola okwuntughe gị ochie?'],
    ['Email me a reset link', 'M\'envoyer un lien de réinitialisation', 'Aiko mini hanyar sake saiti', 'Fi ọna asopọ atunto ranse si mi', 'Zipu m njikọ nbidogharị'],
    ['You signed in with Google, so your password is managed by your Google account. Change it at', 'Vous vous êtes connecté avec Google, votre mot de passe est donc géré par votre compte Google. Modifiez-le sur', 'Ka shiga da Google, don haka asusun Google na sarrafa kalmar sirri ka. Canza shi a', 'O wole pelu Google, nitorina akọọlẹ Google re ni o n ṣakoso ọrọigbaniwọle re. Yi pada ni', 'Ị banyere na Google, ya mere akaụntụ Google gị na-achịkwa okwuntughe gị. Gbanwee ya na'],
    ['Capital letter', 'Majuscule', 'Babban harafi', 'Lẹta nla', 'Mkpụrụedemede ukwu'],
    ['Small letter', 'Minuscule', 'Karamin harafi', 'Lẹta kekere', 'Mkpụrụedemede obere'],
    ['Number', 'Chiffre', 'Lamba', 'Nomba', 'Ọnụọgụ'],
    ['Special character', 'Caractère spécial', 'Haruffa na musamman', 'Ami pataki', 'Mkpụrụedemede pụrụ iche'],
    ['8+ characters', '8+ caractères', 'Haruffa 8+', 'Awon ami 8+', 'Mkpụrụedemede 8+'],
    ['a capital letter (A-Z)', 'une majuscule (A-Z)', 'babban harafi (A-Z)', 'lẹta nla (A-Z)', 'mkpụrụedemede ukwu (A-Z)'],
    ['a small letter (a-z)', 'une minuscule (a-z)', 'karamin harafi (a-z)', 'lẹta kekere (a-z)', 'mkpụrụedemede obere (a-z)'],
    ['a special character (! @ # $ % & *)', 'un caractère spécial (! @ # $ % & *)', 'haruffa na musamman (! @ # $ % & *)', 'ami pataki (! @ # $ % & *)', 'mkpụrụedemede pụrụ iche (! @ # $ % & *)'],
    ['Your password was changed.', 'Votre mot de passe a été modifié.', 'An canza kalmar sirri ka.', 'A ti yi ọrọigbaniwọle re pada.', 'Agbanweela okwuntughe gị.'],
    ['Enter your old password.', 'Saisissez votre ancien mot de passe.', 'Saka tsohuwar kalmar sirri ka.', 'Te ọrọigbaniwọle atijọ re.', 'Tinye okwuntughe gị ochie.'],
    ['The two new passwords do not match.', 'Les deux nouveaux mots de passe ne correspondent pas.', 'Sabbin kalmomin sirri biyu ba su daidai ba.', 'Awon ọrọigbaniwọle tuntun meji ko baramu.', 'Okwuntughe ọhụrụ abụọ ahụ adabaghị.'],
    ['Your new password must be different from the old one.', 'Votre nouveau mot de passe doit être différent de l\'ancien.', 'Sabuwar kalmar sirri ka dole ta bambanta da tsohuwa.', 'Ọrọigbaniwọle tuntun re gbodo yato si ti atijọ.', 'Okwuntughe ọhụrụ gị aghaghị ịdị iche na nke ochie.'],
    ['✉️ Email Verification', '✉️ Vérification de l\'e-mail', '✉️ Tabbatar da imel', '✉️ Ifidiimeeli mule', '✉️ Nkwenye email'],
    ['Send verification email again', 'Renvoyer l\'e-mail de vérification', 'Sake aika imel na tabbatarwa', 'Fi imeeli ifidimule ranse lẹẹkansi', 'Zipu email nkwenye ọzọ'],
    ['I verified - refresh status', 'J\'ai vérifié - actualiser le statut', 'Na tabbatar - sabunta matsayi', 'Mo ti jerisi - sọ ipo tuntun', 'Ekwenyela m - megharịa ọkwa'],
    ['Your email is verified!', 'Votre e-mail est vérifié !', 'An tabbatar da imel din ka!', 'A ti jerisi imeeli re!', 'Ekwenyela email gị!'],
    ['Not verified yet. Open the link in the email first.', 'Pas encore vérifié. Ouvrez d\'abord le lien dans l\'e-mail.', 'Ba a tabbatar ba tukuna. Bude hanyar a cikin imel tukuna.', 'A ko ti jerisi sibẹsibẹ. Si ọna asopọ inu imeeli na akoko.', 'Ekwenyeghị. Buru ụzọ meghee njikọ dị na email ahụ.'],
    ['Verify your email', 'Vérifiez votre e-mail', 'Tabbatar da imel din ka', 'Jerisi imeeli re', 'Kwenye email gị'],

    // ---------- FAQ & footer ----------
    ['❓ FAQ', '❓ FAQ', '❓ Tambayoyi', '❓ Awon ibeere', '❓ Ajụjụ'],
    ['How do I earn?', 'Comment gagner ?', 'Ta yaya zan samu kudi?', 'Bawo ni mo se le jere?', 'Kedu ka m ga-esi nweta?'],
    ['Join free, complete your profile and claim your daily bonus. Survey earning starts when our survey partners go live.', 'Inscrivez-vous gratuitement, complétez votre profil et réclamez votre bonus quotidien. Les gains par sondage commencent quand nos partenaires seront en ligne.', 'Shiga kyauta, cika bayanin ka ka karbi kyautar yau da kullum. Samun kudi ta bincike zai fara idan abokan huldar mu sun fara.', 'Darapo ni ofe, pari profaili re ki o si gba ebun ojoojumo re. Jijere lati inu iwadii yoo bere nigba ti awon alabaṣepo wa ba bere.', 'Sonye n efu, mezue profaili gị ma nara onyinye kwa ụbọchị gị. Inweta site na nchọpụta ga-amalite mgbe ndị mmekọ anyị malitere.'],
    ['How do I get paid?', 'Comment suis-je payé ?', 'Ta yaya ake biya na?', 'Bawo ni won se n san owo fun mi?', 'Kedu ka e si akwụ m ụgwọ?'],
    ['Payouts are not open yet. Planned methods: in Nigeria, Bank Transfer, Airtime and Crypto (USDT); in other countries, Crypto (USDT). We will announce when payouts start.', 'Les paiements ne sont pas encore ouverts. Méthodes prévues : au Nigeria, virement bancaire, crédit téléphonique et crypto (USDT) ; dans les autres pays, crypto (USDT). Nous annoncerons le début des paiements.', 'Biyan kudi bai bude ba tukuna. Hanyoyin da aka shirya: a Najeriya, Aika banki, Katin waya da Crypto (USDT); a sauran kasashe, Crypto (USDT). Zamu sanar idan biyan kudi ya fara.', 'Isanwo ko ti si sibẹsibẹ. Awon ọna ti a gbero: ni Naijiria, Gbigbe banki, Airtime ati Crypto (USDT); ni awon orile-ede miiran, Crypto (USDT). A o kede nigba ti isanwo ba bere.', 'Ịkwụ ụgwọ emeghebeghị. Ụzọ a kwadooro: na Naijiria, Nnyefe ụlọ akụ, Airtime na Crypto (USDT); na mba ndị ọzọ, Crypto (USDT). Anyị ga-ekwupụta mgbe ịkwụ ụgwọ malitere.'],
    ['Can I use VPN?', 'Puis-je utiliser un VPN ?', 'Zan iya amfani da VPN?', 'Se mo le lo VPN?', 'Enwere m ike iji VPN?'],
    ['No. Survey partners block VPNs, so turn your VPN off.', 'Non. Les partenaires de sondages bloquent les VPN, désactivez donc votre VPN.', 'A\'a. Abokan binciken suna toshe VPN, don haka kashe VPN din ka.', 'Rara. Awon alabaṣepo iwadii n di VPN, nitorina pa VPN re.', 'Mba. Ndị mmekọ nchọpụta na-egbochi VPN, ya mere gbanyụọ VPN gị.'],
    ['How does referral work?', 'Comment fonctionne le parrainage ?', 'Yaya gayyata take aiki?', 'Bawo ni referral se n sise?', 'Kedu ka referral si arụ ọrụ?'],
    ['Share your link. When a friend joins and completes 1 survey you get 50 pts. This starts when surveys go live.', 'Partagez votre lien. Quand un ami s\'inscrit et termine 1 sondage, vous gagnez 50 pts. Cela commence quand les sondages seront en ligne.', 'Raba hanyar ka. Idan aboki ya shiga ya kammala bincike 1 zaka samu maki 50. Wannan zai fara idan bincike ya fara.', 'Pin ọna asopọ re. Nigba ti ore kan ba darapo ti o pari iwadii 1, o gba ami 50. Eyi yoo bere nigba ti iwadii ba bere.', 'Kerịta njikọ gị. Mgbe enyi sonyere mechaa nchọpụta 1 ị na-enweta akara 50. Nke a ga-amalite mgbe nchọpụta malitere.'],
    ['© 2026 Dannachi Earn - DNC', '© 2026 Dannachi Earn - DNC', '© 2026 Dannachi Earn - DNC', '© 2026 Dannachi Earn - DNC', '© 2026 Dannachi Earn - DNC'],

    // ---------- errors / messages ----------
    ['Please enter your full name.', 'Veuillez saisir votre nom complet.', 'Da fatan ka saka cikakken sunan ka.', 'Jowo te oruko kikun re.', 'Biko tinye aha gị zuru ezu.'],
    ['Please enter a valid email address.', 'Veuillez saisir une adresse e-mail valide.', 'Da fatan ka saka adireshin imel mai inganci.', 'Jowo te adiresi imeeli to tọ.', 'Biko tinye adreesị email ziri ezi.'],
    ['Please enter your password.', 'Veuillez saisir votre mot de passe.', 'Da fatan ka saka kalmar sirri ka.', 'Jowo te ọrọigbaniwọle re.', 'Biko tinye okwuntughe gị.'],
    ['Please enter your age.', 'Veuillez saisir votre âge.', 'Da fatan ka saka shekarun ka.', 'Jowo te ọjọ ori re.', 'Biko tinye afọ gị.'],
    ['Please tick the box to agree to the Terms and Privacy Policy.', 'Veuillez cocher la case pour accepter les Conditions et la Politique de confidentialité.', 'Da fatan ka sa alama a akwatin don amincewa da Sharuddan da Manufar Sirri.', 'Jowo tẹ apoti lati gba Awon ofin ati Ilana Asiri.', 'Biko pịa igbe ahụ iji kwenye na Usoro na Iwu Nzuzo.'],
    ['Type your email above first, then tap Forgot password.', 'Saisissez d\'abord votre e-mail ci-dessus, puis touchez Mot de passe oublié.', 'Fara saka imel a sama, sannan ka danna Ka manta kalmar sirri.', 'Te imeeli re loke na akoko, lẹhinna te Gbagbe ọrọigbaniwọle.', 'Buru ụzọ tinye email gị n elu, wee pịa Chefuola okwuntughe.'],
    ['Welcome! Please enter your age and country to finish.', 'Bienvenue ! Veuillez indiquer votre âge et votre pays pour terminer.', 'Barka! Da fatan ka saka shekarun ka da kasar ka don gamawa.', 'Kaabo! Jowo te ọjọ ori ati orile-ede re lati pari.', 'Nnoo! Biko tinye afọ gị na obodo gị ka ị mechaa.'],
    ['You are logged out.', 'Vous êtes déconnecté.', 'Ka fita.', 'O ti jade.', 'Pụọla.'],
    ['You are logged out. Log in again with your password or Google.', 'Vous êtes déconnecté. Reconnectez-vous avec votre mot de passe ou Google.', 'Ka fita. Sake shiga da kalmar sirri ka ko Google.', 'O ti jade. Tun wole pelu ọrọigbaniwọle re tabi Google.', 'Pụọla. Banyeghachi na okwuntughe gị ma ọ bụ Google.'],
    ['The login service could not load. Check your internet connection and refresh the page.', 'Le service de connexion n\'a pas pu se charger. Vérifiez votre connexion internet et actualisez la page.', 'Ba a iya loda sabis din shiga ba. Duba intanet din ka ka sabunta shafin.', 'Iṣẹ iwole ko le gbe. Ṣayẹwo asopọ intanẹẹti re ki o si sọ oju-iwe tuntun.', 'Ọrụ ịbanye enweghị ike ibu. Lelee njikọ ịntanetị gị ma megharịa ibe ahụ.'],
    ['The database is not connected. Please try again later.', 'La base de données n\'est pas connectée. Veuillez réessayer plus tard.', 'Ba a hada da rumbun bayanai ba. Da fatan ka sake gwadawa nan gaba.', 'A ko ti so ibi ipamọ data. Jowo tun gbiyanju nigba diẹ.', 'Ejikọghị nchekwa data. Biko nwaa ọzọ ma emechaa.'],
    ['Warning: the database is not connected, so your points are saved on this device only.', 'Attention : la base de données n\'est pas connectée, vos points sont donc enregistrés uniquement sur cet appareil.', 'Gargadi: ba a hada da rumbun bayanai ba, don haka an ajiye maki naka a wannan na\'ura kawai.', 'Ikilo: a ko ti so ibi ipamọ data, nitorina ami re wa ni ipamọ lori ẹrọ yii nikan.', 'Ịdọ aka na ntị: ejikọghị nchekwa data, ya mere akara gị dị na ngwaọrụ a naanị.'],
    ['Could not save. Check your internet connection and try again.', 'Enregistrement impossible. Vérifiez votre connexion internet et réessayez.', 'Ba a iya ajiyewa ba. Duba intanet din ka ka sake gwadawa.', 'A ko le fi pamọ. Ṣayẹwo asopọ intanẹẹti re ki o tun gbiyanju.', 'Enweghị ike ichekwa. Lelee njikọ ịntanetị gị ma nwaa ọzọ.'],
    ['Could not save. Check that your phone date and time are correct, then try again.', 'Enregistrement impossible. Vérifiez que la date et l\'heure de votre téléphone sont correctes, puis réessayez.', 'Ba a iya ajiyewa ba. Duba ko kwanan wata da lokacin wayarka daidai ne, sannan ka sake gwadawa.', 'A ko le fi pamọ. Ṣayẹwo pe ọjọ ati akoko foonu re tọ, lẹhinna tun gbiyanju.', 'Enweghị ike ichekwa. Lelee na ụbọchị na oge ekwentị gị ziri ezi, wee nwaa ọzọ.'],
    ['Use a strong password. It still needs:', 'Utilisez un mot de passe fort. Il manque encore :', 'Yi amfani da kalmar sirri mai karfi. Har yanzu yana bukata:', 'Lo ọrọigbaniwọle to lagbara. O si nilo:', 'Jiri okwuntughe siri ike. Ọ ka chọrọ:']
  ];

  // Texts that contain a changing part (name, e-mail, number). $1, $2 ... are filled from the match.
  // Row format: [pattern, French, Hausa, Yoruba, Igbo]
  var R = [
    [/^Question (\d) of 3$/, 'Question $1 sur 3', 'Tambaya ta $1 cikin 3', 'Ìbéèrè $1 nínú 3', 'Ajụjụ $1 n\'ime 3'],
    [/^You got (\d) out of 3 right\.$/, 'Vous avez $1 bonne(s) réponse(s) sur 3.', 'Kun samu $1 daidai cikin 3.', 'O dáhùn $1 dáadáa nínú 3.', 'I zaghị $1 n\'ụzọ ziri ezi n\'ime 3.'],
    [/^You won \+(\d+) pts today\. Come back tomorrow for 3 new questions\.$/, 'Vous avez gagné +$1 pts aujourd\'hui. Revenez demain pour 3 nouvelles questions.', 'Kun ci +$1 maki yau. Ku dawo gobe don sabbin tambayoyi 3.', 'O gba +$1 ojú ìwọ̀n lónìí. Padà wá lọ́la fún ìbéèrè tuntun mẹ́ta.', 'I nwetara +$1 akara taa. Laghachi echi maka ajụjụ ọhụrụ 3.'],
    [/^You won (\d+) pts! Join free or log in to claim them\.$/, 'Vous avez gagné $1 pts ! Inscrivez-vous ou connectez-vous pour les réclamer.', 'Kun ci maki $1! Shiga kyauta ko ku shiga don karɓa.', 'O gba ojú ìwọ̀n $1! Darapọ̀ tàbí wọlé láti gbà wọ́n.', 'I nwetara akara $1! Sonye ma ọ bụ banye iji nweta ha.'],
    [/^You won (\d+) pts! Tap the button to claim them\.$/, 'Vous avez gagné $1 pts ! Appuyez sur le bouton pour les réclamer.', 'Kun ci maki $1! Danna maɓallin don karɓa.', 'O gba ojú ìwọ̀n $1! Tẹ bọ́tìnnì láti gbà wọ́n.', 'I nwetara akara $1! Pịa bọtịnụ ka ịnweta ha.'],
    [/^Claim \+(\d+) pts$/, 'Réclamer +$1 pts', 'Karɓi +$1 maki', 'Gba +$1 ojú ìwọ̀n', 'Nweta +$1 akara'],
    [/^Quiz points added: \+(\d+) pts!$/, 'Points du quiz ajoutés : +$1 pts !', 'An ƙara maki na tambayoyi: +$1!', 'A ti fi ojú ìwọ̀n ìdánwò kún: +$1!', 'Agbakwunyere akara ajụjụ: +$1!'],
    [/^Hi, (.+)$/, 'Salut, $1', 'Sannu, $1', 'Pele, $1', 'Nnoo, $1'],
    [/^Welcome, (.+)$/, 'Bienvenue, $1', 'Barka, $1', 'Kaabo, $1', 'Nnoo, $1'],
    [/^Welcome back, (.+)!$/, 'Bon retour, $1 !', 'Barka da dawowa, $1!', 'Kaabo pada, $1!', 'Nnoo ọzọ, $1!'],
    [/^Approx (.+)$/, 'Environ $1', 'Kimanin $1', 'Ni isunmo $1', 'Ihe dị ka $1'],
    [/^Country: (.+)$/, 'Pays : $1', 'Kasa: $1', 'Orile-ede: $1', 'Obodo: $1'],
    [/^Your Referral Code: (.+) - Share your link with friends!$/, 'Votre code de parrainage : $1 - Partagez votre lien avec vos amis !', 'Lambar gayyata ta ka: $1 - Raba hanyar ka da abokai!', 'Koodu referral re: $1 - Pin ọna asopọ re pelu awon ore!', 'Koodu referral gị: $1 - Kerịta njikọ gị na ndị enyi!'],
    [/^The minimum age in (.+) is (\d+)\.$/, 'L\'âge minimum en $1 est de $2 ans.', 'Mafi karancin shekaru a $1 shine $2.', 'Ọjọ ori to kere ju ni $1 je $2.', 'Afọ opekata mpe na $1 bụ $2.'],
    [/^Account created! We sent a verification link to (.+)\.$/, 'Compte créé ! Nous avons envoyé un lien de vérification à $1.', 'An kirkiri asusun! Mun aika hanyar tabbatarwa zuwa $1.', 'A ti se akọọlẹ! A ti fi ọna asopọ ifidimule ranse si $1.', 'E mepụtara akaụntụ! Anyị zigara njikọ nkwenye na $1.'],
    [/^If an account exists for (.+), a password reset link is on its way\. Check your inbox and spam\.$/, 'Si un compte existe pour $1, un lien de réinitialisation est en route. Vérifiez votre boîte de réception et vos spams.', 'Idan akwai asusu na $1, hanyar sake saita kalmar sirri na kan hanya. Duba akwatin imel da spam.', 'Ti akọọlẹ ba wa fun $1, ọna asopọ atunto ọrọigbaniwọle n bo. Ṣayẹwo apo-iwọle ati spam re.', 'Ọ bụrụ na akaụntụ dị maka $1, njikọ nbidogharị okwuntughe na-abịa. Lelee inbox na spam gị.'],
    [/^Verification link sent to (.+)\. Check your inbox and spam folder\.$/, 'Lien de vérification envoyé à $1. Vérifiez votre boîte de réception et vos spams.', 'An aika hanyar tabbatarwa zuwa $1. Duba akwatin imel da spam.', 'A ti fi ọna asopọ ifidimule ranse si $1. Ṣayẹwo apo-iwọle ati spam re.', 'E zigara njikọ nkwenye na $1. Lelee inbox na spam gị.'],
    [/^A password reset link was sent to (.+)\.$/, 'Un lien de réinitialisation du mot de passe a été envoyé à $1.', 'An aika hanyar sake saita kalmar sirri zuwa $1.', 'A ti fi ọna asopọ atunto ọrọigbaniwọle ranse si $1.', 'E zigara njikọ nbidogharị okwuntughe na $1.'],
    [/^Your email (.+) is verified\.$/, 'Votre e-mail $1 est vérifié.', 'An tabbatar da imel din ka $1.', 'A ti jerisi imeeli re $1.', 'Ekwenyela email gị $1.'],
    [/^We sent a verification link to (.+)\. Open it, then tap the second button below\.$/, 'Nous avons envoyé un lien de vérification à $1. Ouvrez-le, puis touchez le deuxième bouton ci-dessous.', 'Mun aika hanyar tabbatarwa zuwa $1. Bude ta, sannan ka danna maballin na biyu a kasa.', 'A ti fi ọna asopọ ifidimule ranse si $1. Si i, lẹhinna te bọtini keji ni isalẹ.', 'Anyị zigara njikọ nkwenye na $1. Meghee ya, wee pịa bọtịnụ nke abụọ n okpuru.'],
    [/^(\d+) of (\d+) done$/, '$1 sur $2 terminés', '$1 cikin $2 an gama', '$1 ninu $2 ti pari', '$1 n ime $2 emechala'],
    [/^\+(\d+) pts added! Come back tomorrow\.$/, '+$1 pts ajoutés ! Revenez demain.', 'An kara +$1 maki! Ka dawo gobe.', 'A ti fi +$1 ami kun! Pada wa ola.', 'Etinyela +$1 akara! Laghachi echi.'],
    [/^You got \+(\d+) pts!$/, 'Vous avez reçu +$1 pts !', 'Ka samu +$1 maki!', 'O gba +$1 ami!', 'Ị nwetara +$1 akara!'],
    [/^Answer once and get \+(\d+) pts\.$/, 'Répondez une fois et gagnez +$1 pts.', 'Amsa sau daya ka samu +$1 maki.', 'Dahun lekan ki o si gba +$1 ami.', 'Zaa otu ugboro nweta +$1 akara.'],
    [/^Thanks! \+(\d+) pts added\.$/, 'Merci ! +$1 pts ajoutés.', 'Na gode! An kara +$1 maki.', 'O seun! A ti fi +$1 ami kun.', 'Daalụ! Etinyela +$1 akara.'],
    [/^Profile saved! \+(\d+) pts bonus!$/, 'Profil enregistré ! Bonus de +$1 pts !', 'An ajiye bayanin! Kyautar +$1 maki!', 'A ti fi profaili pamọ! Ebun +$1 ami!', 'Echekwara profaili! Onyinye +$1 akara!'],
    [/^Link copied: (.+)$/, 'Lien copié : $1', 'An kwafi hanyar: $1', 'A ti daakọ ọna asopọ: $1', 'Edeturu njikọ: $1'],
    [/^You need ([\d,]+) pts \((.+)\) to withdraw\. You have ([\d,]+) pts\. Your payout details are saved\.$/, 'Il vous faut $1 pts ($2) pour retirer. Vous avez $3 pts. Vos informations de paiement sont enregistrées.', 'Kana bukatar maki $1 ($2) don cirewa. Kana da maki $3. An ajiye bayanan biyan ka.', 'O nilo ami $1 ($2) lati gba owo. O ni ami $3. A ti fi alaye isanwo re pamọ.', 'Ị chọrọ akara $1 ($2) iji wepụ. Ị nwere akara $3. Echekwara nkọwa ịkwụ ụgwọ gị.'],
    [/^The request could not be sent \((.+)\)\. Make sure your email is verified and try again\.$/, 'La demande n\'a pas pu être envoyée ($1). Vérifiez que votre e-mail est vérifié et réessayez.', 'Ba a iya aika bukatar ba ($1). Tabbatar an tabbatar da imel din ka ka sake gwadawa.', 'A ko le fi ibeere naa ranse ($1). Rii daju pe a ti jerisi imeeli re ki o tun gbiyanju.', 'Enweghị ike izipu arịrịọ ahụ ($1). Jide n aka na ekwenyela email gị ma nwaa ọzọ.'],
    [/^Welcome!$/, 'Bienvenue !', 'Barka!', 'Kaabo!', 'Nnoo!']
  ];

  var D = Object.create(null);
  E.forEach(function (row) {
    var o = {}; LANGS.forEach(function (l, i) { o[l] = row[i + 1]; });
    D[norm(row[0])] = o;
  });
  var RULES = R.filter(function (r) { return r[1]; }).map(function (r) {
    var o = {}; LANGS.forEach(function (l, i) { o[l] = r[i + 1]; });
    return { re: r[0], t: o };
  });

  var lang = 'en';
  function norm(s) { return String(s).replace(/\s+/g, ' ').trim(); }

  // Leading symbols/emoji such as the tick or the clock are kept, only the words are translated.
  var PREFIX = /^([^A-Za-z0-9]+?)\s*([A-Za-z].*)$/;

  function lookup(core, l) {
    var hit = D[core];
    if (hit && hit[l]) return hit[l];
    for (var i = 0; i < RULES.length; i++) {
      var m = RULES[i].re.exec(core);
      if (m) {
        return RULES[i].t[l].replace(/\$(\d)/g, function (_, n) {
          var part = m[+n] || '';
          var sub = D[norm(part)];
          return sub && sub[l] ? sub[l] : part;
        });
      }
    }
    return null;
  }

  function translate(text, l) {
    if (l === 'en') return text;
    var lead = text.match(/^\s*/)[0], tail = text.match(/\s*$/)[0];
    var core = norm(text);
    if (!core) return text;
    var out = lookup(core, l);
    if (out === null) {
      var m = PREFIX.exec(core);
      if (m) {
        var inner = lookup(m[2], l);
        if (inner !== null) out = m[1] + ' ' + inner;
      }
    }
    return out === null ? text : lead + out + tail;
  }

  var SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, INPUT: 1, NOSCRIPT: 1, CODE: 1 };
  var ATTRS = ['placeholder', 'title', 'aria-label', 'alt'];
  var busy = false;

  function fixTextNode(n) {
    var cur = n.nodeValue;
    if (n.__tr !== undefined && cur === n.__tr) {
      // we wrote this value ourselves: only re-translate for a language switch
      if (n.__lang === lang) return;
    } else {
      n.__en = cur;               // new English text written by the page
    }
    var out = translate(n.__en, lang);
    n.__tr = out; n.__lang = lang;
    if (n.nodeValue !== out) n.nodeValue = out;
  }
  function fixAttrs(el) {
    ATTRS.forEach(function (a) {
      if (!el.hasAttribute(a)) return;
      el.__a = el.__a || {};
      var cur = el.getAttribute(a), rec = el.__a[a];
      if (!rec || rec.tr !== cur) { rec = el.__a[a] = { en: cur, tr: cur }; }
      var out = translate(rec.en, lang);
      rec.tr = out;
      if (cur !== out) el.setAttribute(a, out);
    });
  }
  function fixOption(el) {
    // Keep the real value in English (the site compares it) and translate only what is shown.
    if (!el.hasAttribute('value')) el.setAttribute('value', el.textContent);
  }

  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) {
      if (root.parentNode && !SKIP[root.parentNode.nodeName]) fixTextNode(root);
      return;
    }
    if (root.nodeType !== 1 || SKIP[root.nodeName]) {
      if (root.nodeType === 1 && root.nodeName === 'INPUT') fixAttrs(root);
      if (root.nodeType === 1 && root.nodeName === 'TEXTAREA') fixAttrs(root);
      return;
    }
    if (root.nodeName === 'OPTION') fixOption(root);
    fixAttrs(root);
    for (var c = root.firstChild; c; c = c.nextSibling) walk(c);
  }
  function walkAll() {
    var all = document.querySelectorAll('input,textarea');
    for (var i = 0; i < all.length; i++) fixAttrs(all[i]);
    walk(document.body);
  }

  var timer = null, pending = [];
  function flush() {
    timer = null;
    var list = pending; pending = [];
    busy = true;
    try { list.forEach(function (n) { if (n.isConnected !== false) walk(n); }); } finally { busy = false; }
  }
  var mo = new MutationObserver(function (muts) {
    if (busy || lang === 'en') return;
    muts.forEach(function (m) {
      if (m.type === 'characterData') pending.push(m.target);
      else if (m.type === 'attributes') pending.push(m.target);
      else m.addedNodes.forEach(function (n) { pending.push(n); });
    });
    if (!timer) timer = setTimeout(flush, 30);
  });

  window.dncSetLang = function (l) {
    lang = (l === 'fr' || l === 'ha' || l === 'yo' || l === 'ig') ? l : 'en';
    document.documentElement.setAttribute('lang', lang);
    busy = true;
    try { walkAll(); } finally { busy = false; }
  };
  window.dncT = function (s) { return translate(s, lang); };

  function start() {
    // Pin option values to English before anything is translated.
    var opts = document.querySelectorAll('option');
    for (var i = 0; i < opts.length; i++) fixOption(opts[i]);
    mo.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
    var saved = 'en';
    try { saved = localStorage.getItem('dnc_lang') || 'en'; } catch (e) {}
    window.dncSetLang(saved);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
