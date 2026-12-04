(function(){
if(typeof labAsk!=='function'||typeof md!=='function'||typeof addMsg!=='function'||typeof showWelcome!=='function'||typeof copyText!=='function'||typeof fmtDate!=='function'){console.error('outils.js: index.html incompatible');return;}
IC.bookmark=S('<path d="M7 4h10v16l-5-4-5 4z"/>');
IC.calc=S('<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 11h2M12 11h2M8 15h2M12 15h2"/>');
IC.pen=S('<path d="M4 20l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19z"/><path d="M14 7l3 3"/>');
IC.book=S('<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 3v18M12 8h4M12 12h4"/>');
const WARN='<br><small style="color:#9b9b96">⚠️ Contenu généré par une IA : vérifie les points importants.</small>';

/* ---------- CARNET DE NOTES ---------- */
const NK='brazza_notes_v1';
let nts=[];
try{const a=JSON.parse(localStorage.getItem(NK)||'[]');if(Array.isArray(a))nts=a;}catch(e){}
const saveN=()=>{try{localStorage.setItem(NK,JSON.stringify(nts));}catch(e){}};
function addNote(text){
const b=String(text).trim().slice(0,4000);if(!b)return null;
const first=b.split('\n')[0].replace(/\s+/g,' ').trim();
const n={id:'n'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),t:first.length>60?first.slice(0,60)+'…':first,b:b,ts:Date.now()};
nts.unshift(n);if(nts.length>150)nts.length=150;saveN();return n;
}
function notesHtml(){
if(!nts.length)return "<b>Carnet de notes</b><br>Aucune note pour le moment. Écris une note, ou appuie sur l'icône marque-page sous une réponse pour l'enregistrer ici.<div class=\"acts\"><button class=\"actbtn sel\" onclick=\"noteNew()\">Nouvelle note</button></div>";
const rows=nts.slice(0,40).map(n=>'<div class="hrow"><button class="hopen" onclick="noteOpen(\''+n.id+'\')"><span class="ht">'+esc(n.t)+'</span><span class="hd">'+fmtDate(n.ts)+'</span></button><button class="hdel" aria-label="Supprimer" onclick="noteDel(\''+n.id+'\',this)">'+IC.trash+'</button></div>').join('');
return '<b>Carnet de notes</b> ('+nts.length+')<div class="hlist">'+rows+'</div><div class="acts"><button class="actbtn sel" onclick="noteNew()">Nouvelle note</button></div>';
}
window.showNotes=function(){addMsg(notesHtml(),'bot');};
window.noteNew=function(){
transMode=null;bizWait='note_new';
addMsg("Écris ta note. La première ligne servira de titre. Écris « stop » pour annuler.",'bot');input.focus();
};
window.noteOpen=function(id){
const n=nts.find(x=>x.id===id);if(!n)return;
addMsg('<b>'+esc(n.t)+'</b><br><small style="color:#9b9b96">'+fmtDate(n.ts)+'</small><br><br>'+esc(n.b).replace(/\n/g,'<br>')+'<div class="acts"><button class="actbtn" onclick="noteCopy(\''+id+'\',this)">Copier</button><button class="actbtn" onclick="noteShare(\''+id+'\')">Partager</button><button class="actbtn" onclick="noteDel(\''+id+'\',this)">Supprimer</button><button class="actbtn sel" onclick="showNotes()">Mes notes</button></div>','bot');
};
window.noteCopy=async function(id,btn){
const n=nts.find(x=>x.id===id);if(!n)return;
const ok=await copyText(n.b);const old=btn.textContent;btn.textContent=ok?'Copié':'Échec';setTimeout(()=>{btn.textContent=old;},1500);
};
window.noteShare=async function(id){
const n=nts.find(x=>x.id===id);if(!n)return;
if(navigator.share){try{await navigator.share({title:n.t,text:n.b});return;}catch(e){if(e&&e.name==='AbortError')return;}}
toast((await copyText(n.b))?'Note copiée':'Échec de la copie');
};
window.noteDel=function(id,btn){
nts=nts.filter(x=>x.id!==id);saveN();
const m=btn.closest('.msg');if(m)m.innerHTML=notesHtml();
toast('Note supprimée');
};
window.noteSaveFrom=function(id){
const a=acts[id];if(!a||!a.text){toast("Rien à enregistrer.");return;}
toast(addNote(a.text)?'Enregistré dans tes notes':"Impossible d'enregistrer.");
};
const _at=window.attachTools;
window.attachTools=function(d,mode,q){
_at(d,mode,q);
try{
if(mode!=='retry'){
const bar=d.querySelector('.tools');
if(bar&&!bar.querySelector('.tb.note'))bar.insertAdjacentHTML('beforeend',tbBtn('Enregistrer dans mes notes',IC.bookmark,"noteSaveFrom('a"+actN+"')",'note'));
}
}catch(e){}
};

/* ---------- CALCULATRICE ET CONVERTISSEUR ---------- */
function calc(src){
const s=String(src).toLowerCase().replace(/\s+/g,'').replace(/,/g,'.').replace(/×/g,'*').replace(/÷/g,'/').replace(/π/g,'pi').replace(/√/g,'sqrt').replace(/racine/g,'sqrt');
let i=0;
const peek=()=>s[i];
function num(){const m=s.slice(i).match(/^(\d+\.?\d*|\.\d+)/);if(!m)throw 0;i+=m[0].length;return parseFloat(m[0]);}
function prim(){
let v;
if(peek()==='('){i++;v=add();if(peek()!==')')throw 0;i++;}
else if(/[a-z]/.test(peek()||'')){
const m=s.slice(i).match(/^[a-z]+/)[0];i+=m.length;
if(m==='pi')v=Math.PI;else if(m==='e')v=Math.E;
else{
if(peek()!=='(')throw 0;i++;const a=add();if(peek()!==')')throw 0;i++;
const f={sqrt:Math.sqrt,abs:Math.abs,ln:Math.log,log:Math.log10,sin:x=>Math.sin(x*Math.PI/180),cos:x=>Math.cos(x*Math.PI/180),tan:x=>Math.tan(x*Math.PI/180)}[m];
if(!f)throw 0;v=f(a);
}
}else v=num();
while(peek()==='%'){i++;v/=100;}
return v;
}
function pow(){const b=prim();if(peek()==='^'){i++;return Math.pow(b,unary());}return b;}
function unary(){if(peek()==='-'){i++;return -unary();}if(peek()==='+'){i++;return unary();}return pow();}
function mul(){let v=unary();while(peek()==='*'||peek()==='/'){const o=s[i++];const r=unary();v=o==='*'?v*r:v/r;}return v;}
function add(){let v=mul();while(peek()==='+'||peek()==='-'){const o=s[i++];const r=mul();v=o==='+'?v+r:v-r;}return v;}
const r=add();
if(i<s.length||!isFinite(r))throw 0;
return r;
}
const CONV=[
['FCFA → Euro',v=>v/655.957,'€',2],['Euro → FCFA',v=>v*655.957,'FCFA',0],
['km → miles',v=>v*0.621371,'mi',2],['miles → km',v=>v/0.621371,'km',2],
['kg → livres',v=>v*2.204623,'lb',2],['livres → kg',v=>v/2.204623,'kg',2],
['°C → °F',v=>v*9/5+32,'°F',1],['°F → °C',v=>(v-32)*5/9,'°C',1],
['litres → gallons US',v=>v*0.264172,'gal',2],['gallons US → litres',v=>v/0.264172,'L',2],
['m → pieds',v=>v*3.28084,'ft',2],['pieds → m',v=>v/3.28084,'m',2]
];
let cn=0;
window.showCalc2=function(){
const n=++cn;
addMsg('<b>Calculatrice</b><br>Écris un calcul : + - × ÷ ^ ( ) % et les fonctions sqrt, ln, log, sin, cos, tan (en degrés), pi.<div class="qwrap"><input id="cx'+n+'" class="calcin" type="text" autocomplete="off" autocapitalize="off" placeholder="Ex : (125+75)*3-18%" onkeydown="if(event.key===\'Enter\')calcGo('+n+')"><div class="acts"><button class="actbtn sel" onclick="calcGo('+n+')">Calculer</button></div><div id="cr'+n+'"></div></div><br><b>Convertisseur</b><div class="qwrap"><input id="cv'+n+'" class="calcin" type="text" inputmode="decimal" autocomplete="off" placeholder="Valeur à convertir"><div class="acts">'+CONV.map((c,i)=>'<button class="actbtn" onclick="convGo('+n+','+i+')">'+c[0]+'</button>').join('')+'</div><div id="cvr'+n+'"></div></div><br><small style="color:#9b9b96">Le franc CFA (XAF) est lié à l\'euro : 655,957 FCFA pour 1 euro. Le dollar et les autres devises changent chaque jour : elles ne sont pas incluses.</small>','bot');
};
window.calcGo=function(n){
const el=document.getElementById('cx'+n),out=document.getElementById('cr'+n);if(!el||!out)return;
try{
const r=calc(el.value);
out.innerHTML='<br>= <b>'+Number(r.toPrecision(12)).toLocaleString('fr-FR',{maximumFractionDigits:10})+'</b>';
}catch(e){out.innerHTML="<br>⚠️ Calcul non compris. Vérifie les parenthèses, les signes et les noms de fonctions.";}
chat.scrollTop=chat.scrollHeight;
};
window.convGo=function(n,i){
const el=document.getElementById('cv'+n),out=document.getElementById('cvr'+n);if(!el||!out)return;
const v=parseFloat(String(el.value).replace(/\s/g,'').replace(',','.'));
if(!isFinite(v)){out.innerHTML="<br>⚠️ Écris d'abord un nombre dans la case.";return;}
const c=CONV[i],r=c[1](v);
const f=(x,d)=>Number(x.toFixed(d)).toLocaleString('fr-FR',{maximumFractionDigits:d});
out.innerHTML='<br><b>'+f(v,6)+'</b> ('+c[0].split(' → ')[0]+') = <b>'+f(r,c[3])+' '+c[2]+'</b>';
chat.scrollTop=chat.scrollHeight;
};

/* ---------- CORRECTEUR D'ÉCRITURE ---------- */
const wr={lang:'français'};let wn=0;
window.showWrite=function(){
const n=++wn;wr.lang='français';
addMsg('<b>Correcteur d\'écriture</b><br>Écris ou colle ton texte (message, devoir, lettre, e-mail). Je corrige les fautes et j\'explique chaque correction.<div class="qwrap"><div class="acts"><button class="actbtn sel" onclick="wrLang(\'français\',this)">Français</button><button class="actbtn" onclick="wrLang(\'anglais\',this)">Anglais</button></div><textarea id="wt'+n+'" class="sumarea" placeholder="Écris ou colle ton texte ici..."></textarea><div class="acts"><button class="actbtn sel" onclick="wrRun('+n+',\'fix\')">Corriger</button><button class="actbtn" onclick="wrRun('+n+',\'pro\')">Plus professionnel</button><button class="actbtn" onclick="wrRun('+n+',\'simple\')">Plus simple</button></div></div><small style="color:#9b9b96">Le texte est envoyé à un service d\'IA (4 000 caractères maximum). Ne mets pas d\'informations très privées.</small>','bot');
};
window.wrLang=function(l,btn){
wr.lang=l;
btn.parentElement.querySelectorAll('.actbtn').forEach(b=>b.classList.remove('sel'));
btn.classList.add('sel');
};
const WRT={fix:'Correction',pro:'Version plus professionnelle',simple:'Version plus simple'};
window.wrRun=async function(n,mode){
if(labBusy)return;
const el=document.getElementById('wt'+n);
let t=el?el.value.trim():'';
if(t.length<3){addMsg("Écris d'abord un texte dans la zone, puis choisis une option.",'bot');return;}
let cut=false;if(t.length>4000){t=t.slice(0,4000);cut=true;}
labBusy=true;
typing.style.display='block';typing.textContent='Relecture du texte...';
const lang=wr.lang;
const sys="Tu es un correcteur et un professeur de "+lang+" très rigoureux. Les explications sont en français clair. Ne change jamais le sens du texte et n'invente aucune information. Écris en texte simple, avec du gras ** pour les titres, sans LaTeX et sans émojis. Vérifie chaque mot, chaque accord et chaque conjugaison avant de répondre.";
const ask={
fix:"Corrige l'orthographe, la grammaire, la conjugaison, les accords et la ponctuation du texte ci-dessous, sans changer le sens ni le style. Réponds avec : **Texte corrigé** (le texte complet corrigé, en "+lang+"), puis **Corrections** (une liste des erreurs corrigées : ancienne forme → forme correcte, avec une explication très courte de la règle). Si le texte est déjà correct, dis-le.",
pro:"Réécris le texte ci-dessous dans un style plus professionnel, clair et poli, en "+lang+", sans changer le sens et sans inventer d'information. Donne le texte réécrit, puis 2 ou 3 remarques courtes sur les changements importants.",
simple:"Réécris le texte ci-dessous plus simplement, en "+lang+", avec des phrases courtes et des mots faciles, sans changer le sens ni inventer d'information. Donne le texte réécrit, puis une remarque courte."
}[mode];
try{
const out=await labAsk(sys,ask+"\n\nTEXTE :\n"+t,{t:0.1,effort:'medium',max:2500});
addMsg('<b>'+WRT[mode]+'</b> ('+lang+')<br><br>'+md(out)+(cut?'<br><small style="color:#9b9b96">Texte long : seuls les 4 000 premiers caractères ont été relus.</small>':'')+WARN+'<div class="acts"><button class="actbtn" onclick="showWrite()">Autre texte</button></div>','bot',true);
}catch(e){labError(e);}
typing.style.display='none';labBusy=false;
};

/* ---------- COMMANDES, MENU, SUGGESTIONS ---------- */
const _h=window.handle;
window.handle=async function(txt){
const low=norm(txt),k=low.replace(/[?!. ]/g,'');
if(bizWait==='note_new'){
if(k==='stop'||k==='quitter'||k==='annule'||k==='menu'){bizWait=null;addMsg("D'accord, j'ai laissé tomber.",'bot');return;}
bizWait=null;
const n=addNote(txt);
addMsg(n?'Note enregistrée. 👍<div class="acts"><button class="actbtn sel" onclick="noteOpen(\''+n.id+'\')">Ouvrir la note</button><button class="actbtn" onclick="showNotes()">Mes notes</button></div>':"Je n'ai pas pu enregistrer cette note.",'bot');
return;
}
if(/^\s*(notes|mes notes|carnet|carnet de notes|bloc-notes)\s*[.!?]*\s*$/.test(low)){showNotes();return;}
if(/^\s*(calculatrice|convertisseur|convertir|calculette)\s*[.!?]*\s*$/.test(low)){showCalc2();return;}
if(/^\s*(correcteur|correcteur d'[ée]criture|orthographe|corriger un texte)\s*[.!?]*\s*$/.test(low)){showWrite();return;}
return _h(txt);
};
const _uc=window.useChip;
window.useChip=function(i){
const c=CHIPS[i];
if(c&&c.a==='notes'){showNotes();return;}
if(c&&c.a==='calc2'){showCalc2();return;}
if(c&&c.a==='write'){showWrite();return;}
_uc(i);
};
const _bs=window.buildSystem;
window.buildSystem=function(u){
let s=_bs(u);
if(s.indexOf("FONCTIONS DE L'APPLICATION")>=0)s+="\nCarnet de notes (menu, ou icône marque-page sous une réponse), calculatrice et convertisseur, correcteur d'écriture en français et en anglais.";
return s;
};
(function init(){
const menu=document.getElementById('menu');
if(menu){
const ref=Array.from(menu.querySelectorAll('button')).find(x=>/showLab/.test(x.getAttribute('onclick')||''));
const mk=(icon,label,fn)=>{const b=document.createElement('button');b.innerHTML='<span>'+icon+'</span>'+label;b.onclick=()=>menuDo(fn);return b;};
[[IC.book,'Carnet de notes',window.showNotes],[IC.calc,'Calculatrice et convertisseur',window.showCalc2],[IC.pen,"Correcteur d'écriture",window.showWrite]].forEach(x=>{const b=mk(x[0],x[1],x[2]);if(ref)menu.insertBefore(b,ref);else menu.appendChild(b);});
}
if(!CHIPS.some(c=>c.a==='notes'))CHIPS.splice(5,0,{l:'Carnet de notes',a:'notes'},{l:'Calculatrice',a:'calc2'},{l:"Correcteur d'écriture",a:'write'});
const w=document.getElementById('welcome');
if(w){w.remove();showWelcome();}
})();
})();
