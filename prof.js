(function(){
if(typeof labAsk!=='function'||typeof md!=='function'||typeof addMsg!=='function'||typeof showWelcome!=='function'){console.error('prof.js: index.html incompatible');return;}
IC.cap=S('<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5"/>');
const PK='brazza_prof_v1';
const SUBJ=["Mathématiques","Physique-Chimie","SVT","Histoire-Géographie","Français","Philosophie","Économie et gestion","Informatique"];
const LVL=["Collège","Lycée","Université"];
const DIFF=['facile','moyen','difficile'];
let prof={subject:SUBJ[0],level:LVL[1]};
try{const s=JSON.parse(localStorage.getItem(PK)||'{}');if(s&&typeof s==='object'){if(SUBJ.indexOf(s.subject)>=0)prof.subject=s.subject;if(LVL.indexOf(s.level)>=0)prof.level=s.level;}}catch(e){}
const saveProf=()=>{try{localStorage.setItem(PK,JSON.stringify(prof));}catch(e){}};
const SOL={};let solN=0,last=null;
const WARN='<br><small style="color:#9b9b96">⚠️ Contenu généré par une IA : vérifie avec ton cours ou ton professeur.</small>';
function profSys(){
return "Tu es un professeur de "+prof.subject+" patient, rigoureux et bienveillant, pour un élève ou étudiant de niveau "+prof.level+" au Congo-Brazzaville (programme francophone). Tu expliques en français clair, étape par étape, avec des exemples simples et concrets. RÈGLES: vérifie chaque calcul et chaque affirmation avant de répondre; ne donne que des faits, des définitions et des formules dont tu es certain; si tu n'es pas sûr, dis-le au lieu de deviner. N'invente jamais de date, de nom ni de formule. Écris les formules en texte simple lisible (par exemple x^2, racine carrée de x, a/b), sans LaTeX. Tutoie la personne et n'utilise aucune formule genrée. Utilise le gras avec ** pour les termes importants et des listes seulement si c'est utile. Pas d'émojis.";
}
function menuHtml(){
const s=c=>c?' sel':'';
const sb=SUBJ.map((x,i)=>'<button class="actbtn'+s(prof.subject===x)+'" onclick="profSet(\'subject\','+i+',this)">'+esc(x)+'</button>').join('');
const lb=LVL.map((x,i)=>'<button class="actbtn'+s(prof.level===x)+'" onclick="profSet(\'level\','+i+',this)">'+x+'</button>').join('');
return '<b>Mode professeur</b><br>Un professeur patient qui explique étape par étape.<br><br>Matière :<div class="acts">'+sb+'</div>Niveau :<div class="acts">'+lb+'</div>Que veux-tu faire ?<div class="acts"><button class="actbtn sel" onclick="profAsk(\'prof_explain\')">Expliquer une notion</button><button class="actbtn" onclick="profAsk(\'prof_ex\')">M\'exercer</button><button class="actbtn" onclick="profAsk(\'prof_solve\')">Résoudre mon exercice</button></div>'+WARN;
}
window.showProf=function(){addMsg(menuHtml(),'bot');};
window.profSet=function(k,i,btn){
prof[k]=(k==='subject'?SUBJ:LVL)[i];saveProf();
const m=btn.closest('.msg');if(m)m.innerHTML=menuHtml();
};
window.profAsk=function(kind){
transMode=null;bizWait=kind;
const q={
prof_explain:"Quelle notion de "+prof.subject+" veux-tu comprendre ? (par exemple : les fractions, la photosynthèse, la Conférence de Berlin). Écris « stop » pour annuler.",
prof_ex:"Sur quelle notion de "+prof.subject+" veux-tu un exercice ? Écris « stop » pour annuler.",
prof_solve:"Écris ou colle l'énoncé de ton exercice de "+prof.subject+". Écris « stop » pour annuler."
};
addMsg(q[kind],'bot');input.focus();
};
async function runExplain(topic){
if(labBusy)return;labBusy=true;
typing.style.display='block';typing.textContent='Préparation de la leçon...';
try{
const out=await labAsk(profSys(),"Explique la notion suivante : « "+topic+" ». Structure : 1) l'idée en quelques phrases simples ; 2) les définitions et formules essentielles ; 3) un exemple résolu pas à pas ; 4) les erreurs fréquentes à éviter ; 5) un petit exercice à faire seul (sans la solution). Adapte la profondeur au niveau "+prof.level+".",{t:0.2,effort:'medium',max:3000});
addMsg('<b>'+esc(topic)+'</b> ('+esc(prof.subject)+', '+prof.level+')<br><br>'+md(out)+WARN+'<div class="acts"><button class="actbtn sel" onclick="profAsk(\'prof_ex\')">M\'exercer</button><button class="actbtn" onclick="showProf()">Menu</button></div>','bot',true);
}catch(e){labError(e);}
typing.style.display='none';labBusy=false;
}
async function runExercise(topic,diff){
if(labBusy)return;labBusy=true;
typing.style.display='block';typing.textContent="Préparation de l'exercice...";
try{
last={topic:topic,diff:diff};
const out=await labAsk(profSys(),"Crée UN exercice de niveau "+diff+" sur « "+topic+" » ("+prof.subject+", "+prof.level+"). Écris d'abord l'énoncé complet, avec toutes les données nécessaires, clair et sans ambiguïté. Puis écris une ligne contenant exactement ===CORRIGE=== puis la correction détaillée, étape par étape, avec une vérification du résultat.",{t:0.4,effort:'medium',max:3000});
const parts=out.split(/={2,}\s*CORRIG[ÉE]\s*={2,}/i);
const ex=parts[0].trim();
if(!ex)throw new Error('exercice illisible');
const id='ps'+(++solN);
SOL[id]=(parts[1]||'').trim()||"La correction n'a pas été générée. Appuie sur « Autre exercice ».";
addMsg('<b>Exercice ('+diff+')</b> : '+esc(topic)+'<br><br>'+md(ex)+WARN+'<div class="acts"><button class="actbtn sel" onclick="profShow(\''+id+'\',this)">Voir la correction</button><button class="actbtn" onclick="profMore(0)">Autre exercice</button><button class="actbtn" onclick="profMore(-1)">Plus facile</button><button class="actbtn" onclick="profMore(1)">Plus difficile</button><button class="actbtn" onclick="showProf()">Menu</button></div>','bot');
}catch(e){labError(e);}
typing.style.display='none';labBusy=false;
}
window.profShow=function(id,btn){
if(!SOL[id])return;
if(btn)btn.disabled=true;
addMsg('<b>Correction</b><br><br>'+md(SOL[id])+WARN,'bot',true);
};
window.profMore=function(delta){
if(!last){showProf();return;}
const i=Math.max(0,Math.min(2,DIFF.indexOf(last.diff)+delta));
runExercise(last.topic,DIFF[i]);
};
async function runSolve(text){
if(labBusy)return;labBusy=true;
typing.style.display='block';typing.textContent="Résolution de l'exercice...";
try{
const out=await labAsk(profSys(),"Résous l'exercice suivant, étape par étape, en expliquant chaque étape simplement. À la fin, vérifie ton résultat (calcul inverse ou vérification) et donne la réponse finale clairement. Si l'énoncé est incomplet ou ambigu, dis ce qui manque au lieu de deviner.\n\nÉnoncé :\n"+text.slice(0,4000),{t:0.1,effort:'medium',max:3500});
addMsg('<b>Résolution</b> ('+esc(prof.subject)+', '+prof.level+')<br><br>'+md(out)+WARN+'<div class="acts"><button class="actbtn" onclick="profAsk(\'prof_solve\')">Un autre exercice</button><button class="actbtn" onclick="showProf()">Menu</button></div>','bot',true);
}catch(e){labError(e);}
typing.style.display='none';labBusy=false;
}
const _h=window.handle;
window.handle=async function(txt){
const low=norm(txt),k=low.replace(/[?!. ]/g,'');
if(typeof bizWait==='string'&&bizWait.indexOf('prof_')===0){
const w=bizWait;
if(k==='stop'||k==='quitter'||k==='annule'||k==='menu'){bizWait=null;addMsg("D'accord, j'ai laissé tomber.",'bot');return;}
bizWait=null;
if(w==='prof_explain'){await runExplain(txt.slice(0,200));return;}
if(w==='prof_ex'){await runExercise(txt.slice(0,200),'moyen');return;}
if(w==='prof_solve'){await runSolve(txt);return;}
}
if(/^\s*(mode professeur|professeur|soutien scolaire|aide aux devoirs)\s*[.!?]*\s*$/.test(low)){showProf();return;}
return _h(txt);
};
const _bs=window.buildSystem;
window.buildSystem=function(u){
let s=_bs(u);
if(s.indexOf("FONCTIONS DE L'APPLICATION")>=0)s+="\nMode professeur (menu): explications étape par étape, exercices avec correction et résolution d'exercices (maths, physique-chimie, SVT, histoire-géographie, français, philosophie, économie, informatique).";
return s;
};
(function init(){
const menu=document.getElementById('menu');
if(menu){
const b=document.createElement('button');
b.innerHTML='<span>'+IC.cap+'</span>Mode professeur';
b.onclick=()=>menuDo(window.showProf);
const ref=Array.from(menu.querySelectorAll('button')).find(x=>/showLab/.test(x.getAttribute('onclick')||''));
if(ref)menu.insertBefore(b,ref);else menu.appendChild(b);
}
if(!CHIPS.some(c=>c.a==='prof'))CHIPS.splice(3,0,{l:'Mode professeur',a:'prof'});
const _uc=window.useChip;
window.useChip=function(i){const c=CHIPS[i];if(c&&c.a==='prof'){showProf();return;}_uc(i);};
const w=document.getElementById('welcome');
if(w){w.remove();showWelcome();}
})();
})();
