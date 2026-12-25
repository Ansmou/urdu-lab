/* World 1, chapter 3 (1.3): The Letters That Hold Hands. Canvas toy: letters hold hands, and the pieces of the word are counted. */
(function(){
PL.word({id:'anaar',w:'انار anaar',say:'uh-NAAR',room:'1.3',mean:'Pomegranate, a red fruit full of juicy seeds.',ex:'Eat an anaar over a plate, or wear an old shirt.',root:'It came into Urdu from Persian.'});
PL.word({id:'seb',w:'سیب seb',say:'SAYB',room:'1.3',mean:'Apple.',ex:'Kajal dropped a seb into the paint pot. Now it is a blue seb.',root:'It came into Urdu from Persian.'});
PL.word({id:'darwaza',w:'دروازہ darwaza',say:'dar-WAA-za',room:'1.3',mean:'Door.',ex:'Please close the darwaza. The wind is moving the wet paint.',root:'It came into Urdu from Persian.'});

NEXT.concept({id:'join-shape',name:'Letters change shape when they join',world:'w1',room:'1.3',sum:'A letter can look short at the start or middle of a word and long at the end. It is still the same letter, and it keeps its dots.',dinner:'Do your hands look the same when you are holding somebody else’s hand?',home:'Ask someone who writes Urdu to write the letter ن alone, and then the word naan. Find it at the start and at the end. Which end shows its full shape?'});
NEXT.concept({id:'join-gap',name:'One word can have gaps',world:'w1',room:'1.3',sum:'A few letters, such as ا د ر and و, do not join to the letter after them. So one word can be in several pieces.',dinner:'Which has more gaps in Urdu, an apple or a door?',home:'Look at a line of Urdu with a grown-up. Find a word with a small gap inside it. Which letter comes just before the gap?'});

NEXT.misc({id:'join-new',c:'join-shape',kid:'It has not turned into another letter. It has only folded up to make room. Look for its dots.',parent:'Children may think that a joined shape is a different letter.',talk:'Ask: which dots can you see? So which letter is it?'});
NEXT.misc({id:'join-same',c:'join-shape',kid:'A letter alone shows its whole tail. In the middle of a word, the tail is tucked in.',parent:'Children may look for the full alphabet shape inside a word and not find it.',talk:'Ask: how does this letter look when it stands alone?'});
NEXT.misc({id:'join-break',c:'join-gap',kid:'A small gap may only mean that one letter does not join on. Read all the pieces and listen for a word.',parent:'Children may read each piece as a separate word.',talk:'Ask: if you say the pieces together, do you know the word?'});
NEXT.misc({id:'join-all',c:'join-gap',kid:'Most letters join on both sides, but a few hold only one hand: ا, د, ر and و are the ones you meet most.',parent:'Children may think that all letters join to the next one.',talk:'Ask: which letter here is not joined to the one after it?'});

/* join: true = this letter also joins to the letter after it */
var WORDS=[
  {u:'سیب',r:'seb',en:'apple',pic:'sebPic',l:[['س',1],['ی',1],['ب',1]],p:['سیب']},
  {u:'پانی',r:'paani',en:'water',pic:'paaniPic',l:[['پ',1],['ا',0],['ن',1],['ی',1]],p:['پا','نی']},
  {u:'انار',r:'anaar',en:'pomegranate',pic:'anaarPic',l:[['ا',0],['ن',1],['ا',0],['ر',0]],p:['ا','نا','ر']},
  {u:'دروازہ',r:'darwaza',en:'door',pic:'darwazaPic',l:[['د',0],['ر',0],['و',0],['ا',0],['ز',0],['ہ',1]],p:['د','ر','و','ا','ز','ہ']}
];
var COL=['#e4572e','#1f8a83','#6a4f7d','#b36b00','#2f79b7','#a5301c'];

NEXT.episode({
  id:'w1-join',title:'The Letters That Hold Hands',world:'w1',room:'1.3',age:'8+',scene:'yard2',guest:'akram',
  concepts:['join-shape','join-gap'],words:['anaar','seb','darwaza'],
  hook:[
    {who:'narrator',fx:'whoosh',say:'Morning three. The note is short, the ink is blue, and the writer pressed so hard that the pen has gone through the paper.'},
    {who:'rohaan',face:'cheer',holds:{rohaan:'note3'},say:'From the right! Dots counted! I see ا, then a gap. Then نا, then a gap. Then ر. That is THREE words!'},
    {who:'kajal',face:'cheer',say:'Three words! Then the writer wants three pictures. I vote for me, me and me. Kaa!'},
    {who:'laiba',face:'think',say:'But “a” is not a thing, “naa” is not a thing, and nobody can paint an “r”.'},
    {who:'akram',face:'worry',say:'Perhaps the writer did it badly? Perhaps those bits should be stuck together?'},
    {who:'anjum',face:'happy',say:'The writer did it perfectly. Every gap is just where it should be.'},
    {who:'akram',face:'cheer',say:'Perfectly? Ha! I mean... how nice for the writer.'},
    {who:'rohaan',face:'think',say:'Hold on. WHY would anybody leave gaps on purpose?'}
  ],
  predict:{q:'The note has three pieces with small gaps between them: ا نا ر. How many words is that?',c:'join-gap',truth:'one',opts:[
    {k:'one',label:'One word, in three pieces',icon:'<svg viewBox="0 0 100 100"><rect x="8" y="24" width="84" height="52" rx="10" fill="none" stroke="#1f8a83" stroke-width="7"/><path d="M22 50 H34 M44 50 H58 M68 50 H78" stroke="#e4572e" stroke-width="12" stroke-linecap="round"/></svg>'},
    {k:'three',label:'Three short words',icon:'<svg viewBox="0 0 100 100"><g fill="none" stroke="#c97c14" stroke-width="6"><rect x="4" y="32" width="26" height="36" rx="7"/><rect x="37" y="32" width="26" height="36" rx="7"/><rect x="70" y="32" width="26" height="36" rx="7"/></g><path d="M13 50 h8 M46 50 h8 M79 50 h8" stroke="#e4572e" stroke-width="9" stroke-linecap="round"/></svg>',m:'join-break'}]},
  toyTip:'Pick a word and let its letters hold hands. Which letters keep one hand in a pocket? Count the pieces of three words.',
  toy:function(api){
    var S=api.state;
    S.w=1;S.t=0;S.go=false;S.told=false;S.seen={};S.n=0;S.done=false;
    function reset(){S.go=false;S.t=0;S.told=false;}
    api.stepper('Word',1,4,2,function(v){S.w=v-1;reset();});
    api.button('Hold hands ▶',function(){if(S.go&&!S.told)return;reset();S.go=true;},'go big');
    api.button('Let go',function(){reset();});
    api.onTick(function(dt){
      if(!S.go)return;S.t+=dt;
      if(S.t>1.5&&!S.told){
        S.told=true;var w=WORDS[S.w],k=w.p.length;
        if(!S.seen[S.w]){S.seen[S.w]=true;S.n++;}
        if(window.SFX&&SFX.ding)SFX.ding();
        api.say(S.w===0?'All hands held. Seb is one piece, with no gap at all.':S.w===3?'Six letters, and none of them joins to the next. Darwaza is six pieces, and still one word!':'“'+w.r+'”: '+k+' pieces, and one word.');
        if(!S.done&&S.n>=3){S.done=true;api.ran({words:S.n});}
      }
    });
    api.onDraw(function(){
      UR.bg();
      var w=WORDS[S.w],n=w.l.length,i,k=S.go?clamp(S.t/1.2,0,1):0,e=k*k*(3-2*k);
      /* the letters, first one on the right. Each has a right hand; a letter that joins on has a left hand too */
      var tw=n>4?62:78,gap0=n>4?22:34,x=[],pos=260+(n*tw+(n-1)*gap0)/2;
      txt('The letters, one by one',260,26,18,'#7a5320','center','700');
      for(i=0;i<n;i++){x[i]=pos-tw;pos-=tw+gap0-(w.l[i][1]&&i<n-1?(gap0-3)*e:0);}
      var mid=(x[n-1]+x[0]+tw)/2,sh=260-mid;
      for(i=0;i<n;i++){
        var X=x[i]+sh,j=w.l[i][1]&&i<n-1,hy=92;
        panel(X,38,tw,82,'#fffdf6',j?'#1f8a83':i===n-1?'#cfdcd6':'#e4572e');
        UR.c(w.l[i][0],X+tw/2,79,n>4?34:40,'#17395c');
        if(i>0&&w.l[i-1][1])circ(X+tw+5,hy,6.5,'#c08a5c','#7a4a2a',2);
        if(j)circ(X-5,hy,6.5,'#c08a5c','#7a4a2a',2);
        else if(i<n-1){ctx.save();ctx.strokeStyle='#e4572e';ctx.lineWidth=4;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(X-gap0/2+1,hy-8);ctx.lineTo(X-gap0/2+1,hy+8);ctx.stroke();ctx.restore();}
      }
      /* the pieces */
      panel(12,134,496,92,'#eef7f5','#a9cfc9');
      if(S.go&&S.t>1){
        var m=w.p.map(function(p){return Math.max(34,UR.size(p,44).w+18);}),tot=m.reduce(function(a,b){return a+b+10;},-10),px=260+tot/2,f=Math.min(1,460/tot);
        ctx.save();ctx.translate(260,0);ctx.scale(f,1);ctx.translate(-260,0);
        w.p.forEach(function(p,q){px-=m[q];rr2(px,144,m[q],72,9);ctx.fillStyle='#fffdf6';ctx.fill();ctx.strokeStyle=COL[q];ctx.lineWidth=3.4;ctx.stroke();UR.c(p,px+m[q]/2,180,44,COL[q]);px-=10;});
        ctx.restore();
      }else txt('Pieces',260,188,20,'#8fb3ad','center','800');
      /* the word */
      panel(12,234,330,98,'#fff6dc','#e0b86a');
      if(S.told){UR.pic(w.pic,54,283,68);UR.c(w.u,266,282,42,'#17395c',130);txt(w.r,96,276,21,'#1f6b32','left','800');txt(w.en,96,302,17,'#7a5320','left','700');}
      else txt('One word?',177,290,22,'#8a7a5a','center','800');
      panel(350,234,158,98,'#fffdf6','#d9c7a6');
      txt(S.told?w.p.length:'?',392,302,50,S.told?'#e4572e':'#b9ad90','center','800');
      txt(S.told&&w.p.length===1?'piece':'pieces',424,290,20,'#46647f','left','700');
      txt('Tried: '+S.n,392,254,17,'#7a5320','left','700');
    });
  },
  reveal:[
    {who:'anjum',face:'happy',say:function(E){return (E.pred==='one'?'You said one word. Yes! ':'You said three words. It does look that way, with those gaps. ')+'Read the pieces together: a, naa, r. {{anaar}}, a pomegranate.';}},
    {who:'anjum',face:'think',say:'Most letters hold hands on both sides. A few hold only one hand, the right one. After ا, د, ر or و there is a small gap, and the word goes on.'},
    {who:'laiba',face:'happy',say:'{{seb}} has no gap. {{darwaza}} is all gaps! And ن shrinks when it joins, but its dot is still there. I can always find it by its dot.'},
    {who:'rohaan',face:'wow',say:'So letters are like me at the tea house. Alone, I take up the whole bench. With friends, I squeeze in!'},
    {who:'kajal',face:'think',say:'Then paint one pomegranate. I accept. I will help by eating it first. Kaa!'},
    {who:'narrator',scene:'yard3',fx:'swish',say:'While the red paint dries, Laiba turns the note over.'},
    {who:'laiba',face:'wow',scene:'yard3',holds:{laiba:'note3back'},say:'Look! The same word, five times. The first one falls over. The last one is almost beautiful.'},
    {who:'rohaan',face:'think',scene:'yard3',say:'Somebody was practising! Clue number three.'},
    {who:'akram',face:'smug',scene:'yard3',say:'Practising? Well, well. Somebody I know says that number five took all evening. More tea, anyone?'}
  ],
  why:[
    {q:'But WHY do letters change when they join?',a:'It keeps the pen moving. A long tail in the middle of a word would be in the way, so it is saved for the end.'},
    {q:'Which letters do not join on?',a:'There are ten: ا د ڈ ذ ر ڑ ز ژ و and ے. You will meet ا د ر and و the most.'},
    {q:'Then how do I know where a word ends?',a:'The gap between two words is often a little wider. And your ear helps: when you hear a word you know, you have reached the end.'},
    {q:'Can a letter lose its dots when it joins?',a:'No, the dots stay with it, so they are good clues. One letter even gains some: ی has no dots alone, but two below when it joins on.'}
  ],
  turn:[
    {type:'teach',c:'join-gap',q:'Kajal looks at پانی, water. “I see two pieces. So it is two words. Kaa!” What do you tell her?',opts:[{t:'Yes, each piece is a word of its own',m:'join-break'},{t:'No, all the letters should be stuck together',m:'join-all'},'No, ا does not join on, but the word carries on'],a:2,why:'In paani, the ا holds only one hand. So there is a gap after it, and then “nee”.',hint:'Say the two pieces together.'},
    {c:'join-shape',q:'ن alone has a deep bowl. At the start of نان it is a small bump with one dot on top. What has happened?',opts:['It is the same letter, folded up to join',{t:'It has turned into another letter',m:'join-new'},{t:'It is a mistake: ن keeps its bowl',m:'join-same'}],a:0,why:'A letter can change its shape when it joins. The one dot above tells you it is still ن.',hint:'What stayed the same?'},
    {type:'num',c:'join-gap',q:'In روٹی, roti, the ر does not join on, and و does not join on. The last two letters are joined. How many pieces?',a:3,unit:'pieces',min:0,max:8,step:1,wrong:{'1':'join-all'},why:'ر is one piece, و is one piece, and ٹی is one piece. That makes 3, and one word.',hint:'Cut the word after ر and after و.'},
    {type:'fill',c:'join-gap',q:'In the middle of a word, straight after ا, د, ر or و, you will see ___.',bank:['a small gap',{t:'a new word',m:'join-break'},{t:'a joining line',m:'join-all'}],a:'a small gap',why:'They can join to the letter before them, on the right. They do not join to the next one, so there is a gap.',hint:'Where were the gaps in anaar?'},
    {c:'join-gap',hard:true,q:'Which of these words is in one piece, with no gap at all?',opts:[{t:'انار',m:'join-all'},'تتلی',{t:'روٹی',m:'join-all'}],a:1,why:'All the letters of titli hold hands. Anaar has a gap after each ا. Roti has gaps after ر and و.',hint:'Look for ا, ر or و inside the word.'},
    {c:'join-shape',transfer:true,q:'A learner has only seen letters on alphabet cards. She cannot find ب anywhere in بلی. What would help her?',opts:[{t:'Telling her that this word has no ب',m:'join-new'},'Showing her its dot and its short shape',{t:'Writing the word again with a full long ب',m:'join-same'}],a:1,why:'At the start of a word ب is short, but one dot below gives it away.',hint:'Shapes fold. What does not change?'}
  ],
  more:[
    {c:'join-shape',q:'Where does ب usually show its whole long boat?',opts:[{t:'Everywhere: its shape is the same all over a word',m:'join-same'},'At the end of a word, or alone',{t:'Nowhere: it becomes a new letter',m:'join-new'}],a:1,why:'In seb, سیب, the ب is at the end, so it shows the long boat.'},
    {c:'join-shape',q:'You see a small bump with three dots below it at the start of a word. Which letter is it?',opts:['پ, folded up to join',{t:'A new letter with no name yet',m:'join-new'},'ن, because it is a bump'],a:0,why:'Three dots below mean pe, even when the boat is folded up small.'},
    {type:'num',c:'join-gap',q:'The word دن, din, means day. د does not join on. How many pieces is it in?',a:2,unit:'pieces',min:0,max:7,step:1,wrong:{'1':'join-all'},why:'د stands alone, and then comes ن. Two pieces, one word.'},
    {c:'join-gap',q:'A sign has one word, with a small gap in the middle. What is the likely reason?',opts:[{t:'The painter left out a letter',m:'join-all'},{t:'It must really be two words',m:'join-break'},'One letter there does not join on'],a:2,why:'Letters such as ا, د, ر and و leave a small gap after them.'}
  ],
  recall:[
    {c:'dots-where',q:'Which letter has just one dot, and has it below?',opts:[{t:'پ',m:'dots-place'},'ب',{t:'ن',m:'dots-count'}],a:1,why:'One dot below is be, as in billi. ن has one dot too, but it is above.',hint:'Count, then look underneath.'},
    {c:'right-start',q:'You open an Urdu storybook to a line of writing. Where does the line begin?',opts:[{t:'On the left side of the page',m:'right-left'},'On the right side of the page',{t:'On the side you like better',m:'right-both'}],a:1,why:'Words and whole lines of Urdu begin on the right.',hint:'Think of the finger.'},
    {c:'dots-same',q:'Rain washes the dots off a sign. Why is it hard to read now?',opts:['Several letters share a shape',{t:'It looks less pretty than before',m:'dots-deco'},'The letters are now shorter'],a:0,why:'Without dots, letters such as ب and ت look the same.',hint:'Think of the boat with no dots.'}
  ],
  gadget:{id:'letterChain',name:'Letter Chain',line:'Three links hold hands. The fourth keeps one hand in its pocket. It is not being rude. It is just the letter ا.'},
  next:{beats:[
    {who:'rohaan',face:'happy',scene:'yard3',say:'Banana, butterfly, pomegranate. One panel left, at the far end!'},
    {who:'kajal',face:'smug',scene:'yard3',say:'I should tell you that I wrote the notes. With my feet. In the dark. Kaa!'},
    {who:'laiba',face:'think',scene:'yard3',say:'A tall crow who drinks tea and practises all evening. I will put a question mark next to that.'},
    {who:'narrator',scene:'yard3',say:'The fourth note comes with a puzzle inside it: one word that can mean two opposite things.'}
  ],teaser:'Coming next: Here or There?'}
});
})();
