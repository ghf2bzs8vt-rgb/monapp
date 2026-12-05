(function(){
if(typeof addMsg!=='function'||typeof md!=='function'||typeof toast!=='function'||typeof copyText!=='function'||typeof showWelcome!=='function'||typeof menuDo!=='function'||typeof fmtDate!=='function'){console.error('pro.js: index.html incompatible');return;}
const CONTACT_WA='';
IC.save=S('<path d="M7 18a4 4 0 0 1-.5-7.97A5.5 5.5 0 0 1 17 8.5a4.5 4.5 0 0 1 .5 9z"/><path d="M12 11v5M9.5 13.5L12 16l2.5-2.5"/>');
IC.receipt=S('<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>');
IC.wallet=S('<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M16 14.5h2"/>');
IC.shield=S('<path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/><path d="M9 12l2 2 4-4"/>');
const css=document.createElement('style');
css.textContent=`.doc{white-space:normal;font-family:var(--sans);font-size:14px;line-height:1.5;background:var(--surf);border:1px solid var(--line);border-radius:14px;padding:14px;margin-top:8px}.doc .dt{display:flex;justify-content:space-between;gap:8px;font-weight:700;font-size:16px}.doc table{width:100%;border-collapse:collapse;margin:10px 0;font-size:13px}.doc th,.doc td{padding:6px 4px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}.doc .r{text-align:right;white-space:nowrap}`;
document.head.appendChild(css);
/* ---------- OUTILS ---------- */
const lsGet=(k,d)=>{try{const s=JSON.parse(localStorage.getItem(k)||'null');return s&&typeof s==='object'?Object.assign(d,s):d;}catch(e){return d;}};
const lsSet=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true;}catch(e){return false;}};
const pad=n=>String(n).padStart(2,'0');
const dayKey=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const fD=k=>String(k).split('-').reverse().join('/');
const money=n=>{const v=Math.round(n);return (v<0?'-':'')+String(Math.abs(v)).replace(/\B(?=(\d{3})+(?!\d))/g,' ');};
const num=s=>parseFloat(String(s).replace(/\s/g,'').replace(',','.'));
const q=s=>String(s).replace(/"/g,'&quot;');
const gv=id=>{const e=document.getElementById(id);return e?e.value.trim():'';};
const fq=x=>String(x).replace('.',',');
async function shareText(title,text){
if(navigator.share){try{await navigator.share({title:title,text:text});return;}catch(e){if(e&&e.name==='AbortError')return;}}
toast((await copyText(text))?'Texte copié':'Échec de la copie');
}
async function copyBtn(text,btn){const ok=await copyText(text);const o=btn.textContent;btn.textContent=ok?'Copié':'Échec';setTimeout(()=>{btn.textContent=o;},1500);}

/* ---------- 1. SAUVEGARDE ET RESTAURATION ---------- */
const IK='brazza_invoices_v1',PK2='brazza_bizprof_v1',CK2='brazza_cash_v1';
function bkData(){const d={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.indexOf('brazza_')===0)d[k]=localStorage.getItem(k);}return d;}
function cnt(k){try{const v=JSON.parse(localStorage.getItem(k)||'[]');return Array.isArray(v)?v.length:0;}catch(e){return 0;}}
function bkMake(){try{localStorage.setItem('brazza_lastbackup',String(Date.now()));}catch(e){}return JSON.stringify({app:'brazza-ai',version:1,created:new Date().toISOString(),data:bkData()});}
window.showBackup=function(){
let lb='',nd=0;
try{lb=localStorage.getItem('brazza_lastbackup')||'';}catch(e){}
try{nd=(JSON.parse(localStorage.getItem(IK)||'{}').docs||[]).length;}catch(e){}
addMsg(`<b>Sauvegarde et restauration</b><br>Garde une copie de tes données (conversations, mémoire, notes, cartes, caisse, factures, réglages) dans un fichier, pour les retrouver si tu changes de téléphone ou si les données du navigateur sont effacées.<br><br>Sur ce téléphone : ${cnt('brazza_chats_v1')} conversations, ${cnt('brazza_notes_v1')} notes, ${cnt('brazza_cards_v1')} cartes, ${cnt(CK2)} écritures de caisse, ${nd} documents.<br>Dernière sauvegarde : ${lb?fmtDate(Number(lb)):'jamais'}<div class="acts"><button class="actbtn sel" onclick="bkShare()">Sauvegarder (fichier)</button><button class="actbtn" onclick="bkCopy(this)">Copier la sauvegarde</button></div><div class="acts"><button class="actbtn" onclick="bkFile()">Restaurer depuis un fichier</button><button class="actbtn" onclick="bkPasteForm()">Restaurer depuis un texte</button></div><small style="color:#9b9b96">Le fichier contient tes données personnelles : garde-le pour toi.</small>`,'bot');
};
window.bkShare=async function(){
const txt=bkMake(),name='brazza-ai-sauvegarde-'+dayKey(new Date())+'.json';
try{
const f=new File([txt],name,{type:'application/json'});
if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'Sauvegarde Brazza AI'});toast('Sauvegarde partagée');return;}
}catch(e){if(e&&e.name==='AbortError')return;}
try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:'application/json'}));a.download=name;document.body.appendChild(a);a.click();a.remove();toast('Fichier téléchargé');}
catch(e){toast('Utilise « Copier la sauvegarde ».');}
};
window.bkCopy=function(btn){copyBtn(bkMake(),btn);};
window.bkApply=function(text){
let o;try{o=JSON.parse(text);}catch(e){toast("Ce n'est pas un fichier de sauvegarde valide.");return;}
if(!o||o.app!=='brazza-ai'||!o.data||typeof o.data!=='object'){toast("Ce n'est pas une sauvegarde de Brazza AI.");return;}
const ks=Object.keys(o.data).filter(k=>k.indexOf('brazza_')===0&&typeof o.data[k]==='string'&&o.data[k].length<4500000);
if(!ks.length){toast('La sauvegarde est vide.');return;}
if(!confirm('Restaurer la sauvegarde'+(o.created?' du '+new Date(o.created).toLocaleDateString('fr-FR'):'')+' ? Ses données remplaceront celles de ce téléphone pour les mêmes rubriques.'))return;
window.saveChat=function(){};window.saveMem=function(){};window.persistChats=function(){};
try{clearTimeout(chT);}catch(e){}
let fail=0;
ks.forEach(k=>{try{localStorage.setItem(k,o.data[k]);}catch(e){fail++;}});
toast(fail?'Restauration partielle ('+fail+' rubrique(s) en échec)':'Sauvegarde restaurée. Rechargement...');
setTimeout(()=>location.reload(),900);
};
window.bkFile=function(){
const f=document.createElement('input');f.type='file';f.accept='.json,application/json,text/plain';
f.onchange=()=>{
const x=f.files&&f.files[0];if(!x)return;
if(x.size>8000000){toast('Fichier trop volumineux.');return;}
const r=new FileReader();r.onload=()=>bkApply(String(r.result||''));r.onerror=()=>toast('Lecture impossible.');r.readAsText(x);
};
f.click();
};
let bkn=0;
window.bkPasteForm=function(){
const n=++bkn;
addMsg(`<b>Restaurer depuis un texte</b><br>Colle ici le texte copié avec « Copier la sauvegarde » :<div class="qwrap"><textarea id="bkt${n}" class="sumarea" placeholder="Colle la sauvegarde ici..."></textarea><div class="acts"><button class="actbtn sel" onclick="bkApply(document.getElementById('bkt${n}').value.trim())">Restaurer</button></div></div>`,'bot');
};

