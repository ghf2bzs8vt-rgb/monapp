(function(){
if(typeof addMsg!=='function'||typeof postJSON!=='function'||typeof buildSystem!=='function'||typeof attachTools!=='function'){console.error('features.js: index.html incompatible');return;}
const st=document.createElement('style');
st.textContent='.msg a{color:#7db9ff}.msg a.actbtn{color:var(--tx)}small.srcs{display:block;margin-top:12px;line-height:2;color:#9b9b96}small.srcs a{margin:0 2px}.tools{flex-wrap:wrap}.cardfront{font-size:21px;display:block;margin:10px 0 2px;font-family:var(--serif)}.cback{margin-top:6px;padding-top:8px;border-top:1px solid var(--line);color:var(--tx)}.actbtn:disabled{opacity:.6}';
document.head.appendChild(st);
IC.cards=S('<rect x="4" y="8" width="13" height="12" rx="2"/><path d="M8 8V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-1"/>');
IC.search=S('<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>');
const pick=a=>a[Math.floor(Math.random()*a.length)];
const host=u=>{try{return new URL(u).hostname.replace(/^www\./,'');}catch(e){return u;}};

/* ---------- CRÉATEUR VARIÉ + UTILISATEURS VARIÉS ---------- */
const CRE=/\b(ton|votre) cr[ée]ateur|cr[ée]ateur de (brazza|cette (app|appli|application|ia)|l'(app|appli|application|ia))|\bruben\b|nganga|qui (t'a|t a|ta|vous a) (cr|fait|d[ée]velopp|invent|programm|con[çc]u|fabriqu)|qui a (cr[ée]{1,2}|d[ée]velopp[ée]|invent[ée]|programm[ée]|con[çc]u|fabriqu[ée]|fait) (brazza|cette (app|appli|application|ia)|l'(app|appli|application|ia)|ce (programme|chatbot|assistant))|who (made|created|built|developed) you|qui est derri[èe]re (brazza|cette (app|appli|application|ia)|l'(app|appli|application|ia))/;
const isCre=low=>CRE.test(low);
const ANGLES=["sa ville de naissance et son quartier","sa passion pour les langues","son âge et le fait qu'il est étudiant","le fait qu'il a créé Brazza AI en 2026","les langues qu'il parle","le quartier où il a grandi, à Makélékélé"];
const SHAPES=["en une seule phrase","en deux phrases","en un court paragraphe","avec un ton simple et chaleureux","avec un ton plus formel","comme si tu le présentais à un ami"];
const CREATOR_FB=[
"Brazza AI a été créé par NGANGA Ruben Oldeche, un étudiant de 19 ans né à Brazzaville. 🇨🇬",
"Derrière Brazza AI, il y a NGANGA Ruben Oldeche : un jeune développeur congolais qui a grandi à Makélékélé, dans le quartier Bifouiti, et qui aime les langues.",
"C'est NGANGA Ruben Oldeche qui m'a développé en 2026. Il a 19 ans, il est étudiant et il parle français et anglais.",
"Mon créateur s'appelle NGANGA Ruben Oldeche. Il est né à Brazzaville et se passionne pour les langues. 😊",
"NGANGA Ruben Oldeche, étudiant de 19 ans originaire de Brazzaville, est l'auteur de Brazza AI."
];
let lastCreator='',lastFb=-1;
function fbPick(){let i;do{i=Math.floor(Math.random()*CREATOR_FB.length);}while(i===lastFb);lastFb=i;return CREATOR_FB[i];}
function creatorHint(){
return "\n\nCONSIGNE POUR CETTE RÉPONSE: présente NGANGA Ruben Oldeche "+pick(SHAPES)+", en mettant en avant "+pick(ANGLES)+". Utilise des mots et une structure de phrase nouveaux, différents de toute présentation précédente."+(lastCreator?" Ta dernière présentation était: « "+lastCreator+" ». Ne la répète pas et ne réutilise pas ses tournures.":"")+" Reste exact: n'ajoute aucun fait inventé.";
}
const USERS_ADD="\n\nUTILISATEURS: Beaucoup de personnes différentes t'utilisent (hommes, femmes, jeunes, adultes, étudiants, commerçants, parents). Tu ne connais ni leur genre, ni leur âge, ni leur prénom: ne les suppose jamais; évite les formules genrées (« cher ami », « ma chère »); traite tout le monde avec le même respect. Reprends le « tu » ou le « vous » de la personne et adapte ton langage à son style. Si elle dit son prénom, son genre ou son âge, tiens-en compte correctement. Si elle semble être un enfant ou un adolescent, sois simple, encourageant et prudent: pas de contenu inapproprié, et conseille d'en parler à un adulte de confiance pour les sujets graves. Information récente ou incertaine: tu n'as pas internet dans ce mode; invite la personne à appuyer sur la loupe sous ta réponse ou à écrire « recherche sur internet : ... ».";
const _bs=window.buildSystem;
window.buildSystem=function(u){
let s=_bs(u);
if(isCre(norm(u||''))&&s.indexOf('À PROPOS DE TON CRÉATEUR')<0)s+="\n\n"+CREATOR_BLOCK;
return s+USERS_ADD;
};

/* ---------- RECHERCHE SUR INTERNET ---------- */
const WEB_KEY='brazza_web_auto';
let webAuto=true;try{webAuto=localStorage.getItem(WEB_KEY)!=='0';}catch(e){}
const EXPL1=/(sur internet|sur le web|sur le net|en ligne|sur google|online|on the web|on the internet)/;
const EXPL2=/(recherche|cherche|trouve|renseigne|verifie|vérifie|search|look up|find|google)/;
const EXPL3=/^(recherche web|recherche internet|web)\s*[:,]/;
const AUTO=/\b(actualit[ée]|derni[èe]res? nouvelles|les nouvelles|aujourd'hui|en ce moment|actuellement|actuel(le)?s?\b|cette semaine|ce mois-ci|cette ann[ée]e|hier\b|demain\b|m[ée]t[ée]o|taux de change|cours d(u|e la|e l')|prix actuel|r[ée]sultats? d|score\b|classement|qui a gagn[ée]|dernier (match|film|album|r[ée]sultat)|derni[èe]re (version|mise [àa] jour)|nouveaut[ée]|2026|2027)/;
const QWORD=/(\?|^(qui|quel|quelle|quels|quelles|quand|combien|ou|où|est-ce|c'est quoi|what|who|when|how much))/;
const OFFICE=/qui est (le|la|l')\s*(actuel|nouveau|nouvelle|pr[ée]sident|premier ministre|ministre|roi|reine|pdg|directeur|maire|gouverneur|champion)/;
function webDecide(txt){
const t=norm(txt).trim();
if(t.length<8||/^user demande direction/.test(t))return null;
if((EXPL1.test(t)&&EXPL2.test(t))||EXPL3.test(t))return {q:String(txt).slice(0,500),explicit:true};
if(webAuto&&((AUTO.test(t)&&QWORD.test(t))||OFFICE.test(t)))return {q:String(txt).slice(0,500),explicit:false};
return null;
}
function srcHtml(s){
s=(Array.isArray(s)?s:[]).filter(x=>x&&/^https?:\/\//i.test(String(x.url)));
if(!s.length)return '<small class="srcs">Réponse issue d\'une recherche sur internet. Vérifiez les informations importantes.</small>';
return '<small class="srcs">Sources : '+s.slice(0,6).map(x=>'<a href="'+String(x.url).replace(/"/g,'%22').replace(/</g,'%3C')+'" target="_blank" rel="noopener">'+esc(host(x.url))+'</a>').join(' · ')+'</small>';
}
async function webCall(q){
let j;
try{j=await postJSON('/search',{query:q},80000);}catch(e){j={error:String((e&&e.message)||e)};}
return j||{error:'réponse vide'};
}
function webErr(d){
return '<div class="md" data-err="1"><p>La recherche sur internet n\'a pas abouti pour le moment (service occupé ou limite atteinte). Réessayez plus tard, ou posez la question normalement.</p></div><small style="color:#888">Détail technique : '+esc(d||'inconnu').slice(0,160)+'</small>';
}
async function webAnswer(q,orig,explicit){
typing.style.display='block';typing.textContent='Recherche sur internet...';
const j=await webCall(q);
if(!j.reply)return explicit?webErr(j.error):null;
history.push({role:'user',content:orig+(userLat?' [Pos:'+userLat+','+userLng+']':'')});
history.push({role:'assistant',content:j.reply});
saveMem();maybeSummarize();
return md(j.reply)+srcHtml(j.sources);
}
async function webForced(txt){
let a;
try{a=await webAnswer(txt,txt,true);}catch(e){a=webErr(String((e&&e.message)||e));}
typing.style.display='none';
addMsg(a,'bot',isErr(a)?'retry':true,txt);
speakText(a);
}
window.webAsk=function(){
transMode=null;bizWait='web';
addMsg("Quelle information veux-tu chercher sur internet ? Écris ta question. Écris « stop » pour annuler.",'bot');
input.focus();
};
window.webCheck=async function(id){
const a=acts[id];if(!a||!a.q||busy)return;
busy=true;
try{
typing.style.display='block';typing.textContent='Vérification sur internet...';
const j=await webCall(a.q);
typing.style.display='none';
if(!j.reply){toast("La recherche sur internet n'a pas abouti. Réessayez plus tard.");return;}
const h=history;
for(let i=h.length-1;i>0;i--){
if(h[i].role==='assistant'){if(h[i-1]&&String(h[i-1].content).indexOf(a.q)===0)h[i].content=j.reply;break;}
}
saveMem();
const html=md(j.reply)+srcHtml(j.sources);
a.el.innerHTML=html;
attachTools(a.el,true,a.q);
speakText(html);
}finally{typing.style.display='none';busy=false;}
};
function setWebUI(){
const b=document.getElementById('mweb');
if(b)b.innerHTML='<span>'+IC.search+'</span>Recherche automatique<small>'+(webAuto?'activée':'désactivée')+'</small>';
}
window.toggleWebAuto=function(){
webAuto=!webAuto;
try{localStorage.setItem(WEB_KEY,webAuto?'1':'0');}catch(e){}
setWebUI();toast(webAuto?'Recherche automatique activée':'Recherche automatique désactivée');
};
const _at=window.attachTools;
window.attachTools=function(d,mode,q){
_at(d,mode,q);
try{
if(q&&mode!=='retry'&&!isCre(norm(q))){
const bar=d.querySelector('.tools');
if(bar&&!bar.querySelector('.tb.web'))bar.insertAdjacentHTML('beforeend',tbBtn('Vérifier sur internet',IC.search,"webCheck('a"+actN+"')",'web'));
}
}catch(e){}
};

/* ---------- RÉPONSE PRINCIPALE ---------- */
window.callBrain=async function(txt){
const low=norm(txt);
const dir=/^User demande direction/.test(txt);
if(!dir){
const w=webDecide(txt);
if(w){const r=await webAnswer(w.q,txt,w.explicit);if(r)return r;}
}
const cre=!dir&&isCre(low);
history.push({role:'user',content:txt+(userLat?' [Pos:'+userLat+','+userLng+']':'')});
saveMem();
let sys=buildSystem(txt),temp=0.4;
if(cre){sys+=creatorHint();temp=0.8;}
const hs=history.slice(-8).map((m,i,a)=>({role:m.role,content:(m.role==='assistant'&&i<a.length-1)?String(m.content).slice(0,700):m.content}));
const lim=[{role:'system',content:sys},...hs];
let err=null;
for(let k=0;k<2;k++){
try{
const j=await postJSON('',{messages:lim,temperature:temp,max_tokens:1500,effort:'low'},58000);
if(j.reply){
history.push({role:'assistant',content:j.reply});
if(cre)lastCreator=String(j.reply).replace(/\s+/g,' ').slice(0,300);
saveMem();maybeSummarize();
return md(j.reply);
}
err=new Error(j.error||'réponse vide');
if(k===0&&/429|rate|limit|quota/i.test(String(j.error||''))){typing.textContent='Le service est occupé, nouvelle tentative...';await sleep(6000);continue;}
break;
}catch(e){err=e;break;}
}
if(cre){
const fb=fbPick();
history.push({role:'assistant',content:fb});
lastCreator=fb;saveMem();
return md(fb);
}
history.pop();saveMem();
return errHtml(err);
};

/* ---------- CARTES DE RÉVISION ---------- */
const CK='brazza_cards_v1';
let cards=[];
try{const a=JSON.parse(localStorage.getItem(CK)||'[]');if(Array.isArray(a))cards=a;}catch(e){}
function saveCards(){try{localStorage.setItem(CK,JSON.stringify(cards));}catch(e){}}
const MIN=60000,DAY=86400000;
const STEPS=[10*MIN,DAY,3*DAY,7*DAY,14*DAY,30*DAY,60*DAY];
const dueList=()=>cards.filter(c=>c.due<=Date.now()).sort((a,b)=>a.due-b.due);
const masteredN=()=>cards.filter(c=>c.lv>=4).length;
function rel(ms){const m=Math.round(ms/MIN);if(m<60)return 'dans '+Math.max(1,m)+' min';const h=Math.round(m/60);if(h<24)return 'dans '+h+' h';return 'dans '+Math.round(h/24)+' j';}
function nextDue(){const f=cards.filter(c=>c.due>Date.now()).sort((a,b)=>a.due-b.due)[0];return f?rel(f.due-Date.now()):'—';}
function addCards(list,lang){
let n=0;
list.forEach(e=>{
const f=String(e.f||'').trim().slice(0,120),b=String(e.b||'').trim().slice(0,200);
if(!f||!b||cards.length>=500)return;
if(cards.some(c=>c.f.toLowerCase()===f.toLowerCase()&&c.b.toLowerCase()===b.toLowerCase()))return;
cards.push({id:'k'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),f:f,b:b,lang:lang||'',lv:0,due:Date.now(),n:0});
n++;
});
if(n)saveCards();
return n;
}
function cardsFromText(t){
return String(t).split(/\n|;/).map(l=>l.trim()).filter(Boolean).slice(0,40).map(l=>{const i=l.indexOf('=');return i>0?{f:l.slice(0,i),b:l.slice(i+1)}:null;}).filter(Boolean);
}
window.showCards=function(){
const due=dueList().length,tot=cards.length;
let h='<b>Cartes de révision</b><br>Révision espacée : une carte bien retenue revient de plus en plus tard, une carte difficile revient plus vite.<br><br>';
if(!tot)h+="Tu n'as pas encore de cartes. Crée-en une, ou ouvre un thème de vocabulaire et appuie sur « Ajouter aux cartes ».";
else h+='À réviser maintenant : <b>'+due+'</b><br>Total : '+tot+' · Maîtrisées : '+masteredN();
h+='<div class="acts">'+(due?'<button class="actbtn sel" onclick="cardsStart()">Réviser ('+due+')</button>':'')+'<button class="actbtn" onclick="cardNew()">Créer une carte</button>'+(tot?'<button class="actbtn" onclick="cardsList()">Voir mes cartes</button>':'')+'<button class="actbtn" onclick="labThemeMenu()">Vocabulaire</button></div>';
if(tot&&!due)h+="<br><small style=\"color:#9b9b96\">Rien à réviser pour l'instant. Prochaine carte : "+nextDue()+'.</small>';
addMsg(h,'bot');
};
let ses=null;
window.cardsStart=function(){
const q=dueList().slice(0,20).map(c=>c.id);
if(!q.length){toast('Aucune carte à réviser pour le moment.');return;}
ses={q:q,i:0,seen:0,good:0,el:null,cur:null,done:false,sp:''};
cardShow();
};
const cardById=id=>cards.find(c=>c.id===id);
function cardShow(){
if(!ses)return;
while(ses.i<ses.q.length&&!cardById(ses.q[ses.i]))ses.i++;
if(ses.i>=ses.q.length){cardEnd();return;}
const c=cardById(ses.q[ses.i]);ses.cur=c;ses.done=false;ses.sp='';
if(c.lang==='anglais'){const id='sk'+(++spN);labSpeech[id]=c.b.replace(/\(.*$/,'').trim();ses.sp='<button class="actbtn" onclick="speakEn(\''+id+'\')">Écouter</button>';}
ses.el=addMsg('<b>Carte '+Math.min(ses.i+1,ses.q.length)+' sur '+ses.q.length+'</b><span class="cardfront">'+esc(c.f)+'</span><div class="cback" style="display:none">'+esc(c.b)+'</div><div class="acts"><button class="actbtn sel" onclick="cardFlip()">Afficher la réponse</button></div>','bot');
}
window.cardFlip=function(){
if(!ses||!ses.el||!ses.cur)return;
const b=ses.el.querySelector('.cback');if(b)b.style.display='block';
const a=ses.el.querySelector('.acts');
if(a)a.innerHTML=ses.sp+'<button class="actbtn" onclick="cardGrade(0)">À revoir</button><button class="actbtn" onclick="cardGrade(1)">Difficile</button><button class="actbtn" onclick="cardGrade(2)">Bien</button><button class="actbtn" onclick="cardGrade(3)">Facile</button>';
chat.scrollTop=chat.scrollHeight;
};
window.cardGrade=function(g){
if(!ses||ses.done||!ses.cur)return;
ses.done=true;
const c=ses.cur,now=Date.now();
if(g===0){c.lv=0;c.due=now+10*MIN;if(ses.q.length<60)ses.q.push(c.id);}
else if(g===1){c.due=now+Math.max(STEPS[c.lv]*0.5,10*MIN);}
else{c.lv=Math.min(c.lv+(g===3?2:1),STEPS.length-1);c.due=now+STEPS[c.lv];ses.good++;}
c.n=(c.n||0)+1;ses.seen++;saveCards();
const a=ses.el&&ses.el.querySelector('.acts');
if(a)a.innerHTML='<small style="color:#9b9b96">'+['À revoir bientôt','Noté : difficile','Bien retenu','Très bien retenu'][g]+'</small>';
ses.i++;
setTimeout(cardShow,350);
};
function cardEnd(){
const s=ses;ses=null;
addMsg('<b>Série terminée</b><br>Cartes revues : '+s.seen+' · bien retenues : '+s.good+'.<br>Prochaine révision : '+nextDue()+'.<div class="acts"><button class="actbtn" onclick="showCards()">Menu des cartes</button><button class="actbtn" onclick="cardsList()">Voir mes cartes</button></div>','bot');
}
window.cardNew=function(){
transMode=null;bizWait='card';
addMsg("Écris ta carte sous la forme : <b>recto = verso</b> (par exemple : bonjour = hello). Tu peux en envoyer plusieurs, séparées par un point-virgule. Écris « stop » pour annuler.",'bot');
input.focus();
};
function listHtml(){
if(!cards.length)return '<b>Mes cartes</b><br>Aucune carte pour le moment.';
const rows=cards.slice().sort((a,b)=>a.due-b.due).slice(0,40).map(c=>'<div class="hrow"><div class="hopen" style="cursor:default"><span class="ht">'+esc(c.f)+' → '+esc(c.b)+'</span><span class="hd">'+(c.due<=Date.now()?'À réviser':'Prochaine révision : '+rel(c.due-Date.now()))+'</span></div><button class="hdel" aria-label="Supprimer" onclick="cardDel(\''+c.id+'\',this)">'+IC.trash+'</button></div>').join('');
return '<b>Mes cartes</b> ('+cards.length+')<div class="hlist">'+rows+'</div>'+(cards.length>40?'<small style="color:#9b9b96">40 cartes affichées sur '+cards.length+'.</small>':'')+'<div class="acts"><button class="actbtn" onclick="cardsClear(this)">Tout supprimer</button><button class="actbtn" onclick="showCards()">Menu des cartes</button></div>';
}
window.cardsList=function(){addMsg(listHtml(),'bot');};
window.cardDel=function(id,btn){
cards=cards.filter(c=>c.id!==id);saveCards();
const m=btn.closest('.msg');if(m)m.innerHTML=listHtml();
};
window.cardsClear=function(btn){
if(!confirm('Supprimer toutes les cartes ?'))return;
cards=[];saveCards();
const m=btn.closest('.msg');if(m)m.innerHTML=listHtml();
toast('Cartes supprimées');
};
const VOC={};let vocN=0;
window.cardsAddVocab=function(vid,btn){
const v=VOC[vid];if(!v)return;
const n=addCards(v.entries,v.lang);
btn.textContent=n?n+' carte(s) ajoutée(s)':'Déjà dans les cartes';
btn.disabled=true;
};
window.labVocabRun=async function(th,idx){
if(labBusy)return;labBusy=true;
typing.style.display='block';typing.textContent='Préparation du vocabulaire...';
try{
const fr=(lab.lang==='français');
const ask=fr
?"Donne 15 mots ou expressions de français sur le thème « "+th+" », niveau "+lab.level+". Format STRICT, une ligne par entrée, sans numéro et sans tiret: mot (nature grammaticale) = définition simple. Exemple : une phrase correcte. Les mots doivent exister et être correctement orthographiés. Rien d'autre."
:"Donne 15 mots ou expressions utiles sur le thème « "+th+" » en "+lab.lang+", adaptés au niveau "+lab.level+". Format STRICT, une ligne par entrée, sans numéro et sans tiret: Français = "+lab.lang+" (prononciation simple pour un francophone). Rien d'autre.";
const out=await labAsk(labSys(),ask,{effort:'medium',max:3000});
const lines=out.split('\n').map(s=>s.trim().replace(/^[-*•\d.)\s]+/,'').replace(/\*\*/g,'')).filter(s=>s.indexOf('=')>0);
const entries=lines.map(l=>{const i=l.indexOf('=');return {f:l.slice(0,i).trim(),b:l.slice(i+1).trim()};}).filter(e=>e.f&&e.b);
if(!entries.length)throw new Error('format inattendu');
const html='<div class="md"><p>'+entries.map(e=>(fr?'<b>'+esc(e.f)+'</b>':esc(e.f))+' → '+esc(e.b)).join('<br>')+'</p></div>';
let btn='';
if(lab.lang==='anglais'){
const id='s'+(++spN);
labSpeech[id]=entries.map(e=>e.b.replace(/\(.*$/,'').trim()).filter(Boolean).join('. ');
btn='<button class="actbtn" onclick="speakEn(\''+id+'\')">Écouter en anglais</button>';
}
const vid='v'+(++vocN);VOC[vid]={lang:lab.lang,entries:entries};
addMsg('<b>Vocabulaire : '+esc(th)+'</b> ('+lab.lang+', niveau '+lab.level+')<br><br>'+html+(lab.lang==='lingala'?'<br><small style="color:#9b9b96">⚠️ À vérifier avec une personne qui parle lingala.</small>':'')+'<div class="acts">'+btn+'<button class="actbtn sel" onclick="cardsAddVocab(\''+vid+'\',this)">Ajouter aux cartes</button>'+(idx>=0?'<button class="actbtn" onclick="labQuiz(\'v\','+idx+')">Quiz sur ce thème</button>':'')+'<button class="actbtn" onclick="labThemeMenu()">Autre thème</button><button class="actbtn" onclick="showLab()">Menu</button></div>','bot',true);
}catch(e){labError(e);}
typing.style.display='none';labBusy=false;
};

/* ---------- COMMANDES, MENU, SUGGESTIONS ---------- */
const _handle=window.handle;
window.handle=async function(txt){
const low=norm(txt),k=low.replace(/[?!. ]/g,'');
const stop=(k==='stop'||k==='quitter'||k==='annule'||k==='menu');
if(bizWait==='card'){
if(stop){bizWait=null;addMsg("D'accord, j'ai laissé tomber.",'bot');return;}
const n=addCards(cardsFromText(txt),lab.lang);
if(!n){addMsg("Je n'ai pas pu créer de carte. Utilise la forme : recto = verso (par exemple : bonjour = hello), ou écris « stop ».",'bot');return;}
bizWait=null;
addMsg(n+' carte'+(n>1?'s':'')+' ajoutée'+(n>1?'s':'')+'. 👍<div class="acts"><button class="actbtn sel" onclick="cardsStart()">Réviser</button><button class="actbtn" onclick="cardNew()">Une autre carte</button></div>','bot');
return;
}
if(bizWait==='web'){
if(stop){bizWait=null;addMsg("D'accord, j'ai laissé tomber.",'bot');return;}
bizWait=null;await webForced(txt);return;
}
if(/^\s*(cartes|mes cartes|cartes de r[ée]vision|r[ée]viser|r[ée]vision|flashcards?)\s*[.!?]*\s*$/.test(low)){showCards();return;}
if(/^\s*(recherche sur internet|recherche web|rechercher sur internet|chercher sur internet|recherche internet)\s*[.!?]*\s*$/.test(low)){webAsk();return;}
return _handle(txt);
};
const _uc=window.useChip;
window.useChip=function(i){
const c=CHIPS[i];
if(c&&c.a==='cards'){showCards();return;}
if(c&&c.a==='web'){webAsk();return;}
_uc(i);
};
(function init(){
const menu=document.getElementById('menu');
if(menu){
const mk=(icon,label,fn)=>{const b=document.createElement('button');b.innerHTML='<span>'+icon+'</span>'+label;b.onclick=()=>menuDo(fn);return b;};
const ref=menu.querySelector('button[onclick*="showLab"]');
menu.insertBefore(mk(IC.cards,'Cartes de révision',window.showCards),ref);
menu.insertBefore(mk(IC.search,'Recherche sur internet',window.webAsk),ref);
const vc=menu.querySelector('button[onclick*="changeVoice"]');
const wb=document.createElement('button');wb.id='mweb';wb.onclick=window.toggleWebAuto;
if(vc&&vc.nextSibling)menu.insertBefore(wb,vc.nextSibling);else menu.appendChild(wb);
setWebUI();
}
if(!CHIPS.some(c=>c.a==='cards'))CHIPS.splice(3,0,{l:'Cartes de révision',a:'cards'},{l:'Recherche sur internet',a:'web'});
const w=document.getElementById('welcome');
if(w){w.remove();showWelcome();}
})();
})();
