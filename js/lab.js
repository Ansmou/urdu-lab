/* Urdu only: how Urdu script is shown and read out. Loaded after the engine, before the chapters. The engine itself knows nothing about it. */
(function(){
'use strict';
/* one run of Urdu: letters, marks and joiners, with single spaces between the words of a phrase */
var L='\u0600-\u06FF\u200C\u200D\uFB50-\uFDFF\uFE70-\uFEFE',RUN=new RegExp('['+L+']+(?: +['+L+']+)*','g'),HAS=new RegExp('['+L+']'),ONLY=new RegExp('^\\s*['+L+'\\s]+$');
function wrap(t){return t.replace(RUN,function(m){return '<bdi class="ur" lang="ur" dir="rtl">'+m+'</bdi>';});}
/* 1. text the engine formats: wrap the runs outside the tags */
var fmt=PL.fmt;
PL.fmt=function(s){var h=String(fmt(s));return HAS.test(h)?h.split(/(<[^>]*>)/).map(function(p){return p.charAt(0)==='<'?p:wrap(p);}).join(''):h;};
/* 2. text the engine puts in as it is (answers, words, buttons, the grown-ups page): wrap it as soon as it lands on the page */
function visit(n){
  if(n.nodeType===3){
    var p=n.parentNode;
    if(!p||!HAS.test(n.nodeValue)||/^(SCRIPT|STYLE|TEXTAREA|OPTION|TITLE|text)$/i.test(p.nodeName)||(p.closest&&p.closest('bdi.ur,svg')))return;
    var only=ONLY.test(p.textContent),box=document.createElement('span');
    box.innerHTML=wrap(n.nodeValue.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'));
    while(box.firstChild)p.insertBefore(box.firstChild,n);
    p.removeChild(n);
    if(only&&p.classList)p.classList.add('uo');
    return;
  }
  if(n.nodeType!==1||n.nodeName==='CANVAS'||n.nodeName==='svg'||n.id==='srSay'||(n.classList&&n.classList.contains('ur')))return;
  Array.prototype.slice.call(n.childNodes).forEach(visit);
}
if(window.MutationObserver)new MutationObserver(function(list){
  list.forEach(function(m){Array.prototype.forEach.call(m.addedNodes,function(n){if(n.isConnected!==false&&n.id!=='srSay'&&!(n.parentNode&&n.parentNode.id==='srSay'))visit(n);});});
}).observe(document.getElementById('stage')||document.body,{childList:true,subtree:true});
/* 3. voices: an English voice cannot read Urdu script. It reads the story and the English letters, and skips the script.
   A question whose answers are only script stays silent there: reading the script is the point of it */
var spoken=PL.spoken;
PL.spoken=function(h){return String(spoken(h)).replace(RUN,' ').replace(/\(\s*\)/g,' ').replace(/\s+([.,!?;:])(?!\d)/g,'$1').replace(/\s+/g,' ').trim();};
PL.voice=function(){return null;};
document.documentElement.classList.remove('canSay');
/* 4. have the letters ready before the first toy draws them */
if(document.fonts&&document.fonts.load)try{document.fonts.load('500 40px "Noto Nastaliq Urdu"','\u067E\u0627\u0646\u06CC').catch(function(){});}catch(e){}
})();