/* ---------- 2. FACTURES ET DEVIS ---------- */
const inv=lsGet(IK,{seq:{fac:0,dev:0},docs:[]});
if(!Array.isArray(inv.docs))inv.docs=[];
if(!inv.seq||typeof inv.seq!=='object')inv.seq={fac:0,dev:0};
const bp=lsGet(PK2,{name:'',phone:''});
const saveInv=()=>lsSet(IK,inv);
function totals(d){
const sub=d.items.reduce((s,x)=>s+Math.round(x.q*x.p),0);
const rem=Math.round(sub*(d.rem||0)/100),net=sub-rem,tax=Math.round(net*(d.tax||0)/100);
return {sub:sub,rem:rem,net:net,tax:tax,total:net+tax};
}
function docText(d){
const t=totals(d),L=[];
L.push((d.ty==='fac'?'FACTURE':'DEVIS')+' N° '+d.no,'Date : '+fD(d.date));
if(d.from.name)L.push('De : '+d.from.name+(d.from.phone?' ('+d.from.phone+')':''));
L.push('Client : '+d.client,'','Articles :');
d.items.forEach(x=>L.push('- '+x.n+' : '+fq(x.q)+' x '+money(x.p)+' = '+money(Math.round(x.q*x.p))+' FCFA'));
L.push('','Sous-total : '+money(t.sub)+' FCFA');
if(d.rem)L.push('Remise ('+fq(d.rem)+' %) : -'+money(t.rem)+' FCFA');
if(d.tax)L.push('Taxe ('+fq(d.tax)+' %) : '+money(t.tax)+' FCFA');
L.push('TOTAL : '+money(t.total)+' FCFA');
if(d.note)L.push('',d.note);
return L.join('\n');
}
function docHtml(d){
const t=totals(d);
const rows=d.items.map(x=>`<tr><td>${esc(x.n)}</td><td class="r">${fq(x.q)}</td><td class="r">${money(x.p)}</td><td class="r">${money(Math.round(x.q*x.p))}</td></tr>`).join('');
return `<div class="doc"><div class="dt"><span>${d.ty==='fac'?'FACTURE':'DEVIS'}</span><span>${esc(d.no)}</span></div><small>${fD(d.date)}</small><br>${d.from.name?'<b>'+esc(d.from.name)+'</b>'+(d.from.phone?' · '+esc(d.from.phone):'')+'<br>':''}Client : <b>${esc(d.client)}</b><table><tr><th>Article</th><th class="r">Qté</th><th class="r">Prix</th><th class="r">Montant</th></tr>${rows}</table>Sous-total : ${money(t.sub)} FCFA${d.rem?'<br>Remise ('+fq(d.rem)+' %) : -'+money(t.rem)+' FCFA':''}${d.tax?'<br>Taxe ('+fq(d.tax)+' %) : '+money(t.tax)+' FCFA':''}<br><b>TOTAL : ${money(t.total)} FCFA</b>${d.note?'<br><small>'+esc(d.note)+'</small>':''}</div>`;
}
let fn=0;
window.showInvoice=function(){
const n=++fn;
const f=(id,l,v,ph)=>`<label>${l}</label><input id="${id}${n}" class="calcin" type="text" autocomplete="off" value="${q(v||'')}" placeholder="${q(ph||'')}">`;
addMsg(`<b>Factures et devis</b><br>Crée un document propre à envoyer à ton client par WhatsApp ou en PDF.<div class="qwrap" id="ivw${n}" data-ty="fac"><div class="acts"><button class="actbtn sel" data-ty="fac" onclick="invType(this)">Facture</button><button class="actbtn" data-ty="dev" onclick="invType(this)">Devis</button></div>${f('ivn','Ton entreprise ou ton nom',bp.name,'Ex : Boutique Mireille')}${f('ivp','Téléphone ou Mobile Money (facultatif)',bp.phone,'')}${f('ivc','Nom du client','','')}<label>Articles : une ligne par article, sous la forme désignation ; quantité ; prix unitaire</label><textarea id="ivi${n}" class="sumarea" placeholder="Riz 25 kg ; 2 ; 18000"></textarea>${f('ivr','Remise en % (facultatif)','','0')}${f('ivt','Taxe en % (facultatif)','','0')}${f('ivm','Mention ou mode de paiement (facultatif)','','Ex : Paiement par Mobile Money')}<div class="acts"><button class="actbtn sel" onclick="invRun(${n})">Créer le document</button><button class="actbtn" onclick="showDocs()">Mes documents</button></div></div><small style="color:#9b9b96">Modèle indicatif. Les mentions et taxes obligatoires dépendent de ton activité : vérifie-les auprès de l'administration ou d'un comptable.</small>`,'bot');
};
window.invType=function(btn){
const w=btn.closest('.qwrap');w.dataset.ty=btn.dataset.ty;
btn.parentElement.querySelectorAll('.actbtn').forEach(b=>b.classList.toggle('sel',b===btn));
};
window.invRun=function(n){
const w=document.getElementById('ivw'+n);if(!w)return;
if(w.dataset.done){toast('Document déjà créé. Appuie sur « Nouveau » pour en faire un autre.');return;}
const g=id=>gv(id+n);
const client=g('ivc');
if(!client){toast('Écris le nom du client.');return;}
const items=[],bad=[];
g('ivi').split('\n').forEach((ln,i)=>{
ln=ln.trim();if(!ln)return;
const p=ln.split(/[;|]/).map(x=>x.trim());
let name,qt,pr;
if(p.length>=3){name=p[0];qt=num(p[1]);pr=num(p[2]);}
else if(p.length===2){name=p[0];qt=1;pr=num(p[1]);}
if(!name||!(qt>0)||!(pr>=0)||!isFinite(qt)||!isFinite(pr)||items.length>=40){bad.push(i+1);return;}
items.push({n:name.slice(0,80),q:qt,p:pr});
});
if(bad.length){addMsg("Je n'ai pas compris la ligne "+bad.join(', ')+". Écris chaque article ainsi : <b>désignation ; quantité ; prix unitaire</b> (par exemple : Riz 25 kg ; 2 ; 18000).",'bot');return;}
if(!items.length){toast('Ajoute au moins un article.');return;}
const ty=w.dataset.ty==='dev'?'dev':'fac';
const rem=Math.min(100,Math.max(0,num(g('ivr'))||0)),tax=Math.min(100,Math.max(0,num(g('ivt'))||0));
inv.seq[ty]=(inv.seq[ty]||0)+1;
const d={id:'d'+Date.now().toString(36),ty:ty,no:(ty==='fac'?'FAC':'DEV')+'-'+new Date().getFullYear()+'-'+String(inv.seq[ty]).padStart(4,'0'),date:dayKey(new Date()),ts:Date.now(),from:{name:g('ivn').slice(0,80),phone:g('ivp').slice(0,40)},client:client.slice(0,80),items:items,rem:rem,tax:tax,note:g('ivm').slice(0,200)};
w.dataset.done='1';
inv.docs.unshift(d);if(inv.docs.length>100)inv.docs.length=100;
saveInv();bp.name=d.from.name;bp.phone=d.from.phone;lsSet(PK2,bp);
showDoc(d);
};
function showDoc(d){
addMsg(docHtml(d)+`<div class="acts"><button class="actbtn" onclick="invCopy('${d.id}',this)">Copier</button><button class="actbtn" onclick="invShare('${d.id}')">Partager</button><button class="actbtn sel" onclick="invPdf('${d.id}')">Enregistrer en PDF</button></div><div class="acts"><button class="actbtn" onclick="showDocs()">Mes documents</button><button class="actbtn" onclick="showInvoice()">Nouveau</button></div>`,'bot');
}
const docById=id=>inv.docs.find(x=>x.id===id);
window.invCopy=function(id,btn){const d=docById(id);if(d)copyBtn(docText(d),btn);};
window.invShare=function(id){const d=docById(id);if(d)shareText(d.no,docText(d));};
window.invOpen=function(id){const d=docById(id);if(d)showDoc(d);};
window.invPdf=function(id){
const d=docById(id);if(!d)return;
const t=totals(d);
const rows=d.items.map(x=>`<tr><td>${esc(x.n)}</td><td class="r">${fq(x.q)}</td><td class="r">${money(x.p)}</td><td class="r">${money(Math.round(x.q*x.p))}</td></tr>`).join('');
const html=`<!DOCTYPE html><html><head><meta charset="utf-8"><title>${esc(d.no)}</title><style>body{font-family:Helvetica,Arial,sans-serif;margin:28px;color:#111;font-size:14px}h1{font-size:26px;margin:0 0 4px}table{width:100%;border-collapse:collapse;margin:18px 0}th{background:#eee}th,td{border-bottom:1px solid #ccc;padding:8px 6px;text-align:left}.r{text-align:right}.tot{font-size:17px;font-weight:700}.m{color:#555}.hd{display:flex;justify-content:space-between;gap:16px}</style></head><body><div class="hd"><div><h1>${d.ty==='fac'?'FACTURE':'DEVIS'}</h1><div class="m">N° ${esc(d.no)} · ${fD(d.date)}</div></div><div style="text-align:right">${d.from.name?'<b>'+esc(d.from.name)+'</b><br>':''}${esc(d.from.phone)}</div></div><p>Client : <b>${esc(d.client)}</b></p><table><tr><th>Article</th><th class="r">Qté</th><th class="r">Prix unitaire</th><th class="r">Montant</th></tr>${rows}</table><p class="r">Sous-total : ${money(t.sub)} FCFA${d.rem?'<br>Remise ('+fq(d.rem)+' %) : -'+money(t.rem)+' FCFA':''}${d.tax?'<br>Taxe ('+fq(d.tax)+' %) : '+money(t.tax)+' FCFA':''}</p><p class="r tot">TOTAL : ${money(t.total)} FCFA</p>${d.note?'<p class="m">'+esc(d.note)+'</p>':''}</body></html>`;
try{
const w=window.open('','_blank');
if(!w){toast("Le navigateur a bloqué l'ouverture. Utilise « Partager ».");return;}
w.document.write(html);w.document.close();
setTimeout(()=>{try{w.focus();w.print();}catch(e){}},500);
}catch(e){toast("Le PDF n'a pas pu être créé. Utilise « Partager ».");}
};
function docsHtml(){
if(!inv.docs.length)return `<b>Mes documents</b><br>Aucun document pour le moment.<div class="acts"><button class="actbtn sel" onclick="showInvoice()">Créer une facture ou un devis</button></div>`;
const rows=inv.docs.slice(0,40).map(d=>`<div class="hrow"><button class="hopen" onclick="invOpen('${d.id}')"><span class="ht">${esc(d.no)} · ${esc(d.client)}</span><span class="hd">${fD(d.date)} · ${money(totals(d).total)} FCFA</span></button><button class="hdel" aria-label="Supprimer" onclick="invDel('${d.id}',this)">${IC.trash}</button></div>`).join('');
return `<b>Mes documents</b> (${inv.docs.length})<div class="hlist">${rows}</div><div class="acts"><button class="actbtn sel" onclick="showInvoice()">Nouveau</button></div>`;
}
window.showDocs=function(){addMsg(docsHtml(),'bot');};
window.invDel=function(id,btn){
if(!confirm('Supprimer ce document ?'))return;
inv.docs=inv.docs.filter(x=>x.id!==id);saveInv();
const m=btn.closest('.msg');if(m)m.innerHTML=docsHtml();
};

