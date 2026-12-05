(function(){
if(typeof addMsg!=='function'||typeof md!=='function'||typeof labAsk!=='function'||typeof labError!=='function'||typeof showWelcome!=='function'||typeof menuDo!=='function'||typeof toast!=='function'||typeof esc!=='function'||typeof norm!=='function'||typeof S!=='function'){console.error('fun.js: index.html incompatible');return;}
IC.game=S('<rect x="3" y="8" width="18" height="10" rx="4"/><path d="M8 11v4M6 13h4M15.5 12.5h.01M17.5 14.5h.01"/>');
IC.chef=S('<path d="M7 14a3.5 3.5 0 1 1 1-6.8A4 4 0 0 1 16 7a3.5 3.5 0 1 1 1 7v5H7z"/><path d="M7 17h10"/>');
IC.mail=S('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>');
IC.moon=S('<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>');
IC.grid=S('<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>');
const css=document.createElement('style');
css.textContent='.kb{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px;font-family:var(--sans)}.actbtn.kbk{min-width:36px;text-align:center;padding:8px 0}.actbtn.kbk:disabled{opacity:.5;cursor:default}.actbtn.kbk.good{background:#14663a;color:#fff;border-color:#14663a}.actbtn.kbk.bad{background:#7a2323;color:#fff;border-color:#7a2323}.hword{font-size:26px;letter-spacing:2px;font-family:ui-monospace,Menlo,monospace;display:inline-block;margin:8px 0;overflow-wrap:anywhere}';
document.head.appendChild(css);
const rnd=n=>{try{const a=new Uint32Array(1);crypto.getRandomValues(a);return a[0]%n;}catch(e){return Math.floor(Math.random()*n);}};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);const t=a[i];a[i]=a[j];a[j]=t;}return a;};
const selb=(c)=>c?' sel':'';
const WARN='<br><small style="color:#9b9b96">⚠️ Contenu généré par une IA : vérifie les points importants.</small>';

/* ---------- STATISTIQUES DES JEUX ---------- */
const GK='brazza_games_v1';
let gs={hw:0,hl:0,qp:0,qc:0,qt:0,best:0};
try{const s=JSON.parse(localStorage.getItem(GK)||'null');if(s&&typeof s==='object')gs=Object.assign(gs,s);}catch(e){}
const saveG=()=>{try{localStorage.setItem(GK,JSON.stringify(gs));}catch(e){}};

window.showGames=function(){
addMsg('<b>Jeux et hasard</b><br>Pour te détendre et apprendre en jouant. Ces jeux fonctionnent sans IA.<br><small style="color:#9b9b96">Pendu : '+gs.hw+' gagné'+(gs.hw>1?'s':'')+', '+gs.hl+' perdu'+(gs.hl>1?'s':'')+' · Quiz : '+gs.qp+' partie'+(gs.qp>1?'s':'')+(gs.qp?', meilleur score '+gs.best+' sur 5':'')+'</small><div class="acts"><button class="actbtn sel" onclick="hangMenu()">Pendu</button><button class="actbtn sel" onclick="gquizStart()">Quiz culture générale</button><button class="actbtn" onclick="randMenu()">Pile ou face, dé, tirage</button></div>','bot');
};

