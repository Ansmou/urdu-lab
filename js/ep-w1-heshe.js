/* World 1, chapter 5 (1.5): Is a Truck He or She? Canvas toy: things arrive one by one, and each goes on the mera shelf or the meri shelf. */
(function(){
PL.word({id:'kitaab',w:'کتاب kitaab',say:'kih-TAAB',room:'1.5',mean:'Book. It is a she-word: meri kitaab.',ex:'This kitaab has blue paint on page nine.',root:'It came into Urdu from Persian, which took it from Arabic.'});
PL.word({id:'mera',w:'میرا mera, میری meri',say:'MAY-raa, MAY-ree',room:'1.5',mean:'My. Say mera with a he-word, and meri with a she-word.',ex:'Mera truck, meri chai: my truck, my tea.',root:'It comes from Sanskrit, a very old language of South Asia.'});
PL.word({id:'bara',w:'بڑا bara, بڑی bari',say:'BUR-aa, BUR-ee (hard r)',room:'1.5',mean:'Big. Say bara with a he-word, and bari with a she-word.',ex:'Bara truck, bari roti: a big truck, a big roti.'});

NEXT.concept({id:'gen-word',name:'Every thing-word is he or she',world:'w1',room:'1.5',sum:'In Urdu every word for a thing is either a he-word or a she-word, even a cup or a door. You learn it together with the word.',dinner:'Which things on this table are he-words in Urdu, and which are she-words?',home:'With someone who speaks Urdu, point at ten things and say “mera” or “meri” with each. Make two lists.'});
NEXT.concept({id:'gen-match',name:'Words beside it match',world:'w1',room:'1.5',sum:'Words such as my and big match the thing: mera, bara for a he-word, and meri, bari for a she-word. It does not depend on who owns it.',dinner:'Would a girl and a boy both say “meri kitaab”?',home:'Say “my big ...” in Urdu with five things from the kitchen. Listen for the two endings that match.'});

NEXT.misc({id:'gen-alive',c:'gen-word',kid:'In English a door is “it”. Urdu has no “it” words for things: each one is he or she.',parent:'Children who think in English expect only people and animals to be he or she.',talk:'Ask: do we say mera darwaza or meri darwaza?'});
NEXT.misc({id:'gen-ee',c:'gen-word',kid:'The ending is a clue, not a promise. Paani ends in “ee”, and still we say mera paani.',parent:'Children may think that every word ending in “ee” is feminine. Paani is masculine.',talk:'Ask: is it mera paani or meri paani?'});
NEXT.misc({id:'gen-owner',c:'gen-match',kid:'It does not matter who owns it. Look at the thing: is it a he-word or a she-word?',parent:'Children may think a girl says meri and a boy says mera. The word follows the thing, not the owner.',talk:'Ask: what would Grandpa say for “my tea”?'});
NEXT.misc({id:'gen-one',c:'gen-match',kid:'English has only one “my”. Urdu has mera and meri, and your ear can hear which one fits.',parent:'Children may use one form, often mera, for everything.',talk:'Ask: say it both ways. Which one sounds right?'});

var THINGS=[
  {u:'پانی',r:'paani',en:'water',pic:'paaniPic',g:0},{u:'چائے',r:'chai',en:'tea',pic:'chaiPic',g:1},{u:'ٹرک',r:'truck',en:'truck',pic:'truckPic',g:0},
  {u:'سیب',r:'seb',en:'apple',pic:'sebPic',g:0},{u:'روٹی',r:'roti',en:'flat bread',pic:'rotiPic',g:1},{u:'تتلی',r:'titli',en:'butterfly',pic:'titliPic',g:1}
],MY=[['میرا','mera','he-words'],['میری','meri','she-words']];

NEXT.episode({
  id:'w1-heshe',title:'Is a Truck He or She?',world:'w1',room:'1.5',age:'8+',scene:'yard4',
  concepts:['gen-word','gen-match'],words:['kitaab','mera','bara'],
  hook:[
    {who:'narrator',fx:'whoosh',say:'Morning five. All four panels are painted, and still there is a note. This time it is a whole sentence, with a hole in it.'},
    {who:'laiba',face:'think',holds:{laiba:'note5'},say:'It says میری, “my”. Then a gap, with a tiny truck drawn in it. Then بڑی ہے, “is big”. My something is big.'},
    {who:'rohaan',face:'cheer',say:'Easy! There is a truck in the gap, so the word is truck. “Meri truck bari hai.” My truck is big!'},
    {who:'narrator',say:'Everybody makes a face, as if they have bitten a lemon. Even Rohaan.'},
    {who:'rohaan',face:'worry',say:'Ow. That hurt my ears. Hold on. WHY did that hurt my ears?'},
    {who:'anjum',face:'smug',say:'Your ear knows something that your head has not noticed yet. Say it another way.'},
    {who:'rohaan',face:'think',say:'Mera truck... BARA hai. Oh! That sounds right. But it is not what the note says.'},
    {who:'kajal',face:'cheer',say:'The missing word is Kajal. “My Kajal is big.” I shall stand sideways. Kaa!'}
  ],
  predict:{q:'We say mera truck, but meri chai. Why do we need two words for “my”?',c:'gen-match',truth:'thing',opts:[
    {k:'thing',label:'It depends on the thing',icon:ART.prop('chaiPic')},
    {k:'owner',label:'A boy says mera, a girl says meri',icon:'<svg viewBox="0 0 100 100"><circle cx="30" cy="34" r="16" fill="#ef9f2f"/><path d="M8 84 Q10 56 30 56 Q50 56 52 84Z" fill="#ef9f2f"/><circle cx="72" cy="34" r="16" fill="#d9655a"/><path d="M50 84 Q52 56 72 56 Q92 56 94 84Z" fill="#4b6ea9"/></svg>',m:'gen-owner'},
    {k:'any',label:'You can use whichever you like',icon:ART.prop('bothWays'),m:'gen-one'}]},
  toyTip:'Say it out loud: mera or meri? Send each thing to its shelf. If it hurts your ears, it will hop back.',
  toy:function(api){
    var S=api.state;
    S.i=0;S.t=9;S.act='';S.shelf=[[],[]];S.total=0;S.done=false;
    function reset(){S.i=0;S.act='';S.t=9;S.shelf=[[],[]];}
    function send(g){
      if(S.act==='go'&&S.t<.5)return;
      if(S.act==='go')land();
      if(S.i>=THINGS.length)return;
      var w=THINGS[S.i];S.g=g;S.t=0;
      if(w.g===g){S.act='go';S.total++;if(window.SFX&&SFX.ding)SFX.ding();
        api.say(w.r==='paani'?'“Mera paani.” Yes! It ends in “ee”, but paani is a he-word. A sneaky one!':'“'+MY[g][1]+' '+w.r+'.” That sounds right: a '+(g?'she':'he')+'-word.');
        if(!S.done&&S.total>=4){S.done=true;api.ran({right:S.total});}
      }else{S.act='no';if(window.SFX&&SFX.almost)SFX.almost();api.say('“'+MY[g][1]+' '+w.r+'”? Say it out loud. Now try the other one.');}
    }
    function land(){S.shelf[S.g].push(S.i);S.i++;S.act='';}
    api.button('میرا mera',function(){send(0);},'go');
    api.button('میری meri',function(){send(1);},'go');
    api.button('Start again',function(){reset();});
    api.onTick(function(dt){S.t+=dt;if(S.act==='go'&&S.t>1.1)land();if(S.act==='no'&&S.t>1.1)S.act='';});
    api.onDraw(function(){
      UR.bg();
      /* two shelves: he-words on the right, she-words on the left */
      [[266,0],[12,1]].forEach(function(p){
        var x=p[0],g=p[1];
        panel(x,176,242,156,'#fffdf6',g?'#d9655a':'#2f79b7');
        UR.c(MY[g][0],x+204,198,26,g?'#a8433a':'#1f5a8c');txt(MY[g][1],x+14,204,22,g?'#a8433a':'#1f5a8c','left','800');txt(MY[g][2],x+80,204,17,'#46647f','left','700');
        line2(x+10,314,x+232,314,'#8a5a2a',7);
        S.shelf[g].forEach(function(i,k){UR.pic(THINGS[i].pic,x+44+k*76,268,62);txt(THINGS[i].r,x+44+k*76,236,17,'#17395c','center','700');});
      });
      if(S.i<THINGS.length){
        var w=THINGS[S.i],k=S.act?clamp(S.t/.9,0,1):0,x=260,y=0,e;
        if(S.act==='go'&&S.t>.45){e=clamp((S.t-.45)/.6,0,1);x=260+(S.g?-1:1)*110*e;y=120*e;}
        if(S.act==='no')x=260+Math.sin(S.t*26)*9*(1-k);
        ctx.save();ctx.globalAlpha=S.act==='go'&&S.t>.45?1-.75*clamp((S.t-.45)/.6,0,1):1;
        panel(x-150,8+y,300,156,S.act==='go'?'#dff2e1':S.act==='no'?'#ffe9e2':'#fff6dc',S.act==='go'?'#2f8f46':S.act==='no'?'#c4442e':'#e0b86a');
        UR.pic(w.pic,x-88,74+y,98);
        UR.c((S.act?MY[S.g][0]+' ':'')+w.u,x+52,60+y,38,'#17395c',176);
        txt((S.act?MY[S.g][1]+' ':'')+w.r,x+52,120+y,23,'#17395c','center','800');
        txt(w.en,x+52,148+y,17,'#7a5320','center','700');
        ctx.restore();
      }else{
        panel(60,30,400,110,'#dff2e1','#2f8f46');
        txt('All six are home!',260,80,28,'#1f6b32','center','800');txt('3 he-words and 3 she-words',260,114,19,'#46647f','center','700');
      }
    });
  },
  reveal:[
    {who:'anjum',face:'happy',say:function(E){return (E.pred==='thing'?'You said it depends on the thing, and it does! ':E.pred==='owner'?'You said it depends on who is talking. Yet Driver Akram says meri chai, all day long. ':'You said either will do. Your ears did not agree! ')+'In Urdu every thing-word is he or she.';}},
    {who:'anjum',face:'think',say:'A he-word takes {{mera|mera}} and {{bara|bara}}. A she-word takes meri and bari. Grown-ups say masculine and feminine. You learn it along with the word.'},
    {who:'laiba',face:'wow',say:'The note says meri and bari. So the missing thing is a SHE-word! Not a truck. The little truck means “look on the truck”!'},
    {who:'rohaan',face:'think',say:'Kela and anaar are he-words. Titli and bakri are she-words. Is it a big butterfly? A big goat?'},
    {who:'laiba',face:'think',say:'Both fit... Wait. Read the pictures from the RIGHT, but only the first letter of each: ک for kela, ت for titli, ا for anaar, ب for bakri.'},
    {who:'rohaan',face:'wow',say:'ک ت ا ب. And if they hold hands... k, t, aa, b... کتاب. {{kitaab}}! A BOOK!'},
    {who:'kajal',face:'smug',say:'I saw that on the first day. I was being polite. Kaa!'},
    {who:'narrator',scene:'teaHouse',fx:'swish',say:'They run across the road. “Meri kitaab bari hai,” they tell Driver Akram. “My book is big!” He puts his cup down very carefully.'},
    {who:'akram',face:'happy',scene:'teaHouse',say:'You read all of that? Every word? Well! Somebody I know would like to shake your hands.'}
  ],
  why:[
    {q:'But WHY is tea a she and water a he?',a:'Nobody decided it on purpose. The words grew that way over a very long time, and we learn them as they are. Families even disagree about a few!'},
    {q:'Is there a trick for knowing which it is?',a:'There are clues. Many he-words end in “aa”, like kela, and many she-words end in “ee”, like roti. But paani breaks the rule.'},
    {q:'Do little marks tell you if a word is he or she?',a:'No. Your ear does. Say it with mera and then with meri, and listen for the one that sounds like home.'},
    {q:'What if I have two trucks?',a:'Then mera changes once more. You will meet “mere” in a later story. One truck at a time!'}
  ],
  turn:[
    {type:'teach',c:'gen-match',q:'Kajal says: “I am a girl. So everything I own is meri. Meri truck! Kaa!” What do you tell her?',opts:['No, mera or meri follows the thing you own',{t:'Yes, and a boy crow says mera for all of his',m:'gen-owner'},{t:'No, mera is for everything',m:'gen-one'}],a:0,why:'Truck is a he-word, so a girl, a boy and a crow all say mera truck.',hint:'What does Driver Akram say for “my tea”?'},
    {type:'fill',c:'gen-match',q:'Chai is a she-word. So “my tea” is ___ chai.',bank:[{t:'mera',m:'gen-one'},'meri','bara'],a:'meri',why:'Meri goes with she-words: meri chai, meri roti, meri kitaab.',hint:'Say it out loud both ways.'},
    {c:'gen-word',q:'Rohaan says: “If a word ends in ‘ee’, it is a she-word.” Which of these words breaks his rule?',opts:[{t:'روٹی',m:'gen-ee'},{t:'تتلی',m:'gen-ee'},'پانی'],a:2,why:'We say mera paani. The ending is only a clue, and paani breaks the rule.',hint:'Try mera and meri with each of them.'},
    {c:'gen-word',q:'In English a door is “it”. What about darwaza, the Urdu word for a door?',opts:[{t:'It is not he or she, because a door is not alive',m:'gen-alive'},'It is a he-word in Urdu, so we say mera darwaza',{t:'It is he or she, and you can choose each day',m:'gen-one'}],a:1,why:'Every thing-word in Urdu is he or she. Darwaza is a he-word.',hint:'Say it with mera, and then with meri.'},
    {c:'gen-match',hard:true,q:'The first word of a note is torn off. The rest says بڑا ہے, “is big”. Which word could it be?',opts:[{t:'کتاب',m:'gen-one'},'ٹرک',{t:'روٹی',m:'gen-one'}],a:1,why:'Bara goes with a he-word. Truck is a he-word. Kitaab and roti would need bari.',hint:'Look at the end of “big”: bara or bari?'},
    {c:'gen-match',transfer:true,q:'A boy points at his chair. Kursi (chair) is a she-word. What does he say for “my chair”?',opts:[{t:'Mera kursi, because he is a boy',m:'gen-owner'},{t:'Mera kursi, as mera is for things',m:'gen-one'},'Meri kursi, because of the chair'],a:2,why:'The word follows the chair, not the boy. Kursi is a she-word, so it is meri kursi.',hint:'Who decides: the boy, or the chair?'}
  ],
  more:[
    {c:'gen-word',q:'You learn a new Urdu word for a thing. What is worth learning with it?',opts:['If it goes with mera or with meri',{t:'If the thing is alive or not alive',m:'gen-alive'},{t:'Nothing more: the ending always tells you',m:'gen-ee'}],a:0,why:'He or she comes with the word, and the ending is only a clue.'},
    {c:'gen-word',q:'Which of these is a she-word?',opts:[{t:'seb: mera seb',m:'gen-one'},'roti: meri roti',{t:'din: mera din',m:'gen-one'}],a:1,why:'Meri tells you that roti is a she-word.'},
    {type:'fill',c:'gen-match',q:'“My key” is meri chaabi. So “a big key” is ___ chaabi.',bank:[{t:'bara',m:'gen-one'},'bari','mera'],a:'bari',why:'Chaabi is a she-word, so the word for big ends like meri: bari.'},
    {c:'gen-match',q:'A girl and her brother each have a shoe. Joota (shoe) is a he-word. What do they say?',opts:[{t:'She says meri joota, and he says mera joota',m:'gen-owner'},{t:'They both say meri joota, as meri fits all',m:'gen-one'},'They both say mera joota'],a:2,why:'Joota is a he-word, whoever wears it.'}
  ],
  recall:[
    {c:'mark-guess',q:'A friend writes: “The cat is not here. It is ادھر, on the far wall.” Which word is it?',opts:[{t:'Idhar, here',m:'mark-any'},'Udhar, there','Din, a day'],a:1,why:'The far wall is not near, so it is udhar, “there”. The sentence tells you.',hint:'Is the wall near or far?'},
    {c:'join-gap',q:'Look closely at کیلا and روٹی on a menu. Which one has gaps inside it, and where?',opts:['روٹی, after ر and after و','کیلا, after each of its letters',{t:'Neither: a gap would make two words',m:'join-break'}],a:0,why:'ر and و do not join to the next letter. The letters of kela all join up.',hint:'Which letters hold only one hand?'},
    {c:'mark-short',q:'اُس has a small curl on top. How do you say it?',opts:['iss, with a short i','uss, with a short u',{t:'aas, with a long sound',m:'mark-letter'}],a:1,why:'The curl is pesh, a short u: uss, “that”.',hint:'It is the mark that makes udhar.'}
  ],
  gadget:{id:'matchHorn',name:'Matching Horn',line:'Say “mera” or “meri” with a thing. If they match, it gives a happy HONK! If not, it makes a noise like a tired goat.'},
  next:{beats:[
    {who:'rohaan',face:'think',scene:'yard4',say:'A book? For a truck that carries onions? Do onions read?'},
    {who:'laiba',face:'think',scene:'yard4',say:'Tall, tea, practice, a map, and a big book. I nearly know who it is. I want one more clue.'},
    {who:'kajal',face:'happy',scene:'yard4',say:'I want one more biscuit. Kaa!'},
    {who:'narrator',scene:'yard4',fx:'wind',say:'The last note comes on morning six. But the wind gets there first, and by breakfast the note is in three pieces.'}
  ],teaser:'Coming next: The Word That Waits'}
});
})();