/* ---------- 3. CAHIER DE CAISSE ---------- */
let cash=[];
try{const a=JSON.parse(localStorage.getItem(CK2)||'[]');if(Array.isArray(a))cash=a;}catch(e){}
const saveCash=()=>{try{localStorage.setItem(CK2,JSON.stringify(cash));}catch(e){}};
function sumR(a,b){let i=0,o=0,n=0;cash.forEach(e=>{if(e.d>=a&&e.d<=b){n++;if(e.t==='in')i+=e.a;else o+=e.a;}});return {i:i,o:o,n:n,s:i-o};}
function range(p){
const now=new Date(),t=dayKey(now);
if(p==='day')return [t,t,"d'aujourd'hui"];
if(p==='week'){const d=new Date(now);d.setDate(d.getDate()-((d.getDay()+6)%7));return [dayKey(d),t,'de la semaine (depuis lundi)'];}
return [dayKey(new Date(now.getFullYear(),now.getMonth(),1)),t,'du mois'];
}
window.showCash=function(){
const t=dayKey(new Date()),r=sumR(t,t);
addMsg(`<b>Cahier de caisse</b><br>Note tes ventes et tes dépenses. Les totaux sont calculés par l'application, sans IA.<br><br><b>Aujourd'hui</b> (${fD(t)})<br>Ventes : <b>${money(r.i)} FCFA</b> · Dépenses : <b>${money(r.o)} FCFA</b><br>Solde : <b>${money(r.s)} FCFA</b><div class="acts"><button class="actbtn sel" onclick="cashForm('in')">+ Vente</button><button class="actbtn sel" onclick="cashForm('out')">- Dépense</button></div><div class="acts"><button class="actbtn" onclick="cashReport('day')">Bilan du jour</button><button class="actbtn" onclick="cashReport('week')">Semaine</button><button class="actbtn" onclick="cashReport('month')">Mois</button><button class="actbtn" onclick="cashList()">Historique</button></div>`,'bot');
};
let cf=0;
window.cashForm=function(type){
const n=++cf,isIn=type==='in';
addMsg(`<b>${isIn?'Nouvelle vente':'Nouvelle dépense'}</b><div class="qwrap" id="cw${n}"><label>Montant (FCFA)</label><input id="ca${n}" class="calcin" type="text" inputmode="decimal" autocomplete="off"><label>${isIn?'Article ou client (facultatif)':'Motif (facultatif)'}</label><input id="cl${n}" class="calcin" type="text" autocomplete="off"><label>Date</label><input id="cd${n}" class="calcin" type="date" value="${dayKey(new Date())}"><div class="acts"><button class="actbtn sel" onclick="cashSave(${n},'${type}')">Enregistrer</button><button class="actbtn" onclick="showCash()">Annuler</button></div></div>`,'bot');
};
window.cashSave=function(n,type){
const w=document.getElementById('cw'+n);if(!w||w.dataset.done)return;
const a=num(gv('ca'+n));
if(!(a>0)||a>1e12){toast('Écris un montant valide.');return;}
const today=dayKey(new Date());
let d=gv('cd'+n);if(!/^\d{4}-\d{2}-\d{2}$/.test(d))d=today;
if(d>today){toast('La date ne peut pas être dans le futur.');return;}
const l=gv('cl'+n).slice(0,80);
w.dataset.done='1';
cash.push({id:'c'+Date.now().toString(36)+Math.random().toString(36).slice(2,4),d:d,t:type,a:Math.round(a*100)/100,l:l,ts:Date.now()});
if(cash.length>5000)cash.shift();
saveCash();
const r=sumR(today,today);
addMsg(`<b>${type==='in'?'Vente':'Dépense'} enregistrée</b> : ${money(a)} FCFA${l?' ('+esc(l)+')':''}.<br><br>Aujourd'hui : ventes <b>${money(r.i)}</b> · dépenses <b>${money(r.o)}</b> · solde <b>${money(r.s)} FCFA</b><div class="acts"><button class="actbtn sel" onclick="cashForm('in')">+ Vente</button><button class="actbtn sel" onclick="cashForm('out')">- Dépense</button><button class="actbtn" onclick="cashReport('day')">Bilan du jour</button><button class="actbtn" onclick="showCash()">Cahier</button></div>`,'bot');
};
const CR={};let crn=0;
window.cashReport=function(p){
const rg=range(p),a=rg[0],b=rg[1],r=sumR(a,b);
const es=cash.filter(e=>e.d>=a&&e.d<=b).sort((x,y)=>y.d<x.d?-1:y.d>x.d?1:(y.ts||0)-(x.ts||0));
const L=['Ventes : '+money(r.i)+' FCFA','Dépenses : '+money(r.o)+' FCFA','Solde (ventes - dépenses) : '+money(r.s)+' FCFA','Opérations : '+r.n];
if(es.length){
L.push('');
if(p==='day')es.forEach(e=>L.push((e.t==='in'?'+':'-')+money(e.a)+' · '+(e.l||(e.t==='in'?'Vente':'Dépense'))));
else{const by={};es.forEach(e=>{const x=by[e.d]||(by[e.d]={i:0,o:0});if(e.t==='in')x.i+=e.a;else x.o+=e.a;});Object.keys(by).sort().reverse().forEach(k=>L.push(fD(k)+' : ventes '+money(by[k].i)+' · dépenses '+money(by[k].o)));}
}else L.push('','Aucune opération sur cette période.');
const txt='Bilan '+rg[2]+' ('+fD(a)+(a!==b?' au '+fD(b):'')+')\n'+L.join('\n');
const id='cr'+(++crn);CR[id]=txt;
addMsg(`<b>Bilan ${esc(rg[2])}</b><br>${L.map(esc).join('<br>')}<br><br><small style="color:#9b9b96">Solde simple : ventes moins dépenses saisies, sans compter le stock restant, les crédits clients ni les taxes.</small><div class="acts"><button class="actbtn" onclick="crCopy('${id}',this)">Copier</button><button class="actbtn" onclick="crShare('${id}')">Partager</button><button class="actbtn" onclick="showCash()">Cahier</button></div>`,'bot');
};
window.crCopy=function(id,btn){if(CR[id])copyBtn(CR[id],btn);};
window.crShare=function(id){if(CR[id])shareText('Bilan de caisse',CR[id]);};
function cashListHtml(){
if(!cash.length)return `<b>Historique de la caisse</b><br>Aucune opération pour le moment.<div class="acts"><button class="actbtn sel" onclick="cashForm('in')">+ Vente</button><button class="actbtn sel" onclick="cashForm('out')">- Dépense</button></div>`;
const rows=cash.slice().sort((x,y)=>y.d<x.d?-1:y.d>x.d?1:(y.ts||0)-(x.ts||0)).slice(0,40).map(e=>`<div class="hrow"><div class="hopen" style="cursor:default"><span class="ht">${e.t==='in'?'+':'-'}${money(e.a)} FCFA · ${esc(e.l||(e.t==='in'?'Vente':'Dépense'))}</span><span class="hd">${fD(e.d)}</span></div><button class="hdel" aria-label="Supprimer" onclick="cashDel('${e.id}',this)">${IC.trash}</button></div>`).join('');
return `<b>Historique de la caisse</b> (${cash.length} opérations)<div class="hlist">${rows}</div><small style="color:#9b9b96">40 dernières opérations affichées.</small><div class="acts"><button class="actbtn" onclick="showCash()">Cahier</button></div>`;
}
window.cashList=function(){addMsg(cashListHtml(),'bot');};
window.cashDel=function(id,btn){
cash=cash.filter(e=>e.id!==id);saveCash();
const m=btn.closest('.msg');if(m)m.innerHTML=cashListHtml();
};