/* ---------- PENDU ---------- */
const HW={
"Congo et Afrique":["BRAZZAVILLE","POINTE-NOIRE","KINSHASA","LIBREVILLE","NAIROBI","DAKAR","ACCRA","SAHARA","KILIMANDJARO","MADAGASCAR","CAMEROUN","GABON","TCHAD","SÉNÉGAL","NIGERIA","ÉTHIOPIE","TANZANIE","ZAMBÈZE","SAVANE","FLEUVE"],
"Animaux":["ÉLÉPHANT","GIRAFE","LION","GORILLE","CROCODILE","HIPPOPOTAME","ZÈBRE","PANTHÈRE","PERROQUET","SERPENT","TORTUE","ANTILOPE","SINGE","LÉOPARD","BUFFLE","RHINOCÉROS","CHIMPANZÉ","PAPILLON","FOURMI","GUÉPARD"],
"Nourriture":["MANIOC","BANANE","ANANAS","MANGUE","ARACHIDE","POISSON","POULET","BEIGNET","AVOCAT","TOMATE","OIGNON","PIMENT","HARICOT","PAPAYE","GOYAVE","FARINE","PLANTAIN","CITRON"],
"Métiers":["MÉDECIN","INFIRMIER","ENSEIGNANT","MÉCANICIEN","AVOCAT","COUTURIER","MAÇON","CHAUFFEUR","BOULANGER","PÊCHEUR","AGRICULTEUR","ÉLECTRICIEN","COMMERÇANT","INGÉNIEUR","JOURNALISTE","PILOTE"],
"École et science":["CAHIER","STYLO","TABLEAU","ÉCOLE","LYCÉE","EXAMEN","DICTIONNAIRE","GRAMMAIRE","ATOME","PLANÈTE","VOLCAN","OCÉAN","ÉLECTRICITÉ","MOLÉCULE","GÉOMÉTRIE","ORDINATEUR"]
};
const HT=Object.keys(HW);
const MAXW=7;
const base=c=>c.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase();
const hasL=(w,L)=>Array.from(w).some(ch=>base(ch)===L);
let hang=null,hid=0;
window.hangMenu=function(){
addMsg('<b>Pendu</b><br>Choisis un thème :<div class="acts">'+HT.map((t,i)=>'<button class="actbtn" onclick="hangStart('+i+')">'+esc(t)+'</button>').join('')+'<button class="actbtn sel" onclick="hangStart(-1)">Au hasard</button></div>','bot');
};
function hangHtml(){
const g=hang;
const shown=Array.from(g.word).map(ch=>{const b=base(ch);if(!/[A-Z]/.test(b))return ch;return (g.done||g.g.has(b))?ch:'_';}).join(' ');
const lives='❤️'.repeat(MAXW-g.wrong)+'🖤'.repeat(g.wrong);
let kb='';
'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').forEach(L=>{
const used=g.g.has(L);
const cls=used?(hasL(g.word,L)?' good':' bad'):'';
kb+='<button class="actbtn kbk'+cls+'" '+((used||g.done)?'disabled ':'')+'onclick="hangGuess('+g.id+',\''+L+'\')">'+L+'</button>';
});
let end='';
if(g.done)end=(g.win?'<br><b>Bravo, tu as trouvé !</b>':'<br>Perdu... Le mot était <b>'+esc(g.word)+'</b>.')+'<div class="acts"><button class="actbtn sel" onclick="hangStart('+g.t+')">Rejouer</button><button class="actbtn" onclick="hangMenu()">Autre thème</button><button class="actbtn" onclick="showGames()">Jeux</button></div>';
return '<b>Pendu</b> · '+esc(HT[g.t])+'<br><span class="hword">'+esc(shown)+'</span><br>Vies : '+lives+'<div class="kb">'+kb+'</div>'+end;
}
window.hangStart=function(i){
const ti=(i>=0&&HT[i])?i:rnd(HT.length);
const list=HW[HT[ti]];
let w=list[rnd(list.length)];
if(hang&&hang.word===w&&list.length>1)w=list[rnd(list.length)];
hang={id:++hid,t:ti,word:w,g:new Set(),wrong:0,done:false,win:false,el:null};
hang.el=addMsg(hangHtml(),'bot');
};
window.hangGuess=function(id,L){
const g=hang;
if(!g||g.id!==id||g.done||g.g.has(L))return;
g.g.add(L);
if(!hasL(g.word,L))g.wrong++;
const won=Array.from(g.word).every(ch=>{const b=base(ch);return !/[A-Z]/.test(b)||g.g.has(b);});
if(won){g.done=true;g.win=true;gs.hw++;saveG();}
else if(g.wrong>=MAXW){g.done=true;gs.hl++;saveG();}
g.el.innerHTML=hangHtml();
chat.scrollTop=chat.scrollHeight;
};

