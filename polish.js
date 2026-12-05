(function(){
if(typeof addMsg!=='function'||typeof toast!=='function'||typeof showWelcome!=='function'||typeof menuDo!=='function'||typeof copyText!=='function'||typeof esc!=='function'||typeof md!=='function'||typeof S!=='function'){console.error('polish.js: index.html incompatible');return;}
const VERSION='1.0';
const SUPPORT_WA='';
IC.help=S('<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7M12 17h.01"/>');
IC.phone=S('<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>');
const css=document.createElement('style');
css.textContent=`:focus-visible{outline:2px solid var(--acc);outline-offset:2px}button,.actbtn,.chip,.wchip{touch-action:manipulation}#chat{scroll-behavior:smooth}#typing{animation:tp 1.4s ease-in-out infinite}@keyframes tp{50%{opacity:.55}}#offbar{display:none;width:100%;max-width:720px;margin:0 auto;flex-shrink:0;text-align:center;font-size:12.5px;color:var(--mut);background:var(--surf);padding:7px 14px}#ob{position:fixed;top:0;right:0;bottom:0;left:0;z-index:90;background:var(--bg);display:flex;align-items:center;justify-content:center;padding:calc(env(safe-area-inset-top) + 24px) 24px calc(env(safe-area-inset-bottom) + 24px)}.obc{max-width:420px;width:100%;text-align:center;display:flex;flex-direction:column;gap:16px;align-items:center}.obc h2{font-family:var(--serif);font-size:30px;font-weight:500}.obc p{font-family:var(--serif);font-size:17px;line-height:1.6;color:var(--mut);white-space:pre-line;text-align:left}.obd{display:flex;gap:6px}.obd i{width:8px;height:8px;border-radius:50%;background:var(--line)}.obd i.on{background:var(--acc)}.obc .actbtn{padding:12px 30px;font-size:15px}.obc .skip{background:none;border:none;color:var(--mut);font-size:14px;padding:8px}.obc small{color:var(--mut);font-size:12px;line-height:1.5}.obc small a{color:inherit;text-decoration:underline}`;
document.head.appendChild(css);
const standalone=()=>{try{return window.navigator.standalone===true||(window.matchMedia&&matchMedia('(display-mode: standalone)').matches);}catch(e){return false;}};
/* ---------- ERREURS ET HORS CONNEXION ---------- */
let lastErr='';
addEventListener('error',e=>{lastErr=String((e&&e.message)||'erreur').slice(0,160);});
addEventListener('unhandledrejection',e=>{const r=e&&e.reason;lastErr=String((r&&r.message)||r||'erreur').slice(0,160);});
const offbar=document.createElement('div');
offbar.id='offbar';
offbar.textContent="Hors connexion : l'IA, la recherche et la météo sont indisponibles. Vos notes, cartes, caisse, factures et le Guide du Congo restent accessibles.";
const topEl=document.getElementById('top');
if(topEl)topEl.after(offbar);
const updOff=()=>{offbar.style.display=navigator.onLine===false?'block':'none';};
addEventListener('online',()=>{updOff();toast('Connexion rétablie');});
addEventListener('offline',updOff);
updOff();
/* ---------- VISITE GUIDÉE ---------- */
const OBK='brazza_onboard_v1';
const OB=[
{t:'Bienvenue sur Brazza AI',x:"Un assistant d'intelligence artificielle créé à Brazzaville. Posez vos questions en français, en anglais ou en lingala, à l'écrit ou à la voix."},
{t:'Ce que vous pouvez faire',x:"• Poser des questions et obtenir des réponses claires\n• Apprendre l'anglais, le français et le lingala\n• Réviser avec le mode professeur\n• Gérer une petite activité : caisse, factures, messages\n• Découvrir le Congo avec le guide intégré"},
{t:'Bon à savoir',x:"Brazza AI peut se tromper : vérifiez les informations importantes. Vos conversations restent sur votre téléphone, mais vos messages sont envoyés à des services d'IA pour produire les réponses. Ne saisissez jamais de mot de passe ni de code secret."}
];
let obi=0;
function obRender(){
const o=document.getElementById('ob');if(!o)return;
const s=OB[obi],last=obi===OB.length-1;
o.innerHTML='<div class="obc"><div class="obd">'+OB.map((_,i)=>'<i'+(i===obi?' class="on"':'')+'></i>').join('')+'</div><h2>'+esc(s.t)+'</h2><p>'+esc(s.x)+'</p><button class="actbtn sel" onclick="obNext()">'+(last?'Commencer':'Suivant')+'</button>'+(last?'':'<button class="skip" onclick="obEnd()">Passer</button>')+'<small>En continuant, vous acceptez la <a href="#" onclick="obEnd(true);return false">politique de confidentialité et les conditions d\'utilisation</a>.</small></div>';
}
window.obNext=function(){if(obi<OB.length-1){obi++;obRender();}else obEnd();};
window.obEnd=function(priv){
try{localStorage.setItem(OBK,'1');}catch(e){}
const o=document.getElementById('ob');if(o)o.remove();
if(priv&&typeof showPrivacy==='function')showPrivacy();
};
window.showTour=function(){
obi=0;
let o=document.getElementById('ob');
if(!o){o=document.createElement('div');o.id='ob';document.body.appendChild(o);}
obRender();
};
try{if(!localStorage.getItem(OBK)&&!localStorage.getItem('brazza_chats_v1'))showTour();}catch(e){}
/* ---------- AIDE ET FAQ ---------- */
const FAQ=`**Bien démarrer**
- Écrivez votre question en bas, puis touchez la flèche. Le bouton à ondes active le mode vocal.
- Le menu en haut à gauche regroupe tous les outils : langues, professeur, notes, caisse, factures, jeux, recettes, Guide du Congo...
- Sous chaque réponse : copier, partager, écouter, pouces, loupe (vérifier sur internet), enregistrer dans les notes et régénérer.

**Questions fréquentes**

**Pourquoi un message d'erreur ou « service très sollicité » ?**
L'IA utilise des services en ligne à capacité limitée, partagée entre tous les utilisateurs. Patientez environ une minute, puis touchez le bouton ↻ pour réessayer.

**L'IA peut-elle se tromper ?**
Oui. Vérifiez les informations importantes (dates, chiffres, montants, santé, droit). La loupe sous une réponse la revérifie sur internet, avec les sources. L'IA ne remplace ni un médecin, ni un avocat, ni un comptable, ni un enseignant.

**Mes données sont-elles privées ?**
Vos conversations, notes, cartes, caisse et factures restent sur votre téléphone. Vos messages sont toutefois envoyés à des services d'IA pour produire les réponses. Voir « Confidentialité et conditions » dans le menu.

**Comment sauvegarder mes données ou changer de téléphone ?**
Menu > Sauvegarde et restauration. Gardez le fichier privé.

**Comment changer la taille du texte ou le thème ?**
Menu > Réglages.

**La voix est trop robotique, comment l'améliorer ?**
Menu > Changer de voix. Sur iPhone, vous pouvez aussi télécharger une voix de meilleure qualité : Réglages > Accessibilité > Contenu énoncé > Voix > Français.

**Le lingala est-il fiable ?**
Il est limité. Faites valider les points importants par une personne qui le parle bien.

**Fonctionne-t-elle sans internet ?**
Les outils locaux (notes, cartes, caisse, factures, calculatrice, jeux, Guide du Congo) fonctionnent après une première ouverture avec internet. L'IA, la recherche et la météo ont besoin d'internet.

**Comment supprimer mes données ?**
Menu > Effacer ma mémoire, Historique > Tout supprimer, ou suppression des données du site dans les réglages du navigateur.`;
window.showHelp=function(){
addMsg('<b>Aide</b><br><br>'+md(FAQ)+'<div class="acts"><button class="actbtn sel" onclick="showSupport()">Nous contacter</button><button class="actbtn" onclick="showTour()">Revoir la visite guidée</button><button class="actbtn" onclick="showPrivacy()">Confidentialité</button></div>','bot');
};
/* ---------- CONTACT ---------- */
let spn=0;
window.showSupport=function(){
const n=++spn;
addMsg('<b>Aide et contact</b><br>Un problème, une idée, un compliment ? Écrivez-nous.<div class="qwrap" id="sp'+n+'"><div class="acts"><button class="actbtn sel" data-t="Problème" onclick="spType(this)">Problème</button><button class="actbtn" data-t="Suggestion" onclick="spType(this)">Suggestion</button><button class="actbtn" data-t="Compliment" onclick="spType(this)">Compliment</button></div><textarea id="spt'+n+'" class="sumarea" placeholder="Décrivez votre message..."></textarea><div class="acts"><button class="actbtn sel" onclick="spSend('+n+')">Envoyer par WhatsApp</button></div></div><small style="color:#9b9b96">Le message part par WhatsApp, avec la version de l\'application et le type de téléphone. Vos conversations ne sont pas jointes.</small><div class="acts"><button class="actbtn" onclick="showHelp()">Questions fréquentes</button><button class="actbtn" onclick="showPrivacy()">Confidentialité</button></div>','bot');
};
window.spType=function(btn){btn.parentElement.querySelectorAll('.actbtn').forEach(b=>b.classList.toggle('sel',b===btn));};
window.spSend=async function(n){
const w=document.getElementById('sp'+n);if(!w)return;
const ta=document.getElementById('spt'+n);
const msg=ta?ta.value.trim():'';
if(msg.length<5){toast('Écrivez votre message.');return;}
const sel=w.querySelector('.actbtn.sel');
const type=sel?sel.dataset.t:'Message';
const text='[Brazza AI v'+VERSION+'] '+type+'\n\n'+msg.slice(0,1500)+'\n\n— '+(navigator.userAgent||'').slice(0,110)+(lastErr?'\nDernière erreur : '+lastErr:'');
if(SUPPORT_WA){window.open('https://wa.me/'+SUPPORT_WA+'?text='+encodeURIComponent(text),'_blank');return;}
toast((await copyText(text))?'Message copié. Collez-le dans WhatsApp.':'Échec de la copie');
};
/* ---------- INSTALLATION ET NOUVEAUTÉS ---------- */
window.showInstall=function(){
if(standalone()){addMsg("Brazza AI est déjà installée sur votre écran d'accueil. Elle se met à jour automatiquement quand vous êtes connecté.",'bot');return;}
addMsg('<b>Installer Brazza AI</b><br>Installée sur l\'écran d\'accueil, l\'application s\'ouvre comme une vraie application, en plein écran.<br><br><b>iPhone</b> : ouvrez le lien dans Safari, touchez le bouton Partager, puis « Sur l\'écran d\'accueil ».<br><b>Android</b> : ouvrez le lien dans Chrome, touchez le menu ⋮, puis « Installer l\'application » ou « Ajouter à l\'écran d\'accueil ».<div class="acts"><button class="actbtn sel" onclick="copyLink(this)">Copier le lien</button><button class="actbtn" onclick="shareApp(this)">Partager</button></div>','bot');
};
window.showNews=function(){
addMsg('<b>Nouveautés</b> · version '+VERSION+'<br>- Guide du Congo et quiz sur le Congo<br>- Mode professeur, cartes de révision, défi du jour, correcteur d\'écriture<br>- Factures et devis, cahier de caisse, carnet de notes, calculatrice<br>- Jeux, recettes, rédacteur de messages, histoires pour enfants<br>- Recherche sur internet avec sources, météo en direct<br>- Sauvegarde et restauration, réglages (thème, taille du texte)<br>- Visite guidée, aide, contact et mise à jour automatique','bot');
};
/* ---------- BRANCHEMENTS ---------- */
const _sa=window.showAbout;
if(typeof _sa==='function')window.showAbout=function(){
_sa();
const m=chat.lastElementChild;
if(m)m.insertAdjacentHTML('beforeend','<br><small style="color:#9b9b96">Version '+VERSION+' · créée par NGANGA Ruben Oldeche</small><div class="acts"><button class="actbtn" onclick="showHelp()">Aide</button><button class="actbtn" onclick="showSupport()">Contact</button><button class="actbtn" onclick="showPrivacy()">Confidentialité</button><button class="actbtn" onclick="showNews()">Nouveautés</button></div>');
};
const _sp=window.showPrivacy;
if(typeof _sp==='function')window.showPrivacy=function(){
_sp();
const m=chat.lastElementChild,a=m&&m.querySelector('.acts');
if(a&&!a.querySelector('.sup'))a.insertAdjacentHTML('beforeend','<button class="actbtn sup" onclick="showSupport()">Aide et contact</button>');
};
const _st=window.showTools;
if(typeof _st==='function')window.showTools=function(){
_st();
const m=chat.lastElementChild,a=m&&m.querySelector('.acts');
if(a){
if(typeof showCongo==='function')a.insertAdjacentHTML('afterbegin','<button class="actbtn" onclick="showCongo()">Guide du Congo</button>');
a.insertAdjacentHTML('beforeend','<button class="actbtn" onclick="showHelp()">Aide</button><button class="actbtn" onclick="showSupport()">Contact</button>'+(standalone()?'':'<button class="actbtn" onclick="showInstall()">Installer l\'application</button>'));
}
};
const _h=window.handle;
window.handle=async function(txt){
const low=norm(txt);
if(/^\s*(aide|faq|aide et contact|contact|support|assistance)\s*[.!?]*\s*$/.test(low)){showHelp();return;}
if(/^\s*(installer|installer l'application|installation)\s*[.!?]*\s*$/.test(low)){showInstall();return;}
if(/^\s*(nouveaut[ée]s|version)\s*[.!?]*\s*$/.test(low)){showNews();return;}
return _h(txt);
};
(function init(){
const menu=document.getElementById('menu');
if(menu){
const ref=Array.from(menu.querySelectorAll('button')).find(x=>/showAbout/.test(x.getAttribute('onclick')||''));
const mk=(icon,label,fn)=>{const b=document.createElement('button');b.innerHTML='<span>'+icon+'</span>'+label;b.onclick=()=>menuDo(fn);return b;};
const items=[[IC.help,'Aide et contact',window.showHelp]];
if(!standalone())items.push([IC.phone,"Installer l'application",window.showInstall]);
let anchor=ref;
items.forEach(x=>{const b=mk(x[0],x[1],x[2]);if(anchor){anchor.after(b);anchor=b;}else menu.appendChild(b);});
}
})();
})();