/* ---------- 4. CONFIDENTIALITÉ ET CONDITIONS ---------- */
const PRIV=`## Confidentialité et conditions d'utilisation
Dernière mise à jour : décembre 2026

## Qui sommes-nous
Brazza AI est une application d'intelligence artificielle créée en 2026 à Brazzaville par NGANGA Ruben Oldeche.

## Ce qui reste sur votre téléphone
Votre historique de conversations, la mémoire, les notes, les cartes de révision, le cahier de caisse, les factures et devis, les réglages et la série de défis sont enregistrés uniquement sur votre téléphone. L'application n'a pas de compte utilisateur et ne conserve pas vos conversations sur un serveur qui lui appartient. Si vous effacez les données du site ou supprimez l'application, ces données peuvent être perdues : pensez à faire une sauvegarde.

## Ce qui est envoyé à des services en ligne
- Vos messages et les textes collés (résumé, correcteur), avec des extraits récents de la conversation et vos notes de mémoire, sont envoyés via un relais hébergé chez Cloudflare à des modèles d'IA fournis par Groq pour produire les réponses.
- Recherche sur internet : votre question est envoyée à Groq, dont l'outil de recherche consulte des sites web.
- Dictée vocale : l'enregistrement audio est envoyé à Cloudflare pour être transcrit en texte.
- Images : la description, et la photo en cas de modification, sont envoyées à Cloudflare; la description est aussi vérifiée par Groq.
- Météo : le nom du lieu demandé (ou votre position si vous l'avez activée) est envoyé à Open-Meteo.
- Position : le GPS n'est utilisé que si vous appuyez sur « Utiliser ma position ». Une fois activée, vos coordonnées sont ajoutées à vos messages et sont donc envoyées avec eux.
- Cartes et bibliothèques : des fonds de carte et des composants viennent de services externes (OpenStreetMap, unpkg) qui peuvent voir votre adresse IP, comme n'importe quel site.
Ces services appliquent leurs propres règles de conservation. L'application ne vend pas vos données et n'affiche pas de publicité.

## Soyez prudent
N'écrivez jamais de mot de passe, de code Mobile Money ou de carte bancaire, de pièce d'identité ni d'information très privée ou sensible dans l'application.

## Limites de l'IA
Les réponses sont générées automatiquement et peuvent être fausses, incomplètes ou dépassées, surtout pour les dates, les chiffres, les montants, les calculs et le lingala. Elles ne remplacent pas un professionnel (médecin, avocat, comptable, conseiller financier, enseignant). Les montants en FCFA sont indicatifs. Les factures, devis et le cahier de caisse sont des outils d'aide : vérifiez les mentions et obligations légales ou fiscales auprès de l'administration ou d'un comptable. En cas d'urgence médicale ou de danger, contactez immédiatement les services d'urgence ou un professionnel de santé.

## Utilisation acceptable
Il est interdit d'utiliser l'application pour des activités illégales, du harcèlement, de la haine, des arnaques, des contenus sexuels ou violents, ou pour porter atteinte aux droits d'autrui. L'application ne fournit pas de liens de téléchargement pour des œuvres protégées par le droit d'auteur.

## Mineurs
Les mineurs devraient utiliser l'application avec l'accord et sous la supervision d'un parent ou d'un adulte de confiance.

## Contrôler vos données
- Menu > « Effacer ma mémoire », « Historique » > « Tout supprimer », et la suppression des notes, cartes, écritures de caisse et documents un par un.
- Le fichier de sauvegarde contient vos données personnelles : gardez-le privé.
- Pour tout effacer, supprimez les données du site dans les réglages de votre navigateur.

## Modifications
Ces conditions peuvent évoluer. La date de mise à jour figure en haut. Continuer à utiliser l'application après une mise à jour vaut acceptation.`;
window.showPrivacy=function(){
addMsg(md(PRIV)+`<div class="acts"><button class="actbtn sel" onclick="showBackup()">Sauvegarder mes données</button><button class="actbtn" onclick="wipeMemory()">Effacer ma mémoire</button>${CONTACT_WA?`<a class="actbtn" href="https://wa.me/${CONTACT_WA}" target="_blank" rel="noopener">Contacter le créateur</a>`:''}</div>`,'bot');
};