/* ---------- QUIZ CULTURE GÉNÉRALE ---------- */
const GQ=[
["Quelle est la capitale du Congo-Brazzaville ?","Brazzaville",["Pointe-Noire","Dolisie","Kinshasa"],"Brazzaville est au bord du fleuve Congo, face à Kinshasa."],
["Quelle ville est la capitale économique du Congo-Brazzaville ?","Pointe-Noire",["Brazzaville","Ouesso","Owando"],"Pointe-Noire est sur l'océan Atlantique."],
["Quel fleuve sépare Brazzaville de Kinshasa ?","Le fleuve Congo",["Le Niger","L'Oubangui","Le Nil"],""],
["En quelle année le Congo-Brazzaville est-il devenu indépendant ?","1960",["1958","1962","1965"],"L'indépendance date du 15 août 1960."],
["Qui fut le premier président du Congo-Brazzaville ?","Fulbert Youlou",["Marien Ngouabi","Alphonse Massamba-Débat","Pascal Lissouba"],"L'abbé Fulbert Youlou dirigeait le pays à l'indépendance."],
["De quel explorateur la ville de Brazzaville tient-elle son nom ?","Pierre Savorgnan de Brazza",["David Livingstone","Henry Morton Stanley","Mungo Park"],""],
["Quelles langues nationales sont très utilisées au Congo-Brazzaville ?","Le lingala et le kituba",["Le swahili et le wolof","Le haoussa et le zoulou","L'amharique et le somali"],"Le français est la langue officielle."],
["Quelle monnaie est utilisée au Congo-Brazzaville ?","Le franc CFA (XAF)",["Le franc congolais","Le naira","Le cédi"],"Le franc CFA d'Afrique centrale est lié à l'euro."],
["Quel écrivain né à Pointe-Noire a reçu le prix Renaudot en 2006 pour Mémoires de porc-épic ?","Alain Mabanckou",["Sony Labou Tansi","Tchicaya U Tam'si","Emmanuel Dongala"],"Alain Mabanckou est un écrivain congolais."],
["Qui a écrit le roman Une vie de boy ?","Ferdinand Oyono",["Camara Laye","Ahmadou Kourouma","Mongo Beti"],"Ce roman a été publié en 1956."],
["Qui a écrit L'Enfant noir ?","Camara Laye",["Ferdinand Oyono","Léopold Sédar Senghor","Chinua Achebe"],"Camara Laye est un écrivain guinéen."],
["Quel est le plus long fleuve d'Afrique ?","Le Nil",["Le Congo","Le Niger","Le Zambèze"],"Le Nil traverse plusieurs pays, dont l'Égypte."],
["Quel est le plus haut sommet d'Afrique ?","Le Kilimandjaro",["Le mont Kenya","Le mont Cameroun","Le mont Elgon"],"Il se trouve en Tanzanie."],
["Quel est le plus grand désert chaud du monde ?","Le Sahara",["Le Kalahari","Le Namib","Le désert d'Arabie"],"Le Sahara couvre une grande partie du nord de l'Afrique."],
["Quelle est la plus grande île d'Afrique ?","Madagascar",["Zanzibar","Maurice","Sao Tomé"],""],
["Quel pays d'Afrique est le plus peuplé ?","Le Nigeria",["L'Éthiopie","L'Égypte","La RD Congo"],""],
["Quel est le plus grand pays d'Afrique par sa superficie ?","L'Algérie",["La RD Congo","Le Soudan","La Libye"],""],
["Quel est le plus grand lac d'Afrique par sa superficie ?","Le lac Victoria",["Le lac Tanganyika","Le lac Malawi","Le lac Tchad"],""],
["Quelle est la capitale de la RD Congo ?","Kinshasa",["Lubumbashi","Goma","Kisangani"],""],
["Quelle est la capitale du Gabon ?","Libreville",["Port-Gentil","Franceville","Lambaréné"],""],
["Quelle est la capitale du Cameroun ?","Yaoundé",["Douala","Garoua","Bafoussam"],"Douala est la plus grande ville du pays."],
["Quelle est la capitale du Sénégal ?","Dakar",["Saint-Louis","Thiès","Touba"],""],
["Quelle est la capitale du Kenya ?","Nairobi",["Mombasa","Kampala","Dar es Salaam"],""],
["Quelle est la capitale de l'Éthiopie ?","Addis-Abeba",["Asmara","Khartoum","Djibouti"],""],
["Quelle est la capitale officielle de la Côte d'Ivoire ?","Yamoussoukro",["Abidjan","Bouaké","San-Pédro"],"Abidjan est la capitale économique."],
["Quelle est la capitale de l'Angola ?","Luanda",["Huambo","Lobito","Maputo"],""],
["Quelle est la capitale du Tchad ?","N'Djamena",["Moundou","Abéché","Bangui"],""],
["Quelle est la capitale du Canada ?","Ottawa",["Toronto","Montréal","Vancouver"],""],
["Quelle est la capitale du Brésil ?","Brasilia",["Rio de Janeiro","São Paulo","Salvador"],""],
["Quelle est la capitale de l'Australie ?","Canberra",["Sydney","Melbourne","Perth"],""],
["Quel est le plus grand océan du monde ?","L'océan Pacifique",["L'océan Atlantique","L'océan Indien","L'océan Arctique"],""],
["Quelle planète est la plus proche du Soleil ?","Mercure",["Vénus","Mars","Jupiter"],""],
["Quel gaz les plantes absorbent-elles pour la photosynthèse ?","Le dioxyde de carbone",["L'oxygène","L'azote","L'hydrogène"],"Elles rejettent de l'oxygène."],
["Quel est le symbole chimique de l'eau ?","H2O",["CO2","O2","NaCl"],""],
["Combien d'os compte le squelette d'un adulte ?","206",["150","186","250"],""],
["Quel est le plus grand organe du corps humain ?","La peau",["Le foie","Le cœur","Les poumons"],""],
["Quel est le plus grand animal terrestre ?","L'éléphant d'Afrique",["La girafe","L'hippopotame","Le rhinocéros"],""],
["Quel est l'animal terrestre le plus rapide ?","Le guépard",["Le lion","L'autruche","L'antilope"],""],
["Combien de côtés a un hexagone ?","6",["5","7","8"],""],
["Combien font 7 × 8 ?","56",["54","49","64"],""],
["En quelle année a commencé la Première Guerre mondiale ?","1914",["1905","1918","1939"],""],
["Qui est devenu président de l'Afrique du Sud en 1994 ?","Nelson Mandela",["Desmond Tutu","Thabo Mbeki","Kenneth Kaunda"],""],
["Qui a été le premier homme à marcher sur la Lune ?","Neil Armstrong",["Buzz Aldrin","Youri Gagarine","Michael Collins"],"C'était en 1969."],
["Qui a peint La Joconde ?","Léonard de Vinci",["Michel-Ange","Raphaël","Picasso"],""],
["Combien de joueurs une équipe de football a-t-elle sur le terrain ?","11",["9","10","12"],""],
["Quel pays a gagné la Coupe du monde de football en 2022 ?","L'Argentine",["La France","La Croatie","Le Maroc"],"La finale s'est jouée au Qatar."],
["Où ont eu lieu les premiers Jeux olympiques modernes, en 1896 ?","À Athènes",["À Paris","À Londres","À Rome"],""]
];
let gq=null,gqid=0,gseen=[];
window.gquizStart=function(){
let pool=GQ.map((_,i)=>i).filter(i=>gseen.indexOf(i)<0);
if(pool.length<5){gseen=[];pool=GQ.map((_,i)=>i);}
const pick=shuffle(pool).slice(0,5);
gseen=gseen.concat(pick);
gq={id:++gqid,i:0,s:0,items:pick.map(i=>{const x=GQ[i];const o=shuffle([x[1]].concat(x[2]));return {q:x[0],o:o,a:o.indexOf(x[1]),e:x[3]||''};})};
addMsg('<b>Quiz culture générale</b><br>5 questions sur l\'Afrique, le Congo, les sciences, l\'histoire, la littérature et le sport.','bot');
gqAsk();
};
function gqAsk(){
const it=gq.items[gq.i];
addMsg('<b>Question '+(gq.i+1)+' sur '+gq.items.length+'</b><br>'+esc(it.q)+'<div class="qwrap">'+it.o.map((o,k)=>'<button class="actbtn qopt" onclick="gqPick('+gq.id+',this,'+k+')">'+'ABCD'[k]+') '+esc(o)+'</button>').join('')+'</div>','bot');
}
window.gqPick=function(id,btn,k){
if(!gq||gq.id!==id)return;
const wrap=btn.parentElement;if(wrap.dataset.done)return;wrap.dataset.done='1';
const it=gq.items[gq.i],good=(k===it.a);
if(good)gq.s++;
Array.prototype.forEach.call(wrap.children,(b,j)=>{if(j===it.a)b.classList.add('good');else if(j===k)b.classList.add('bad');});
const last=gq.i>=gq.items.length-1;
const fb=document.createElement('div');fb.style.whiteSpace='normal';fb.style.marginTop='10px';
fb.innerHTML=(good?'✅ Bravo !':'❌ Bonne réponse : '+'ABCD'[it.a]+') '+esc(it.o[it.a]))+(it.e?'<br>'+esc(it.e):'')+'<div class="acts"><button class="actbtn" onclick="gqNext('+id+',this)">'+(last?'Voir mon score':'Question suivante')+'</button></div>';
wrap.parentElement.appendChild(fb);
chat.scrollTop=chat.scrollHeight;
};
window.gqNext=function(id,btn){
if(!gq||gq.id!==id||btn.dataset.used)return;
btn.dataset.used='1';
gq.i++;
if(gq.i<gq.items.length){gqAsk();return;}
const n=gq.items.length,s=gq.s;
gs.qp++;gs.qc+=s;gs.qt+=n;gs.best=Math.max(gs.best,s);saveG();
gq=null;
addMsg('<b>Partie terminée</b><br>Ton score : <b>'+s+' sur '+n+'</b>. '+(s===n?'Parfait !':(s>=3?'Bien joué !':'Continue, tu progresses !'))+'<br><small style="color:#9b9b96">Meilleur score : '+gs.best+' sur 5 · '+gs.qc+' bonnes réponses sur '+gs.qt+'</small><div class="acts"><button class="actbtn sel" onclick="gquizStart()">Nouvelle partie</button><button class="actbtn" onclick="showGames()">Jeux</button></div>','bot');
};

