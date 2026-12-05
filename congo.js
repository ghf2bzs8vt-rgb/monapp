(function(){
if(typeof addMsg!=='function'||typeof md!=='function'||typeof buildSystem!=='function'||typeof showWelcome!=='function'||typeof menuDo!=='function'||typeof esc!=='function'||typeof norm!=='function'||typeof S!=='function'){console.error('congo.js: index.html incompatible');return;}
IC.compass=S('<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>');
const SECS=[
{id:'id',t:"Fiche d'identité",kw:/(drapeau|hymne|devise|monnaie|\bcapitale\b|indicatif|fuseau|superficie|habitants|population|nom officiel|r[ée]publique du congo|symboles?|constitution|parlement|s[ée]nat|assembl[ée]e nationale|\bfcfa\b|\bxaf\b|cemac|gouvernement|congo-brazzaville|\bcongo\b)/g,x:`**République du Congo**, souvent appelée **Congo-Brazzaville** pour la distinguer de la République démocratique du Congo (RDC), dont la capitale est Kinshasa.
- Capitale : **Brazzaville**. Capitale économique : **Pointe-Noire**. Troisième ville : Dolisie.
- Superficie : environ 342 000 km². Population : environ 6 millions d'habitants (estimation 2024 : 6,1 millions).
- Langue officielle : le **français**. Langues nationales (Constitution de 2015) : le **lingala** et le **kituba**.
- Monnaie : franc CFA d'Afrique centrale (**XAF**), émis par la BEAC, lié à l'euro : 655,957 XAF = 1 euro.
- Indépendance : **15 août 1960** (fête nationale). Proclamation de la République : 28 novembre 1958.
- Devise : « Unité, Travail, Progrès ». Hymne : « La Congolaise ». Drapeau : trois bandes diagonales (vert, jaune, rouge).
- Régime : république à régime présidentiel. Parlement : Assemblée nationale et Sénat. Denis Sassou Nguesso dirige le pays depuis 1997 (il avait déjà été président de 1979 à 1992).
- Fuseau horaire : UTC+1. Indicatif téléphonique : +242. Domaine internet : .cg.
- Le pays est membre de l'Union africaine, de la CEMAC (zone économique et monétaire d'Afrique centrale) et de l'Organisation internationale de la Francophonie.`},
{id:'geo',t:'Géographie, climat et nature',kw:/(g[ée]ograph|climat|saisons?|pluies?|temp[ée]rature|fleuves?|oubangui|\bsangha\b|mayombe|nabemba|for[êe]ts?|\bparcs?\b|odzala|nouabal|conkouati|gorilles?|[ée]l[ée]phants?|fronti[èe]res?|voisins?|relief|montagnes?|[ée]quateur|oc[ée]an|faune|nature|loufoulakari|diosso|pool malebo|stanley)/g,x:`- Pays d'Afrique centrale **traversé par l'équateur**. Frontières : Gabon (ouest), Cameroun (nord-ouest), République centrafricaine (nord), RDC (est et sud-est, en grande partie le long du **fleuve Congo** et de l'Oubangui), Angola (enclave de Cabinda, au sud-ouest). Côte atlantique : environ 170 km.
- Relief : plaine côtière du Kouilou, **massif du Mayombe** (forêt), vallée du Niari, **plateaux Batéké**, grande cuvette marécageuse au nord (Likouala). Point culminant : **mont Nabemba**, environ 1 020 m (nord-ouest, près de la frontière gabonaise).
- Fleuves : le **fleuve Congo** (deuxième plus long d'Afrique après le Nil), l'**Oubangui**, la **Sangha**, l'Alima, la Likouala-Mossaka, le Kouilou-Niari. Brazzaville et Kinshasa se font face de part et d'autre du Pool Malebo (ancien Stanley Pool), parmi les capitales les plus proches du monde.
- Climat : chaud et humide toute l'année. Au sud, la saison sèche (plus fraîche) dure environ de juin à septembre; le reste de l'année est plus humide. Le nord, équatorial, reçoit des pluies presque toute l'année.
- Nature : une grande partie du pays est couverte de forêt (bassin du Congo). Parcs et réserves : **Odzala-Kokoua**, **Nouabalé-Ndoki** (fait partie du site « Sangha Trinational », patrimoine mondial de l'UNESCO), **Conkouati-Douli** (côte), réserve de **Lac Télé**. Animaux emblématiques : gorille des plaines de l'ouest, éléphant de forêt, chimpanzé.
- Sites naturels : chutes de Loufoulakari (Pool), gorges de Diosso et Côte sauvage (près de Pointe-Noire).`},
{id:'adm',t:'Départements et villes',kw:/(d[ée]partements?|chefs?-lieux?|chef lieu|arrondissements?|districts?|\bvilles?\b|dolisie|owando|ouesso|impfondo|kinkala|madingou|djambala|sibiti|\bewo\b|\bloango\b|hinda|odziba|mossaka|gamboma|nkayi|\boyo\b|mossendjo|quartiers?|mak[ée]l[ée]k[ée]l[ée]|bacongo|moungali|ouenz[ée]|talanga|mfilou|madibou|djiri|lumumba|mvou|ti[ée]-ti[ée]|loandjili|mongo-mpoukou|ngoyo|administrati)/g,x:`Depuis le **3 juillet 2024**, le pays compte **15 départements** (12 auparavant, depuis 2002 ; trois ont été créés en 2024). Centres administratifs :
- Bouenza : Madingou
- Brazzaville (capitale, 9 arrondissements)
- Congo-Oubangui : Mossaka (créé en 2024)
- Cuvette : Owando
- Cuvette-Ouest : Ewo
- Djoué-Léfini : Odziba (créé en 2024)
- Kouilou : Loango (Hinda dans d'anciennes sources ; à vérifier)
- Likouala : Impfondo
- Lékoumou : Sibiti
- Niari : Dolisie
- Nkeni-Alima : Gamboma (créé en 2024)
- Plateaux : Djambala
- Pointe-Noire (6 arrondissements)
- Pool : Kinkala
- Sangha : Ouesso

**Arrondissements de Brazzaville** : 1 Makélékélé, 2 Bacongo, 3 Poto-Poto, 4 Moungali, 5 Ouenzé, 6 Talangaï, 7 Mfilou, 8 Madibou, 9 Djiri.

**Arrondissements de Pointe-Noire** : 1 Lumumba, 2 Mvou-Mvou, 3 Tié-Tié, 4 Loandjili, 5 Mongo-Mpoukou, 6 Ngoyo.

Autres villes : Nkayi (Bouenza), Oyo, Mossendjo (Niari). L'organisation administrative peut encore évoluer : à vérifier en cas de doute.`},
{id:'his',t:'Histoire : les grandes dates',kw:/(histoire|colonis|ind[ée]pendance|youlou|ngouabi|massamba|yhombi|sassou|lissouba|guerre|conf[ée]rence|trois glorieuses|\bbrazza\b|makoko|savorgnan|\baef\b|afrique-[ée]quatoriale|moyen-congo|royaumes?|\bkongo\b|chemin de fer|\bcfco\b|\b1960\b|\b1958\b|\b1880\b|\b1997\b|\b1991\b|\b1992\b|\b2012\b|mpila|pr[ée]sidents?|en quelle ann[ée]e)/g,x:`- **Avant la colonisation** : royaumes Kongo (sud), **Loango** (côte, Vili) et **Tio/Téké** (plateaux ; le roi porte le titre de Makoko). Le commerce se fait par le fleuve et la côte ; la traite atlantique frappe la région.
- **1880** : Pierre Savorgnan de Brazza (né à Rome en 1852, mort à Dakar en 1905, officier de marine français) signe, le 10 septembre, un traité avec le Makoko Iloo Ier ; la France le ratifie en 1882. Brazzaville naît d'un poste fondé dans les années 1880.
- **1891, 1903, 1910** : Congo français, puis colonie du **Moyen-Congo** (1903), intégrée à l'**Afrique-Équatoriale française (AEF)** (1910), dont Brazzaville est la capitale fédérale.
- **1921-1934** : construction du **chemin de fer Congo-Océan** (Brazzaville-Pointe-Noire, environ 510 km), au prix de très nombreuses vies de travailleurs forcés.
- **1940** : Brazzaville se rallie à la France libre du général de Gaulle et devient sa capitale. **Conférence de Brazzaville** en 1944.
- **28 novembre 1958** : proclamation de la République du Congo, à Pointe-Noire, au sein de la Communauté française. **15 août 1960** : indépendance.
- **Présidents successifs** : Fulbert Youlou (1960-1963), Alphonse Massamba-Débat (1963-1968), Marien Ngouabi (1968-1977), Joachim Yhombi-Opango (1977-1979), Denis Sassou Nguesso (1979-1992), Pascal Lissouba (1992-1997), Denis Sassou Nguesso (depuis 1997).
- **13-15 août 1963** : les « Trois Glorieuses » renversent Youlou. **Fin 1969** : proclamation de la République populaire du Congo et du Parti congolais du travail (PCT). **18 mars 1977** : assassinat de Marien Ngouabi.
- **1991** : Conférence nationale souveraine (clôturée le 10 juin 1991), fin du parti unique. **1992** : premières élections pluralistes.
- **1993-1999** : périodes de violences, dont la guerre civile de 1997 (Sassou Nguesso reprend le pouvoir en octobre 1997).
- **2002** : nouvelle constitution. **2015** : nouvelle constitution adoptée par référendum. **2016-2017** : violences dans le Pool, puis cessez-le-feu en 2017.
- **2012** : explosions d'un dépôt de munitions à Mpila (Brazzaville), le 4 mars. **2015** : Jeux africains à Brazzaville.
- Sujets politiques et actualité récente : rester factuel et neutre ; pour les événements récents, utiliser la recherche sur internet.`},
{id:'bzv',t:'Brazzaville',kw:/(brazzaville|basilique|m[ée]morial|nabemba|corniche|poto-poto|march[ée] total|palais des congr[èe]s|kint[ée]l[ée]|maya-maya|mfoa|ntamo|universit[ée] marien|stade)/g,x:`- Capitale politique et administrative, sur la rive nord du Pool Malebo (fleuve Congo), face à Kinshasa. Population : plus de 2 millions d'habitants selon les estimations récentes (recensement de 2007 : environ 1,4 million).
- Histoire : née d'un poste fondé par Brazza dans les années 1880 ; capitale de l'AEF ; capitale de la France libre en 1940.
- Lieux connus : **Basilique Sainte-Anne-du-Congo** (toit vert, inaugurée en 1949), **Mémorial Pierre-Savorgnan-de-Brazza** (inauguré en 2006), **Tour Nabemba** (plus haut immeuble du pays), la **Corniche** sur le fleuve et les rapides du fleuve Congo, **Poto-Poto** (quartier d'artistes ; École de peinture de Poto-Poto, fondée en 1951 par Pierre Lods), **Marché Total** (Bacongo), **Palais des Congrès**, **Stade Alphonse-Massamba-Débat**, **Complexe sportif de Kintélé**.
- Institutions : Université Marien-Ngouabi, CHU de Brazzaville, aéroport international Maya-Maya, port fluvial (liaisons par le fleuve).`},
{id:'pnr',t:'Pointe-Noire',kw:/(pointe-noire|pointe noire|diosso|c[ôo]te sauvage|pointe-indienne|\bport\b|agostinho|\bvili\b|\bloango\b)/g,x:`- Capitale économique, sur l'océan Atlantique. Population : environ 1 million d'habitants ou plus (estimation ; recensement de 2007 : environ 715 000).
- Port en eau profonde (Port autonome de Pointe-Noire) et terminus du **chemin de fer Congo-Océan** ; centre de l'activité pétrolière (production en mer, au large de la côte).
- 6 arrondissements : Lumumba, Mvou-Mvou, Tié-Tié, Loandjili, Mongo-Mpoukou, Ngoyo.
- Sites : la **Côte sauvage**, **Pointe-Indienne**, les **gorges de Diosso**. Aéroport Agostinho-Neto.
- La proclamation de la République, le 28 novembre 1958, a eu lieu à Pointe-Noire. La région est aussi liée à l'ancien royaume de Loango (Vili).`},
{id:'eco',t:'Économie et vie pratique',kw:/([ée]conomie|p[ée]trole|\bbois\b|\bmines?\b|agricultur|exportations?|transports?|route nationale|\bbanques?\b|\bbeac\b|cemac|mobile money|\bmomo\b|airtel|\bmtn\b|\bfcfa\b|\bxaf\b|\bpib\b|dipl[ôo]mes?|\bcepe\b|\bbepc\b|\bbac\b|baccalaur[ée]at|universit[ée]|[ée]coles?|sant[ée]|h[ôo]pital|\bchu\b|urgences?|salaires?|taxes?|chemin de fer|\bcfco\b)/g,x:`- **Pétrole** : principale ressource, l'essentiel des exportations et des recettes de l'État (production en mer, au large de Pointe-Noire). Autres secteurs : bois (forêts du nord), mines, agriculture (manioc, banane plantain, arachide, café, cacao), pêche, commerce, services.
- **Transports** : chemin de fer **CFCO** (Brazzaville-Pointe-Noire), **route nationale 1** (Brazzaville-Pointe-Noire), **route nationale 2** (Brazzaville vers le nord, Owando, Ouesso), le fleuve Congo, le port de Pointe-Noire, les aéroports Maya-Maya (Brazzaville) et Agostinho-Neto (Pointe-Noire).
- **Monnaie et banque** : franc CFA (XAF) de la BEAC, zone **CEMAC** (Cameroun, Centrafrique, Congo, Gabon, Guinée équatoriale, Tchad). 655,957 XAF = 1 euro.
- **Paiement mobile** : **MTN MoMo** et **Airtel Money** sont très utilisés ; les frais et plafonds changent : les vérifier auprès de l'opérateur.
- **Études** : CEPE (primaire), BEPC (collège), **baccalauréat** (lycée) ; université publique : **Université Marien-Ngouabi** (Brazzaville).
- **Santé** : CHU de Brazzaville, Hôpital de base de Makélékélé, hôpital Adolphe-Sicé (Pointe-Noire). En cas d'urgence, se rendre à l'hôpital le plus proche ou appeler un proche ; aucun numéro d'urgence n'est indiqué ici faute de certitude.
- Prix, taux, salaires, taxes et démarches administratives : ne jamais inventer ; vérifier auprès des services officiels.`},
{id:'lan',t:'Langues et peuples',kw:/(langues?|lingala|kituba|monokutuba|kikongo|\blari\b|\bvili\b|t[ée]k[ée]|mbochi|ethni|peuples?|tribus?|mbote|salutations?|dialectes?|bonjour en|merci en)/g,x:`- **Français** : langue officielle (administration, école, médias).
- **Lingala** et **kituba** (monokutuba) : langues nationales (Constitution de 2015). Le kituba, créole à base de kikongo, est parlé surtout dans le sud ; le lingala surtout dans le nord et il est très répandu à Brazzaville.
- Autres langues : kikongo (dont **lari** et **vili**), **téké**, **mbochi**, et de nombreuses langues locales.
- Groupes importants : Kongo (sud), Téké (plateaux, région de Brazzaville), Mbochi (Cuvette, nord) ; peuples autochtones des forêts du nord.
- Quelques mots en lingala : **mbote** (bonjour), **malamu** (bien), **matondi** (merci), **mingi** (beaucoup). À vérifier avec un locuteur.`},
{id:'cul',t:'Culture, cuisine et sport',kw:/(culture|musique|rumba|bantous|\bsape\b|sapeurs?|litt[ée]rature|[ée]crivains?|mabanckou|sony|tchicaya|lopes|dongala|peinture|cuisine|moambe|saka|liboke|maboke|chikwangue|foufou|\bplats?\b|manger|sports?|football|diables rouges|can 1972|religions?|traditions?|danses?|boukaka)/g,x:`- **Musique** : la **rumba congolaise**, partagée avec la RDC, est inscrite au patrimoine culturel immatériel de l'UNESCO (2021). Orchestre : **Les Bantous de la Capitale** (créé en 1959). Artiste : Franklin Boukaka (1940-1972).
- **La SAPE** (Société des ambianceurs et des personnes élégantes) : culture de l'élégance vestimentaire, célèbre à Brazzaville et à Kinshasa.
- **Littérature** : Sony Labou Tansi (1947-1995), Tchicaya U Tam'si (1931-1988), Henri Lopes (1937-2023), Emmanuel Dongala, **Alain Mabanckou** (né à Pointe-Noire, prix Renaudot 2006 pour *Mémoires de porc-épic*).
- **Arts plastiques** : École de peinture de Poto-Poto.
- **Cuisine** : poulet ou poisson à la **moambe** (sauce de noix de palme), **saka-saka** (feuilles de manioc pilées), **liboke** ou maboke (poisson ou viande cuits dans des feuilles), **chikwangue** (pain de manioc), foufou, bananes plantains, poisson braisé, beignets (mikaté), vin de palme (malafu).
- **Sport** : football (équipe nationale : les **Diables rouges**, vainqueurs de la **Coupe d'Afrique des nations 1972**) ; Jeux africains 2015 à Brazzaville.
- **Religions** : le christianisme est majoritaire (catholiques, protestants, églises de réveil) ; kimbanguisme ; religions traditionnelles ; islam minoritaire.`},
{id:'fer',t:'Jours fériés',kw:/(f[ée]ri[ée]s?|f[êe]te nationale|10 juin|15 ao[ûu]t|28 novembre|vacances|cong[ée]s)/g,x:`Jours fériés légaux (liste indicative, à confirmer pour l'année en cours) :
- 1er janvier
- Lundi de Pâques
- 1er mai (fête du Travail)
- Ascension
- Lundi de Pentecôte
- **10 juin** : Journée de la réconciliation nationale (commémoration de la Conférence nationale souveraine de 1991)
- **15 août** : fête nationale (indépendance)
- 1er novembre (Toussaint)
- 25 décembre (Noël)

Le **28 novembre** (Journée de la République, proclamation de la République en 1958) est célébré, mais son statut de jour chômé est discuté : à vérifier. Les dates de Pâques, de l'Ascension et de la Pentecôte changent chaque année.`},
{id:'per',t:'Personnalités',kw:/(personnalit[ée]s?|c[ée]l[èe]bres?|chefs? de l'[ée]tat|pr[ée]sidents?|qui est|qui [ée]tait)/g,x:`- Explorateur : Pierre Savorgnan de Brazza (1852-1905).
- Présidents : Fulbert Youlou, Alphonse Massamba-Débat, Marien Ngouabi, Joachim Yhombi-Opango, Pascal Lissouba, Denis Sassou Nguesso.
- Écrivains : Sony Labou Tansi, Tchicaya U Tam'si, Henri Lopes, Emmanuel Dongala, Alain Mabanckou.
- Musique : Franklin Boukaka, Les Bantous de la Capitale.
- Pour les responsables actuels (gouvernement, ministres), utiliser la recherche sur internet : ils changent.`},
{id:'src',t:'Sources officielles et limites',kw:null,x:`Ce guide est un résumé général rédigé pour l'application. Il peut contenir des erreurs ou être dépassé. Pour une information officielle ou récente (gouvernement, lois, élections, chiffres, démarches), consulter : [Gouvernement](https://gouvernement.cg), [Institut national de la statistique](https://ins-congo.cg), [Secrétariat général du gouvernement et Journal officiel](https://www.sgg.cg).`}
];
/* ---------- IA : rubriques utiles selon la question ---------- */
function pickSecs(u){
const low=norm(u||'');
const sc=SECS.filter(s=>s.kw).map(s=>({s:s,n:(low.match(s.kw)||[]).length})).filter(o=>o.n>0).sort((a,b)=>b.n-a.n).slice(0,3);
if(!sc.length&&/(congo|brazza|pointe-noire|kinshasa|congolais)/.test(low))sc.push({s:SECS[0],n:1});
return sc.map(o=>o.s);
}
const HEAD="BASE DE CONNAISSANCES SUR LE CONGO-BRAZZAVILLE (source prioritaire: elle prime sur ta mémoire). Si l'information demandée n'y figure pas, dis que tu n'es pas certain et propose la recherche sur internet (icône de loupe sous la réponse). Reste factuel et neutre sur les sujets politiques. N'invente jamais de chiffres, de noms de responsables, de prix, de numéros de téléphone ni de dates. Si la question concerne la RDC (Kinshasa), distingue-la clairement du Congo-Brazzaville.";
const _bs=window.buildSystem;
window.buildSystem=function(u){
let s=_bs(u);
const ps=pickSecs(u);
if(ps.length){
let t='';
ps.forEach(p=>{if((t+p.x).length<5200)t+='\n\n## '+p.t+'\n'+p.x;});
s+='\n\n'+HEAD+t;
}
return s;
};
/* ---------- GUIDE ---------- */
window.showCongo=function(){
addMsg('<b>Guide du Congo</b><br>Un guide sur la République du Congo (Congo-Brazzaville) pour apprendre, réviser ou préparer un déplacement.<div class="acts">'+SECS.map(s=>'<button class="actbtn" onclick="congoOpen(\''+s.id+'\')">'+esc(s.t)+'</button>').join('')+'</div><div class="acts"><button class="actbtn sel" onclick="congoAsk()">Poser une question sur le Congo</button><button class="actbtn sel" onclick="congoQuiz()">Quiz sur le Congo</button></div><small style="color:#9b9b96">Informations générales, à confirmer auprès des sources officielles pour un usage important.</small>','bot');
};
window.congoOpen=function(id){
const s=SECS.find(x=>x.id===id);if(!s)return;
addMsg('<b>'+esc(s.t)+'</b><br><br>'+md(s.x)+'<div class="acts"><button class="actbtn sel" onclick="showCongo()">Guide du Congo</button><button class="actbtn" onclick="congoQuiz()">Quiz sur le Congo</button></div>','bot',true);
};
window.congoAsk=function(){input.value='Au Congo-Brazzaville, ';updateSendBtn();input.focus();};
/* ---------- QUIZ SUR LE CONGO ---------- */
const CQ=[
["Quelle est la capitale économique du Congo-Brazzaville ?","Pointe-Noire",["Dolisie","Ouesso","Owando"],"Pointe-Noire est sur l'océan Atlantique, avec le grand port du pays."],
["Quelle ville est la troisième du pays par sa taille ?","Dolisie",["Owando","Impfondo","Madingou"],"Dolisie est le chef-lieu du Niari."],
["En quelle année le Congo est-il devenu indépendant ?","1960",["1958","1963","1968"],"L'indépendance date du 15 août 1960. La République avait été proclamée le 28 novembre 1958."],
["Combien d'arrondissements compte Brazzaville ?","9",["5","7","12"],"De Makélékélé (1) à Djiri (9)."],
["Combien d'arrondissements compte Pointe-Noire ?","6",["3","9","12"],"De Lumumba (1) à Ngoyo (6)."],
["Combien de départements compte le pays depuis juillet 2024 ?","15",["10","12","18"],"Il y en avait 12 ; trois ont été créés en 2024."],
["Quel est le chef-lieu du département du Niari ?","Dolisie",["Madingou","Sibiti","Kinkala"],""],
["Quel est le chef-lieu du département du Pool ?","Kinkala",["Djambala","Ewo","Impfondo"],""],
["Quel est le chef-lieu du département de la Sangha ?","Ouesso",["Owando","Sibiti","Madingou"],""],
["Quel est le point culminant du Congo-Brazzaville ?","Le mont Nabemba",["Le mont Cameroun","Le Kilimandjaro","Le mont Kenya"],"Il culmine à environ 1 020 m, au nord-ouest."],
["Qui fut le premier président du Congo après l'indépendance ?","Fulbert Youlou",["Marien Ngouabi","Pascal Lissouba","Denis Sassou Nguesso"],""],
["En quelle année ont eu lieu les « Trois Glorieuses » ?","1963",["1960","1968","1977"],"Du 13 au 15 août 1963, elles ont renversé Fulbert Youlou."],
["Que commémore la journée du 10 juin ?","La fin de la Conférence nationale souveraine (1991)",["L'indépendance du pays","La proclamation de la République","L'arrivée de Brazza"],"C'est la Journée de la réconciliation nationale."],
["Quelles villes le chemin de fer Congo-Océan relie-t-il ?","Brazzaville et Pointe-Noire",["Brazzaville et Ouesso","Dolisie et Impfondo","Pointe-Noire et Kinshasa"],"Il a été construit entre 1921 et 1934."],
["Quelle monnaie est utilisée au Congo-Brazzaville ?","Le franc CFA (XAF)",["Le franc congolais","Le naira","Le cédi"],"Le franc congolais est la monnaie de la RDC."],
["Combien de francs CFA pour 1 euro (taux fixe) ?","655,957",["500","600","700"],""],
["Quelles sont les langues nationales ?","Le lingala et le kituba",["Le swahili et le wolof","Le haoussa et le zoulou","Le kikongo et l'anglais"],"Le français est la langue officielle."],
["Quelle équipe a remporté la Coupe d'Afrique des nations 1972 ?","Le Congo-Brazzaville",["Le Cameroun","Le Ghana","Le Maroc"],"Les Diables rouges ont battu le Mali en finale."],
["Quel écrivain né à Pointe-Noire a reçu le prix Renaudot en 2006 ?","Alain Mabanckou",["Sony Labou Tansi","Henri Lopes","Tchicaya U Tam'si"],"Pour Mémoires de porc-épic."],
["Quel monument de Brazzaville est connu pour son toit vert ?","La basilique Sainte-Anne-du-Congo",["Le Palais des Congrès","Le Mémorial de Brazza","La Tour Nabemba"],"Elle a été inaugurée en 1949."],
["Le saka-saka est préparé avec...","Des feuilles de manioc pilées",["Du poisson fumé uniquement","Des arachides grillées","Des haricots rouges"],""],
["En quelle année la rumba congolaise a-t-elle été inscrite au patrimoine de l'UNESCO ?","2021",["2008","2012","2017"],"Elle est partagée avec la RDC."],
["Avec qui Brazza signe-t-il un traité en 1880 ?","Le Makoko, roi des Téké",["Le roi du Loango","Le roi du Kongo","Le sultan de Zanzibar"],""],
["En face de quelle capitale se trouve Brazzaville ?","Kinshasa",["Luanda","Libreville","Bangui"],"Le fleuve Congo les sépare."],
["Quel est l'hymne national du Congo-Brazzaville ?","La Congolaise",["La Marseillaise","La Brabançonne","Debout Congolais"],"« Debout Congolais » est l'hymne de la RDC."],
["Quelle est la devise du Congo-Brazzaville ?","Unité, Travail, Progrès",["Justice, Paix, Travail","Union, Discipline, Travail","Liberté, Égalité, Fraternité"],"« Justice, Paix, Travail » est la devise de la RDC."]
];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));const t=a[i];a[i]=a[j];a[j]=t;}return a;};
let cq=null,cqid=0,cseen=[],cqs={p:0,best:0};
try{const s=JSON.parse(localStorage.getItem('brazza_cq_v1')||'null');if(s&&typeof s==='object')cqs=Object.assign(cqs,s);}catch(e){}
window.congoQuiz=function(){
let pool=CQ.map((_,i)=>i).filter(i=>cseen.indexOf(i)<0);
if(pool.length<5){cseen=[];pool=CQ.map((_,i)=>i);}
const pk=shuffle(pool).slice(0,5);cseen=cseen.concat(pk);
cq={id:++cqid,i:0,s:0,items:pk.map(i=>{const x=CQ[i];const o=shuffle([x[1]].concat(x[2]));return {q:x[0],o:o,a:o.indexOf(x[1]),e:x[3]||''};})};
addMsg('<b>Quiz sur le Congo</b><br>5 questions sur l\'histoire, la géographie, la culture et la vie pratique.'+(cqs.p?'<br><small style="color:#9b9b96">Meilleur score : '+cqs.best+' sur 5 · '+cqs.p+' partie'+(cqs.p>1?'s':'')+'</small>':''),'bot');
cqAsk();
};
function cqAsk(){
const it=cq.items[cq.i];
addMsg('<b>Question '+(cq.i+1)+' sur '+cq.items.length+'</b><br>'+esc(it.q)+'<div class="qwrap">'+it.o.map((o,k)=>'<button class="actbtn qopt" onclick="cqPick('+cq.id+',this,'+k+')">'+'ABCD'[k]+') '+esc(o)+'</button>').join('')+'</div>','bot');
}
window.cqPick=function(id,btn,k){
if(!cq||cq.id!==id)return;
const wrap=btn.parentElement;if(wrap.dataset.done)return;wrap.dataset.done='1';
const it=cq.items[cq.i],good=(k===it.a);
if(good)cq.s++;
Array.prototype.forEach.call(wrap.children,(b,j)=>{if(j===it.a)b.classList.add('good');else if(j===k)b.classList.add('bad');});
const last=cq.i>=cq.items.length-1;
const fb=document.createElement('div');fb.style.whiteSpace='normal';fb.style.marginTop='10px';
fb.innerHTML=(good?'✅ Bravo !':'❌ Bonne réponse : '+'ABCD'[it.a]+') '+esc(it.o[it.a]))+(it.e?'<br>'+esc(it.e):'')+'<div class="acts"><button class="actbtn" onclick="cqNext('+id+',this)">'+(last?'Voir mon score':'Question suivante')+'</button></div>';
wrap.parentElement.appendChild(fb);
chat.scrollTop=chat.scrollHeight;
};
window.cqNext=function(id,btn){
if(!cq||cq.id!==id||btn.dataset.used)return;
btn.dataset.used='1';
cq.i++;
if(cq.i<cq.items.length){cqAsk();return;}
const n=cq.items.length,s=cq.s;
cqs.p++;cqs.best=Math.max(cqs.best,s);
try{localStorage.setItem('brazza_cq_v1',JSON.stringify(cqs));}catch(e){}
cq=null;
addMsg('<b>Partie terminée</b><br>Ton score : <b>'+s+' sur '+n+'</b>. '+(s===n?'Parfait !':(s>=3?'Bien joué !':'Continue, tu progresses !'))+'<br><small style="color:#9b9b96">Meilleur score : '+cqs.best+' sur 5</small><div class="acts"><button class="actbtn sel" onclick="congoQuiz()">Nouvelle partie</button><button class="actbtn" onclick="showCongo()">Guide du Congo</button></div>','bot');
};
/* ---------- COMMANDES, MENU, SUGGESTIONS ---------- */
const _h=window.handle;
window.handle=async function(txt){
const low=norm(txt);
if(/^\s*(congo|guide du congo|le congo|guide congo)\s*[.!?]*\s*$/.test(low)){showCongo();return;}
if(/^\s*(quiz (sur )?le congo|quiz congo)\s*[.!?]*\s*$/.test(low)){congoQuiz();return;}
return _h(txt);
};
const _uc=window.useChip;
window.useChip=function(i){
const c=CHIPS[i];
if(c&&c.a==='congo'){showCongo();return;}
_uc(i);
};
(function init(){
const menu=document.getElementById('menu');
if(menu){
const ref=Array.from(menu.querySelectorAll('button')).find(x=>/showLab/.test(x.getAttribute('onclick')||''));
const b=document.createElement('button');
b.innerHTML='<span>'+IC.compass+'</span>Guide du Congo';
b.onclick=()=>menuDo(window.showCongo);
if(ref)menu.insertBefore(b,ref);else menu.appendChild(b);
}
if(!CHIPS.some(c=>c.a==='congo'))CHIPS.splice(1,0,{l:'Guide du Congo',a:'congo'});
const w=document.getElementById('welcome');
if(w){w.remove();showWelcome();}
})();
})();