/* ---------- COMMANDES, MENU, SUGGESTIONS ---------- */
const _h=window.handle;
window.handle=async function(txt){
const low=norm(txt);
if(/^\s*(factures?|devis|factures? et devis|facturation)\s*[.!?]*\s*$/.test(low)){showInvoice();return;}
if(/^\s*(mes factures|mes documents|documents)\s*[.!?]*\s*$/.test(low)){showDocs();return;}
if(/^\s*(caisse|cahier de caisse|ma caisse|comptabilit[ée])\s*[.!?]*\s*$/.test(low)){showCash();return;}
if(/^\s*(sauvegarde|sauvegarder|restaurer|restauration|backup)\s*[.!?]*\s*$/.test(low)){showBackup();return;}
if(/^\s*(confidentialit[ée]|conditions|conditions d'utilisation|vie priv[ée]e|politique de confidentialit[ée])\s*[.!?]*\s*$/.test(low)){showPrivacy();return;}
return _h(txt);
};
const _uc=window.useChip;
window.useChip=function(i){
const c=CHIPS[i];
if(c&&c.a==='inv'){showInvoice();return;}
if(c&&c.a==='cash'){showCash();return;}
_uc(i);
};
const _bs=window.buildSystem;
window.buildSystem=function(u){
let s=_bs(u);
if(s.indexOf("FONCTIONS DE L'APPLICATION")>=0)s+="\nFactures et devis, cahier de caisse, sauvegarde et restauration des données, page de confidentialité et conditions (menu).";
return s;
};
const _sw=window.showWelcome;
window.showWelcome=function(){
_sw();
const w=document.getElementById('welcome');
if(w&&!w.querySelector('.wp')){
const d=document.createElement('div');d.className='wc wp';d.style.marginTop='10px';
d.innerHTML='<a href="#" onclick="showPrivacy();return false" style="color:inherit;text-decoration:underline">Confidentialité et conditions</a>';
w.appendChild(d);
}
};
(function init(){
const menu=document.getElementById('menu');
if(menu){
const btns=Array.from(menu.querySelectorAll('button'));
const find=re=>btns.find(x=>re.test(x.getAttribute('onclick')||''));
const mk=(icon,label,fn)=>{const b=document.createElement('button');b.innerHTML='<span>'+icon+'</span>'+label;b.onclick=()=>menuDo(fn);return b;};
const sum0=find(/showSum/),loc0=find(/getLoc/);
[[IC.receipt,'Factures et devis',window.showInvoice],[IC.wallet,'Cahier de caisse',window.showCash]].forEach(x=>{const b=mk(x[0],x[1],x[2]);if(sum0)menu.insertBefore(b,sum0);else menu.appendChild(b);});
[[IC.save,'Sauvegarde et restauration',window.showBackup],[IC.shield,'Confidentialité et conditions',window.showPrivacy]].forEach(x=>{const b=mk(x[0],x[1],x[2]);if(loc0)menu.insertBefore(b,loc0);else menu.appendChild(b);});
}
if(!CHIPS.some(c=>c.a==='inv'))CHIPS.splice(2,0,{l:'Factures et devis',a:'inv'},{l:'Cahier de caisse',a:'cash'});
const disc=document.getElementById('disc');
if(disc&&!disc.querySelector('a'))disc.innerHTML=disc.textContent+' <a href="#" onclick="showPrivacy();return false" style="color:inherit;text-decoration:underline">Confidentialité</a>';
const w=document.getElementById('welcome');
if(w){w.remove();showWelcome();}
})();
})();