/* ---------- HASARD ---------- */
window.randMenu=function(){
addMsg('<b>Hasard</b><br>Pour décider ou jouer.<div class="acts"><button class="actbtn sel" onclick="randDo(\'coin\')">Pile ou face</button><button class="actbtn sel" onclick="randDo(\'dice\')">Lancer un dé</button><button class="actbtn" onclick="randDo(\'dice2\')">Deux dés</button></div><div class="acts"><button class="actbtn" onclick="randDo(\'num\')">Nombre de 1 à 100</button><button class="actbtn" onclick="randList()">Choisir dans une liste</button></div>','bot');
};
window.randDo=function(k){
let t;
if(k==='coin')t='Pile ou face : <b>'+(rnd(2)?'Pile':'Face')+'</b>';
else if(k==='dice')t='Dé : <b>'+(rnd(6)+1)+'</b>';
else if(k==='dice2'){const a=rnd(6)+1,b=rnd(6)+1;t='Deux dés : <b>'+a+'</b> et <b>'+b+'</b> (total '+(a+b)+')';}
else t='Nombre au hasard entre 1 et 100 : <b>'+(rnd(100)+1)+'</b>';
addMsg(t+'<div class="acts"><button class="actbtn sel" onclick="randDo(\''+k+'\')">Relancer</button><button class="actbtn" onclick="randMenu()">Autres tirages</button></div>','bot');
};
let lastPick=[];
window.randList=function(){
transMode=null;bizWait='fun_pick';
addMsg("Écris les choix séparés par une virgule, un point-virgule ou un retour à la ligne (par exemple : riz, manioc, pâtes). Je tire au sort. Écris « stop » pour annuler.",'bot');input.focus();
};
function pickRun(txt){
const items=txt.split(/[;,\n]+/).map(s=>s.trim()).filter(Boolean).slice(0,60);
if(items.length<2){bizWait='fun_pick';addMsg("Écris au moins deux choix, séparés par une virgule (par exemple : riz, manioc, pâtes). Écris « stop » pour annuler.",'bot');return;}
lastPick=items;window.pickShow();
}
window.pickShow=function(){
if(!lastPick.length){randList();return;}
addMsg('Le sort a choisi : <b>'+esc(lastPick[rnd(lastPick.length)])+'</b> 🎯<br><small style="color:#9b9b96">Parmi '+lastPick.length+' choix.</small><div class="acts"><button class="actbtn sel" onclick="pickShow()">Tirer encore</button><button class="actbtn" onclick="randList()">Nouvelle liste</button></div>','bot');
};

