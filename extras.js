(function(){
if(typeof postJSON!=='function'||typeof window.callBrain!=='function'||typeof buildSystem!=='function'||typeof md!=='function'){console.error('extras.js: charger features.js avant');return;}
/* 1. Voir pourquoi la recherche échoue */
let webFail=null;
const _pj=window.postJSON;
window.postJSON=async function(path,body,ms){
if(path!=='/search')return _pj(path,body,ms);
try{const j=await _pj(path,body,ms);if(!j||!j.reply)webFail=String((j&&j.error)||'réponse vide');return j;}
catch(e){webFail=String((e&&e.message)||e);throw e;}
};
/* 2. Tutoiement / vouvoiement */
const TU=/(\btu\b|\btoi\b|\bton\b|\bta\b|\btes\b|\bt'|donne[- ]moi|dis[- ]moi|peux-tu|\bstp\b|s'il te)/;
const VOUS=/(\bvous\b|\bvotre\b|\bvos\b|pouvez-vous|s'il vous)/;
const isTu=low=>TU.test(low);
const _bs=window.buildSystem;
window.buildSystem=function(u){
let s=_bs(u);const low=norm(u||'');
if(TU.test(low))s+="\n\nLa personne te tutoie: tutoie-la aussi.";
else if(VOUS.test(low))s+="\n\nLa personne te vouvoie: vouvoie-la aussi.";
return s;
};
const rec=(u,a)=>{try{history.push({role:'user',content:u});history.push({role:'assistant',content:a});saveMem();}catch(e){}};
/* 3. Demande de téléchargement d'un livre */
const BOOK=/\b(livre|livres|roman|romans|ebook|e-book|manuel|manuels)\b/;
const DL=/(t[ée]l[ée]charg|download|\bpdf\b|\bepub\b|\blien\b|\burl\b)/;
const BOOKOK=/(r[ée]sum|fiche de lecture|analyse|personnage|th[èe]me|expliq|qui a [ée]crit|auteur)/;
let bookTitle='';
function bookHtml(txt,low){
const T=isTu(low)?'te':'vous';
const m=String(txt).match(/(?:livre|roman|ebook|manuel)\s+(?:intitul[ée]\s+|qui s'appelle\s+|appel[ée]\s+)?[«"“]?\s*([^«»"”“?!.]{3,80})/i);
bookTitle=m?m[1].replace(/\s+(en pdf|en epub|au format.*|gratuit.*|svp.*|stp.*|s'il.*)$/i,'').trim():'';
const t="Je ne peux pas donner de lien de téléchargement pour un livre protégé par le droit d'auteur. Les sites qui le proposent gratuitement sont souvent illégaux, et parfois dangereux pour le téléphone (virus, publicités piégées).\n\nVoici des moyens légaux de le lire :\n- l'acheter en version papier ou numérique (librairies, Kindle, Kobo, Google Play Livres) ;\n- l'emprunter dans une bibliothèque, à l'école, à l'université ou dans une médiathèque ;\n- s'il est tombé dans le domaine public, le chercher sur des sites légaux comme Wikisource, Gallica ou Project Gutenberg.\n\nEn revanche, je peux "+T+" aider autour du livre : un résumé, une fiche de lecture, les personnages et les thèmes, une analyse ou des questions de révision. 😊";
rec(txt,t);
return md(t)+'<div class="acts"><button class="actbtn sel" onclick="bookGo(1)">Fiche de lecture</button><button class="actbtn" onclick="bookGo(2)">Résumé</button></div>';
}
window.bookGo=function(k){
if(busy)return;
const t=bookTitle;
if(!t){input.value=(k===1?'Fais-moi une fiche de lecture du livre : ':'Résume le livre : ');updateSendBtn();input.focus();return;}
input.value=k===1?'Fais-moi une fiche de lecture du livre « '+t+' » (auteur, genre, résumé, personnages, thèmes).':'Résume le livre « '+t+' ».';
updateSendBtn();sendBtn.click();
};
/* 4. Météo réelle (Open-Meteo, sans clé) */
const WX=/(m[ée]t[ée]o|quel temps (fait|va)|temps qu'il (fait|va)|il va (pleuvoir|faire (chaud|froid|beau))|va-t-il pleuvoir|pleut-il|fait[- ]il (chaud|froid|beau)|temp[ée]rature (à|a|au|de|actuelle|dehors)|weather)/;
const CITY={'brazzaville':['Brazzaville',-4.2634,15.2429],'pointe-noire':['Pointe-Noire',-4.7692,11.8664],'kinshasa':['Kinshasa',-4.4419,15.2663],'dolisie':['Dolisie',-4.1983,12.6666]};
const WMO={0:'ciel dégagé',1:'plutôt dégagé',2:'partiellement nuageux',3:'ciel couvert',45:'brouillard',48:'brouillard givrant',51:'bruine légère',53:'bruine',55:'bruine forte',56:'bruine verglaçante',57:'bruine verglaçante',61:'pluie faible',63:'pluie modérée',65:'pluie forte',66:'pluie verglaçante',67:'pluie verglaçante',71:'faible neige',73:'neige',75:'forte neige',77:'grains de neige',80:'averses faibles',81:'averses',82:'fortes averses',85:'averses de neige',86:'fortes averses de neige',95:'orage',96:'orage avec grêle',99:'orage avec forte grêle'};
const wmo=c=>WMO[c]||'conditions variables';
const CAP='A-ZÀ-ÖØ-Þ',WORD='['+CAP+'][A-Za-zÀ-ÿ\'’-]*';
const CITY_RE1=new RegExp('(?:^|\\s)(?:à|a|au|en|dans|pour|de|sur)\\s+(?:la ville de\\s+|l\'|le\\s+|la\\s+)?('+WORD+'(?:[ -]'+WORD+'){0,2})');
const CITY_RE2=new RegExp('[Mm][ée]t[ée]o\\s+(?:de\\s+|d\'|à\\s+|a\\s+|au\\s+)?('+WORD+'(?:[ -]'+WORD+'){0,2})');
function cityOf(txt){
const m=String(txt).match(CITY_RE1)||String(txt).match(CITY_RE2);
const n=m?m[1].trim():'';
return /^(aujourd|demain|hier|ce|cette|maintenant|svp|stp|ok|oui|non)/i.test(n)?'':n;
}
async function fetchJ(url,ms){
const ctl=new AbortController();const to=setTimeout(()=>ctl.abort(),ms||12000);
try{const r=await fetch(url,{signal:ctl.signal});clearTimeout(to);return await r.json();}
catch(e){clearTimeout(to);throw e;}
}
async function weather(txt,low){
let name=cityOf(txt),lat,lng;
if(!name){
if(/\b(ici|chez moi|ma position|o[uù] je suis)\b/.test(low)&&userLat!=null){name='votre position';lat=userLat;lng=userLng;}
else{name='Brazzaville';}
}
if(lat===undefined){
const key=name.toLowerCase().replace(/\s+/g,'-');
const c=CITY[key];
if(c){name=c[0];lat=c[1];lng=c[2];}
else{
typing.style.display='block';typing.textContent='Recherche du lieu...';
const g=await fetchJ('https://geocoding-api.open-meteo.com/v1/search?name='+encodeURIComponent(name)+'&count=1&language=fr&format=json');
const r0=g&&g.results&&g.results[0];
if(!r0){typing.style.display='none';return '<div class="md"><p>Je n\'ai pas trouvé le lieu « '+esc(name)+' ». Essayez avec le nom de la ville.</p></div>';}
name=r0.name+(r0.country?' ('+r0.country+')':'');lat=r0.latitude;lng=r0.longitude;
}
}
typing.style.display='block';typing.textContent='Météo en cours...';
const j=await fetchJ('https://api.open-meteo.com/v1/forecast?latitude='+lat+'&longitude='+lng+'&current=temperature_2m,apparent_temperature,relative_humidity_2m,precipitation,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto&forecast_days=3');
typing.style.display='none';
const c=j&&j.current,d=j&&j.daily;
if(!c||c.temperature_2m==null)return null;
const r=x=>Math.round(x);
let h='<div class="md"><p><b>Météo à '+esc(name)+'</b></p><p>Maintenant : <b>'+r(c.temperature_2m)+' °C</b>, '+wmo(c.weather_code)+(c.apparent_temperature!=null?' (ressenti '+r(c.apparent_temperature)+' °C)':'')+'.'+(c.relative_humidity_2m!=null?' Humidité '+r(c.relative_humidity_2m)+' %.':'')+(c.wind_speed_10m!=null?' Vent '+r(c.wind_speed_10m)+' km/h.':'')+'</p>';
if(d&&Array.isArray(d.time)){
const L=["Aujourd'hui",'Demain','Après-demain'];
h+='<p>'+d.time.slice(0,3).map((t,i)=>L[i]+' : '+r(d.temperature_2m_min[i])+' à '+r(d.temperature_2m_max[i])+' °C, '+wmo(d.weather_code[i])+(d.precipitation_probability_max&&d.precipitation_probability_max[i]!=null?', risque de pluie '+r(d.precipitation_probability_max[i])+' %':'')+'.').join('<br>')+'</p>';
}
h+='</div><small style="color:#9b9b96">Données : Open-Meteo.com. Prévisions indicatives.</small>';
rec(txt,htmlToText(h));
return h;
}
/* 5. Branchement */
const _cb=window.callBrain;
window.callBrain=async function(txt){
const low=norm(txt);
if(!/^User demande direction/.test(txt)){
if(BOOK.test(low)&&DL.test(low)&&!BOOKOK.test(low))return bookHtml(txt,low);
if(WX.test(low)){try{const w=await weather(txt,low);if(w)return w;}catch(e){typing.style.display='none';}}
}
webFail=null;
const r=await _cb(txt);
if(webFail&&!isErr(r)){
const d=webFail;webFail=null;
return r+'<small style="color:#888">La recherche sur internet n\'a pas répondu (détail : '+esc(d).slice(0,140)+'). Réponse donnée sans internet.</small>';
}
return r;
};
})();
