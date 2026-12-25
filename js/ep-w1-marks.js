/* World 1, chapter 4 (1.4): Here or There? Canvas toy: put each of the three small marks on the first letter and hear what the word becomes. */
(function(){
PL.word({id:'bakri',w:'بکری bakri',say:'BUCK-ree',room:'1.4',mean:'Goat (a she-goat).',ex:'The bakri has eaten my hat.',root:'It comes from Sanskrit, a very old language of South Asia.'});
PL.word({id:'idhar',w:'اِدھر idhar',say:'IH-dhur (i as in sit)',room:'1.4',mean:'Here, this way.',ex:'Come idhar and hold the ladder.'});
PL.word({id:'udhar',w:'اُدھر udhar',say:'U-dhur (u as in put)',room:'1.4',mean:'There, that way.',ex:'The tea house is udhar, across the road.'});

NEXT.concept({id:'mark-short',name:'Three small marks for short sounds',world:'w1',room:'1.4',sum:'Zabar (above) says a short a, zer (below) says a short i, and pesh (a small curl above) says a short u.',dinner:'If the first letter of “idhar” had a pesh and not a zer, what would the word say?',home:'Say idhar and udhar with someone who speaks Urdu. Point near for one and far for the other. Get faster and faster!'});
NEXT.concept({id:'mark-guess',name:'Everyday Urdu leaves the marks out',world:'w1',room:'1.4',sum:'Books, signs and messages usually leave the small marks out. You use the rest of the sentence to choose the right word.',dinner:'How do we know which word somebody means when two words look the same?',home:'Ask a grown-up to show you a line of Urdu with no small marks. Ask: “How do you know what it says?”'});

NEXT.misc({id:'mark-dot',c:'mark-short',kid:'A dot belongs to the letter. A mark is a visitor: it only adds a short sound, and the letter stays the same.',parent:'Children may mix up the dots of a letter with the small vowel marks.',talk:'Ask: is this part of the letter, or a sound sitting on it?'});
NEXT.misc({id:'mark-letter',c:'mark-short',kid:'It is not one more letter in the row. It sits above or below a letter and gives it a short sound.',parent:'Children may count a mark as a letter of its own.',talk:'Ask: how many letters does this word have, without the marks?'});
NEXT.misc({id:'mark-wrong',c:'mark-guess',kid:'Nothing is wrong with it. Everyday Urdu usually leaves the marks out, and readers fill them in.',parent:'Children may think that a word without marks has been spelled wrongly.',talk:'Ask: can you find the marks on this packet? Can people still read it?'});
NEXT.misc({id:'mark-any',c:'mark-guess',kid:'Both can be real words, but only one makes sense there. Read the rest and see.',parent:'Children may pick either reading and not check it against the sentence.',talk:'Ask: does that word fit the rest of the sentence?'});

var MK=[['zabar','\u064E','a','a small line above'],['zer','\u0650','i','a small line below'],['pesh','\u064F','u','a small curl above']];
/* r: what each mark makes. null = not a word you hear at home */
var WORDS=[
  {a:'ا',b:'دھر',r:[null,['idhar','here','herePic'],['udhar','there','therePic']]},
  {a:'ا',b:'س',r:[null,['iss','this','thisPic'],['uss','that','thatPic']]},
  {a:'د',b:'ن',r:[null,['din','day','dinPic'],null]},
  {a:'پ',b:'ل',r:[['pal','a moment','palPic'],null,['pul','a bridge','pulPic']]}
];

NEXT.episode({
  id:'w1-marks',title:'Here or There?',world:'w1',room:'1.4',age:'8+',scene:'yard3',
  concepts:['mark-short','mark-guess'],words:['bakri','idhar','udhar'],
  hook:[
    {who:'narrator',fx:'wind',say:'Morning four. The note is pinned up beside panel one. It is written on the back of an old map, and it has two words: بکری ادھر.'},
    {who:'laiba',face:'happy',holds:{laiba:'note4'},say:'The first word is bakri. A goat! That is panel number four.'},
    {who:'rohaan',face:'cheer',say:'And the second is idhar, “here”. A goat, HERE! Where? Goat? Goat! Come out!'},
    {who:'kajal',face:'worry',say:'If there is a goat here, it owes me a biscuit. Kaa!'},
    {who:'laiba',face:'think',say:'Wait. I read it as udhar, “there”. A goat, there.'},
    {who:'rohaan',face:'wow',say:'Idhar? Udhar? Here? There? They are OPPOSITES! And they are spelled with the same letters!'},
    {who:'anjum',face:'smug',say:'You are both reading well. Something very small is missing from that word. Smaller than a dot.'},
    {who:'rohaan',face:'think',say:'Hold on. WHY would a writer leave out the bit that matters?'}
  ],
  predict:{q:'ادھر can be read as idhar (here) or udhar (there). What is missing that would tell us which?',c:'mark-short',truth:'mark',opts:[
    {k:'mark',label:'A small mark for a short sound',icon:'<svg viewBox="0 0 100 100"><path d="M22 34 L52 20" stroke="#e4572e" stroke-width="9" stroke-linecap="round"/><path d="M58 60 V88" stroke="#17395c" stroke-width="12" stroke-linecap="round"/><path d="M70 40 Q62 24 74 23 Q84 24 80 33 Q76 41 64 42" fill="none" stroke="#e4572e" stroke-width="7" stroke-linecap="round"/></svg>'},
    {k:'dot',label:'One more dot on a letter',icon:'<svg viewBox="0 0 100 100"><path d="M12 40 Q16 64 50 64 Q84 64 88 40" fill="none" stroke="#17395c" stroke-width="10" stroke-linecap="round"/><path d="M50 74 l11 11 l-11 11 l-11 -11z" fill="#e4572e"/></svg>',m:'mark-dot'},
    {k:'letter',label:'A whole letter at the front',icon:'<svg viewBox="0 0 100 100"><path d="M82 18 V84" stroke="#e4572e" stroke-width="13" stroke-linecap="round" stroke-dasharray="14 12"/><path d="M12 60 Q30 86 60 66" fill="none" stroke="#17395c" stroke-width="11" stroke-linecap="round"/></svg>',m:'mark-letter'}]},
  toyTip:'Put a mark on the first letter and read the word. Can you make two real words from the same letters?',
  toy:function(api){
    var S=api.state;
    S.w=0;S.m=1;S.on=-1;S.t=9;S.all=false;S.found={};S.n=0;S.done=false;
    function put(m){
      S.on=m;S.t=0;
      var r=WORDS[S.w].r[m],k=S.w+'-'+m;
      if(r&&!S.found[k]){S.found[k]=true;S.n++;}
      if(window.SFX){if(r&&SFX.ding)SFX.ding();else if(!r&&SFX.almost)SFX.almost();}
      if(r)api.say('With '+MK[m][0]+' it says “'+r[0]+'”: '+r[1]+'.');
      else api.say('With '+MK[m][0]+'? That is not an everyday word.');
      var two=WORDS[S.w].r.filter(function(x,i){return x&&S.found[S.w+'-'+i];}).length;
      if(!S.done&&two>=2){S.done=true;api.ran({words:S.n});}
    }
    api.stepper('Word',1,4,1,function(v){S.w=v-1;S.on=-1;S.all=false;});
    api.stepper('Mark',1,3,2,function(v){S.m=v-1;S.on=-1;S.all=false;});
    api.button('Put it on ▶',function(){S.all=false;put(S.m);},'go big');
    api.button('All three, one by one',function(){S.all=true;put(0);});
    api.button('Start again',function(){S.on=-1;S.all=false;});
    api.onTick(function(dt){
      S.t+=dt;
      if(S.all&&S.t>2.4){if(S.on<2)put(S.on+1);else S.all=false;}
    });
    api.onDraw(function(){
      UR.bg();
      var w=WORDS[S.w],i,on=S.on,r=on>=0?w.r[on]:null;
      /* the three marks */
      for(i=0;i<3;i++){
        var y=8+i*62,cur=on>=0?on===i:S.m===i;
        panel(12,y,196,56,cur?'#fff1cc':'#fffdf6',cur?'#c98a22':'#d9cfb8');
        UR.c('ا'+MK[i][1],176,y+28,34,cur?'#c4442e':'#7a5320');
        txt(MK[i][0],24,y+25,20,'#17395c','left','800');txt('short '+MK[i][2],24,y+47,17,'#46647f','left','700');
      }
      /* the word */
      panel(218,8,290,180,'#fffdf6','#1f8a83');
      if(on>=0){
        var drop=(1-clamp(S.t/.3,0,1))*-14;
        ctx.save();ctx.translate(0,drop*(on===1?-1:1)*.4);UR.c(w.a+MK[on][1]+w.b,363,92,84,'#17395c',250);ctx.restore();
      }else UR.c(w.a+w.b,363,92,84,'#17395c',250);
      txt(on>=0?MK[on][0]+', '+MK[on][3]:'no marks, as on most signs',363,178,17,'#7a5320','center','700');
      /* what it says */
      panel(12,198,496,64,on<0?'#f1ede2':r?'#dff2e1':'#ffe9e2',on<0?'#d9cfb8':r?'#2f8f46':'#d99a86');
      if(on<0)txt('What will it say?',260,238,21,'#8a7a5a','center','800');
      else if(r){UR.pic(r[2],54,230,58);txt(r[0]+'!',98,240,28,'#1f6b32','left','800');txt(r[1],490,239,21,'#46647f','right','700');}
      else txt('Not an everyday word',260,238,20,'#a5301c','center','800');
      /* real words found */
      panel(12,270,496,62,'#fff6dc','#e0b86a');
      var got=[];WORDS.forEach(function(W,a){W.r.forEach(function(x,b){if(x&&S.found[a+'-'+b])got.push(x[0]);});});
      txt('Real words found: '+S.n+' of 7',260,293,18,'#7a5320','center','800');
      txt(got.length?got.join('  '):'...',260,320,19,'#17395c','center','800');
    });
  },
  reveal:[
    {who:'anjum',face:'happy',say:function(E){return (E.pred==='mark'?'You said a small mark, and that is it. ':E.pred==='dot'?'You said a dot. Dots belong to letters, and these letters have all of theirs. ':'You said a letter. All the letters are there already. ')+'The missing thing is a mark for a short sound.';}},
    {who:'anjum',face:'think',say:'Zer, below, makes it {{idhar}}: here. Pesh, the curl above, makes it {{udhar}}: there. Zabar is a small line above, for a short a.'},
    {who:'laiba',face:'think',say:'But signs and messages hardly show those marks. So how does anyone know?'},
    {who:'anjum',face:'happy',say:'They read the rest. You know the words by ear, so you choose the one that makes sense.'},
    {who:'rohaan',face:'wow',say:'Then let me choose! The note was pinned here, next to panel one. But “here” is full. There is a banana on it!'},
    {who:'laiba',face:'cheer',say:'And the only empty panel is at the far end. So it says udhar. A {{bakri}}, over THERE!'},
    {who:'narrator',scene:'yard4',fx:'swish',say:'Ustani Anjum paints a goat on the last panel. It looks a little like Rohaan before breakfast.'},
    {who:'narrator',scene:'teaHouse',fx:'swish',say:'At the tea house, Laiba turns the note over. On the map, somebody has drawn a ring round three small villages, high up the road.'},
    {who:'akram',face:'think',scene:'teaHouse',say:'Somebody I know was wondering. Must a person write every one of those little marks?'},
    {who:'anjum',face:'happy',scene:'teaHouse',say:'No. Most people leave them out. Tell somebody that the note was perfectly good Urdu.'}
  ],
  why:[
    {q:'But WHY leave out something so useful?',a:'It is quicker to write, and people who know the words by ear hardly need the marks.'},
    {q:'So when are the marks used?',a:'In dictionaries, in first reading books, and when a writer wants to be sure that nobody mixes up two words.'},
    {q:'Do all sounds use small marks?',a:'No. Long sounds have real letters, such as the ا in paani. The small marks are for the short ones.'},
    {q:'What if I still cannot tell which word it is?',a:'Try each one in the sentence. If two still fit, ask the person who wrote it. Grown-ups do that as well.'}
  ],
  turn:[
    {type:'teach',c:'mark-guess',q:'Kajal says: “This sign has no small marks. The painter made a mistake. Kaa!” What do you tell her?',opts:[{t:'Yes, and the painter should do it all again',m:'mark-wrong'},'No, everyday Urdu usually leaves them out',{t:'No, but read it any way you like',m:'mark-any'}],a:1,why:'Most signs and messages have no small marks. Readers know the words by ear.',hint:'Did you see any marks on the menu at the tea house?'},
    {c:'mark-short',q:'Which one has the mark that makes it say udhar, “there”?',opts:['اِدھر',{t:'ادھر',m:'mark-any'},'اُدھر'],a:2,why:'The small curl above, pesh, gives a short u: udhar.',hint:'Look for the small curl on top.'},
    {type:'fill',c:'mark-guess',q:'“Watch out! There is wet paint ادھر, right under your foot!” Here the word must be ___.',bank:[{t:'udhar',m:'mark-any'},'idhar','din'],a:'idhar',why:'Under your foot is very near, so it is idhar, “here”.',hint:'Is the paint near or far?'},
    {type:'num',c:'mark-short',q:'The word تِتلی, titli, has a small mark below its first letter. How many letters does it have, without the mark?',a:4,unit:'letters',min:0,max:9,step:1,wrong:{'5':'mark-letter'},why:'ت, ت, ل and ی make 4. The mark is not a letter. It only gives the first one a short i.',hint:'Leave the mark out, and count from the right.'},
    {c:'mark-guess',hard:true,q:'“The river is deep, so we walked over the پل.” With pesh it is pul, a bridge. With zabar it is pal, a moment. Which is it?',opts:['Pul, since you can walk over it',{t:'Either one, as the letters match',m:'mark-any'},'Pal, since a walk takes a moment'],a:0,why:'You can walk over a bridge, but not over a moment. The sentence chooses the word.',hint:'Which one can you stand on?'},
    {c:'mark-short',transfer:true,q:'A dictionary shows دِن with a short line under د. What is that line for?',opts:[{t:'It is a dot that makes د into a new letter',m:'mark-dot'},'It tells you to say a short i: din',{t:'It is an extra letter, so spell it with three',m:'mark-letter'}],a:1,why:'It is a zer. It gives د a short i, and the word says din, “day”.',hint:'What did zer do to idhar?'}
  ],
  more:[
    {c:'mark-short',q:'Zabar and zer are both short lines. How can you tell them apart?',opts:['Zabar sits above the letter, and zer sits below',{t:'Zabar is one dot, and zer is two dots',m:'mark-dot'},{t:'Zabar is a letter, and zer is only a mark',m:'mark-letter'}],a:0,why:'Above is zabar, a short a. Below is zer, a short i.'},
    {type:'fill',c:'mark-short',q:'A small curl above a letter is called pesh. It gives a short ___ sound, as in udhar.',bank:['a','i','u'],a:'u',why:'Pesh says a short u, as at the start of udhar.'},
    {c:'mark-guess',q:'A message says: “The sun is up, it is a new دن.” There are no small marks. Is that a problem?',opts:[{t:'Yes, it is spelled wrongly like that',m:'mark-wrong'},'No, the rest tells you it is din, a day',{t:'No, because any word will do there',m:'mark-any'}],a:1,why:'The sun and the word “new” tell you it is din, “day”.'},
    {c:'mark-guess',q:'You read a word one way and the sentence sounds silly. What is a good next step?',opts:[{t:'Keep it, since both ways are allowed',m:'mark-any'},{t:'Tell the writer that a letter is missing',m:'mark-wrong'},'Try another short sound and read it again'],a:2,why:'Another short sound may turn it into the word that fits.'}
  ],
  recall:[
    {c:'join-gap',q:'سیب is one piece, but دروازہ is in six. What makes the gaps?',opts:['Letters that do not join on',{t:'Six words are hiding in there',m:'join-break'},{t:'The painter ran out of paint',m:'join-all'}],a:0,why:'Letters such as د, ر, و and ا do not join to the next letter.',hint:'Some letters hold only one hand.'},
    {c:'dots-where',q:'Which one is te, the letter that says a soft t?',opts:[{t:'ب',m:'dots-boat'},'ت',{t:'ث',m:'dots-place'}],a:1,why:'Te has two dots, and they are above. Three above is a different letter.',hint:'Two, on top.'},
    {c:'join-shape',q:'Alone, ت is a long boat with two dots on top. In تتلی it is a small bump with two dots on top. Why?',opts:[{t:'They are two letters that sound alike',m:'join-new'},{t:'One of the two has been written badly',m:'join-same'},'It folds up when it joins to the next one'],a:2,why:'Same letter, same two dots. It is short when it joins to the letter after it.',hint:'Think of squeezing up on a bench.'}
  ],
  gadget:{id:'markBrush',name:'Little-Mark Brush',line:'It has only three hairs, for zabar, zer and pesh. Use it when two words might get mixed up.'},
  next:{beats:[
    {who:'laiba',face:'think',scene:'yard4',say:'Tall. Likes tea. Practises. Has a map of the hill villages. My list is getting longer.'},
    {who:'rohaan',face:'happy',scene:'yard4',say:'And all four panels are full. No more notes! Case closed! Wait. Is it?'},
    {who:'kajal',face:'smug',scene:'yard4',say:'I liked the goat. It has kind eyes and it is not real. Kaa!'},
    {who:'narrator',scene:'yard4',say:'But on the fifth morning there is another note. This one has a hole where the most important word should be.'}
  ],teaser:'Coming next: Is a Truck He or She?'}
});
})();