/* ---------- OUTIL IA COMMUN ---------- */
async function aiRun(sys,prompt,title,o){
if(labBusy)return;labBusy=true;
typing.style.display='block';typing.textContent=o.wait||'Préparation en cours...';
try{
const out=await labAsk(sys,prompt,{t:o.t,effort:o.effort||'low',max:o.max||2000});
addMsg('<b>'+esc(title)+'</b><br><br>'+md(out)+'<br><small style="color:#9b9b96">'+(o.note||'⚠️ Contenu généré par une IA : vérifie les points importants.')+'</small>'+(o.btns||''),'bot',true);
}catch(e){labError(e);}
typing.style.display='none';labBusy=false;
}

/* ---------- RECETTES ---------- */
const DISHES=["Poulet à la moambe","Saka-saka (feuilles de manioc)","Poisson braisé","Maboke (poisson cuit en feuilles)","Mikaté (beignets)","Sauce arachide"];
const rc={people:4};
const CHEF="Tu es un chef cuisinier pédagogue, spécialiste de la cuisine familiale du Congo-Brazzaville et d'Afrique centrale, pour des cuisiniers débutants. Tu écris en français simple. Donne des quantités réalistes et cohérentes, avec des mesures faciles (verres, cuillères, kilos, grammes). Privilégie des ingrédients disponibles sur les marchés de Brazzaville et propose un substitut quand un ingrédient est rare. N'invente aucune origine ni histoire du plat: si tu n'es pas sûr de la version traditionnelle, présente une version courante et dis-le. Rappelle la cuisson à cœur de la viande, du poulet et du poisson. Utilise du gras avec ** pour les titres, des listes numérotées pour les étapes, et aucun émoji.";
function rcMenu(){
const p=[2,4,6,8].map(n=>'<button class="actbtn'+selb(rc.people===n)+'" onclick="rcPeople('+n+',this)">'+n+'</button>').join('');
return '<b>Recettes</b><br>Des recettes simples, avec des ingrédients faciles à trouver au marché.<br><br>Nombre de personnes :<div class="acts">'+p+'</div>Que veux-tu faire ?<div class="acts"><button class="actbtn sel" onclick="rcAsk(\'ing\')">Cuisiner avec mes ingrédients</button><button class="actbtn" onclick="rcAsk(\'dish\')">Une recette précise</button></div>Plats congolais et d\'Afrique centrale :<div class="acts">'+DISHES.map((d,i)=>'<button class="actbtn" onclick="rcDish('+i+')">'+esc(d)+'</button>').join('')+'</div>';
}
window.showRecipes=function(){addMsg(rcMenu(),'bot');};
window.rcPeople=function(n,btn){rc.people=n;const m=btn.closest('.msg');if(m)m.innerHTML=rcMenu();};
window.rcAsk=function(kind){
transMode=null;bizWait=kind==='ing'?'fun_ing':'fun_dish';
addMsg(kind==='ing'?"Écris les ingrédients que tu as (par exemple : riz, poisson, tomates, oignons). Écris « stop » pour annuler.":"Quel plat veux-tu cuisiner ? Écris « stop » pour annuler.",'bot');input.focus();
};
window.rcDish=function(i){if(DISHES[i])rcRun('dish',DISHES[i]);};
async function rcRun(kind,text){
const n=rc.people;
const fmt=" Structure : **Ingrédients** (avec quantités pour "+n+" personnes), **Préparation** (étapes numérotées), **Temps** (préparation et cuisson), **Astuces et conservation**.";
const p=kind==='ing'
?"J'ai ces ingrédients : "+text+". Propose 2 plats simples réalisables avec eux (et des produits très courants comme sel, huile, oignon, ail, eau), en une ligne chacun. Puis donne la recette complète du premier plat."+fmt
:"Donne la recette de : "+text+"."+fmt;
await aiRun(CHEF,p,kind==='ing'?'Idées avec tes ingrédients':text,{effort:'medium',t:0.4,max:2600,wait:'Préparation de la recette...',note:'Les recettes traditionnelles varient selon les familles et les régions. Adapte les quantités à ton goût. ⚠️ Contenu généré par une IA.',btns:'<div class="acts"><button class="actbtn" onclick="showRecipes()">Autres recettes</button></div>'});
}

