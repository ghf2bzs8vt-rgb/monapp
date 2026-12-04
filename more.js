(function(){
if(typeof labQuiz!=='function'||typeof addMsg!=='function'||typeof showWelcome!=='function'||typeof copyText!=='function'){console.error('more.js: index.html incompatible');return;}
IC.flag=S('<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>');
IC.gear=S('<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/>');
IC.exp=S('<path d="M12 4v11M8 11l4 4 4-4"/><path d="M5 19h14"/>');
const lsGet=(k,d)=>{try{const s=JSON.parse(localStorage.getItem(k)||'null');return s&&typeof s==='object'?Object.assign(d,s):d;}catch(e){return d;}};
const lsSet=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}};

/* ---------- RÉGLAGES (thème, taille, police) ---------- */
const SIZES=[['Petit',0.9],['Normal',1],['Grand',1.15],['Très grand',1.3]];
const SANS='-apple-system,BlinkMacSystemFont,"SF Pro Text","Segoe UI",Roboto,sans-serif';
const SERIF='ui-serif,"New York","Iowan Old Style","Palatino Linotype",Charter,Georgia,serif';
const set=lsGet('brazza_settings_v1',{theme:'dark',size:1,font:'serif'});
if(['dark','light','auto'].indexOf(set.theme)<0)set.theme='dark';
if(!(set.size>=0&&set.size<=3))set.size=1;
if(set.font!=='sans')set.font='serif';
const css=document.createElement('style');
css.textContent='html{background:var(--bg)}.msg.bot{font-size:calc(17px*var(--fs,1))}.msg.user{font-size:calc(16px*var(--fs,1))}.md .h{font-size:calc(18px*var(--fs,1))}'
+'html[data-theme=light]{--bg:#faf9f5;--surf:#efede6;--surf2:#e3e0d7;--line:#d8d4c9;--tx:#1f1f1e;--mut:#66655f;--acc:#0e8f5f}'
+'html[data-theme=light] .actbtn.sel{background:#1f1f1e;color:#faf9f5;border-color:#1f1f1e}'
+'html[data-theme=light] #send.voice{background:#1f1f1e;color:#faf9f5}'
+'html[data-theme=light] #send.voice.on,html[data-theme=light] #send.go{background:var(--acc);color:#fff}'
+'html[data-theme=light] .md pre{background:var(--surf2)}'
+'html[data-theme=light] .msg a:not(.actbtn),html[data-theme=light] .msg small.srcs a{color:#1a62c4}'
+'html[data-theme=light] #menu{background:#f3f1ea}'
+'html[data-theme=light] #scrim{background:rgba(0,0,0,.3)}';
document.head.appendChild(css);
function applyTheme(){
let th=set.theme;
if(th==='auto')th=(window.matchMedia&&matchMedia('(prefers-color-scheme: light)').matches)?'light':'dark';
const r=document.documentElement;
r.setAttribute('data-theme',th);
r.style.setProperty('--fs',SIZES[set.size][1]);
r.style.setProperty('--serif',set.font==='sans'?SANS:SERIF);
const m=document.querySelector('meta[name=theme-color]');
if(m)m.setAttribute('content',th==='light'?'#faf9f5':'#1f1f1e');
}
applyTheme();
function setHtml(){
const s=c=>c?' sel':'';
const th=[['dark','Sombre'],['light','Clair'],['auto','Automatique']].map(x=>'<button class="actbtn'+s(set.theme===x[0])+'" onclick="setPref(\'theme\',\''+x[0]+'\',this)">'+x[1]+'</button>').join('');
const sz=SIZES.map((x,i)=>'<button class="actbtn'+s(set.size===i)+'" onclick="setPref(\'size\','+i+',this)">'+x[0]+'</button>').join('');
const fn=[['serif','Avec empattements'],['sans','Sans empattements']].map(x=>'<button class="actbtn'+s(set.font===x[0])+'" onclick="setPref(\'font\',\''+x[0]+'\',this)">'+x[1]+'</button>').join('');
return '<b>Réglages</b><br><br>Thème :<div class="acts">'+th+'</div>Taille du texte :<div class="acts">'+sz+'</div>Police des réponses :<div class="acts">'+fn+'</div><br>Exemple : voici un texte pour voir le rendu de la taille et de la police choisies.';
}
window.showSettings=function(){addMsg(setHtml(),'bot');};
window.setPref=function(k,v,btn){
set[k]=v;lsSet('brazza_settings_v1',set);applyTheme();
const m=btn.closest('.msg');if(m)m.innerHTML=setHtml();
};
try{if(window.matchMedia)matchMedia('(prefers-color-scheme: light)').addEventListener('change',()=>{if(set.theme==='auto')applyTheme();});}catch(e){}

