/* World 1 "The Silent Truck", chapter 1 (1.1): The Word That Starts on the Right. Canvas toy: a finger reads a word from the left end or from the right end. */
(function(){
PL.word({id:'paani',w:'پانی paani',say:'PAA-nee',room:'1.1',mean:'Water.',ex:'It is hot. May I have some cold paani, please?',root:'An old word. It comes from Sanskrit, a very old language of South Asia.'});
PL.word({id:'roti',w:'روٹی roti',say:'ROH-tee',room:'1.1',mean:'Flat round bread.',ex:'The roti is hot, so tear it with care.',root:'It comes from Sanskrit, a very old language of South Asia.'});
PL.word({id:'kela',w:'کیلا kela',say:'KAY-laa',room:'1.1',mean:'Banana.',ex:'Kajal wants the last kela.',root:'It comes from Sanskrit, a very old language of South Asia.'});
PL.word({id:'chai',w:'چائے chai',say:'CHAA-ay',room:'1.1',mean:'Tea.',ex:'Driver Akram is on his third cup of chai.',root:'It came into Urdu from Persian.'});

NEXT.concept({id:'right-start',name:'Urdu starts on the right',world:'w1',room:'1.1',sum:'Urdu writing runs from right to left, so the first letter of a word is at its right-hand end.',dinner:'If we wrote our names in Urdu, which end would we start from?',home:'With someone who reads Urdu, find any Urdu words at home: a packet, a newspaper, a card. Put a finger on the place where each word starts.'});
NEXT.concept({id:'right-ear',name:'A written word is sounds you already say',world:'w1',room:'1.1',sum:'The letters of an Urdu word stand for sounds you already say, in order. If you can say the word, you can learn to read it.',dinner:'Say “paani” very slowly. How many sounds can you hear?',home:'Ask a grown-up who speaks Urdu to say roti, kela and paani slowly. Tap the table once for each sound you hear.'});

NEXT.misc({id:'right-left',c:'right-start',kid:'That is how English works. Urdu starts at the other end, on the right.',parent:'Children who read English first often start an Urdu word at its left end.',talk:'Ask: can you show me with your finger where this word begins?'});
NEXT.misc({id:'right-both',c:'right-start',kid:'Try paani from both ends. Only one end gives you a word you know.',parent:'Children may think either direction will do.',talk:'Ask: what do you hear if you start from the other side?'});
NEXT.misc({id:'right-guess',c:'right-ear',kid:'The shape is not a picture to guess. Each letter has a sound, and the sounds make the word.',parent:'Children may guess a whole word from its look, and skip the letters.',talk:'Ask: what sound does the first letter make?'});
NEXT.misc({id:'right-new',c:'right-ear',kid:'You know many of these words by ear already. Reading them is meeting old friends in new clothes.',parent:'Children may think that reading Urdu means learning a new language first.',talk:'Ask: which words on this page do you already say at home?'});

var WORDS=[
  {u:'پانی',r:'paani',en:'water',pic:'paaniPic',l:[['پ','p'],['ا','aa'],['ن','n'],['ی','ee']],back:'eenaap'},
  {u:'روٹی',r:'roti',en:'flat bread',pic:'rotiPic',l:[['ر','r'],['و','o'],['ٹ','t'],['ی','ee']],back:'eetor'},
  {u:'کیلا',r:'kela',en:'banana',pic:'kelaPic',l:[['ک','k'],['ی','e'],['ل','l'],['ا','aa']],back:'aalek'},
  {u:'نان',r:'naan',en:'soft oven bread',pic:'naanPic',l:[['ن','n'],['ا','aa'],['ن','n']],back:'naan'}
];
var STEP=.75;

NEXT.episode({
  id:'w1-right',title:'The Word That Starts on the Right',world:'w1',room:'1.1',age:'8+',scene:'yard0',guest:'akram',
  serial:'The Case of the Wobbly Writing',opener:'An old blue truck with no words on it. A note every morning, in wobbly writing, with no name. Who is writing, and what is the truck for?',
  concepts:['right-start','right-ear'],words:['paani','roti','kela','chai'],
  hook:[
    {who:'narrator',fx:'whoosh',say:'High on a hill road there is a paint yard called Rang Adda. “Rang” means colour. An “adda” is a stop for buses and trucks.'},
    {who:'narrator',say:'Ustani Anjum paints trucks here. (“Ustani” means a woman who teaches.) This morning an old blue truck rolls in. It has four empty panels and not one word on it.'},
    {who:'akram',face:'happy',say:'Assalamu alaikum! I am Driver Akram. This truck has carried onions for twenty years. Please make it beautiful. On the sixth morning, we leave.'},
    {who:'anjum',face:'happy',say:'And what shall we paint on it?'},
    {who:'akram',face:'smug',say:'The orders come on paper, one each morning. Read them out loud, please. I would like to hear them.'},
    {who:'narrator',say:'A note is pinned to the truck door. It says کیلا. The blue writing wobbles, there is a brown tea ring in the corner, and nobody has signed it.'},
    {who:'rohaan',face:'cheer',holds:{rohaan:'note1'},say:'I speak Urdu all day long. Reading it is easy! I start here, on the left... aa, l, e, k. AALEK! We must paint an aalek!'},
    {who:'kajal',face:'smug',say:'I have eaten an aalek. It was delicious. Kaa!'},
    {who:'anjum',face:'think',say:'Say it out loud again, Rohaan. Has your ear ever met an aalek?'}
  ],
  predict:{q:'Rohaan read the note and got nonsense. Which end does an Urdu word start from?',c:'right-start',truth:'right',opts:[
    {k:'right',label:'The right-hand end',icon:ART.prop('fromRight')},
    {k:'left',label:'The left-hand end, as in English',icon:ART.prop('fromLeft'),m:'right-left'},
    {k:'both',label:'Either end, it is the same',icon:ART.prop('bothWays'),m:'right-both'}]},
  toyTip:'Pick a word from the tea house menu. Read it from the left, then from the right. Which one do you know?',
  toy:function(api){
    var S=api.state;
    S.w=0;S.dir='';S.t=0;S.at=-1;S.end=false;S.seen={};S.done=false;S.last='';
    function L(){return WORDS[S.w].l.length;}
    function go(dir){S.dir=dir;S.t=0;S.at=-1;S.end=false;}
    api.stepper('Word',1,4,1,function(v){S.w=v-1;S.dir='';S.at=-1;S.end=false;});
    api.button('From the left',function(){go('left');});
    api.button('◀ From the right',function(){go('right');},'go big');
    api.onTick(function(dt){
      if(!S.dir||S.end)return;
      S.t+=dt;var k=Math.floor(S.t/STEP);
      if(k!==S.at&&k<L()){S.at=k;if(window.SFX&&SFX.pop)SFX.pop();}
      if(k>=L()){
        S.at=L()-1;S.end=true;var w=WORDS[S.w],key=S.w+S.dir;S.seen[key]=1;
        if(S.w===3)api.say('Naan! That one is a trickster. It sounds the same from both ends.');
        else if(S.dir==='right')api.say('“'+w.r+'”! You know that word. It means '+w.en+'.');
        else api.say('“'+w.back+'”? The tea house has never sold one of those.');
        if(!S.done&&(S.seen[S.w+'left']&&S.seen[S.w+'right'])){S.done=true;api.ran({word:w.r,back:w.back});}
      }
    });
    api.onDraw(function(){
      UR.bg();
      var w=WORDS[S.w],n=L(),i,on=S.dir&&S.at>=0;
      panel(16,8,488,118,'#fffdf6','#1f8a83');
      UR.c(w.u,260,66,58,'#17395c');
      txt('left',30,34,17,'#7a5320','left','700');txt('right',490,34,17,'#7a5320','right','700');
      if(S.dir){var a=S.dir==='right';arrow(a?440:80,112,a?372:148,112,a?'#1f8a83':'#c97c14',5);}
      /* one tile for each letter. The first letter is the tile on the right */
      var tw=88,gap=10,x0=260+(n*tw+(n-1)*gap)/2;
      for(i=0;i<n;i++){
        var x=x0-tw-i*(tw+gap),ord=S.dir==='left'?n-1-i:i,lit=on&&ord<=S.at,now=on&&ord===S.at&&!S.end;
        panel(x,136,tw,92,lit?'#fff1cc':'#fffdf6',now?'#e4572e':lit?'#c98a22':'#cfdcd6');
        UR.c(w.l[i][0],x+tw/2,166,34,'#17395c');
        txt(lit?w.l[i][1]:'?',x+tw/2,219,21,lit?'#a5301c':'#9aa7b0','center','800');
        if(now){circ(x+tw/2,240,8,'#e4572e','#fff',2);}
      }
      panel(16,252,488,80,'#fff6dc','#e0b86a');
      if(!S.dir)txt('Choose an end and read.',260,300,22,'#7a5320','center','800');
      else{
        var s='';for(i=0;i<=S.at;i++)s+=(i?' - ':'')+w.l[S.dir==='left'?n-1-i:i][1];
        if(S.end){
          var good=S.dir==='right'||S.w===3;
          txt(good?w.r+'!':w.back+'?',40,302,30,good?'#1f6b32':'#a5301c','left','800');
          if(good){UR.pic(w.pic,462,292,68);txt(w.en,416,300,20,'#46647f','right','700');}
          else txt('Not a word you know',488,300,20,'#46647f','right','700');
        }else txt(s,260,302,26,'#17395c','center','800');
      }
    });
  },
  reveal:[
    {who:'anjum',face:'happy',say:function(E){return (E.pred==='right'?'You said the right-hand end, and that is right! ':E.pred==='left'?'You said the left, as in English. That was Rohaan’s guess too. ':'You said either end. That works for naan, but not for much else! ')+'Urdu is read from right to left.';}},
    {who:'anjum',face:'think',say:'From the left, most of the menu was nonsense. From the right, it said {{paani}} and {{roti}}. You have said those words all your life.'},
    {who:'laiba',face:'happy',say:'So nobody gave me new words. They gave me the sounds of my old ones, in a row: p, aa, n, ee. (In English letters, families write that last “ee” as i: paani.)'},
    {who:'rohaan',face:'wow',holds:{rohaan:'note1'},say:'Then the note says... k, e, l, aa. {{kela}}! It is not an aalek. It is a BANANA!'},
    {who:'kajal',face:'worry',say:'I have never eaten an aalek. I would like to change my story. Kaa.'},
    {who:'narrator',scene:'teaHouse',fx:'swish',say:'They run to tell Driver Akram. He is in the tea house across the road, under the green sign that says {{chai}}. It is his third cup.'},
    {who:'akram',face:'think',scene:'teaHouse',say:'A banana! Very good. Tell me, Ustani. Somebody I know would like to know: which side does a person begin to write from?'},
    {who:'anjum',face:'happy',scene:'teaHouse',say:'From the right. Reading and writing both.'},
    {who:'akram',face:'cheer',scene:'teaHouse',say:'From the right. Good. Somebody I know will be glad to hear it.'}
  ],
  why:[
    {q:'But WHY does Urdu start on the right?',a:'Each kind of writing has its own habit. Arabic and Persian also start on the right, and Urdu took most of its letters from them.'},
    {q:'Do Urdu numbers go right to left too?',a:'No, and that is a nice surprise. The biggest part of a number is on the left, just as in English.'},
    {q:'Why are some letters in “paani” stuck together?',a:'Many Urdu letters join up. You will find out how in a later story. Today, find the end where the word starts.'},
    {q:'Hold on. WHY does ی say “ee” in paani, but “e” in kela?',a:'Some letters have more than one job. You already know the word by ear, so your ear picks the right sound.'}
  ],
  turn:[
    {type:'teach',c:'right-ear',q:'Kajal says: “Urdu writing is for people who learn a whole new language first. Kaa!” What do you tell her?',opts:[{t:'Yes, learn all the new words, then read',m:'right-new'},'It is the words you say, put into letters',{t:'No, just look at the shape and guess',m:'right-guess'}],a:1,why:'The letters stand for sounds that you already say, such as p, aa, n, ee.',hint:'Did you know the word paani before today?'},
    {c:'right-start',q:'A shop sign says روٹی. Where is its first letter, the one that says “r”?',opts:['At the right-hand end of the word',{t:'At the left-hand end of the word',m:'right-left'},{t:'At both ends, so it does not matter',m:'right-both'}],a:0,why:'Urdu starts on the right, so “r” is the letter furthest to the right.',hint:'Which way did the finger go when it made a real word?'},
    {type:'order',c:'right-ear',q:'You read کیلا from the right. Put its sounds in the order you hear them.',items:['k','e','l','aa'],why:'k, e, l, aa: kela, a banana. The sounds come in the same order as when you say it.',hint:'Say “kela” very slowly.'},
    {type:'fill',c:'right-start',q:'To read an Urdu word, put your finger on the letter furthest to the ___ and move along from there.',bank:[{t:'left',m:'right-left'},'right','top'],a:'right',why:'The right-hand end is where the word begins.',hint:'Think of the menu in the tea house.'},
    {c:'right-start',hard:true,q:'Which of these words sounds the same from either end?',opts:[{t:'paani, water',m:'right-both'},{t:'roti, flat bread',m:'right-both'},'naan, oven bread'],a:2,why:'Naan is n, aa, n. Turn it round and it is still n, aa, n.',hint:'Say each word’s sounds backwards.'},
    {c:'right-ear',transfer:true,q:'Your cousin says “chai” every day but has never read it. What will help most to read چائے on a cup?',opts:[{t:'Learning what chai means in English',m:'right-new'},{t:'Looking at the cup until the shape gives a clue',m:'right-guess'},'Matching the letters, from the right, to the sounds in “chai”'],a:2,why:'Your cousin already has the word by ear. The letters only have to be matched to its sounds.',hint:'What does your cousin know already?'}
  ],
  more:[
    {c:'right-start',q:'A child reads the Urdu word for “bread” and says “eetor”. What went wrong?',opts:['The reading began at the wrong end',{t:'Nothing: either end is fine in Urdu',m:'right-both'},'The word was spelled wrongly'],a:0,why:'Starting on the left turns roti round. Start on the right and it makes sense.'},
    {c:'right-start',q:'You write an Urdu word on a card. Where do you put the first letter?',opts:[{t:'At the left, then move to the right',m:'right-left'},'At the right, then move to the left',{t:'In the middle, then add to both ends',m:'right-both'}],a:1,why:'Urdu is written from right to left, as well as read that way.'},
    {type:'num',c:'right-ear',q:'Say “paani” slowly: p, aa, n, ee. How many sounds do you hear?',a:4,unit:'sounds',min:1,max:9,step:1,why:'p, aa, n, ee: four sounds. In Urdu that word has four letters too.'},
    {c:'right-ear',q:'You sound out a word and get “k, e, l, aa”. What should you do next?',opts:[{t:'Look it up, because it must be a new word',m:'right-new'},'Say it a little faster and listen for a word',{t:'Forget the sounds and guess from the shape',m:'right-guess'}],a:1,why:'Said quickly, it is kela, a banana. Your ear finishes the job.'}
  ],
  recall:[
    {c:'right-start',q:'In an English word, the first letter is on the left. Where is it in an Urdu word?',opts:[{t:'On the left, the same as in English',m:'right-left'},'On the right, at the other end',{t:'It can be at whichever end you like',m:'right-both'}],a:1,why:'Urdu runs from right to left.',hint:'Remember the finger and the menu.'},
    {c:'right-ear',q:'Which word is spelled out here, sound by sound: n, aa, n?',opts:['Naan, the oven bread',{t:'A new word to look up',m:'right-new'},'Paani, a glass of water'],a:0,why:'Say the sounds one after the other and you hear naan.',hint:'Say it quickly.'},
    {c:'right-start',q:'You see پانی on a tap. Which way does your finger move as you read it?',opts:['From the right to the left',{t:'From the left to the right',m:'right-left'},{t:'Either way gives paani',m:'right-both'}],a:0,why:'Start at the right-hand end and move left: p, aa, n, ee.',hint:'Where does the word begin?'}
  ],
  gadget:{id:'readFinger',name:'Right-Side Pointer',line:'Hang it above your bed or on your book. It points to the side where every Urdu word begins.'},
  next:{beats:[
    {who:'narrator',scene:'yard1',fx:'swish',say:'By evening there is a bright yellow banana on the first panel, the one on the right.'},
    {who:'rohaan',face:'think',scene:'yard1',say:'Hold on. WHY would an onion truck want a banana? And who writes these notes?'},
    {who:'laiba',face:'happy',scene:'yard1',say:'Somebody who drinks tea near the paper. That is one clue. I have written it down.'},
    {who:'narrator',scene:'yard1',say:'The next morning there is a second note. But something has happened to it. And something shiny is sticking out of Kajal’s cup.'}
  ],teaser:'Coming next: The Crow Who Stole the Dots'}
});
})();