/* ---------- RÉDACTEUR DE MESSAGES ---------- */
const OCC=["Anniversaire","Félicitations","Remerciements","Excuses","Condoléances","Demande ou relance polie","Candidature ou stage","Invitation","Vœux de fête","Autre"];
const TONES=["Chaleureux","Formel","Court et direct"];
const LANGM=["français","anglais"];
const ml={occ:0,tone:0,lang:0};
function msgMenu(){
const o=OCC.map((x,i)=>'<button class="actbtn'+selb(ml.occ===i)+'" onclick="msgSet(\'occ\','+i+',this)">'+esc(x)+'</button>').join('');
const t=TONES.map((x,i)=>'<button class="actbtn'+selb(ml.tone===i)+'" onclick="msgSet(\'tone\','+i+',this)">'+x+'</button>').join('');
const l=LANGM.map((x,i)=>'<button class="actbtn'+selb(ml.lang===i)+'" onclick="msgSet(\'lang\','+i+',this)">'+x.charAt(0).toUpperCase()+x.slice(1)+'</button>').join('');
return '<b>Rédacteur de messages</b><br>Je rédige un message prêt à envoyer par WhatsApp, SMS ou e-mail.<br><br>Occasion :<div class="acts">'+o+'</div>Ton :<div class="acts">'+t+'</div>Langue :<div class="acts">'+l+'</div><div class="acts"><button class="actbtn sel" onclick="msgAsk()">Écrire mon message</button></div>';
}
window.showMsgs=function(){addMsg(msgMenu(),'bot');};
window.msgSet=function(k,i,btn){ml[k]=i;const m=btn.closest('.msg');if(m)m.innerHTML=msgMenu();};
window.msgAsk=function(){
transMode=null;bizWait='fun_msg';
addMsg("Dis-moi pour qui et pourquoi : le destinataire (père, patronne, ami...), ce que tu veux dire et les détails utiles (prénom, date, montant). Écris « stop » pour annuler.",'bot');input.focus();
};
async function msgRun(text){
const lang=LANGM[ml.lang];
const sys="Tu es un rédacteur de messages expert pour des personnes francophones de Brazzaville. Tu écris des messages naturels, sincères et adaptés à WhatsApp, SMS ou e-mail. Tu n'inventes aucun fait, aucun montant, aucune date que la personne n'a pas donnés: si une information manque, écris-la entre crochets, par exemple [prénom]. Tu ne supposes pas le genre du destinataire quand il n'est pas précisé (évite les accords genrés inconnus). Pas d'émojis, sauf un seul au maximum pour le ton chaleureux. Pas de menace dans une relance. Pour des condoléances, reste sobre et sincère. Pour des excuses, reste sincère sans inventer de faits.";
const p="Écris 2 versions différentes (Version 1 et Version 2) d'un message pour cette occasion : "+OCC[ml.occ]+". Ton : "+TONES[ml.tone]+". Langue : "+lang+". Informations données par la personne : "+text+". Chaque version est prête à copier-coller, sans commentaire autour.";
await aiRun(sys,p,'Message : '+OCC[ml.occ],{t:0.6,effort:'low',max:1500,wait:'Rédaction du message...',note:'Relis et personnalise le message avant de l\'envoyer. ⚠️ Contenu généré par une IA.',btns:'<div class="acts"><button class="actbtn" onclick="showMsgs()">Un autre message</button></div>'});
}