/* ---------- EXPORT DE LA CONVERSATION ---------- */
function convText(){
const out=[];
history.forEach(m=>{
const c0=String(m.content);
if(/^User demande direction/.test(c0)||/^\[J'ai (généré|modifié)/.test(c0))return;
const c=c0.replace(/\s*\[Pos:[^\]]*\]\s*$/,'').replace(/<think>[\s\S]*?<\/think>/g,'').trim();
if(c)out.push((m.role==='user'?'Moi':'Brazza AI')+' :\n'+c);
});
return out.join('\n\n');
}
const expHead=()=>'Conversation avec Brazza AI - '+new Date().toLocaleDateString('fr-FR')+'\n\n';
window.showExport=function(){
const t=convText();
if(!t){addMsg("Il n'y a encore rien à exporter dans cette conversation. Pose une question, puis reviens ici.",'bot');return;}
const n=history.filter(m=>m.role==='user'&&!/^User demande/.test(m.content)).length;
addMsg('<b>Exporter la conversation</b><br>'+n+' question'+(n>1?'s':'')+' et leurs réponses sont prêtes.<div class="acts"><button class="actbtn sel" onclick="expShare()">Partager en fichier</button><button class="actbtn" onclick="expCopy(this)">Copier le texte</button><button class="actbtn" onclick="expPdf()">Enregistrer en PDF</button></div><small style="color:#9b9b96">Les menus, les images et les cartes ne sont pas inclus.</small>','bot');
};
window.expShare=async function(){
const t=expHead()+convText();
try{
const f=new File([t],'conversation-brazza-ai.txt',{type:'text/plain'});
if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'Conversation Brazza AI'});return;}
if(navigator.share){await navigator.share({title:'Conversation Brazza AI',text:t.slice(0,6000)});return;}
}catch(e){if(e&&e.name==='AbortError')return;}
try{
const a=document.createElement('a');
a.href=URL.createObjectURL(new Blob([t],{type:'text/plain'}));
a.download='conversation-brazza-ai.txt';
document.body.appendChild(a);a.click();a.remove();
toast('Fichier téléchargé');
}catch(e){toast("L'export a échoué. Utilise « Copier le texte ».");}
};
window.expCopy=async function(btn){
const ok=await copyText(expHead()+convText());
const old=btn.textContent;btn.textContent=ok?'Copié':'Échec';
setTimeout(()=>{btn.textContent=old;},1500);
};
window.expPdf=function(){
try{
const w=window.open('','_blank');
if(!w){toast("Le navigateur a bloqué l'ouverture. Utilise « Partager en fichier ».");return;}
const body=convText().split('\n\n').map(p=>'<p>'+esc(p).replace(/\n/g,'<br>')+'</p>').join('');
w.document.write('<!DOCTYPE html><html><head><meta charset="utf-8"><title>Conversation Brazza AI</title><style>body{font-family:Georgia,serif;margin:24px;line-height:1.55;color:#111}h1{font-size:20px}p{margin:0 0 12px}</style></head><body><h1>Conversation avec Brazza AI</h1><p>'+new Date().toLocaleDateString('fr-FR')+'</p>'+body+'</body></html>');
w.document.close();
setTimeout(()=>{try{w.focus();w.print();}catch(e){}},500);
}catch(e){toast("Le PDF n'a pas pu être créé. Utilise « Partager en fichier ».");}
};

