/* Story Lab: the SUBJECT PACK (runtime part). Everything subject-dependent that the engine needs lives here.
   The engine files (core, brain, engine, art, sfx, simlib, toykit) must never name a subject, a cast member or a world.
   Full format: references/pack-format.md in the story-lab skill. Subject: Urdu.
   Planning notes (outside git): urdu-notes/PACK.md, PLAN.md, BRIEFING-WORLD1.md, SOURCES.md (every Urdu word, with its dictionary page). */
window.PACK={
  /* ---- identity ---- */
  subject:'Urdu',                       /* shown on the grown-ups page */
  syllabus:'a story-led first look that leads towards Cambridge O Level Second Language Urdu 3248 and Cambridge IGCSE Urdu as a Second Language 0539; foundation coverage only',
  title:'Urdu',                         /* browser tab + og title */
  sign:['Rang Adda','The Paint Yard'],  /* the wooden sign on the home screen: small line, big line */
  keyPrefix:'urduLab_',                 /* NEVER change after publishing */
  voiceLang:'en-GB',                    /* the story is in English. js/lab.js switches "Say it" off and keeps Urdu script away from the English voice */
  wordsLabel:'Urdu words',
  openWorlds:true,                      /* every world's first chapter is open from the start */

  /* ---- the cast (Rang Adda: a made-up truck-paint yard on a hill road, with a tea house across the road).
     anjum = teacher, rohaan = asker, laiba = riddler, kajal the crow (she) = pupil.
     akram is the World 1 GUEST: not on PACK.stage, he joins a chapter via episode.guest or a beat's who.
     voice = [pitch Hz, loudness]. ---- */
  cast:{
    anjum:{name:'Ustani Anjum',art:'anjum',color:'#a9dcd3',voice:[210,.3],hold:'brush'},
    rohaan:{name:'Rohaan',art:'rohaan',color:'#ffd08a',voice:[325,.4],hold:'paintPot'},
    laiba:{name:'Laiba',art:'laiba',color:'#f3b8b0',voice:[285,.35],hold:'wordBook'},
    kajal:{name:'Kajal',art:'kajal',color:'#c9c6dd',voice:[470,.3],small:true,sfx:'pop'},
    akram:{name:'Driver Akram',art:'akram',color:'#d5dcae',voice:[125,.3],hold:'teaCup'},
    narrator:{name:'The story',color:'#e8dcc8',voice:[230,.2]}
  },
  roles:{teacher:'anjum',asker:'rohaan',pupil:'kajal',riddler:'laiba'},
  avatars:['rohaan','laiba','kajal'],   /* buddies on the "Who is exploring?" screen */
  /* everything inside x 226..574: that is all a tall phone shows. Kajal stands on the ground at the left */
  stage:{
    people:{rohaan:[312,.84],anjum:[412,.96],laiba:[512,.89]},
    small:{kajal:[251,336,.44]},
    withGuest:{people:{rohaan:[296,.62],anjum:[366,.73],laiba:[437,.66]},small:{kajal:[247,336,.35]},guest:[511,.82]}
  },
  scene:'yard0',                        /* the home scene; chapters and beats move elsewhere with scene:'teaHouse', 'yard1' ... 'yard4', 'bookTruck' (js/art-pack.js) */

  /* ---- worlds: one crate each on the bench. Later worlds are added to this list, never renumbered. ---- */
  worlds:[
    {id:'w1',name:'The Silent Truck',prop:'blueTruck',serial:'The Case of the Wobbly Writing'}
  ],

  /* ---- words the engine says (in the cast's voice) ---- */
  text:{
    greets:['Welcome back, {name}! Mind the wet paint. Kajal did not.','Ah, {name}! There is a truck in the yard, and nobody has told it what to say.','Come in, {name}. If something shiny is missing, ask the crow. Pick a crate!'],
    soon:['That one is still drying.','Not ready yet. The paint is wet.'],
    riddleCrate:'Laiba’s Riddles',
    riddleIntro:['Laiba opens her notebook. “A riddle first. Then the paint.”','Laiba has written a riddle on a paint card. It is still a little wet.'],
    riddleOpen:'Laiba turns to a new page. Riddle time! Read it slowly.',
    riddleDone:'Laiba draws a small star beside your name. “Well read.”',
    riddleStep:'Laiba closes her notebook. The story can begin!',
    confHint:'Careful readers say how sure they are.',
    turnIntro:'Your Turn to Play! Choose, then tell me how sure you are.',
    gadgetTitle:'A new thing for the paint shelf!',
    gadgetBtn:'Put it on the shelf ➤',
    askWho:'someone who speaks Urdu'
  },

  /* ---- the home-language helper on word cards: OFF (rule for every lab). Here Urdu is the subject itself, so it is in the words and the story ---- */
  helper:null,

  /* ---- the grown-ups page ---- */
  grownups:{note:'Urdu is a story-led first look at reading Urdu for children aged 8 to 12 who hear Urdu at home but read English more easily: which side to start, dots, joined letters, the small marks, he-words and she-words, and where the doing word goes. It leads towards O Level Second Language Urdu and IGCSE Urdu as a Second Language, but this is a foundation only. It is not full syllabus coverage, not exam practice, and it makes no claim to make a child exam-ready. The Urdu is everyday Urdu, in real Nastaliq letters, with a reading help in English letters spelled the way families often type it. Every word was checked against dictionaries, but no Urdu teacher has read the app yet. There is no Urdu voice: most devices have none, or a wrong one, so the English “Read” voice skips Urdu script and may say the Urdu words oddly. Your own voice is better: please say the words with your child. Rang Adda and everyone in it are made up.',links:[]},

  homeLink:{text:'🦉 Learn with Famza',href:'/learnwithfamza/urdu/'},

  /* ---- toy types this subject uses (the checker fails an episode that uses another one) ---- */
  toyTypes:['canvas']
};