/* ---------- HISTOIRES POUR ENFANTS ---------- */
const AGES=["3 à 5 ans","6 à 9 ans","10 à 13 ans"];
const STH=["Animaux de la forêt","Aventure","Amitié","Courage","Débrouillardise et intelligence","Respect de la nature"];
const SLEN=["Courte (environ 2 minutes)","Moyenne (environ 4 minutes)"];
const st={age:1,theme:0,len:0};
function stMenu(){
const a=AGES.map((x,i)=>'<button class="actbtn'+selb(st.age===i)+'" onclick="stSet(\'age\','+i+',this)">'+x+'</button>').join('');
const t=STH.map((x,i)=>'<button class="actbtn'+selb(st.theme===i)+'" onclick="stSet(\'theme\','+i+',this)">'+esc(x)+'</button>').join('');
const l=SLEN.map((x,i)=>'<button class="actbtn'+selb(st.len===i)+'" onclick="stSet(\'len\','+i+',this)">'+x+'</button>').join('');
return '<b>Histoires pour enfants</b><br>Une histoire originale, douce et sans violence, à lire ou à écouter.<br><br>Âge :<div class="acts">'+a+'</div>Thème :<div class="acts">'+t+'</div>Longueur :<div class="acts">'+l+'</div><div class="acts"><button class="actbtn sel" onclick="storyRun(\'\')">Raconter une histoire</button><button class="actbtn" onclick="storyIdea()">J\'ai une idée</button></div>';
}
window.showStories=function(){addMsg(stMenu(),'bot');};
window.stSet=function(k,i,btn){st[k]=i;const m=btn.closest('.msg');if(m)m.innerHTML=stMenu();};
window.storyIdea=function(){
transMode=null;bizWait='fun_story';
addMsg("Écris ton idée d'histoire (par exemple : un petit éléphant qui apprend à nager). Écris « stop » pour annuler.",'bot');input.focus();
};
window.storyRun=async function(idea){
const words=st.len===0?'environ 250 mots':'environ 500 mots';
const sys="Tu es un conteur pour enfants, doux et créatif. Tu écris en français simple et vivant, adapté à une lecture à voix haute. Tu écris des histoires originales, positives, sans violence ni peur excessive, sans contenu inapproprié pour des enfants. Tu ne prétends jamais qu'une histoire est un conte traditionnel ou qu'elle vient d'un peuple précis: c'est une histoire originale.";
const p="Écris une histoire originale pour des enfants de "+AGES[st.age]+", sur le thème : "+STH[st.theme]+(idea?". Idée de départ : "+idea:"")+". Longueur : "+words+". Univers inspiré de l'Afrique centrale (fleuve, forêt, village, marché ou ville), avec des prénoms variés. Mets un titre en première ligne en gras, puis l'histoire, qui se termine par une petite leçon positive. Pas d'émojis.";
await aiRun(sys,p,'Histoire',{t:0.8,effort:'low',max:st.len===0?1200:2000,wait:"Écriture de l'histoire...",note:"Histoire générée par une IA : relis-la avant de la raconter à un jeune enfant. Appuie sur « Écouter » pour la lire à voix haute.",btns:'<div class="acts"><button class="actbtn sel" onclick="storyRun(\'\')">Une autre histoire</button><button class="actbtn" onclick="showStories()">Changer de thème</button></div>'});
};