/* ---------- DÉFI DU JOUR ET SÉRIE ---------- */
const dly=lsGet('brazza_daily_v1',{last:'',streak:0,best:0,days:0});
const saveD=()=>lsSet('brazza_daily_v1',dly);
const pad=n=>String(n).padStart(2,'0');
const dayKey=d=>{d=d||new Date();return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());};
const yKey=()=>{const d=new Date();d.setDate(d.getDate()-1);return dayKey(d);};
const curStreak=()=>(dly.last===dayKey()||dly.last===yKey())?dly.streak:0;
let dailyOn=false;
window.showDaily=function(){
const today=dly.last===dayKey(),st=curStreak();
addMsg('<b>Défi du jour</b><br>Un mini-quiz par jour pour progresser sans pause. Plus tu reviens chaque jour, plus ta série grandit.<br><br>Série en cours : <b>'+st+' jour'+(st>1?'s':'')+'</b> · Meilleure série : '+dly.best+' · Défis réussis : '+dly.days+'<br>'+(today?"✅ Le défi d'aujourd'hui est terminé. Reviens demain pour continuer ta série.":"Le défi d'aujourd'hui t'attend ("+lab.lang+", niveau "+lab.level+").")+'<div class="acts"><button class="actbtn sel" onclick="dailyStart()">'+(today?'Un défi bonus':'Commencer le défi')+'</button><button class="actbtn" onclick="showLab()">Changer de langue ou de niveau</button></div>','bot');
};
window.dailyStart=function(){
if(labBusy)return;
dailyOn=true;
labQuiz('m',0).then(()=>{if(!quiz)dailyOn=false;},()=>{dailyOn=false;});
};
const _qn=window.quizNext;
window.quizNext=function(btn){
const q=quiz,was=dailyOn;
_qn(btn);
if(was&&q&&quiz===null){dailyOn=false;dailyDone(q.score,q.items.length);}
};
function dailyDone(sc,n){
const t=dayKey();
let msg='Défi bonus terminé !';
if(dly.last!==t){
dly.streak=(dly.last===yKey())?dly.streak+1:1;
dly.last=t;dly.days++;dly.best=Math.max(dly.best,dly.streak);saveD();
msg='Défi du jour validé ! Série : '+dly.streak+' jour'+(dly.streak>1?'s':'')+'.';
}
addMsg('<b>'+msg+'</b> 🔥<br>Score : '+sc+' sur '+n+'. Meilleure série : '+dly.best+'.<div class="acts"><button class="actbtn" onclick="shareStreak()">Partager ma série</button><button class="actbtn" onclick="showDaily()">Menu du défi</button></div>','bot');
}
window.shareStreak=async function(){
const s=curStreak(),t="Je suis à "+s+" jour"+(s>1?'s':'')+" de suite sur Brazza AI ! 🔥 Viens apprendre avec moi : "+APP_URL;
if(navigator.share){try{await navigator.share({text:t});return;}catch(e){if(e&&e.name==='AbortError')return;}}
toast((await copyText(t))?'Message copié':'Échec de la copie');
};

/* ---------- COMMANDES, MENU, SUGGESTIONS ---------- */
const _h=window.handle;
window.handle=async function(txt){
const low=norm(txt);
if(/^\s*(d[ée]fi du jour|d[ée]fi|ma s[ée]rie|s[ée]rie)\s*[.!?]*\s*$/.test(low)){showDaily();return;}
if(/^\s*(exporter|exporter la conversation|exporter la discussion|export)\s*[.!?]*\s*$/.test(low)){showExport();return;}
if(/^\s*(r[ée]glages|param[èe]tres|options|th[èe]me)\s*[.!?]*\s*$/.test(low)){showSettings();return;}
return _h(txt);
};
const _uc=window.useChip;
window.useChip=function(i){const c=CHIPS[i];if(c&&c.a==='daily'){showDaily();return;}_uc(i);};
(function init(){
const menu=document.getElementById('menu');
if(menu){
const btns=Array.from(menu.querySelectorAll('button'));
const find=re=>btns.find(x=>re.test(x.getAttribute('onclick')||''));
const mk=(icon,label,fn)=>{const b=document.createElement('button');b.innerHTML='<span>'+icon+'</span>'+label;b.onclick=()=>menuDo(fn);return b;};
const lab0=find(/showLab/),loc0=find(/getLoc/);
if(lab0)menu.insertBefore(mk(IC.flag,'Défi du jour',window.showDaily),lab0);
if(loc0){menu.insertBefore(mk(IC.exp,'Exporter la conversation',window.showExport),loc0);menu.insertBefore(mk(IC.gear,'Réglages',window.showSettings),loc0);}
}
if(!CHIPS.some(c=>c.a==='daily'))CHIPS.splice(4,0,{l:'Défi du jour',a:'daily'});
const w=document.getElementById('welcome');
if(w){w.remove();showWelcome();}
setTimeout(()=>{if(dly.streak>0&&dly.last===yKey())toast('Ta série de '+dly.streak+' jour'+(dly.streak>1?'s':'')+" t'attend : fais le défi du jour !");},1800);
})();
})();
