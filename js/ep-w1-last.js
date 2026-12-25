/* World 1, chapter 6 (1.6): The Word That Waits. Canvas toy: park the doing word in three places and listen. The end of the case. */
(function(){
PL.word({id:'ghar',w:'گھر ghar',say:'GHUR (with a puff of air)',room:'1.6',mean:'House, home. It is a he-word: mera ghar.',ex:'Kajal’s ghar is a teacup in the paint shed.',root:'It comes from Sanskrit, a very old language of South Asia.'});
PL.word({id:'parhta',w:'پڑھتا parhta, پڑھتی parhti',say:'PURH-taa, PURH-tee',room:'1.6',mean:'Reads. A man or boy says parhta. A woman or girl says parhti.',ex:'Rohaan says “parhta hoon”. Laiba says “parhti hoon”.',root:'It comes from پڑھنا parhna, to read.'});

NEXT.concept({id:'last-doing',name:'The doing word waits at the end',world:'w1',room:'1.6',sum:'English says “I eat an apple”. Urdu usually says “I apple eat”: the doing word comes last.',dinner:'Say “I drink water” in English, and then in Urdu. Where did “drink” go?',home:'Write “I”, “apple” and “eat” on three paper slips. Put them in English order, then in Urdu order. Then say the Urdu with someone who speaks it.'});
NEXT.concept({id:'last-who',name:'The doing word shows who is speaking',world:'w1',room:'1.6',sum:'In sentences such as “I eat” or “I read”, the ending shows the speaker. A man or boy says -ta (khaata, parhta). A woman or girl says -ti (khaati, parhti).',dinner:'Would you say “khaata hoon” or “khaati hoon”? What would the person next to you say?',home:'Everyone says “I drink water” in Urdu, one after the other. Listen for peeta and peeti.'});

NEXT.misc({id:'last-english',c:'last-doing',kid:'That is English order. In Urdu, keep the doing word in your pocket until the end.',parent:'Children who think in English may put the Urdu verb in the middle.',talk:'Ask: which word did you save for the end?'});
NEXT.misc({id:'last-drop',c:'last-doing',kid:'People will often understand you, but one order sounds like home. Say it out loud and listen.',parent:'Children may think that the order of the words does not matter.',talk:'Ask: how would Grandma say that sentence?'});
NEXT.misc({id:'last-thing',c:'last-who',kid:'Here the ending follows the person who reads or eats, not the book or the apple.',parent:'After learning meri kitaab, children may think that the verb follows the thing as well. In “I read” and “I eat” it follows the speaker.',talk:'Ask: who is doing the reading?'});
NEXT.misc({id:'last-same',c:'last-who',kid:'In English everybody says “I eat”. In Urdu the ending tells us if a boy or a girl is talking.',parent:'Children may use one verb ending for every speaker.',talk:'Ask: would your cousin say khaata or khaati?'});

var SENT=[
  {who:'rohaan',n:'Rohaan',w:[['میں','main','I'],['سیب','seb','apple']],d:['کھاتا ہوں','khaata hoon','eat'],en:'I eat an apple.'},
  {who:'anjum',n:'Ustani Anjum',w:[['میں','main','I'],['چائے','chai','tea']],d:['پیتی ہوں','peeti hoon','drink'],en:'I drink tea.'},
  {who:'laiba',n:'Laiba',w:[['میں','main','I'],['سیب','seb','apple']],d:['کھاتی ہوں','khaati hoon','eat'],en:'I eat an apple.'}
],PL_=['first','in the middle','last'];

NEXT.episode({
  id:'w1-last',title:'The Word That Waits',world:'w1',room:'1.6',age:'10+',scene:'yard4',guest:'akram',
  concepts:['last-doing','last-who'],words:['ghar','parhta'],
  hook:[
    {who:'narrator',fx:'wind',say:'Morning six. The truck leaves today. The last note has blown off the door and lies in three pieces on the grass.'},
    {who:'kajal',face:'worry',say:'The wind did it. I only borrowed the pin. It was shiny. Kaa.'},
    {who:'laiba',face:'happy',holds:{laiba:'note6'},say:'I can read every piece! This one is میں, main: I. This one is کتاب, kitaab: book. And this one is پڑھتا ہوں, parhta hoon: read.'},
    {who:'rohaan',face:'cheer',say:'Then I will put them in order. I, read, book. “Main parhta hoon kitaab.” Done!'},
    {who:'anjum',face:'think',say:'People would understand you. Does it sound like something your ear hears at home?'},
    {who:'rohaan',face:'think',say:'It sounds like a sentence wearing its shoes on its hands. Hold on. WHY?'},
    {who:'akram',face:'worry',say:'I hope it is right. I mean, I hope the writer had it right. It is a long sentence.'},
    {who:'narrator',say:'Three pieces. One of them likes to wait until all the others have gone.'}
  ],
  predict:{q:'The three pieces say I, book, and read. Which one usually comes last in Urdu?',c:'last-doing',truth:'read',opts:[
    {k:'read',label:'“read”, the doing word',icon:ART.prop('book')},
    {k:'book',label:'“book”, as in English',icon:ART.prop('kitaabPic'),m:'last-english'},
    {k:'any',label:'Any of them, it is all the same',icon:ART.prop('bothWays'),m:'last-drop'}]},
  toyTip:'Park the doing word first, in the middle or last, and read it out from the right. Then compare Rohaan with Laiba.',
  toy:function(api){
    var S=api.state;
    S.s=0;S.p=1;S.t=0;S.go=false;S.told=false;S.tries=0;S.right=0;S.best={};S.done=false;
    function reset(){S.go=false;S.told=false;S.t=0;}
    function cards(){var c=SENT[S.s].w.slice();c.splice(S.p,0,SENT[S.s].d);return c;}
    api.stepper('Sentence',1,3,1,function(v){S.s=v-1;reset();});
    api.stepper('Doing word’s place',1,3,2,function(v){S.p=v-1;reset();});
    api.button('Read it out ▶',function(){if(S.go&&!S.told)return;reset();S.go=true;},'go big');
    api.button('Start again',function(){reset();});
    api.onTick(function(dt){
      if(!S.go||S.told)return;
      var a=Math.floor(S.t/.7);S.t+=dt;var b=Math.floor(S.t/.7);
      if(b>a&&b<3&&window.SFX&&SFX.pop)SFX.pop();
      if(S.t>2.3){
        S.told=true;S.tries++;var q=SENT[S.s];
        if(S.p===2){S.right++;S.best[S.s]=true;if(window.SFX&&SFX.ding)SFX.ding();api.say('“'+cards().map(function(c){return c[1];}).join(' ')+'.” That is how people usually say it.');}
        else{if(window.SFX&&SFX.almost)SFX.almost();api.say(S.p===1?'That is English order, with Urdu words. People would understand, but it sounds odd.':'The doing word has run to the front! You might hear that in a song.');}
        if(!S.done&&S.tries>=3&&S.right>=1){S.done=true;api.ran({tries:S.tries});}
      }
    });
    api.onDraw(function(){
      UR.bg();
      var q=SENT[S.s],c=cards(),i,at=S.go&&!S.told?Math.floor(S.t/.7):-1;
      /* the speaker, on the right where the sentence starts */
      panel(12,8,496,92,'#fffdf6','#d9c7a6');
      UR.head(q.who,S.told&&S.p===2?'cheer':S.told?'think':'happy',462,56,66);
      txt(q.n+' wants to say:',24,40,18,'#7a5320','left','700');txt('“'+q.en+'”',24,76,25,'#17395c','left','800');
      /* three parking places, number 1 on the right */
      rr2(12,112,496,124,10);ctx.fillStyle='#8d97a3';ctx.fill();line2(20,228,500,228,'#fff',3,[16,12]);
      for(i=0;i<3;i++){
        var x=348-i*166,d=i===S.p,lit=at===i||S.told;
        panel(x,122,152,98,d?'#fff1cc':'#fffdf6',at===i?'#e4572e':d?'#c98a22':'#cfdcd6');
        if(at===i){rr2(x,122,152,98,10);ctx.strokeStyle='#e4572e';ctx.lineWidth=5;ctx.stroke();}
        UR.c(c[i][0],x+76,150,28,'#17395c',138);
        txt(c[i][1],x+76,195,18,lit?'#1f6b32':'#46647f','center','800');
        txt(c[i][2],x+76,214,17,'#7a5320','center','700');
      }
      /* what your ear says */
      panel(12,246,300,86,!S.told?'#f1ede2':S.p===2?'#dff2e1':'#ffe9e2',!S.told?'#d9cfb8':S.p===2?'#2f8f46':'#d99a86');
      txt('Doing word: '+PL_[S.p],162,276,19,'#17395c','center','800');
      txt(!S.told?'How will it sound?':S.p===2?'Sounds like home':S.p===1?'Sounds like English':'Sounds like a song',162,310,21,!S.told?'#8a7a5a':S.p===2?'#1f6b32':'#a5301c','center','800');
      panel(322,246,186,86,'#fffdf6','#d9c7a6');
      txt('Rohaan: khaata',415,274,17,S.best[0]?'#1f6b32':'#b9ad90','center','800');
      txt('Laiba: khaati',415,298,17,S.best[2]?'#1f6b32':'#b9ad90','center','800');
      txt('Anjum: peeti',415,322,17,S.best[1]?'#1f6b32':'#b9ad90','center','800');
    });
  },
  reveal:[
    {who:'anjum',face:'happy',say:function(E){return (E.pred==='read'?'You said the doing word, and you were right! ':E.pred==='book'?'You said the book. That is where English puts it. ':'You said any of them. You can say it, but one way sounds like home. ')+'In Urdu the doing word usually waits for the end. Grown-ups call it a verb.';}},
    {who:'laiba',face:'cheer',holds:{laiba:'note6b'},say:'Then it says: میں کتاب پڑھتا ہوں. Main kitaab parhta hoon. I read books!'},
    {who:'rohaan',face:'think',say:'I say khaata hoon. You say khaati hoon. The end of the word tells us who is talking! And the note says {{parhta|parhta}}, with -ta...'},
    {who:'laiba',face:'wow',say:'So the writer is a man or a boy! Not Ustani Anjum. Not Nusrat Bibi, who runs the tea house. Somebody tall, with tea, a map, and a sentence he practised.'},
    {who:'narrator',say:'Very slowly, everybody turns round. Driver Akram looks into his cup. Then he takes off his cap.'},
    {who:'akram',face:'worry',say:'“Somebody I know” is me. When I was a boy I looked after goats, and nobody near us could teach me my letters. Last winter I began to learn. At night, over tea.'},
    {who:'akram',face:'happy',say:'I wanted the first words I ever wrote to be for my truck. I did not sign them. I was not sure that anyone could read them.'},
    {who:'rohaan',face:'cheer',say:'We read ALL of them! Every dot!'},
    {who:'anjum',face:'happy',say:'Anyone who learns to read is brave, and it does not matter when. Now, Driver Akram. What is the truck for?'}
  ],
  why:[
    {q:'But WHY does the doing word wait?',a:'Languages choose their own order. Turkish and Japanese keep it for the end as well. English is just in more of a hurry.'},
    {q:'Do people ever move it?',a:'Yes, in songs, in poems, and when they want one word to stand out. At the end is the usual place, so learn that first.'},
    {q:'“Kitaab” is a she-word. So why not parhti?',a:'Because here the ending follows the reader, not the book. The reader is a man, so he says parhta.'},
    {q:'What is the little “hoon” for?',a:'It goes with “main”, I, a bit like “am” in English. Main ... hoon: they are a pair, one at each end.'}
  ],
  turn:[
    {type:'order',c:'last-doing',q:'Rohaan wants to say “I eat an apple”. Put the words in the usual Urdu order, first word first.',items:['میں main (I)','سیب seb (apple)','کھاتا ہوں khaata hoon (eat)'],why:'Main seb khaata hoon. The doing word waits for the end.',hint:'Which word likes to wait?'},
    {type:'teach',c:'last-who',q:'Kajal, who is a she, wants to say “I eat bread”. She says: “Main roti khaata hoon. Kaa!” What do you tell her?',opts:[{t:'Perfect, as everybody says khaata',m:'last-same'},'Say khaati hoon, because you are a she',{t:'Put the bread last, as English does',m:'last-english'}],a:1,why:'A woman, a girl or a she-crow says khaati hoon.',hint:'What did Laiba say in the toy?'},
    {type:'fill',c:'last-who',q:'Laiba says: “Main kitaab ___ hoon.” I read a book.',bank:[{t:'پڑھتا parhta',m:'last-same'},'پڑھتی parhti','بڑی bari'],a:'پڑھتی parhti',why:'Laiba is a girl, so she says parhti.',hint:'Who is speaking?'},
    {c:'last-doing',q:'Which one is the usual Urdu way to say “I drink tea”? A woman is speaking.',opts:[{t:'میں پیتی ہوں چائے (main peeti hoon chai)',m:'last-english'},{t:'چائے پیتی ہوں میں (chai peeti hoon main)',m:'last-drop'},'میں چائے پیتی ہوں (main chai peeti hoon)'],a:2,why:'I, tea, drink: the doing word comes at the end.',hint:'Find the doing word in each one.'},
    {c:'last-who',hard:true,q:'An unsigned note says: میں چائے پیتی ہوں, main chai peeti hoon. What can you tell about the writer?',opts:['It was written by a woman or a girl',{t:'Nothing, since anyone could write it',m:'last-same'},{t:'Only that tea is a she-word',m:'last-thing'}],a:0,why:'Peeti, with -ti, tells you that a woman or a girl is speaking.',hint:'How did Laiba work out who wrote the notes?'},
    {c:'last-who',transfer:true,q:'A boy reads a book (kitaab, a she-word). His sister reads a newspaper (akhbaar, a he-word). What does she say for “I read”?',opts:[{t:'Parhta hoon, as everybody does',m:'last-same'},'Parhti hoon, because she is a girl',{t:'Parhta hoon, as akhbaar is a he-word',m:'last-thing'}],a:1,why:'In “I read”, the ending follows the reader. She says parhti hoon for a newspaper and for a book.',hint:'Who is doing the reading?'}
  ],
  more:[
    {c:'last-doing',q:'“I water drink” sounds odd in English. In Urdu, what is it?',opts:['The usual order for a sentence',{t:'Just as odd as it is in English',m:'last-english'},{t:'One of many orders, all the same',m:'last-drop'}],a:0,why:'Main paani peeta hoon: I, water, drink. The doing word waits.'},
    {type:'fill',c:'last-doing',q:'You want to say “I drink water” in Urdu. The word you usually save for the end is the one for ___.',bank:[{t:'water',m:'last-english'},'drink','I'],a:'drink',why:'Drink is the doing word: main paani peeta hoon, or peeti hoon.'},
    {c:'last-who',q:'Two people say “I drink water”. One says peeta and one says peeti. Why?',opts:[{t:'One of them has made a mistake',m:'last-same'},{t:'One glass is larger than the other',m:'last-thing'},'One is a he, and the other is a she'],a:2,why:'A man or boy says peeta. A woman or girl says peeti.'},
    {type:'fill',c:'last-who',q:'A boy wants to say “I eat an anaar (a pomegranate) every day”. In Urdu, “I eat an anaar” is “Main anaar ___ hoon.” Which word does he use?',bank:['khaata',{t:'khaati',m:'last-same'},'mera'],a:'khaata',why:'A boy says khaata hoon, whatever he is eating.'}
  ],
  recall:[
    {c:'gen-match',q:'A man talks about his tea. Chai is a she-word. What does he say for “my tea”?',opts:[{t:'Mera chai, because he is a man',m:'gen-owner'},'Meri chai, because of the tea',{t:'Mera chai, as there is one “my”',m:'gen-one'}],a:1,why:'For “my”, look at the thing: meri chai, whoever owns it.',hint:'Who decides: the man, or the tea?'},
    {c:'mark-guess',q:'A sign on a gate has two words and no small marks. What should you think?',opts:['That is usual, and I can work it out',{t:'The painter forgot to finish it',m:'mark-wrong'},{t:'Any two words will do for this',m:'mark-any'}],a:0,why:'Everyday Urdu usually leaves the small marks out.',hint:'Think of the menu in the tea house.'},
    {c:'gen-word',q:'We say میرا گھر, mera ghar: my house. What does that tell you?',opts:[{t:'A house is an “it” in Urdu',m:'gen-alive'},'Ghar is a he-word',{t:'The owner must be a boy',m:'gen-owner'}],a:1,why:'Mera goes with he-words, so ghar is a he-word.',hint:'Mera or meri: what does each one go with?'}
  ],
  gadget:{id:'bookTruckToy',name:'Little Book Truck',line:'It has two words on its side. You can read them both now. Start on the right!'},
  next:{beats:[
    {who:'akram',face:'cheer',say:'No more onions! I am going up to the three villages on my map. I am taking them the thing I wanted most when I was small.'},
    {who:'narrator',scene:'bookTruck',fx:'whoosh',say:'He lets down the side of the truck. There are shelves inside, from the floor to the roof, and every shelf is full.'},
    {who:'laiba',face:'wow',scene:'bookTruck',say:'BOOKS! Kitaab, then {{ghar}}. کتاب گھر. Kitaab ghar: a book house! It is a library with wheels!'},
    {who:'rohaan',face:'cheer',scene:'bookTruck',say:'That is what the pictures were spelling. The truck was telling us from the start!'},
    {who:'akram',face:'happy',scene:'bookTruck',say:'Main kitaab parhta hoon. I can say it now, and it is true. Who would like to borrow the first one?'},
    {who:'anjum',face:'happy',scene:'bookTruck',say:'Assalamu alaikum, Driver Akram. Come back when you need more paint.'},
    {who:'kajal',face:'smug',scene:'bookTruck',say:'I would like a book with a shiny cover. For reading. Only for reading. Kaa!'}
  ],teaser:'Case closed! Visit any morning again'}
});
})();