/* ---------- TOUS LES OUTILS ---------- */
const TOOLS=[['Jeux et hasard','showGames'],['Recettes','showRecipes'],['Rédacteur de messages','showMsgs'],['Histoires pour enfants','showStories'],['Mode professeur','showProf'],['Cartes de révision','showCards'],['Défi du jour','showDaily'],['Apprendre les langues','showLab'],["Correcteur d'écriture",'showWrite'],['Carnet de notes','showNotes'],['Calculatrice et convertisseur','showCalc2'],['Résumer un texte','showSum'],['Factures et devis','showInvoice'],['Cahier de caisse','showCash'],['Business','showBiz'],['Traduire','transMenu'],['Recherche sur internet','webAsk']];
window.showTools=function(){
const b=TOOLS.filter(t=>typeof window[t[1]]==='function').map(t=>'<button class="actbtn" onclick="hubGo(\''+t[1]+'\')">'+esc(t[0])+'</button>').join('');
addMsg('<b>Tous les outils</b><br>Appuie sur un outil pour l\'ouvrir.<div class="acts">'+b+'</div>','bot');
};
window.hubGo=function(fn){if(typeof window[fn]==='function')window[fn]();};

/* ---------- COMMANDES, MENU, SUGGESTIONS ---------- */
const _h=window.handle;
window.handle=async function(txt){
const low=norm(txt),k=low.replace(/[?!. ]/g,'');
if(typeof bizWait==='string'&&bizWait.indexOf('fun_')===0){
const w=bizWait;
if(k==='stop'||k==='quitter'||k==='annule'||k==='menu'){bizWait=null;addMsg("D'accord, j'ai laissé tomber.",'bot');return;}
bizWait=null;
if(w==='fun_ing'){await rcRun('ing',txt.slice(0,300));return;}
if(w==='fun_dish'){await rcRun('dish',txt.slice(0,120));return;}
if(w==='fun_msg'){await msgRun(txt.slice(0,800));return;}
if(w==='fun_story'){await storyRun(txt.slice(0,200));return;}
if(w==='fun_pick'){pickRun(txt);return;}
}
if(/^\s*(jeux|jeu|jouer|pendu|quiz culture g[ée]n[ée]rale)\s*[.!?]*\s*$/.test(low)){showGames();return;}
if(/^\s*(recettes?|cuisine|que cuisiner)\s*[.!?]*\s*$/.test(low)){showRecipes();return;}
if(/^\s*(r[ée]dacteur de messages?|messages?)\s*[.!?]*\s*$/.test(low)){showMsgs();return;}
if(/^\s*(histoires?|contes?|histoires? pour enfants)\s*[.!?]*\s*$/.test(low)){showStories();return;}
if(/^\s*(outils|tous les outils|fonctions|fonctionnalit[ée]s)\s*[.!?]*\s*$/.test(low)){showTools();return;}
return _h(txt);
};
const _uc=window.useChip;
window.useChip=function(i){
const c=CHIPS[i];
if(c&&c.a==='games'){showGames();return;}
if(c&&c.a==='recipes'){showRecipes();return;}
if(c&&c.a==='tools'){showTools();return;}
_uc(i);
};
const _bs=window.buildSystem;
window.buildSystem=function(u){
let s=_bs(u);
if(s.indexOf("FONCTIONS DE L'APPLICATION")>=0)s+="\nJeux (pendu, quiz culture générale, hasard), recettes, rédacteur de messages, histoires pour enfants, page « Tous les outils ».";
return s;
};
(function init(){
const menu=document.getElementById('menu');
if(menu){
const btns=Array.from(menu.querySelectorAll('button'));
const mk=(icon,label,fn)=>{const b=document.createElement('button');b.innerHTML='<span>'+icon+'</span>'+label;b.onclick=()=>menuDo(fn);return b;};
const lab0=btns.find(x=>/showLab/.test(x.getAttribute('onclick')||''));
[[IC.game,'Jeux et hasard',window.showGames],[IC.chef,'Recettes',window.showRecipes],[IC.mail,'Rédacteur de messages',window.showMsgs],[IC.moon,'Histoires pour enfants',window.showStories]].forEach(x=>{const b=mk(x[0],x[1],x[2]);if(lab0)menu.insertBefore(b,lab0);else menu.appendChild(b);});
if(btns[0])btns[0].after(mk(IC.grid,'Tous les outils',window.showTools));
}
if(!CHIPS.some(c=>c.a==='tools'))CHIPS.splice(2,0,{l:'Jeux',a:'games'},{l:'Recettes',a:'recipes'},{l:'Tous les outils',a:'tools'});
const w=document.getElementById('welcome');
if(w){w.remove();showWelcome();}
})();
})();
