/* World 1, chapter 2 (1.2): The Crow Who Stole the Dots. Canvas toy: press dots on to one boat shape and see which letter it becomes. */
(function(){
PL.word({id:'titli',w:'تتلی titli',say:'TI-tlee',room:'1.2',mean:'Butterfly.',ex:'A titli sat on the wet paint and got a blue foot.',root:'It comes from Sanskrit, a very old language of South Asia.'});
PL.word({id:'patli',w:'پتلی patli',say:'PUTT-lee',room:'1.2',mean:'Thin, for a she-word.',ex:'That is a very patli roti. I can see through it!'});
PL.word({id:'billi',w:'بلی billi',say:'BIL-lee',room:'1.2',mean:'Cat.',ex:'The billi is asleep on the warm engine.',root:'It comes from Sanskrit, a very old language of South Asia.'});

NEXT.concept({id:'dots-same',name:'Dots tell letters apart',world:'w1',room:'1.2',sum:'Several Urdu letters have exactly the same shape. The dots are part of the letter and tell you which one it is.',dinner:'If all the dots fell off an Urdu page, what would happen?',home:'Draw the long boat shape four times. Add one dot below, three below, two above, and a small ط on top. Ask someone who reads Urdu to say the letters.'});
NEXT.concept({id:'dots-where',name:'How many dots, and where',world:'w1',room:'1.2',sum:'To know the letter, count its dots and see whether they are above it or below it.',dinner:'Which has more dots, the word for butterfly or the word for thin?',home:'Look at one line of any Urdu writing. Count the dots above the line, then the dots below it.'});

NEXT.misc({id:'dots-deco',c:'dots-same',kid:'They look like decoration, but they do a job. Without them the letter has no name.',parent:'Children may leave dots out, thinking they are only decoration.',talk:'Ask: what is this letter if I cover its dots?'});
NEXT.misc({id:'dots-boat',c:'dots-same',kid:'Look past the boat. Two letters can share a shape and still be as different as b and t.',parent:'Children may read every boat-shaped letter as the same one.',talk:'Ask: what is different about these two letters?'});
NEXT.misc({id:'dots-count',c:'dots-where',kid:'The number is half the answer. Three below is pe. Three above is a different letter.',parent:'Children may count the dots but not notice whether they are above or below.',talk:'Ask: are they on top or underneath?'});
NEXT.misc({id:'dots-place',c:'dots-where',kid:'The place is half the answer. Now count them as well.',parent:'Children may notice that dots are below, but not how many there are.',talk:'Ask: how many can you count?'});

/* [dots][place 1 = below, 2 = above] */
var LET={
  '11':{u:'ب',n:'be',s:'b',w:'billi',wu:'بلی',pic:'billiPic'},
  '31':{u:'پ',n:'pe',s:'p',w:'paani',wu:'پانی',pic:'paaniPic'},
  '22':{u:'ت',n:'te',s:'soft t',w:'titli',wu:'تتلی',pic:'titliPic'},
  '32':{u:'ث',n:'se',s:'s',w:'',wu:'',pic:''},
  hat:{u:'ٹ',n:'tte',s:'hard t',w:'truck',wu:'ٹرک',pic:'truckPic'}
},ORDER=['11','31','22','hat','32'];

NEXT.episode({
  id:'w1-dots',title:'The Crow Who Stole the Dots',world:'w1',room:'1.2',age:'8+',scene:'yard1',
  concepts:['dots-same','dots-where'],words:['titli','patli','billi'],
  hook:[
    {who:'narrator',fx:'wind',say:'The second note is pinned at the very top of the truck door. Even Ustani Anjum needs her ladder to reach it.'},
    {who:'rohaan',face:'cheer',holds:{rohaan:'note2'},say:'I start on the RIGHT this time. And it says ٮٮلی... two bumps, a tall line and a tail. Hold on. WHY is there not one dot on it?'},
    {who:'laiba',face:'think',say:'Look, the paper is sticky all over. The dots were bits of shiny tape, the kind painters put on trucks. Somebody has taken them off.'},
    {who:'kajal',face:'smug',say:'How terrible. Who would do such a thing? I was asleep. Also, I was somewhere else. Kaa!'},
    {who:'narrator',say:'Something glitters in the teacup where Kajal keeps her treasures.'},
    {who:'rohaan',face:'happy',say:'It does not matter. Dots are only decoration, like the flowers on a truck. We can read it without them.'},
    {who:'anjum',face:'think',say:'Can we? Here is a letter shaped like a boat. No dots. Tell me its name, and I will paint your bicycle for free.'},
    {who:'rohaan',face:'worry',say:'It is... a boat?'}
  ],
  predict:{q:'Several different letters share this boat shape. How can a reader usually tell which one it is?',c:'dots-same',truth:'dots',opts:[
    {k:'dots',label:'By its dots: how many, and where',icon:ART.prop('shinyDots')},
    {k:'size',label:'By how long the boat is',icon:'<svg viewBox="0 0 100 100"><path d="M10 40 Q14 62 50 62 Q86 62 90 40" fill="none" stroke="#17395c" stroke-width="9" stroke-linecap="round"/><path d="M12 82 H88 M12 74 V90 M88 74 V90" stroke="#e4572e" stroke-width="5" stroke-linecap="round"/></svg>'},
    {k:'same',label:'You cannot: they are all one letter',icon:'<svg viewBox="0 0 100 100"><path d="M10 20 Q14 38 50 38 Q86 38 90 20 M10 58 Q14 76 50 76 Q86 76 90 58" fill="none" stroke="#17395c" stroke-width="9" stroke-linecap="round"/></svg>',m:'dots-boat'}]},
  toyTip:'Choose how many dots, and if they go below or above. Press them on. Find three letters. The little ط is a hat: try it too!',
  toy:function(api){
    var S=api.state;
    S.n=1;S.p=1;S.cur=null;S.t=9;S.found={};S.count=0;S.done=false;
    function add(k){
      S.cur=k;S.t=0;
      if(LET[k]&&!S.found[k]){S.found[k]=true;S.count++;}
      if(window.SFX){if(LET[k]&&SFX.ding)SFX.ding();else if(SFX.almost)SFX.almost();}
      var l=LET[k];
      if(k==='32')api.say('Three above is “se”. It says s. Not many everyday words begin with it, so you will meet it later.');
      else if(k==='hat')api.say('No dots, but a little ط for a hat. This is “tte”, a hard t, as in truck. Curl your tongue back!');
      else if(l)api.say('That is “'+l.n+'” (say “'+l.n.charAt(0)+'ay”). It says '+l.s+', as in '+l.w+'.');
      else if(k.charAt(0)==='0')api.say('No dots at all. Nobody can say which letter that is.');
      else api.say('No letter with this boat has its dots like that. Try again!');
      if(!S.done&&S.count>=3){S.done=true;api.ran({found:S.count});}
    }
    api.stepper('Dots',0,3,1,function(v){S.n=v;S.cur=null;});
    api.stepper('Below or above',1,2,1,function(v){S.p=v;S.cur=null;});
    api.button('Press them on ▶',function(){add(S.n===0?'0':''+S.n+S.p);},'go big');
    api.button('The little ط hat',function(){add('hat');});
    api.button('Start again',function(){S.cur=null;});
    api.onTick(function(dt){S.t+=dt;});
    function dots(cx,cy,n,p,k){
      var y=cy+(p===1?46:-44)-(1-k)*(p===1?-40:40),r=8.5;
      if(n===1)UR.dot(cx,y,r);
      if(n>=2){UR.dot(cx-13,y,r);UR.dot(cx+13,y,r);}
      if(n===3)UR.dot(cx,y+(p===1?17:-17),r);
    }
    api.onDraw(function(){
      UR.bg();
      panel(12,8,306,250,'#fffdf6','#1f8a83');
      var k=clamp(S.t/.35,0,1),l=S.cur&&LET[S.cur],cx=165,cy=124;
      if(l&&S.t>.35)UR.c(l.u,cx,cy,150,'#17395c');
      else{
        UR.c('ٮ',cx,cy,150,'#17395c');
        if(S.cur==='hat'){UR.c('ط',cx,cy-50-(1-k)*30,30,'#e4572e');}
        else if(S.cur)dots(cx,cy,S.cur==='0'?0:S.n,S.p,k);
        else{ctx.globalAlpha=.35;dots(cx,cy,S.n,S.p,1);ctx.globalAlpha=1;}
      }
      if(l&&S.t>.35){txt(l.n+' says “'+l.s+'”',165,242,22,'#1f6b32','center','800');}
      else if(S.cur&&S.t>.35)txt(S.cur==='0'?'Which letter? Nobody knows':'Not a letter here',165,242,20,'#a5301c','center','800');
      else txt(S.n===0?'no dots':S.n+(S.n===1?' dot ':' dots ')+(S.p===1?'below':'above'),165,242,20,'#7a5320','center','700');
      /* the word that begins with it */
      panel(12,266,306,66,'#fff6dc','#e0b86a');
      if(l&&l.w&&S.t>.35){UR.pic(l.pic,48,299,54);txt(l.w,88,306,22,'#17395c','left','800');UR.c(l.wu,254,298,30,'#17395c',110);}
      else txt(S.cur==='32'&&S.t>.35?'A word for later':'A word with it goes here',165,306,18,'#8a7a5a','center','700');
      /* what has been found */
      panel(328,8,180,324,'#fffdf6','#d9c7a6');
      txt('Found: '+S.count+' of 5',418,34,18,'#17395c','center','800');
      ORDER.forEach(function(key,i){
        var y=46+i*57,f=S.found[key];
        panel(338,y,160,50,f?'#dff2e1':'#f1ede2',f?'#2f8f46':'#d9cfb8');
        if(f){UR.c(LET[key].u,456,y+25,30,'#17395c');txt(LET[key].n,350,y+32,20,'#1f6b32','left','800');}
        else txt('?',418,y+33,22,'#a89c80','center','800');
      });
    });
  },
  reveal:[
    {who:'anjum',face:'happy',say:function(E){return (E.pred==='dots'?'You said the dots, and you were right! ':E.pred==='size'?'You said the length. A letter can be long or short, and it keeps its name. ':'You said they were all one letter. They look like it, until the dots arrive! ')+'Same boat, different dots, different letter.';}},
    {who:'anjum',face:'think',say:'One below is ب, be (say “bay”). Three below is پ, pe (“pay”). Two above is ت, te (“tay”). So count them, and look where they are.'},
    {who:'laiba',face:'think',holds:{laiba:'note2'},say:'Then I can think of two words that fit. With three dots below and two above, it says {{patli}}: thin. With two and two, all above, it says {{titli}}: butterfly.'},
    {who:'rohaan',face:'wow',say:'Patli needs 3 and 2. That is five dots. Titli needs 2 and 2. That is four. How many are in the cup?'},
    {who:'kajal',face:'worry',say:'Four. I counted five, but one was a crumb. Here. They were very shiny. Kaa.'},
    {who:'rohaan',face:'cheer',holds:{rohaan:'note2b'},say:'Four dots! It is a BUTTERFLY! And if it had one dot below at the front, like {{billi}}, it would start with b.'},
    {who:'narrator',scene:'yard2',fx:'swish',say:'By lunchtime there is a pink butterfly on the second panel. Driver Akram comes to see it, with a cup of tea.'},
    {who:'akram',face:'think',scene:'yard2',say:'Somebody I know mixes up those two. Pe is three below, yes? And te is two on top?'},
    {who:'anjum',face:'happy',scene:'yard2',say:'Exactly that. Tell somebody that everyone mixes them up at first. I once painted a very thin butterfly.'}
  ],
  why:[
    {q:'But WHY use the same shape again and again?',a:'It saves work. A few shapes and some dots give you many letters. You learn one boat and get several letters.'},
    {q:'What if I forget a dot?',a:'Then you may have written a different letter. Good writers go back and check their dots, as you check full stops.'},
    {q:'Why does ٹ wear a hat and not dots?',a:'It is a small ط. It marks sounds made with the tongue curled back, as in truck and roti.'},
    {q:'Are the dots round?',a:'In this kind of writing they look like little diamonds. That is the mark a wide pen makes when it touches the paper.'}
  ],
  turn:[
    {type:'teach',c:'dots-same',q:'Kajal says: “I took the dots off a word. It is still the same word, only tidier. Kaa!” What do you tell her?',opts:[{t:'Yes, dots are there to look pretty',m:'dots-deco'},{t:'Yes, a boat is a boat, whatever sits on it',m:'dots-boat'},'No, now we cannot tell which letters they are'],a:2,why:'Dots are part of the letter. Without them, ب, پ and ت all look the same.',hint:'What did the note look like with no dots?'},
    {c:'dots-where',q:'Which one of these is pe, the first letter of paani?',opts:['پ',{t:'ث',m:'dots-count'},{t:'ب',m:'dots-place'}],a:0,why:'Pe has three dots, and they are below. ث has three above, and ب has one below.',hint:'Three dots, underneath.'},
    {type:'num',c:'dots-where',q:'The word titli is تتلی. How many dots does it need in all?',a:4,unit:'dots',min:0,max:9,step:1,why:'Two letters te, with two dots each: 2 and 2 make 4. The l and the last letter have none here.',hint:'It has the letter te twice.'},
    {type:'fill',c:'dots-where',q:'Be has one dot below. Te has two dots ___.',bank:['above',{t:'below',m:'dots-count'},'inside'],a:'above',why:'The dots of te sit on top, like two people in a boat.',hint:'Think of the word titli.'},
    {c:'dots-where',hard:true,q:'A note says پتلی. The wind blows away two of the three dots below. Which sound does the word start with now?',opts:[{t:'Still p, as in paani: its dot is below',m:'dots-place'},'b, as in billi: it has one dot, below',{t:'n, as in naan: it has just one dot',m:'dots-count'}],a:1,why:'Three dots below is pe. Take two away, and one below is be. Lost dots can change a letter.',hint:'Count the dots that are left. Then look where they are.'},
    {c:'dots-same',transfer:true,q:'A birthday card says بلی, and a glitter dot has fallen off. What should you do before you give it to someone?',opts:[{t:'Leave it, as glitter is decoration',m:'dots-deco'},'Put it back in the right place, under the first letter',{t:'Put it back anywhere on the word',m:'dots-count'}],a:1,why:'One dot below makes the first letter ب. Then the card says billi, a cat.',hint:'Is that dot only pretty, or does it have a job?'}
  ],
  more:[
    {c:'dots-same',q:'ب and ت have the same shape. Are they the same letter?',opts:[{t:'Yes, because the boat is the same',m:'dots-boat'},'No, because the dots are different',{t:'Yes, because dots are just pretty',m:'dots-deco'}],a:1,why:'One dot below makes b. Two dots above make t.'},
    {c:'dots-same',q:'A child writes پانی and leaves out every dot. What is the trouble?',opts:['A reader cannot be sure which letters they are',{t:'None, since dots are an extra',m:'dots-deco'},'The word is too short to read now'],a:0,why:'The dots tell us that the word begins with pe.'},
    {type:'num',c:'dots-where',q:'The letter pe has some dots below it. How many?',a:3,unit:'dots',min:0,max:8,step:1,wrong:{'1':'dots-place'},why:'Three below is pe. One below is be.'},
    {c:'dots-where',q:'You see a boat with two dots on top. Which sound does it make?',opts:[{t:'b, as in billi',m:'dots-boat'},'t, as in titli',{t:'n, as in naan',m:'dots-place'}],a:1,why:'Two above is te, a soft t. The n of naan has only one dot on top.'}
  ],
  recall:[
    {c:'right-start',q:'You see بلی on a food bowl. Which end holds its first letter?',opts:['The right-hand end',{t:'The left-hand end',m:'right-left'},{t:'Whichever end is nearer',m:'right-both'}],a:0,why:'Urdu words begin on the right. Here that is ب, the b of billi.',hint:'Which side does Urdu start from?'},
    {c:'right-ear',q:'You sound out a new sign and hear “r, o, t, ee”. What does it say?',opts:[{t:'A word you must look up first',m:'right-new'},{t:'Something shaped like a wave',m:'right-guess'},'Roti, the flat bread you eat'],a:2,why:'Put the sounds together and your ear knows the word.',hint:'Say the sounds faster.'},
    {c:'right-start',q:'Somebody reads پانی, paani, as “eenaap”. What have they done?',opts:['Read it from left to right',{t:'Read it the usual way for Urdu',m:'right-left'},'Missed out two of the letters'],a:0,why:'From the left, the sounds of paani come out in the wrong order.',hint:'Say the sounds of “ee, n, aa, p” backwards.'}
  ],
  gadget:{id:'dotTin',name:'Tin of Dots',line:'Shiny, diamond-shaped, and all counted. The lid shuts tight. Kajal has already tried it.'},
  next:{beats:[
    {who:'laiba',face:'think',say:'That note was pinned very high. So the writer is somebody tall. Clue number two.'},
    {who:'kajal',face:'smug',say:'I am very tall when I am on the roof. It could be me. Kaa!'},
    {who:'rohaan',face:'happy',say:'A banana and a butterfly. What sort of truck is that?'},
    {who:'narrator',fx:'swish',say:'On the third morning Rohaan reads the new note from the right, counts every dot, and still scratches his head. It seems to have three words on it.'}
  ],teaser:'Coming next: The Letters That Hold Hands'}
});
})();
