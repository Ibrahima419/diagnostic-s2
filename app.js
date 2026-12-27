{
const $=s=>document.querySelector(s),app=$('#app'),toastEl=$('#toast'),pill=$('#pill');
const MA={M:'Maths',P:'Physique',C:'Chimie',X:'Physique-Chimie'},NV={2:'Seconde S',1:'Première S2 · semestre 1',3:'Première S2 · semestre 2',4:'Terminale S2 · semestre 1',5:'Terminale S2 · semestre 2'};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* T() : **gras**, [[vecteur]], ^{exposant}, _{indice}, {{num//dén}} */
const T=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\[\[(.+?)\]\]/g,'<span class="v">$1</span>').replace(/\^\{([^{}]*)\}/g,'<sup>$1</sup>').replace(/_\{([^{}]*)\}/g,'<sub>$1</sub>').replace(/\{\{(.+?)\/\/(.+?)\}\}/g,'<span class="f"><span>$1</span><span>$2</span></span>');
const plain=s=>String(s??'').replace(/\*\*/g,'').replace(/\[\[(.+?)\]\]/g,'$1').replace(/[\^_]\{([^{}]*)\}/g,'$1').replace(/\{\{(.+?)\/\/(.+?)\}\}/g,'$1/$2');
const fold=s=>plain(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const nf=x=>(Math.round(x*10)/10).toLocaleString('fr-FR');
const pl=(n,a,b=a+'s')=>n+' '+(n>1?b:a);
const jour=x=>new Date(x).toLocaleDateString('fr-FR',{day:'numeric',month:'long'});

const by=Object.fromEntries(CH.map(c=>[c.id,c]));
const TS=['M2','M1','M3','M4','M5','P2','P1','P3','P4','P5','C2','C1','C3','C4','C5'].map(id=>({id,m:id[0],n:+id[1],ch:CH.filter(c=>c.m==id[0]&&c.n==id[1])})).filter(t=>t.ch.length);
TS.forEach(t=>t.q=[...Array(Math.max(0,...t.ch.map(c=>c.q.length))).keys()].flatMap(i=>t.ch.filter(c=>c.q[i]).map(c=>({id:c.id+i,c,d:c.q[i]}))));
const nom=t=>MA[t.m]+' · '+NV[t.n];
const NIV=r=>{const c=fold(r?.classe||'');return/term|tle/.test(c)?[1,3,4,5]:/prem|1re|1ere|second|2nde/.test(c)?[2,1,3]:[2,1,3,4,5]};
const VUE=r=>r?NIV(r):ok?[2,1,3,4,5]:NIV(me()),TSV=r=>TS.filter(t=>VUE(r).includes(t.n)),CHV=r=>CH.filter(c=>VUE(r).includes(c.n)),SUV=r=>SU.filter(u=>VUE(r).includes(u.n));
const lab=u=>(u.k?'Composition · ':'')+nom(u);
const dur=u=>parseFloat(u.d)||2;
const chapsSujet=u=>[...new Set(u.ex.flatMap(e=>e.q.map(q=>q.c)))].map(id=>by[id]);
const ordre=id=>{let h=7;for(const c of id)h=(h*31+c.charCodeAt(0))>>>0;const a=[1,2,3,4];for(let i=3;i>0;i--){h=(h*1103515245+12345)>>>0;const j=(h>>>16)%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};

const KEY='diag-s2-v1',PK='diag-s2-code';
const vide=(nom='')=>({nom,classe:'',env:0,qcm:{},done:{},txt:{},gt:{},gs:{},hist:[],dev:{},tr:{}});
const obj=x=>x&&typeof x=='object'&&!Array.isArray(x)?x:{};
const norm=r=>{r=obj(r);return{nom:String(r.nom??'').slice(0,40),classe:String(r.classe??'').slice(0,20),env:+r.env||0,att:r.att?1:0,err:String(r.err??'').slice(0,20),qcm:obj(r.qcm),done:obj(r.done),txt:obj(r.txt),gt:obj(r.gt),gs:obj(r.gs),hist:Array.isArray(r.hist)?r.hist.filter(h=>h&&typeof h=='object'):[],dev:obj(r.dev),tr:Object.fromEntries(Object.entries(obj(r.tr)).filter(([k,v])=>isFinite(+v)&&+v>0))}};
let B={el:[vide()],cur:0,nb:3,cc:''},pos={},sec='bilan',fq='tous',fc='tous',cq='',arm=null,armT,ok=false;
const me=()=>B.el[B.cur]??(distant?B.el[0]??vide():(B.el[B.cur=0]??=vide()));
const API=String(window.DIAG_API||'').trim();
const DK=(()=>{try{let k=localStorage.getItem('diag-s2-appareil');if(!/^[0-9a-f]{32}$/.test(k||'')){k=[...crypto.getRandomValues(new Uint8Array(16))].map(b=>b.toString(16).padStart(2,'0')).join('');localStorage.setItem('diag-s2-appareil',k)}return k}catch{return''}})();
const CLASSES=(Array.isArray(window.DIAG_CLASSES)&&window.DIAG_CLASSES.length?window.DIAG_CLASSES:['Seconde','Première','Terminale']).map(c=>String(c).trim()).filter(Boolean);
let CORR=null,JET=null,distant=false,local=null,tSync;const sale=new Set;
const AT=c=>CORR?.at?.[c.id]||[],RC=k=>CORR?.r?.[k]??'';
const save=()=>{if(distant){sale.add(B.cur);clearTimeout(tSync);tSync=setTimeout(synchro,1200);return}
 try{localStorage.setItem(KEY,JSON.stringify({v:2,el:B.el,cur:B.cur,nb:B.nb,cc:B.cc,me:me()}))}catch{}};
function charger(){let s;try{s=JSON.parse(localStorage.getItem(KEY))}catch{}if(!s)return;
 let el;if(Array.isArray(s.el))el=s.el;else{let m=s.me;if(s.cur&&s.el?.[s.cur]&&!Object.keys(m?.qcm||{}).length)m=s.el[s.cur];el=[m]}
 el=el.filter(Boolean).map(norm);if(!el.length)el=[vide()];
 B={el,cur:Math.min(Math.max(0,+s.cur||0),el.length-1),nb:+s.nb||3,cc:String(s.cc||'').slice(0,30)}}
const coherentR=r=>TS.forEach(t=>{if(t.q.some(q=>!(q.id in r.qcm)))delete r.done[t.id]});
const coherent=()=>B.el.forEach(coherentR);
const hashc=s=>{let h=2166136261;for(const c of 'ds2:'+s)h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;return h.toString(36)};
const getCode=()=>{try{return localStorage.getItem(PK)}catch{return null}};
const setCode=v=>{try{v?localStorage.setItem(PK,v):localStorage.removeItem(PK)}catch{}};
const setOk=v=>{ok=v;try{v?sessionStorage.setItem(PK,'1'):sessionStorage.removeItem(PK)}catch{}};
try{ok=!API&&sessionStorage.getItem(PK)==='1'}catch{}

const b64=s=>{let t='';for(const x of new TextEncoder().encode(s))t+=String.fromCharCode(x);return btoa(t)};
const unb64=s=>new TextDecoder().decode(Uint8Array.from(atob(s),c=>c.charCodeAt(0)));
const codeDe=r=>'DS2:'+b64(JSON.stringify({nom:r.nom,classe:r.classe,qcm:r.qcm,done:r.done,txt:r.txt,hist:r.hist,dev:r.dev,tr:r.tr,gt:r.gt,gs:r.gs}));
function importer(txt){let r;try{r=JSON.parse(unb64(txt.trim().replace(/\s+/g,'').replace(/^DS2:/,'')))}catch{}
 if(!r||typeof r!='object'||typeof r.qcm!='object')return toast('Code illisible. Vérifie qu’il a été copié en entier.'),false;
 r=norm(r);const i=r.nom?B.el.findIndex(x=>x.nom.toLowerCase()==r.nom.toLowerCase()):-1;
 if(i>=0){r.gt={...r.gt,...B.el[i].gt};r.gs={...r.gs,...B.el[i].gs};B.el[i]=r;B.cur=i;toast('Résultats de '+(r.nom||'l’élève')+' mis à jour. Tes notes sont conservées.')}
 else{B.el.push(r);B.cur=B.el.length-1;toast('Élève ajouté : '+(r.nom||'sans nom')+'.')}
 coherent();save();return true}

const ERRS={code:'Code de classe incorrect. Demande-le à ton prof.',appareil:'Trop d’élèves portent ce nom dans ta classe. Demande à ton prof.',ferme:'Ton prof n’a pas encore ouvert les envois.',nom:'Écris d’abord ton prénom, en haut de la page.',classe:'Indique ta classe.',
 trop_vite:'Envoi déjà fait il y a quelques secondes. Réessaie dans un moment.',occupe:'Le serveur est occupé. Réessaie dans une minute.',trop_gros:'Tes réponses sont trop longues pour être envoyées.',
 mdp:'Mot de passe incorrect.',bloque:'Trop d’essais incorrects : la connexion est bloquée 10 minutes.',pas_de_mdp:'Aucun mot de passe prof n’est défini : règle-le depuis le menu « Renforcement » du classeur.',
 jeton:'Ta session a expiré. Reconnecte-toi.',inconnu:'Cet élève n’existe plus dans le classeur.',reseau:'Pas de connexion au serveur. Vérifie Internet et réessaie.'};
const msgErr=e=>ERRS[e]||'Le serveur a refusé la demande ('+e+').';
async function appel(o,keep){const body=JSON.stringify(o);try{const r=await fetch(API,{method:'POST',body,keepalive:!!keep&&body.length<60000});return await r.json()}catch{return{ok:false,err:'reseau'}}}
const resume=r=>({tests:Object.fromEntries(TS.map(t=>[t.id,[t.q.filter(q=>r.qcm[q.id]===1).length,t.q.length,r.done[t.id]?1:0,r.tr[t.id]?1:0,t.q.filter(q=>q.id in r.qcm).length]])),
 cours:CH.filter(c=>String(r.txt[c.id]??'').trim()||r.tr[c.id]).map(c=>[c.id,nom(TS.find(t=>t.m==c.m&&t.n==c.n)),plain(c.t),plain(c.th),String(r.txt[c.id]??'').slice(0,4000),r.tr[c.id]?1:0])});
const inscrit=r=>!!(API&&r.nom&&r.classe&&B.cc&&(r.env||r.att));
const PASSAGER=['trop_vite','occupe','reseau','serveur'];
let envoiEnCours=false,tEnv,essais=0,annonce='',modif=false;
const FK='diag-s2-file';let FILE=[],P0=['',0],actif=0,geste=Date.now(),suiviOff=false,suiviEnCours=false,dernierSuivi=0,lpage='';const tape=new Set;
try{const o=JSON.parse(localStorage.getItem(FK)||'{}');if(Array.isArray(o.f))FILE=o.f;if(Array.isArray(o.p))P0=o.p;actif=+o.a||0;dernierSuivi=+o.d||0}catch{}
const garderFile=()=>{try{localStorage.setItem(FK,JSON.stringify({f:FILE,p:P0,a:actif,d:dernierSuivi}))}catch{}};
const suivre=(type,detail)=>{if(!API||distant||suiviOff||!inscrit(me()))return;
 if(type=='page'){if(P0[0]==detail&&Date.now()-P0[1]<600000)return;P0=[detail,Date.now()]}FILE.push([Date.now(),type,plain(detail??'').slice(0,200)]);FILE=FILE.slice(-150);garderFile()};
async function envoyerSuivi(keep){if(!API||distant||suiviOff||suiviEnCours||!inscrit(me())||!B.cc)return;
 const r=me(),ev=FILE.slice(0,100),a=actif;if(!ev.length&&!a||Date.now()-dernierSuivi<21000)return;
 const o={a:'activite',appareil:DK,code:B.cc,nom:r.nom,classe:r.classe,page:lpage,actif:a,ev};
 if(keep){FILE.splice(0,ev.length);actif=0;dernierSuivi=Date.now();garderFile();return appel(o,true)}
 suiviEnCours=true;const x=await appel(o);suiviEnCours=false;
 if(x.ok){FILE.splice(0,ev.length);actif=Math.max(0,actif-a);dernierSuivi=Date.now();garderFile()}
 else if(['action','code','ferme','nom','classe','format','appareil'].includes(x.err)){suiviOff=true;FILE=[];actif=0;garderFile()}}
const nouvelleVisite=()=>{try{if(sessionStorage.getItem('diag-s2-vu'))return false;sessionStorage.setItem('diag-s2-vu','1')}catch{}return true};
const appareil=()=>matchMedia('(pointer:coarse)').matches?'Téléphone ou tablette':'Ordinateur';
const libPage=(a,b,lc)=>{const t=a=='qcm'&&TS.find(t=>t.id==b),u=a=='sujet'&&SU.find(u=>u.id==b);
 return lc?'Leçon : '+plain(by[b]?.t):t?'QCM '+nom(t)+(me().done[t.id]?' (correction)':''):u?'Sujet '+lab(u):{tests:'Liste des QCM',questions:'Questions de cours',sujets:'Sujets',cours:'Cours',prof:'Espace prof'}[a]||'Accueil'};
function aEnvoyer(ms,msg){if(!API||distant)return;const r=me();if(!inscrit(r))return;r.att=1;save();if(msg)annonce=msg;clearTimeout(tEnv);tEnv=setTimeout(envoyer,ms);majEnvoi()}
async function envoyer(){const r=me();if(!API||distant||!r.nom)return{ok:false,err:'nom'};
 if(envoiEnCours){clearTimeout(tEnv);tEnv=setTimeout(envoyer,4000);return{ok:false,err:'encours'}}
 envoiEnCours=true;clearTimeout(tEnv);
 const x=await appel({a:'envoi',appareil:DK,code:B.cc,nom:r.nom,classe:r.classe,data:{nom:r.nom,classe:r.classe,qcm:r.qcm,done:r.done,txt:r.txt,hist:r.hist,dev:r.dev,tr:r.tr},resume:resume(r)});
 envoiEnCours=false;
 if(x.ok){r.env=Date.now();r.att=0;r.err='';essais=0;save();if(annonce)toast(annonce);annonce=''}
 else if(PASSAGER.includes(x.err)){if(r.env||r.att){if(x.err!='trop_vite')essais++;tEnv=setTimeout(envoyer,x.err=='trop_vite'?11000:Math.min(300000,15000*2**Math.min(essais,4)))}}
 else{r.err=x.err;save()}
 majEnvoi();return x}
const etatEnvoi=r=>r.err?`<b>Envoi refusé :</b> ${esc(msgErr(r.err))} <button class="lien" data-a="changer">Corriger</button>`
 :r.att?(navigator.onLine===false?'Hors ligne : envoi au retour du réseau.':'Envoi en cours…')
 :r.env?'Envoyé à ton prof le '+jour(r.env)+' à '+heure(r.env)+'.':'';
function majEnvoi(){const e=$('#envmsg');if(e)e.innerHTML=etatEnvoi(me())}
const heure=x=>new Date(x).toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'});
const depuis=e=>{const r=norm({...e.data,nom:e.nom,classe:e.classe,gt:e.notes?.gt||{},gs:e.notes?.gs||{}});r.cle=e.cle;r.date=e.date;coherentR(r);return r};
function ouvrirDistant(x){if(!distant){local={B,pos};distant=true}
 JET=x.jeton||JET;if(x.corriges)CORR=x.corriges;
 const cur=me()?.cle,el=(x.eleves||[]).map(depuis).sort((a,b)=>a.classe.localeCompare(b.classe,'fr')||a.nom.localeCompare(b.nom,'fr'));
 B={el,cur:Math.max(0,el.findIndex(r=>r.cle==cur)),nb:local.B.nb,cc:''};pos={};ok=true;
 try{sessionStorage.setItem('diag-s2-jeton',JET)}catch{}}
function fermerDistant(){if(!distant)return;clearTimeout(tSync);const j=JET,fin=()=>j&&appel({a:'sortie',jeton:j},true);
 if(sale.size)synchro(true).then(fin);else fin();
 distant=false;JET=null;CORR=null;ok=false;SV=null;B=local.B;pos=local.pos;local=null;try{sessionStorage.removeItem('diag-s2-jeton')}catch{}}
let etatSync='';
async function synchro(keep){const L=[...sale].map(i=>B.el[i]).filter(r=>r?.cle),j=JET;sale.clear();
 for(const r of L){const x=await appel({a:'notes',jeton:j,cle:r.cle,gt:r.gt,gs:r.gs},keep);
  if(keep)continue;
  if(!x.ok){if(x.err=='jeton'){fermerDistant();refresh();return toast(ERRS.jeton)}etatSync='Notes non enregistrées : '+msgErr(x.err);sale.add(B.el.indexOf(r))}else etatSync='Notes enregistrées à '+heure(Date.now())+'.'}
 const e=$('#sync');if(e)e.textContent=etatSync}
async function actualiser(b){if(sec=='activite')chargerSuivi();if(b)b.disabled=true;const x=await appel({a:'liste',jeton:JET});if(b)b.disabled=false;
 if(!x.ok){if(x.err=='jeton'){fermerDistant();refresh()}return toast(msgErr(x.err))}
 ouvrirDistant(x);refresh();toast(pl(B.el.length,'élève')+' dans le classeur.')}
let libsCorr=null;
const corrLocaux=()=>libsCorr??=charge('corriges.local.js').then(()=>{CORR=window.CORRIGES||null}).catch(()=>{libsCorr=null});

const fini=(r,c)=>r.done[c.m+c.n];
const okq=(r,c)=>c.q.filter((_,i)=>r.qcm[c.id+i]===1).length;
const bons=(r,t)=>t.q.filter(q=>r.qcm[q.id]===1).length;
const reussi=(r,t)=>2*bons(r,t)>=t.q.length;
const aRefaire=(r,t)=>!!r.done[t.id]&&!reussi(r,t);
function score(r,c){let s=0,w=0;
 if(fini(r,c)){s+=2*okq(r,c)/c.q.length;w+=2}
 const q=r.gt[c.id]!=null?+r.gt[c.id]:r.tr[c.id]?0:null;if(q!=null){s+=q;w+=1}
 let g=0,m=0;for(const u of SU)u.ex.forEach((e,i)=>e.q.forEach((q,j)=>{const v=r.gs[u.id+i+j];if(q.c==c.id&&v!=null&&v!==''){g+=+v;m+=q.p}}));
 if(m){s+=3*g/m;w+=3}
 return w?s/w:null}
const etat=x=>x==null?['','Pas encore testé']:x>=.75?['A','Acquis']:x>=.45?['K','À consolider']:['R','À reprendre'];
const moy=(r,f)=>{const a=CH.filter(f).map(c=>score(r,c)).filter(x=>x!=null);return a.length?20*a.reduce((x,y)=>x+y,0)/a.length:null};
const noteS=(r,u)=>{let g=0,n=0;u.ex.forEach((e,i)=>e.q.forEach((q,j)=>{const v=r.gs[u.id+i+j];if(v!=null&&v!==''){g+=+v;n++}}));return n?g:null};
const totS=(r,u)=>{const g=noteS(r,u);return g==null?'pas encore noté':nf(g)+' / 20'};

let tt;const toast=m=>{toastEl.textContent=m;toastEl.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>toastEl.classList.remove('on'),2800)};
function confirme(b,txt){if(arm===b){clearTimeout(armT);arm=null;return true}
 if(arm&&arm.isConnected){arm.textContent=arm.dataset.l;arm.classList.remove('warn')}
 arm=b;b.dataset.l=b.textContent;b.textContent=txt;b.classList.add('warn');clearTimeout(armT);
 armT=setTimeout(()=>{if(arm){arm.textContent=arm.dataset.l;arm.classList.remove('warn');arm=null}},5000);return false}
async function copie(txt,ta){if(ta){ta.value=txt;ta.hidden=false;ta.select()}
 try{await navigator.clipboard.writeText(txt);toast('Copié dans le presse-papiers.')}catch{toast('Sélectionne le texte affiché et copie-le.')}}
const legende=`<div class="legend"><span class="tag">Pas encore testé</span><span class="tag R">À reprendre</span><span class="tag K">À consolider</span><span class="tag A">Acquis</span></div>`;
const enHaut=window.self===window.top;

const dessin=`<svg class="dessin" viewBox="0 0 440 360" role="img" aria-label="Un cahier ouvert avec des formules et un crayon">
 <ellipse cx="225" cy="338" rx="185" ry="14" fill="var(--rule)"/>
 <g transform="rotate(-4 220 180)">
  <rect x="58" y="34" width="320" height="290" rx="10" fill="var(--band)"/>
  <rect x="66" y="28" width="306" height="286" rx="6" fill="#fff" stroke="#d8dbf1" stroke-width="2"/>
  ${[0,1,2,3,4,5,6,7].map(i=>`<path d="M66 ${80+i*28}H372" stroke="#e1e5fb" stroke-width="2"/>`).join('')}
  <path d="M108 28V314" stroke="#e2304b" stroke-width="2.5"/>
  ${[0,1,2,3,4,5,6].map(i=>`<circle cx="84" cy="${56+i*38}" r="6" fill="var(--bg)" stroke="#d8dbf1" stroke-width="2"/>`).join('')}
  <g font-family="Caveat, cursive" font-weight="700" fill="#2433a8">
   <text x="124" y="74" font-size="30">Δ = b² − 4ac</text>
   <text x="124" y="130" font-size="30">n = m / M</text>
   <text x="124" y="186" font-size="30">F = q · E</text>
   <text x="124" y="242" font-size="30">cos²x + sin²x = 1</text>
  </g>
  <path d="M300 118l12 14 26-34" fill="none" stroke="#e2304b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
 </g>
 <g transform="rotate(32 360 230)">
  <rect x="330" y="120" width="26" height="170" rx="4" fill="#ffd84a"/>
  <rect x="330" y="120" width="9" height="170" fill="#f2c21f"/>
  <rect x="330" y="104" width="26" height="20" rx="4" fill="#f09aa8"/>
  <rect x="330" y="120" width="26" height="8" fill="#b9bfd6"/>
  <path d="M330 290h26l-13 30z" fill="#f4d8b0"/><path d="M339 310h8l-4 10z" fill="#18206b"/>
 </g>
</svg>`;
function accueil(){const r=me(),ts=TSV(r),cs=CHV(r),ss=SUV(r),t=ts.find(t=>!r.done[t.id]||aRefaire(r,t)),nd=ts.filter(t=>r.done[t.id]&&reussi(r,t)).length,nt=cs.filter(c=>r.txt[c.id]?.trim()).length,ns=ss.filter(u=>r.dev[u.id]?.fin).length;
 const debut=!Object.keys(r.qcm).length&&!nt&&!ns;
 const cta=t?`<a class="btn go big" href="#qcm-${t.id}">${aRefaire(r,t)?'Refaire':t.q.some(q=>q.id in r.qcm)?'Reprendre':debut?'Commencer':'Continuer'} : QCM ${nom(t)}</a>`
  :nt<cs.length?'<a class="btn go big" href="#questions">Continuer : questions de cours</a>':'<a class="btn go big" href="#sujets">Continuer : choisir un sujet</a>';
 const et=[['QCM','Des questions à choix multiples pour voir ce que tu sais déjà.',nd,ts.length,'tests validés','#tests'],
  ['Questions de cours','Explique une notion du cours avec tes propres mots.',nt,cs.length,'réponses rédigées','#questions'],
  ['Sujets','Un vrai devoir à rédiger sur feuille, chrono lancé.',ns,ss.length,'copies rédigées','#sujets']];
 const cur=t?0:nt<cs.length?1:2;
 return`<section class="hero paper"><div class="w hgrid">
 <div class="st" style="gap:18px"><p class="hello">${r.nom?'Bonjour '+esc(r.nom)+' !':'Bienvenue !'}</p><h1>Fais le point en maths, physique et chimie</h1>
 <p class="lead">Réponds seul, sans cours ni téléphone.</p>
 ${API?'':`<div class="start"><div class="field"><label for="nom">Ton prénom</label><input id="nom" value="${esc(r.nom)}" autocomplete="given-name" maxlength="40" placeholder="Par exemple Awa"></div></div>`}
 <div>${cta}</div>${API?`<p class="small mut" id="envmsg" role="status" style="margin:0">${etatEnvoi(r)}</p><p class="small" style="margin:0">${esc(r.classe)} · <button class="lien" data-a="changer">Ce n’est pas toi ? Modifier</button></p>`:''}</div>${dessin}</div></section>
 <div class="w page"><section class="st"><h2>Ton parcours en trois étapes</h2><div class="etapes">${et.map(([a,b,n,m,l,h],i)=>`<a class="card etape${i==cur?' now':''}${n>=m?' fait':''}" href="${h}"><span class="num" aria-hidden="true">${i+1}</span><h3>${a}</h3><p class="mut">${b}</p><div class="bar" aria-hidden="true"><i style="width:${100*n/m}%"></i></div><span class="small">${n} sur ${m} ${l}</span><span class="cta">${n>=m?'Terminé, revoir':n?'Continuer':i==cur?'Commencer':'Voir'}</span></a>`).join('')}</div></section></div>`}

function inscription(){const r=me();return`<section class="hero paper insc"><div class="w hgrid">
 <div class="st" style="gap:18px"><p class="hello">Bienvenue !</p><h1>${modif?'Modifier mes informations':'Avant de commencer'}</h1>
 <p class="lead">Tes résultats et ton activité sur le site sont envoyés à ton prof.</p>
 <form id="finsc" class="st" style="gap:14px;max-width:440px" autocomplete="off" novalidate>
  <div class="field"><label for="inom">Prénom et nom</label><input id="inom" value="${esc(r.nom)}" maxlength="40" autocomplete="name" placeholder="Par exemple Awa Diop" required></div>
  <div class="field"><label for="icl">Classe</label><select id="icl" required><option value=""${CLASSES.includes(r.classe)?'':' selected'}>Choisis ta classe</option>${CLASSES.map(c=>`<option${c==r.classe?' selected':''}>${esc(c)}</option>`).join('')}</select></div>
  <div class="field"><label for="icode">Code donné par ton prof</label><input id="icode" value="${esc(B.cc)}" maxlength="30" autocapitalize="characters" spellcheck="false" required></div>
  <div class="row"><button class="go big" type="submit">${modif?'Enregistrer':'Commencer'}</button>${modif?'<button type="button" class="ghost" data-a="annulerModif">Annuler</button>':''}</div>
  <p class="msg" id="imsg" role="status"></p></form></div>${dessin}</div></section>`}
const tests=()=>{const r=me();return`<div class="w page"><header class="ph"><h1>QCM</h1><p>Si tu ne sais pas, choisis « Je ne sais pas ». Il faut au moins la moyenne pour valider un test.</p></header>
 <div class="cards">${TSV().map(t=>{const n=t.q.filter(q=>q.id in r.qcm).length,d=r.done[t.id],o=bons(r,t),ko=aRefaire(r,t);
 return`<a class="card${ko?' arefaire':d?' fait':''}" href="#qcm-${t.id}"><div class="row sp"><span class="mat" data-m="${t.m}">${MA[t.m]}</span><span class="mut small">${NV[t.n]}</span></div><h3>${nom(t)}</h3>
 <p class="mut small">${d?`${o} bonnes réponses sur ${t.q.length}${ko?' : <b class="rouge">à refaire</b>':', validé'}`:n?`${n} réponses sur ${t.q.length}`:`${t.q.length} questions sur ${pl(t.ch.length,'chapitre')}`}</p>
 <div class="bar" aria-hidden="true"><i style="width:${100*(d?1:n/t.q.length)}%"></i></div><span class="cta">${ko?'Refaire':d?'Voir la correction':n?'Reprendre':'Commencer'}</span></a>`}).join('')}</div></div>`};

const depart=t=>`<div class="w page"><div class="quiz"><a class="back" href="#tests">‹ Tous les QCM</a><div class="qhead"><h2>${nom(t)}</h2></div>
 <div class="decompte" role="timer"><b id="dcn">${dc?.n??5}</b><p>Si tu quittes la page, tu as 0.</p></div></div></div>`;
function qcm(id){const t=TS.find(t=>t.id==id);if(!t)return tests();const r=me();if(r.done[id])return corr(t);
 if(examen!==id&&!ok&&!distant){lancer(id);return depart(t)}
 const ess=r.hist.filter(h=>h.t==id).length;
 if(pos[id]==null){const k=t.q.findIndex(q=>!(q.id in r.qcm));pos[id]=k<0?t.q.length-1:k}
 const i=Math.min(Math.max(0,pos[id]),t.q.length-1),q=t.q[i],der=i==t.q.length-1,rest=t.q.filter(q=>!(q.id in r.qcm)).length,nr=t.q.length-rest;
 return`<div class="w page"><div class="quiz">
 <a class="back" href="#tests">‹ Tous les QCM</a>
 <div class="qhead"><h2>${nom(t)}</h2><span class="mut">Question ${i+1} sur ${t.q.length}</span></div>
 <div class="bar" aria-hidden="true"><i style="width:${100*(i+1)/t.q.length}%"></i></div>
 <div class="qbox"><p class="mut">${T(q.c.t)}</p><p class="q" id="qtxt">${T(q.d[0])}</p>
 <div class="opt" role="group" aria-labelledby="qtxt">${ordre(ess?q.id+'~'+ess:q.id).map((k,j)=>`<button data-a="rep" data-q="${q.id}" data-k="${k}" aria-pressed="${r.qcm[q.id]===k}"><span class="k">${'ABCD'[j]}</span><span>${T(q.d[k])}</span></button>`).join('')}
 <button class="nsp" data-a="rep" data-q="${q.id}" data-k="0" aria-pressed="${r.qcm[q.id]===0}"><span class="k">?</span><span>Je ne sais pas</span></button></div></div>
 <div class="row sp"><button class="ghost" data-a="aller" data-t="${id}" data-i="${i-1}" ${i?'':'disabled'}>Précédente</button>${der?`<button class="go" data-a="finir" data-t="${id}">Terminer et corriger</button>`:`<button class="go" id="suiv" data-a="aller" data-t="${id}" data-i="${i+1}">Suivante</button>`}</div>
 <p class="msg" role="status">${der&&rest?`${pl(rest,'question')} sans réponse : elle${rest>1?'s compteront':' comptera'} comme « Je ne sais pas ».`:''}</p>
 <details id="nav-${id}"><summary>Toutes les questions <span class="mut">${nr} sur ${t.q.length} répondues</span></summary><div><div class="nq">${t.q.map((q,j)=>`<button data-a="aller" data-t="${id}" data-i="${j}" class="${q.id in r.qcm?'rp':''}" ${j==i?'aria-current="true"':''} aria-label="Question ${j+1}, ${q.id in r.qcm?'répondue':'sans réponse'}">${j+1}</button>`).join('')}</div>
 ${rest&&!der?`<button class="ghost" data-a="finir" data-t="${id}">Terminer maintenant</button>`:''}</div></details>
 </div></div>`}

function corr(t){const r=me(),o=bons(r,t),ko=aRefaire(r,t);
 return`<div class="w page"><a class="back" href="#tests">‹ Tous les QCM</a><header class="ph"><div class="row sp" style="align-items:end"><div class="st" style="gap:8px"><h1>${nom(t)}</h1><p>Terminé le ${jour(r.done[t.id])}.${ko?'':' <b>Test validé.</b>'}</p></div><p class="mark${ko?' bas':''}" aria-label="${o} bonnes réponses sur ${t.q.length}">${o}<small>/${t.q.length}</small></p></div></header>
 ${ko?`<div class="refaire"><p>${r.tr[t.id]?'<b>Tu as quitté la page : 0.</b> Refais le test.':'<b>En dessous de la moyenne :</b> refais ce test.'}</p><button class="go" data-a="refaire" data-t="${t.id}">Refaire le test</button></div>`:''}
 <div>${t.ch.map(c=>{const n=okq(r,c),e=etat(n/c.q.length);return`<details id="k-${c.id}"><summary>${T(c.t)} <span class="tag ${e[0]}">${n} sur ${c.q.length}</span></summary><div>${c.q.map((d,i)=>{const k=r.qcm[c.id+i];
 return`<div class="st" style="gap:4px"><p><b>${T(d[0])}</b></p><p>${k===1?'Juste : '+T(d[1]):(k?'Ta réponse : '+T(d[k])+'. ':'Tu n’as pas répondu. ')+'Bonne réponse : '+T(d[1])}</p><p class="mut">${T(d[5])}</p></div>`}).join('')}<a href="#cours-${c.id}">Revoir la fiche de cours</a></div></details>`}).join('')}</div>
 <div class="row"><button class="${ko?'go':'ghost'}" data-a="refaire" data-t="${t.id}">Refaire ${ko?'le':'ce'} test</button></div></div>`}

const filtres=(cur,a,r)=>`<div class="filters" role="group" aria-label="Filtrer">${[['tous','Tout'],...TSV(r).map(t=>[t.id,nom(t)])].map(([v,l])=>`<button data-a="${a}" data-v="${v}" aria-pressed="${cur==v}">${l}</button>`).join('')}</div>`;
let mpdf='corr';
const MPDF={corr:['Copie corrigée'],rep:['Réponses de l’élève'],vierge:['Questions vierges']};
const barrePdf=()=>`<div class="devoir noprint"><div class="st" style="gap:8px;flex:1 1 100%"><b>Exporter en PDF</b><div class="filters" role="radiogroup" aria-label="Type de PDF">${Object.entries(MPDF).map(([k,[l]])=>`<button role="radio" data-a="mpdf" data-v="${k}" aria-checked="${mpdf==k}" aria-pressed="${mpdf==k}">${l}</button>`).join('')}</div></div>
 <button class="go" data-a="pdf">Télécharger le PDF</button>${enHaut?'<button class="ghost" data-a="imprq">Imprimer</button>':''}<span id="pdfmsg" class="small mut" role="status"></span></div>`;
const questions=()=>{const r=me(),n=CHV().filter(c=>r.txt[c.id]?.trim()).length;return`<div class="w page"><header class="ph"><h1>Questions de cours</h1><p>Explique avec tes propres mots. ${n} sur ${CHV().length} rédigées.</p>${ok||distant?'':'<div class="alerte"><p><b>Si tu quittes l’onglet pendant que tu écris, c’est 0.</b></p></div>'}</header>${filtres(fq,'fq')}
 ${TSV().filter(t=>fq=='tous'||fq==t.id).map(t=>`<section class="st" style="gap:0"><h2>${nom(t)}</h2>${t.ch.map(c=>`<div class="qc"><label for="t-${c.id}">${T(c.th)}<br><span class="mut" style="font-weight:400">${T(c.t)}</span></label><textarea id="t-${c.id}" data-txt="${c.id}"${r.tr[c.id]?' readonly':''}>${esc(r.txt[c.id])}</textarea><span class="saved${r.tr[c.id]?' rouge':''}" id="s-${c.id}">${r.tr[c.id]?'Notée 0':r.txt[c.id]?.trim()?'Rédigée':''}</span></div>`).join('')}</section>`).join('')}</div>`};

const fmt=ms=>{const s=Math.max(0,Math.round(Math.abs(ms)/1000)),h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return(h?h+' h ':'')+String(m).padStart(h?2:1,'0')+' min '+String(x).padStart(2,'0')+' s'};
const reste=(u,d)=>d.start+dur(u)*3600e3-Date.now();
const carteS=u=>{const r=me(),d=r.dev[u.id]||{},g=noteS(r,u),cs=chapsSujet(u);
 const st=g!=null?`<span class="tag ${etat(g/20)[0]}">Noté ${nf(g)} / 20</span>`:d.fin?'<span class="tag">Copie rédigée</span>':d.start?'<span class="tag K">Devoir en cours</span>':'';
 return`<a class="card${d.fin||g!=null?' fait':''}" href="#sujet-${u.id}"><div class="row sp"><span class="mat" data-m="${u.m}">${MA[u.m]}</span><span class="mut small">${NV[u.n]}</span></div><h3>${lab(u)}</h3>
 <p class="mut small">${dur(u)} h · ${pl(u.ex.length,'exercice')} · ${pl(cs.length,'chapitre')}</p>${st?`<div>${st}</div>`:''}<span class="cta">${d.start&&!d.fin?'Reprendre le devoir':'Voir le sujet'}</span></a>`};
const sujets=()=>`<div class="w page"><header class="ph"><h1>Sujets et compositions</h1><p>Lance le chrono et rédige sur feuille, sans documents. Remets ta copie à ton prof.</p></header>
 ${[[0,'Sujets par matière'],[1,'Compositions']].map(([k,l])=>`<section class="st"><h2>${l}</h2><div class="cards">${SUV().filter(u=>!!u.k==!!k).map(carteS).join('')}</div></section>`).join('')}</div>`;
function sujet(id){const u=SU.find(u=>u.id==id);if(!u)return sujets();const r=me(),d=r.dev[u.id]||{};
 const ctl=!d.start?`<div><b>Prêt ?</b></div><button class="go" data-a="chrono" data-u="${u.id}">Lancer le chrono</button>`
 :!d.fin?`<div class="st" style="gap:2px"><span class="mut small">Temps restant</span><span class="chrono" id="chrono" data-u="${u.id}">${fmt(reste(u,d))}</span></div><button class="go" data-a="rendre" data-u="${u.id}">J’ai terminé ma copie</button><button class="ghost" data-a="annuler" data-u="${u.id}">Annuler le chrono</button>`
 :`<div><b>Copie rédigée le ${jour(d.fin)}</b>, en ${fmt(d.fin-d.start).replace(/ \d+ s$/,'')}. <span class="mut">Remets-la à ton prof.</span></div><button class="ghost" data-a="annuler" data-u="${u.id}">Recommencer</button>`;
 return`<div class="w page"><a class="back noprint" href="#sujets">‹ Tous les sujets</a>
 <header class="ph"><div class="row"><span class="mat" data-m="${u.m}">${MA[u.m]}</span><span class="mut">${NV[u.n]}</span></div><h1>${lab(u)}</h1><p>${T(u.d)}. Sujet noté sur 20.</p></header>
 <div class="devoir noprint">${ctl}${enHaut?'<button class="ghost" data-a="imprimer">Imprimer le sujet</button>':''}</div>
 <div class="sujet">${u.ex.map((e,i)=>`<section class="ex"><h3>Exercice ${i+1} <span class="pts">(${pl(e.q.reduce((a,q)=>a+q.p,0),'point').replace(/^[\d.]+/,x=>nf(+x))})</span></h3><p>${T(e.t)}.</p><ol>${e.q.map(q=>`<li>${T(q.e)} <span class="pts">(${nf(q.p)} pt)</span></li>`).join('')}</ol></section>`).join('')}</div></div>`}
function tick(){const r=me(),run=SU.map(u=>[u,r.dev[u.id]]).find(([u,d])=>d?.start&&!d.fin);
 if(!run){pill.hidden=true;return}const [u,d]=run,ms=reste(u,d),el=$('#chrono');
 const txt=ms>0?fmt(ms):'Temps écoulé';
 if(el){el.textContent=txt;el.classList.toggle('out',ms<=0)}
 const surPage=location.hash=='#sujet-'+u.id;pill.hidden=surPage&&!!el;
 if(!pill.hidden){pill.innerHTML=`<a href="#sujet-${u.id}" style="color:inherit;text-decoration:none">${esc(lab(u))} · ${esc(txt)}</a>`;pill.classList.toggle('out',ms<=0)}}
setInterval(tick,1000);

const preV=c=>c.pre.filter(p=>by[p]&&VUE().includes(by[p].n));
const ouvert=c=>ok||!!me().done[c.m+c.n]&&!me().tr[c.m+c.n];
const cadenas='<svg class="lk" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><rect x="3.5" y="9" width="13" height="9" rx="2" fill="currentColor"/><path d="M6.5 9V6.5a3.5 3.5 0 0 1 7 0V9" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
const fiche=c=>{if(!ouvert(c))return`<div class="lock" id="c-${c.id}" aria-disabled="true">${cadenas}<span>${T(c.t)}</span></div>`;
 const e=etat(score(me(),c));
 if(LEC[c.id])return`<a class="lrow" id="c-${c.id}" href="#lecon-${c.id}"><span>${T(c.t)}</span>${e[0]?`<span class="tag ${e[0]}">${e[1]}</span>`:''}<span class="tag lil">Leçon illustrée</span><span class="go2" aria-hidden="true">›</span></a>`;
 return`<details id="c-${c.id}"><summary>${T(c.t)} ${e[0]?`<span class="tag ${e[0]}">${e[1]}</span>`:''}</summary><div>${preV(c).length?`<p class="mut">À savoir avant : ${preV(c).map(p=>`<a href="#cours-${p}">${T(by[p].t)}</a>`).join(', ')}.</p>`:''}<ul>${c.c.map(x=>`<li>${T(x)}</li>`).join('')}</ul><p><b>Exemple.</b> ${T(c.ex)}</p><p class="note"><b>Attention.</b> ${T(c.pi)}</p>${vids(c.id,1)}</div></details>`};
const texteCh=c=>fold(ouvert(c)?[c.t,...c.c,c.ex,c.pi].join(' '):c.t);
const listeCours=()=>{const q=fold(cq).trim(),f=c=>!q||texteCh(c).includes(q);const ts=TSV().filter(t=>(fc=='tous'||fc==t.id)&&t.ch.some(f));
 return ts.length?ts.map(t=>{const o=ok||me().done[t.id],n=t.q.filter(q=>q.id in me().qcm).length;
  return`<section class="st" style="gap:6px"><div class="row sp"><h2>${nom(t)}</h2>${o?'':'<span class="tag">Verrouillé</span>'}</div>
  ${o?'':`<div class="verrou"><p>Ces fiches s’ouvriront quand tu auras terminé le QCM ${nom(t)}${n?` (${n} réponses sur ${t.q.length})`:''}.</p><a class="btn go" href="#qcm-${t.id}">${n?'Reprendre':'Passer'} le QCM</a></div>`}
  <div>${t.ch.filter(f).map(fiche).join('')}</div></section>`}).join(''):`<p class="note">Aucune fiche ne contient « ${esc(cq)} ».</p>`};
const cours=()=>{const vt=TSV(),nd=vt.filter(t=>me().done[t.id]).length;return`<div class="w page"><header class="ph"><h1>Cours</h1>
 ${ok?'<p class="note">Espace prof ouvert : toutes les fiches sont visibles.</p>':nd<vt.length?`<p class="note">Les fiches s’ouvrent après le QCM de leur matière. ${pl(nd,'QCM terminé','QCM terminés')} sur ${vt.length}.</p>`:''}</header>
 <div class="row"><input class="search" id="cq" type="search" value="${esc(cq)}" placeholder="Chercher : discriminant, mole, Coulomb…" aria-label="Chercher dans les fiches"></div>${filtres(fc,'fc')}<div id="liste" class="st" style="gap:28px">${listeCours()}</div></div>`};

const LEC=typeof LE=='object'?LE:{},XP=typeof W=='object'?W:{},FIG=typeof ILL=='object'?ILL:{};
let etatT=Object.keys(LEC).some(k=>by[k]?.n>=4)?2:0;
const chargeT=()=>{if(etatT||!VUE().some(n=>n>=4))return;etatT=1;let n=0;['lecons-t.js','widgets-t.js'].forEach(f=>{const s=document.createElement('script');s.src=f;s.onload=()=>{if(++n==2){etatT=2;draw()}};s.onerror=()=>{etatT=0};document.head.append(s)})};
const melange=(id,n)=>{let h=7;for(const c of id)h=(h*31+c.charCodeAt(0))>>>0;const a=[...Array(n).keys()];for(let i=n-1;i>0;i--){h=(h*1103515245+12345)>>>0;const j=(h>>>16)%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const VD=typeof VID=='object'?VID:{};
const vids=(id,petit)=>{const V=VD[id]||[],h=petit?'h3':'h2',au=x=>x[2]||'Yvan Monka',A=[...new Set(V.map(au))],qui=A.length>1?A.slice(0,-1).join(', ')+' et '+A.at(-1):A[0];return V.length?`<section class="st vids${petit?' petit':''}"><${h}>En vidéo, avec ${esc(qui)}</${h}><div class="vgrid">${V.map(([v,t,x])=>`<a class="vcard" href="https://www.youtube.com/watch?v=${esc(v)}" target="_blank" rel="noopener"><span class="vth"><img src="https://i.ytimg.com/vi/${esc(v)}/mqdefault.jpg" alt="" loading="lazy" width="320" height="180" onerror="this.remove()"><span class="vplay" aria-hidden="true"></span></span><span class="vt">${esc(t)}</span><span class="mut small">${esc(x||'Yvan Monka')} · YouTube</span></a>`).join('')}</div></section>`:''};
const quiz=(id,V)=>`<div class="qz" data-ok="0" data-c="${id}"><div class="qzh"><span class="qzp">Question 1 sur ${V.length}</span><span class="qzd" aria-hidden="true">${V.map((_,i)=>`<i${i?'':' class="on"'}></i>`).join('')}</span></div>
 ${V.map((v,i)=>{const no=v.no.map(x=>Array.isArray(x)?x:[x,'']),o=[v.ok,...no.map(x=>x[0])],m=melange(id+i,o.length);return`<article class="qc"${i?' hidden':''}><span class="qcs" aria-hidden="true"></span><p class="qcq">${v.p?'<span class="tag piege">Piège</span> ':''}${T(v.q)}</p><div class="qco" role="group" aria-label="Propositions">${m.map((j,k)=>`<button data-a="lv" data-j="${j}"><span class="k">${'ABCD'[k]}</span><span>${T(o[j])}</span></button>`).join('')}<button class="jsp" data-a="lv" data-j="x"><span class="k">?</span><span>Je ne sais pas</span></button></div><div class="qcf" hidden><p class="qcv" role="status"></p>${no.map((x,j)=>x[1]?`<p class="qpq" data-j="${j+1}" hidden>${T(x[1])}</p>`:'').join('')}<p>${T(v.ex)}</p><button class="go" data-a="lvn">${i<V.length-1?'Question suivante':'Voir mon score'}</button></div></article>`}).join('')}
 <div class="qcfin" hidden><p class="mark"></p><p class="qcm2"></p><button class="ghost" data-a="lvr">Recommencer</button></div></div>`;
const brk=c=>c=='['||c==']',REL=/[=≤≥<>⊂⊥↦→⇔⇌∈≠≈]/,
 MAJ=/^(?:(?:l|d|qu)’|(?!(?:sin|cos|tan|exp|lim|ln)[\s(])(?:on|le|la|il|en|un|de|du|si|ou|au|[a-zàâçéèêëîïôûùüÿœ]{3,})(?=[\s,’]))/;
const intv=(s,i)=>{const g=s.slice(0,i),a=Math.max(g.lastIndexOf('['),g.lastIndexOf(']')),d=s.slice(i+3),b=d.search(/[\[\]]/);
 return a>=0&&!brk(s[a-1])&&!brk(s[a+1])&&i-a<=24&&!/[;()=]/.test(g.slice(a))&&b>=0&&b<=24&&!brk(d[b-1])&&!brk(d[b+1])&&!/[;()=]/.test(d.slice(0,b))};
function memo(s){const m=s.match(/^\*\*(.+?)\*\*([^:*]{0,70}?)\s*:\s+/);let t='',k='';
 if(m){t=m[1];k=m[2].trim().replace(/^,\s*/,'');if(/^\([^()]*\)$/.test(k))k=k.slice(1,-1);s=s.slice(m[0].length)}
 const L=[];let d=0,b='';
 for(let i=0;i<s.length;i++){const h=s[i];if(h=='('||h=='{')d++;else if(h==')'||h=='}')d=Math.max(0,d-1);
  if(!d&&s.startsWith(' ; ',i)&&!intv(s,i)){L.push(b);b='';i+=2;continue}
  if(!d&&h=='.'&&s[i+1]==' '&&/[A-ZÀ-ÝΑ-Ω0-9|√*\[]/.test(s[i+2]||'')){L.push(b);b='';i++;continue}
  b+=h}
 L.push(b);const r=L.map(x=>x.trim().replace(/(?<!\.)\.$/,'')).filter(Boolean);
 if(r[0]&&MAJ.test(r[0]))r[0]=r[0][0].toUpperCase()+r[0].slice(1);return{t,k,L:r}}
const fx=l=>REL.test(l)&&(l.replace(/\[\[.+?\]\]|[\^_]\{[^{}]*\}/g,' ').match(/[A-Za-zÀ-ÿ]{3,}/g)||[]).filter(w=>!/^(sin|cos|tan|exp|lim)$/.test(w)).length<=1;
const aRetenir=c=>`<section class="memo" data-m="${c.m}"><h2><span>À retenir</span></h2><div class="mgrid">${c.c.map(x=>{const r=memo(x);
 return`<article class="mc">${r.t?`<h3>${T(r.t)}</h3>`:''}${r.k?`<p class="mk">${T(r.k)}</p>`:''}<ul>${r.L.map(l=>`<li${fx(l)?' class="fx"':/^Attention/.test(l)?' class="att"':''}>${T(l)}</li>`).join('')}</ul></article>`}).join('')}
 ${c.ex?`<article class="mc mex"><h3>Exemple</h3><p>${T(c.ex)}</p></article>`:''}${c.pi?`<article class="mc mpi"><h3>Piège</h3><p>${T(c.pi)}</p></article>`:''}</div></section>`;
function lecon(id){const c=by[id],L=LEC[id];if(c&&!L&&etatT==1)return'<div class="w page"><p class="mut">Chargement…</p></div>';if(!c||!L)return cours();const t=TS.find(t=>t.m==c.m&&t.n==c.n);
 if(!ouvert(c))return`<div class="w page"><a class="back" href="#cours">‹ Tous les cours</a><header class="ph"><h1>${T(c.t)}</h1></header><div class="verrou"><p>Cette leçon s’ouvrira quand tu auras terminé le QCM ${nom(t)}.</p><a class="btn go" href="#qcm-${t.id}">Passer le QCM</a></div></div>`;
 const k=t.ch.indexOf(c),av=t.ch[k-1],ap=t.ch[k+1],e=etat(score(me(),c));
 const bloc=b=>`<section class="lbloc${b.fig?' afig':''}"><div class="ltxt"><h2>${T(b.t)}</h2>${(b.p||[]).map(x=>`<p>${T(x)}</p>`).join('')}${b.ol?`<ol class="lsteps">${b.ol.map(x=>`<li><span>${T(x)}</span></li>`).join('')}</ol>`:''}</div>${b.fig?`<figure class="lfig">${FIG[b.fig]||''}</figure>`:''}${b.w?`<div class="wbox" data-w="${b.w}"></div>`:''}</section>`;
 return`<div class="lecon"><header class="lhero paper"><div class="w st" style="gap:14px"><a class="back" href="#cours">‹ Tous les cours</a>
 <div class="row"><span class="mat" data-m="${c.m}">${MA[c.m]}</span><span class="mut">${NV[c.n]}</span>${e[0]?`<span class="tag ${e[0]}">${e[1]}</span>`:''}</div><h1>${T(c.t)}</h1><p class="idee">${T(L.idee)}</p>
 ${preV(c).length?`<p class="mut small">À savoir avant : ${preV(c).map(p=>`<a href="#cours-${p}">${T(by[p].t)}</a>`).join(', ')}.</p>`:''}</div></header>
 <div class="w page">${L.blocs.map(bloc).join('')}
 ${L.lecture?`<section class="st"><h2>${T(L.lecture.t)}</h2><div class="lread">${L.lecture.rows.map(([f,s,u])=>`<div><b>${T(f)}</b><span>${T(s)}</span><span class="mut">${T(u)}</span></div>`).join('')}</div></section>`:''}
 ${L.guide?`<section class="lguide st"><h2>Exemple guidé</h2><p class="q">${T(L.guide.enonce)}</p><ol>${L.guide.etapes.map(([f,p],i)=>`<li ${i?'hidden':''}><b>${T(f)}</b><span class="mut">${T(p)}</span></li>`).join('')}</ol><div class="row"><button class="go" data-a="etape">Étape suivante</button><button class="ghost" data-a="etapes">Tout afficher</button></div></section>`:''}
 ${L.piege?`<section class="lpiege"><h3>Le piège à éviter</h3><p>${T(L.piege)}</p></section>`:''}
 ${L.verif?.length?`<section class="st"><h2>Questions de compréhension</h2>${quiz(id,L.verif)}</section>`:''}
 ${L.exos?.length?`<section class="st"><h2>Exercices</h2>${L.exos.map((x,i)=>`<article class="exo"><h3>Exercice ${i+1} · ${T(x.t)}</h3>${x.e?`<p>${T(x.e)}</p>`:''}<div class="exq">${x.q.map(q=>`<p>${T(q)}</p>`).join('')}</div>
 ${x.ind?`<p class="exind" hidden><b>Indice :</b> ${T(x.ind)}</p>`:''}<div class="excor" hidden><h4>Correction</h4><ol>${x.cor.map(([f,p])=>`<li><b>${T(f)}</b><span class="mut">${T(p)}</span></li>`).join('')}</ol>${x.pi?`<p class="expi"><b>Piège :</b> ${T(x.pi)}</p>`:''}</div>
 <div class="row">${x.ind?'<button class="ghost" data-a="exind">Un indice</button>':''}<button class="go" data-a="excor">Voir la correction</button></div></article>`).join('')}</section>`:''}
 ${vids(id)}
 ${aRetenir(c)}
 <nav class="row sp lnav" aria-label="Chapitres">${av?`<a class="btn ghost" href="#cours-${av.id}">‹ ${T(av.t)}</a>`:'<span></span>'}${ap?`<a class="btn ghost" href="#cours-${ap.id}">${T(ap.t)} ›</a>`:''}</nav></div></div>`}

function gateDistant(){return`<div class="w page"><header class="ph"><h1>Espace prof</h1></header>
 <form class="gate" id="fgate" autocomplete="off"><label for="pin">Mot de passe prof</label><input id="pin" type="password" autocomplete="current-password" required maxlength="200"><button class="go" type="submit">Se connecter</button>
 <p class="msg" id="gmsg" role="status"></p></form></div>`}
function gate(){if(API)return gateDistant();const c=getCode();return`<div class="w page"><header class="ph"><h1>Espace prof</h1></header>
 <form class="gate" id="fgate" autocomplete="off">${c?`<label for="pin">Code prof</label><input id="pin" type="password" inputmode="numeric" autocomplete="off" required><button class="go" type="submit">Ouvrir</button><button type="button" class="ghost" data-a="oubli">Code oublié</button>`
 :`<p>Choisis un code d’au moins 4 chiffres.</p><label for="pin">Nouveau code</label><input id="pin" type="password" inputmode="numeric" autocomplete="new-password" minlength="4" required><label for="pin2">Confirme le code</label><input id="pin2" type="password" inputmode="numeric" autocomplete="new-password" minlength="4" required><button class="go" type="submit">Créer le code et ouvrir</button>`}
 <p class="msg" id="gmsg" role="status"></p></form></div>`}
function prof(){if(!ok)return gate();
 if(!API&&!CORR)corrLocaux().then(()=>{if(CORR&&vue=='prof')refresh()});
 if(distant&&!B.el.length)return`<div class="w page"><header class="ph"><div class="row sp"><h1>Espace prof</h1><div class="row"><button class="ghost" data-a="actualiser">Actualiser</button><button class="ghost" data-a="verrou">Se déconnecter</button></div></div></header><p class="note">Aucun élève pour l’instant.</p></div>`;
 const r=me();
 return`<div class="w page"><header class="ph"><div class="row sp"><h1>Espace prof</h1><div class="row">${distant?'<button class="ghost" data-a="actualiser">Actualiser</button>':''}<button class="ghost" data-a="verrou">${distant?'Se déconnecter':'Verrouiller'}</button></div></div>
 <div class="row"><label for="eleve">Élève</label><select id="eleve">${B.el.map((e,i)=>`<option value="${i}" ${i==B.cur?'selected':''}>${esc(e.nom||'Élève sans nom')}${e.classe?' · '+esc(e.classe):''}</option>`).join('')}</select><span class="mut small">${pl(B.el.length,'élève')} ${distant?'dans le classeur':'sur cet appareil'}${distant&&r.date?' · dernier envoi le '+jour(r.date)+' à '+heure(r.date):''}</span></div>
 ${distant?`<p class="mut small" id="sync" role="status" style="margin:0">${etatSync}</p>`:''}</header>
 <div class="tabs" role="group" aria-label="Sections">${[['bilan','Bilan'],['theorie','Corriger le cours'],['copies','Corriger les sujets'],['plan','Programme'],['eleves',distant?'Classe':'Élèves et codes'],...(distant?[['activite','Activité']]:[])].map(([a,b])=>`<button data-a="sec" data-s="${a}" class="${sec==a?'go':'ghost'}" aria-pressed="${sec==a}">${b}</button>`).join('')}</div>
 <div class="st" style="gap:22px">${({bilan,theorie,copies,plan,eleves:distant?classe:eleves,activite:distant?activiteVue:bilan}[sec]||bilan)(r)}</div></div>`}
let SV=null,tSV,jf='';
async function chargerSuivi(){clearTimeout(tSV);const x=await appel({a:'suivi',jeton:JET});
 if(x.err=='jeton'){fermerDistant();refresh();return toast(ERRS.jeton)}
 SV=x.ok?{...x,decal:Date.now()-x.maintenant}:{err:x.err};if(vue=='prof'&&sec=='activite')refresh()}
const ilya=t=>{const s=Math.max(0,(Date.now()-t)/1000);return s<60?'à l’instant':s<3600?'il y a '+Math.round(s/60)+' min':new Date(t).toDateString()==new Date().toDateString()?'aujourd’hui à '+heure(t):jour(t)+' à '+heure(t)};
const mn=x=>!x?'–':x<1?'moins d’1 min':x<60?Math.round(x)+' min':Math.floor(x/60)+' h '+String(Math.round(x%60)).padStart(2,'0');
function activiteVue(){clearTimeout(tSV);
 if(!SV){chargerSuivi();return'<p class="mut">Chargement de l’activité…</p>'}
 tSV=setTimeout(()=>{if(distant&&vue=='prof'&&sec=='activite')chargerSuivi()},30000);
 if(SV.err)return`<p class="note">${SV.err=='action'?'Le script du classeur n’est pas à jour : recolle Code.gs dans Apps Script et déploie une nouvelle version.':esc(msgErr(SV.err))}</p>`;
 const loc=t=>t+(SV.decal||0),auj=new Date().toDateString(),L=[...SV.enLigne].sort((a,b)=>b.t-a.t),S=[...SV.eleves].sort((a,b)=>b.fin-a.fin);
 const A=S.filter(e=>new Date(loc(e.fin)).toDateString()==auj),noms=[...new Set(SV.journal.map(l=>l[2]))].sort((a,b)=>a.localeCompare(b,'fr'));
 const J=SV.journal.filter(l=>!jf||l[2]==jf).slice(0,150);
 return`<div class="kpi"><div><b>${L.length}</b><span class="small">en ligne maintenant</span></div><div><b>${A.length}</b><span class="small">actifs aujourd’hui</span></div><div><b>${mn(A.reduce((x,e)=>x+e.jour,0))}</b><span class="small">sur le site aujourd’hui</span></div><div><b>${S.length}</b><span class="small">élèves suivis</span></div></div>
 <section class="st" style="gap:0"><h2 style="margin-bottom:8px">En ligne maintenant</h2>${L.length?L.map(p=>`<div class="el"><div><b>${esc(p.nom)}</b> <span class="mut small">${esc(p.classe)}</span><br><span class="small">${esc(p.page||'')}</span></div><span class="tag enl">${ilya(loc(p.t))}</span></div>`).join(''):'<p class="mut">Personne pour l’instant.</p>'}</section>
 <section class="st"><h2>Par élève</h2>${S.length?`<div class="tscroll"><table class="tsuivi"><thead><tr><th>Élève</th><th>Classe</th><th>Dernière activité</th><th>Aujourd’hui</th><th>Total</th><th>Visites</th><th>Pages vues</th></tr></thead><tbody>${S.map(e=>`<tr><td><b>${esc(e.nom)}</b></td><td>${esc(e.classe)}</td><td>${ilya(loc(e.fin))}</td><td>${mn(e.jour)}</td><td>${mn(e.total)}</td><td>${e.visites}</td><td>${e.pages}</td></tr>`).join('')}</tbody></table></div>`:'<p class="mut">Aucune activité pour l’instant.</p>'}</section>
 <section class="st"><div class="row sp"><h2>Journal</h2><select id="jf" aria-label="Filtrer le journal"><option value="">Tous les élèves</option>${noms.map(n=>`<option${n==jf?' selected':''}>${esc(n)}</option>`).join('')}</select></div>
 ${J.length?`<ul class="journal">${J.map(l=>`<li><span class="mut small">${ilya(loc(l[0]))}</span><span><b>${esc(l[2])}</b> ${esc(l[3].charAt(0).toLowerCase()+l[3].slice(1))}${l[4]?` : ${esc(l[4])}`:''}</span></li>`).join('')}</ul>`:'<p class="mut">Rien pour l’instant.</p>'}</section>`}
const classe=()=>{const cl=[...new Set(B.el.map(e=>e.classe))];
 return`${cl.map(c=>`<section class="st" style="gap:0"><h2 style="margin-bottom:8px">${esc(c||'Sans classe')}</h2>${B.el.map((e,i)=>[e,i]).filter(([e])=>e.classe==c).map(([e,i])=>{const nd=TSV(e).filter(t=>e.done[t.id]).length,nt=CHV(e).filter(x=>String(e.txt[x.id]??'').trim()).length;
 return`<div class="el${i==B.cur?' cur':''}"><div><b>${esc(e.nom||'Élève sans nom')}</b>${i==B.cur?' <span class="tag A">Élève affiché</span>':''}<br><span class="mut small">${nd} QCM sur ${TSV(e).length} · ${nt} réponses de cours · envoyé le ${jour(e.date)} à ${heure(e.date)}</span></div><div class="row">${i==B.cur?'':`<button class="ghost" data-a="choisir" data-i="${i}">Ouvrir</button>`}<button class="ghost" data-a="supprD" data-i="${i}">Supprimer</button></div></div>`}).join('')}</section>`).join('')}`};
function lacunes(r){const f=CH.map(c=>[c,score(r,c)]).filter(x=>x[1]!=null&&x[1]<.75).sort((a,b)=>a[1]-b[1]);
 return`<section class="st"><h2>Les lacunes en détail</h2>${f.length?`<div>${f.map(([c,s])=>{const e=etat(s),su=[];
  SU.forEach(u=>u.ex.forEach((x,i)=>x.q.forEach((q,j)=>{const v=r.gs[u.id+i+j];if(q.c==c.id&&v!=null&&v!==''&&+v<q.p)su.push(`<li>${lab(u)}, ${nf(+v)} sur ${nf(q.p)} : ${T(q.e)}</li>`)})));
  return`<details id="l-${c.id}"><summary>${T(c.t)} <span class="mut" style="font-weight:400">(${MA[c.m]}, ${NV[c.n]})</span> <span class="tag ${e[0]}">${e[1]}</span></summary><div><ul>${fini(r,c)?c.q.map((d,i)=>{const k=r.qcm[c.id+i];return k===1?'':`<li><b>${T(d[0])}</b><br>${k?'Réponse donnée : '+T(d[k])+'.':'Sans réponse.'} Bonne réponse : ${T(d[1])}<br><span class="mut">${T(d[5])}</span></li>`}).join(''):''}${r.gt[c.id]!=null&&r.gt[c.id]<1?`<li><b>Question de cours ${r.gt[c.id]?'partielle':'non acquise'}.</b> À savoir : ${AT(c).map(T).join(' ; ')}.</li>`:''}${su.join('')}</ul></div></details>`}).join('')}</div>`:'<p>Aucun chapitre faible parmi ceux qui sont évalués.</p>'}</section>`}
function bilan(r){const tle=NIV(r).includes(4)&&!NIV(r).includes(2),m=tle?[moy(r,c=>c.n==1||c.n==3),moy(r,c=>c.n>3)]:[moy(r,c=>c.n==2),moy(r,c=>c.n==1||c.n==3)],tot=CHV(r).filter(c=>score(r,c)!=null).length;
 if(!tot)return`<p class="note">Aucun résultat pour ${esc(r.nom||'cet élève')}.</p>`;
 const [a,b]=tle?['première','terminale']:['seconde','première'];
 const avis=m[0]==null||m[1]==null?`Il manque un des deux niveaux pour conclure. Fais passer les tests de ${a} et de ${b}.`:m[0]<10?`Les bases de ${a} ne sont pas solides. Commence par elles : le travail de ${b} en dépend.`:m[1]<10?`La ${a} tient, c’est la ${b} qui bloque. Travaille directement les chapitres de l’année.`:'Le niveau général est correct. Cible les chapitres faibles et entraîne l’élève sur des sujets longs.';
 return`<p class="verdict">${avis}</p><div class="kpi">${TSV(r).map(t=>{const x=moy(r,c=>c.m==t.m&&c.n==t.n);return`<div class="${x!=null&&x<10?'low':''}"><b>${x==null?'–':nf(x)+'/20'}</b><span class="small">${nom(t)}</span></div>`}).join('')}</div>
 <p class="mut small">${tot} chapitres évalués sur ${CHV(r).length}.</p>${legende}
 ${TS.filter(t=>t.ch.some(c=>score(r,c)!=null)).map(t=>`<section><h2>${nom(t)}</h2>${t.ch.map(c=>{const s=score(r,c),e=etat(s),f=fini(r,c),b=f?c.q.filter((_,i)=>!r.qcm[c.id+i]).length:0,x=f?c.q.length-b-okq(r,c):0;return`<div class="ln"><span>${T(c.t)}${f&&(x||b)?`<br><span class="mut" style="font-size:14px">${[x?pl(x,'erreur'):'',b?b+' sans réponse':''].filter(Boolean).join(', ')}</span>`:''}</span><span class="bar"><i style="width:${100*(s||0)}%"></i></span><span class="tag ${e[0]}">${e[1]}</span></div>`}).join('')}</section>`).join('')}
 ${lacunes(r)}
 ${r.hist.length?`<section class="st"><h2>Anciens résultats</h2><ul>${r.hist.map(h=>{const t=TS.find(t=>t.id==h.t);return t?`<li>${nom(t)}, ${jour(+h.d)} : ${+h.s} sur ${t.q.length}</li>`:''}).join('')}</ul></section>`:''}`}
const sansCorr=()=>CORR?'':`<p class="note">Les corrigés ne sont pas chargés. ${API?'Reconnecte-toi à l’espace prof.':'Le fichier corriges.local.js est absent : lance <code>node prive/construire.js</code>.'}</p>`;
const theorie=r=>`${sansCorr()}${filtres(fq,'fq',r)}${barrePdf()}${TSV(r).filter(t=>fq=='tous'||fq==t.id).map(t=>`<section class="st" style="gap:0"><h2>${nom(t)}</h2>${t.ch.map(c=>`<div class="qc"><p><b>${T(c.th)}</b></p>${r.txt[c.id]?.trim()?`<p class="ans">${esc(r.txt[c.id])}</p>`:'<p class="mut">Pas de réponse écrite sur le site.</p>'}<div><b>Attendu</b><ul>${AT(c).map(a=>`<li>${T(a)}</li>`).join('')||'<li class="mut">Corrigé indisponible.</li>'}</ul></div><div class="row">${[[0,'Non acquis'],[.5,'Partiel'],[1,'Acquis']].map(([v,l])=>`<button data-a="noter" data-c="${c.id}" data-v="${v}" class="${(r.gt[c.id]??(r.tr[c.id]?0:null))===v?'go':'ghost'}" aria-pressed="${(r.gt[c.id]??(r.tr[c.id]?0:null))===v}">${l}</button>`).join('')}</div></div>`).join('')}</section>`).join('')}`;
const copies=r=>`${sansCorr()}<p class="mut small">Laisse vide ce qui n’a pas été traité : cela ne compte pas.</p><div>${SUV(r).map(u=>`<details id="g-${u.id}"><summary>${lab(u)} <span class="tag" id="tot-${u.id}">${totS(r,u)}</span></summary><div>${u.ex.map((e,i)=>`<section class="ex"><h3>Exercice ${i+1} : ${T(e.t)}</h3>${e.q.map((q,j)=>{const k=u.id+i+j;return`<div class="st" style="gap:6px;padding-bottom:12px"><p><b>${j+1}. ${T(q.e)}</b></p><p class="ans">${T(RC(k))||'<span class="mut">Corrigé indisponible.</span>'}</p><div class="row"><label for="n-${k}">Points sur ${nf(q.p)}</label><input class="pt" id="n-${k}" type="number" inputmode="decimal" min="0" max="${q.p}" step="0.25" data-g="${k}" data-u="${u.id}" value="${esc(r.gs[k])}"></div></div>`}).join('')}</section>`).join('')}</div></details>`).join('')}</div>`;
const eleves=r=>`<section class="st"><h2>Importer les résultats d’un élève</h2><p>Colle le code envoyé par l’élève.</p>
 <textarea id="imp" aria-label="Code de résultats à importer" placeholder="DS2:…" style="min-height:90px"></textarea><div class="row"><button class="go" data-a="importer">Importer</button></div></section>
 <section class="st" style="gap:0"><h2 style="margin-bottom:8px">Élèves sur cet appareil</h2>${B.el.map((e,i)=>{const nd=TSV(e).filter(t=>e.done[t.id]).length,ne=CH.filter(c=>score(e,c)!=null).length;
 return`<div class="el${i==B.cur?' cur':''}"><div><b>${esc(e.nom||'Élève sans nom')}</b>${i==B.cur?' <span class="tag A">Élève actif</span>':''}<br><span class="mut small">${nd} QCM sur ${TSV(e).length} · ${ne} chapitres évalués</span></div><div class="row">${i==B.cur?'':`<button class="ghost" data-a="choisir" data-i="${i}">Ouvrir</button>`}<button class="ghost" data-a="ecode" data-i="${i}">Copier son code</button>${B.el.length>1?`<button class="ghost" data-a="suppr" data-i="${i}">Supprimer</button>`:''}</div></div>`}).join('')}
 <textarea id="tcode" readonly hidden aria-label="Code de l’élève"></textarea></section>
 <section class="st"><h2>Nouvel élève sur cet appareil</h2><div class="row"><input id="nvnom" maxlength="40" placeholder="Prénom" aria-label="Prénom du nouvel élève"><button class="go" data-a="ajout">Ajouter</button></div></section>`;

function planifier(r,nb){const S={},poids=id=>CH.filter(c=>c.pre.includes(id)).reduce((a,c)=>a+1+poids(c.id),0);
 const todo=new Set;CH.forEach(c=>{S[c.id]=score(r,c);if(S[c.id]!=null&&S[c.id]<.75)todo.add(c.id)});
 const out=[];let tour=0,n=0;
 while(todo.size){const pret=[...todo].filter(id=>!by[id].pre.some(p=>todo.has(p)));
  let g=pret.filter(id=>(by[id].m=='M')==(tour%2==0));if(!g.length)g=pret;tour++;
  g.sort((a,b)=>by[b].n-by[a].n||poids(b)-poids(a)||S[a]-S[b]);const id=g[0],c=by[id];todo.delete(id);
  const s=S[id]<.45?['Reprendre le cours et refaire les exemples','Exercices, puis nouveau contrôle']:['Revoir les points manqués, puis exercices'];
  for(const x of s){out.push([c,x]);if(++n%6==0&&(todo.size||x!=s.at(-1)))out.push([null,'Mini-évaluation sur les dernières séances'])}}
 if(out.length)out.push([null,'Composition complète, pour mesurer les progrès']);
 const w=[];out.forEach((x,i)=>{const k=Math.floor(i/nb);(w[k]??=[]).push(x)});return w}
const plan=r=>{const w=planifier(r,B.nb),cv=CHV(r),nt=cv.filter(c=>score(r,c)==null).length;
 return`<div class="row"><label for="nb">Séances par semaine</label><select id="nb">${[1,2,3,4,5,6].map(n=>`<option ${n==B.nb?'selected':''}>${n}</option>`).join('')}</select>${w.length?'<button class="ghost" data-a="cplan">Copier le programme</button>':''}</div>
 ${w.length?`<p>${pl(w.length,'semaine')} et ${w.flat().length} séances.</p>`:`<p class="note">${nt==cv.length?'Il faut au moins un test terminé.':'Aucun chapitre faible parmi ceux qui sont évalués.'}</p>`}${nt&&nt<cv.length?`<p class="note">${nt} chapitres ne sont pas encore évalués. Ils ne figurent pas dans ce programme.</p>`:''}
 <div>${w.map((s,i)=>`<div class="wk"><h3>Semaine ${i+1}</h3><ul>${s.map(([c,x])=>`<li>${c?`<b>${MA[c.m]} : ${T(c.t)}</b> (${NV[c.n]})<br>`:''}${x}</li>`).join('')}</ul></div>`).join('')}</div><textarea id="tplan" readonly hidden aria-label="Programme en texte"></textarea>`};

const charge=src=>new Promise((ok,ko)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=ko;document.head.append(s)});
let libs=null;
const chargerLibs=()=>libs??=(async()=>{if(!window.html2canvas)await charge('vendor/html2canvas.min.js');if(!window.jspdf)await charge('vendor/jspdf.umd.min.js')})().catch(e=>{libs=null;throw e});
const NOTE={0:'Non acquis',.5:'Partiel',1:'Acquis'};
const slug=s=>fold(s).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
function blocsPdf(){const r=me(),ts=TSV(r).filter(t=>fq=='tous'||fq==t.id),bl=[],v=mpdf=='vierge',corr=mpdf=='corr';
 const quoi=fq=='tous'?'Toutes les matières':nom(TS.find(t=>t.id==fq)),date=new Date().toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'});
 const lignes=`<div class="pl">${'<i></i>'.repeat(6)}</div>`;
 bl.push(`<div class="pb p0"><h1>Questions de cours${corr?' : correction':''}</h1><p>${v?'Nom et prénom : …………………………………………… · ':r.nom?'<b>'+esc(r.nom)+'</b> · ':''}${quoi}${v?'':' · '+date}</p></div>`);
 for(const t of ts){let first=true;for(const c of t.ch){const a=v?'':r.txt[c.id]?.trim();
  bl.push(`<div class="pb">${first?`<h2>${nom(t)}</h2>`:''}<p class="pq"><b>${T(c.th)}</b></p><p class="pc">${T(c.t)}</p>${a?`<div class="pa">${esc(a)}</div>`:corr?'<p class="pc">Pas de réponse écrite sur le site.</p>':lignes}
  ${corr?`<div class="px"><b>Attendu</b><ul>${AT(c).map(x=>`<li>${T(x)}</li>`).join('')}</ul><p><b>Note :</b> ${NOTE[r.gt[c.id]]??'pas encore notée'}</p></div>`:''}</div>`);first=false}}
 return bl}
const boite=(bl,cl)=>{const b=document.createElement('div');b.className='pdfdoc '+cl;b.innerHTML=bl.join('');document.body.append(b);return b};
function imprimerQ(){const box=boite(blocsPdf(),'imp');document.body.classList.add('pz');
 const fin=()=>{box.remove();document.body.classList.remove('pz')};addEventListener('afterprint',fin,{once:true});
 try{print()}catch{fin();toast('Impression impossible ici.')}}
async function exportPdf(b){const bl=blocsPdf(),m=$('#pdfmsg');
 if(!enHaut)return toast('L’export PDF ne fonctionne pas dans cet aperçu : ouvre le site directement dans ton navigateur.');
 b.disabled=true;const box=boite(bl,'ecran');
 try{m.textContent='Préparation du PDF…';await chargerLibs();await document.fonts?.ready;
  const pdf=new window.jspdf.jsPDF({unit:'mm',format:'a4'}),W=210,H=297,mx=15,mt=15,mb=16,cw=W-2*mx,els=[...box.children];let y=mt;
  for(let i=0;i<els.length;i++){m.textContent=`Création du PDF : ${i+1} sur ${els.length}`;
   const cv=await window.html2canvas(els[i],{scale:2,backgroundColor:'#ffffff',logging:false,scrollX:0,scrollY:0,windowWidth:1200});
   const k=cw/cv.width;let sy=0;
   while(sy<cv.height){const place=Math.floor((H-mb-y)/k),reste=cv.height-sy;
    if(reste>place&&sy==0&&y>mt){pdf.addPage();y=mt;continue}
    const h=Math.min(reste,place),part=document.createElement('canvas');part.width=cv.width;part.height=h;
    part.getContext('2d').drawImage(cv,0,sy,cv.width,h,0,0,cv.width,h);
    pdf.addImage(part.toDataURL('image/jpeg',.9),'JPEG',mx,y,cw,h*k);
    sy+=h;y+=h*k;if(sy<cv.height){pdf.addPage();y=mt}}}
  const n=pdf.getNumberOfPages();for(let i=1;i<=n;i++){pdf.setPage(i);pdf.setFontSize(9);pdf.setTextColor(120);pdf.text(`${i} / ${n}`,W-mx,H-8,{align:'right'})}
  pdf.save(['questions-de-cours',{corr:'corrige',rep:'reponses',vierge:'vierges'}[mpdf],mpdf=='vierge'?'':slug(me().nom)].filter(Boolean).join('-')+'.pdf');
  m.textContent='';toast('PDF téléchargé.')}
 catch(e){console.error(e);m.textContent='';toast('Le PDF n’a pas pu être créé. La fenêtre d’impression s’ouvre : choisis « Enregistrer au format PDF ».');setTimeout(imprimerQ,600)}
 finally{box.remove();b.disabled=false}}

const VUES={accueil,tests,questions,sujets,cours,prof};
let vue='';
function draw(top){chargeT();const h=location.hash.slice(1)||'accueil',i=h.indexOf('-'),a=i<0?h:h.slice(0,i),b=i<0?'':h.slice(i+1);
 const ouv=top?[]:[...app.querySelectorAll('details[open][id]')].map(d=>d.id);
 const f=document.activeElement?.id,y=scrollY;
 const lc=a=='lecon'||(a=='cours'&&b&&LEC[b]);
 const ins=API&&!distant&&a!='prof'&&(modif||!inscrit(me()));
 app.innerHTML=ins?inscription():a=='qcm'?qcm(b):a=='sujet'?sujet(b):lc?lecon(b):(VUES[a]||accueil)();
 app.querySelectorAll('[data-w]').forEach(e=>{try{XP[e.dataset.w]?.(e)}catch(x){console.error(x)}});
 vue=a;if(a!='questions')enCours.clear();if(a!='qcm')stopDc();veille(besoinVeille());
 if(!ins&&!distant){const lp=libPage(a,b,lc);if(lp!=lpage){lpage=lp;suivre('page',lp)}}
 ouv.forEach(i=>{const d=document.getElementById(i);if(d)d.open=true});
 const nav=a=='qcm'?'tests':a=='sujet'?'sujets':a=='lecon'?'cours':a;
 document.querySelectorAll('.top nav a').forEach(l=>l.hash.slice(1)==nav?l.setAttribute('aria-current','page'):l.removeAttribute('aria-current'));
 const tt=lc?plain(by[b]?.t||'Leçon'):{tests:'QCM',qcm:'QCM',questions:'Questions de cours',sujets:'Sujets',sujet:'Sujet',cours:'Cours',prof:'Espace prof'}[a];
 document.title=(tt?tt+' · ':'')+'Renforcement';
 if(top){const d=!lc&&a=='cours'&&b&&document.getElementById('c-'+b);if(d){d.open=true;d.scrollIntoView()}else{scrollTo(0,0);app.focus({preventScroll:true})}}
 else{scrollTo(0,y);if(f){const e=document.getElementById(f);if(e&&e.tagName!='BUTTON')e.focus({preventScroll:true})}}
 tick()}
addEventListener('hashchange',()=>draw(true));
const refresh=()=>draw(false);

let avance,examen=null,sanction='',wl=null,dc=null;const enCours=new Set;
const stopDc=()=>{if(dc){clearInterval(dc.t);dc=null}};
function lancer(id){if(dc?.id===id)return;stopDc();dc={id,n:5};
 dc.t=setInterval(()=>{if(vue!='qcm'||location.hash!='#qcm-'+id||document.visibilityState!='visible')return stopDc();
  if(--dc.n>0){const e=$('#dcn');if(e)e.textContent=dc.n;return}stopDc();examen=id;draw(true)},1000)}
const besoinVeille=()=>!ok&&!distant&&(vue=='qcm'&&!!examen||vue=='questions');
async function veille(on){try{if(on&&!wl&&navigator.wakeLock&&document.visibilityState=='visible'){wl=await navigator.wakeLock.request('screen');wl.addEventListener('release',()=>{wl=null})}else if(!on&&wl){const w=wl;wl=null;await w.release()}}catch{}}
function sortie(){if(ok||distant)return;const r=me();let fait=false;
 const t=examen&&TS.find(t=>t.id==examen);examen=null;
 if(t&&!r.done[t.id]){t.q.forEach(q=>{r.qcm[q.id]=0});r.done[t.id]=r.tr[t.id]=Date.now();delete pos[t.id];suivre('sortie','QCM '+nom(t));sanction='Tu as quitté la page : 0.';fait=true}
 if(vue=='questions'){const a=document.activeElement?.dataset?.txt,ids=[...new Set([...enCours,...(a?[a]:[])])].filter(id=>by[id]&&!r.tr[id]);enCours.clear();
  if(ids.length){ids.forEach(id=>{r.tr[id]=Date.now()});suivre('sortie',ids.map(id=>plain(by[id].t)).join(' ; '));sanction='Tu as quitté l’onglet : 0.';fait=true}}
 if(fait){save();refresh();if(inscrit(r))aEnvoyer(1000)}}
const act={
 rep(d,b){const r=me(),prev=d.q in r.qcm;r.qcm[d.q]=+d.k;save();clearTimeout(avance);
  const t=TS.find(t=>t.q.some(q=>q.id==d.q)),i=t.q.findIndex(q=>q.id==d.q);
  refresh();app.querySelector(`[data-q="${d.q}"][data-k="${d.k}"]`)?.focus({preventScroll:true});
  if(!prev&&i<t.q.length-1)avance=setTimeout(()=>{if(location.hash=='#qcm-'+t.id&&pos[t.id]==i){pos[t.id]=i+1;draw(true)}},450)},
 aller(d){clearTimeout(avance);pos[d.t]=+d.i;draw(true)},
 finir(d,b){if(!confirme(b,'Confirmer : terminer et corriger'))return;const t=TS.find(t=>t.id==d.t);examen=null;t.q.forEach(q=>{me().qcm[q.id]??=0});me().done[d.t]=Date.now();save();suivre('qcm',`${nom(t)} : ${bons(me(),t)}/${t.q.length} · ${reussi(me(),t)?'validé':'à refaire'}`);draw(true);toast(reussi(me(),t)?'Test validé !':'En dessous de la moyenne : test à refaire.');aEnvoyer(800,'Résultats envoyés à ton prof.')},
 changer(){modif=true;draw(true)},
 annulerModif(){modif=false;draw(true)},
 actualiser(d,b){actualiser(b)},
 async supprD(d,b){if(!confirme(b,'Confirmer : supprimer du classeur'))return;const r=B.el[+d.i],x=await appel({a:'suppr',jeton:JET,cle:r.cle});if(!x.ok)return toast(msgErr(x.err));toast(r.nom+' supprimé du classeur.');actualiser()},
 refaire(d,b){const t=TS.find(t=>t.id==d.t),r=me();if(!aRefaire(r,t)&&!confirme(b,'Confirmer : tout recommencer'))return;r.hist.push({t:t.id,d:r.done[t.id],s:t.q.filter(q=>r.qcm[q.id]===1).length});delete r.tr[t.id];suivre('refaire',nom(t));t.q.forEach(q=>delete r.qcm[q.id]);delete r.done[t.id];delete pos[t.id];save();draw(true);aEnvoyer(3000)},
 fq(d){fq=d.v;refresh()},
 pdf(d,b){exportPdf(b)},
 etape(d,b){const s=b.closest('.lguide'),n=s.querySelector('li[hidden]');if(n){n.hidden=false;n.classList.add('vu')}if(!s.querySelector('li[hidden]'))b.closest('.row').hidden=true},
 etapes(d,b){const s=b.closest('.lguide');s.querySelectorAll('li[hidden]').forEach(l=>l.hidden=false);b.closest('.row').hidden=true},
 lv(d,b){const c=b.closest('.qc');if(c.classList.contains('fait'))return;const z=c.closest('.qz'),bon=d.j==='0',jsp=d.j==='x',i=[...z.querySelectorAll('.qc')].indexOf(c);
  c.classList.add('fait',bon?'juste':jsp?'passe':'faux');b.classList.add('choisi');
  c.querySelectorAll('.qco button').forEach(x=>{x.disabled=true;if(x.dataset.j==='0')x.classList.add('ok')});if(!bon&&!jsp){b.classList.add('ko');const w=c.querySelector(`.qpq[data-j="${d.j}"]`);if(w)w.hidden=false}
  c.querySelector('.qcs').textContent=bon?'✓':jsp?'?':'✗';
  c.querySelector('.qcv').innerHTML=bon?'<b>Bravo, c’est juste !</b>':jsp?'<b>Pas de souci.</b> La bonne réponse est en vert.':'<b>Pas tout à fait.</b> La bonne réponse est en vert.';
  const f=c.querySelector('.qcf');f.hidden=false;if(bon)z.dataset.ok=+z.dataset.ok+1;z.querySelectorAll('.qzd i')[i].className=bon?'v':jsp?'p':'r';
  f.querySelector('button').focus({preventScroll:true})},
 lvn(d,b){const c=b.closest('.qc'),z=c.closest('.qz'),L=[...z.querySelectorAll('.qc')],i=L.indexOf(c),n=L[i+1];c.hidden=true;
  if(n){n.hidden=false;z.querySelector('.qzp').textContent=`Question ${i+2} sur ${L.length}`;z.querySelectorAll('.qzd i')[i+1].classList.add('on');n.querySelector('button').focus({preventScroll:true});return}
  const k=+z.dataset.ok,f=z.querySelector('.qcfin');suivre('quiz',`${plain(by[z.dataset.c]?.t||'')} : ${k}/${L.length}`);z.querySelector('.qzp').textContent='Terminé';f.querySelector('.mark').textContent=`${k} / ${L.length}`;
  f.querySelector('.qcm2').textContent=k==L.length?'Parfait : tu as tout compris.':k>=L.length/2?'Bien joué. Relis les explications des questions manquées.':'Relis les blocs de la leçon, puis recommence.';f.hidden=false;f.querySelector('button').focus({preventScroll:true})},
 exind(d,b){b.closest('.exo').querySelector('.exind').hidden=false;b.remove()},
 excor(d,b){const a=b.closest('.exo');a.querySelector('.excor').hidden=false;b.closest('.row').remove()},
 lvr(d,b){const z=b.closest('.qz'),L=z.querySelectorAll('.qc');z.dataset.ok=0;z.querySelector('.qcfin').hidden=true;
  L.forEach((c,i)=>{c.hidden=!!i;c.className='qc';c.querySelector('.qcs').textContent='';c.querySelector('.qcf').hidden=true;c.querySelectorAll('.qpq').forEach(x=>x.hidden=true);c.querySelectorAll('.qco button').forEach(x=>{x.disabled=false;x.classList.remove('ok','ko','choisi')})});
  z.querySelectorAll('.qzd i').forEach((x,i)=>x.className=i?'':'on');z.querySelector('.qzp').textContent=`Question 1 sur ${L.length}`;L[0].querySelector('button').focus({preventScroll:true})},
 imprq(){imprimerQ()},
 mpdf(d){mpdf=d.v;refresh()},
 fc(d){fc=d.v;refresh()},
 chrono(d){me().dev[d.u]={start:Date.now()};save();suivre('chrono',lab(SU.find(u=>u.id==d.u)));refresh();toast('Chrono lancé. Bon courage !')},
 rendre(d,b){if(!confirme(b,'Confirmer : copie terminée'))return;me().dev[d.u].fin=Date.now();save();suivre('rendu',lab(SU.find(u=>u.id==d.u)));refresh();aEnvoyer(800)},
 annuler(d,b){if(!confirme(b,'Confirmer : remettre à zéro'))return;delete me().dev[d.u];save();refresh()},
 imprimer(){try{print()}catch{toast('Impression impossible ici.')}},
 oubli(d,b){if(!confirme(b,'Confirmer : effacer toutes les données'))return;B={el:[vide()],cur:0,nb:3};pos={};save();setCode(null);setOk(false);refresh();toast('Données effacées. Crée un nouveau code.')},
 verrou(){if(distant){fermerDistant();refresh();return toast('Déconnecté.')}setOk(false);CORR=null;libsCorr=null;refresh()},
 sec(d){sec=d.s;refresh()},
 noter(d){const r=me(),v=+d.v;if(r.gt[d.c]===v)delete r.gt[d.c];else r.gt[d.c]=v;save();refresh()},
 importer(){const v=$('#imp').value;if(!v.trim())return toast('Colle d’abord le code de l’élève.');if(importer(v))refresh()},
 choisir(d){B.cur=+d.i;save();refresh();toast('Élève actif : '+(me().nom||'sans nom')+'.')},
 ecode(d){copie(codeDe(B.el[+d.i]),$('#tcode'))},
 suppr(d,b){if(!confirme(b,'Confirmer la suppression'))return;B.el.splice(+d.i,1);if(B.cur>=B.el.length||B.cur==+d.i)B.cur=0;else if(B.cur>+d.i)B.cur--;save();refresh()},
 ajout(){const n=$('#nvnom').value.trim();B.el.push(vide(n.slice(0,40)));B.cur=B.el.length-1;pos={};save();refresh();toast('Élève ajouté : '+(n||'sans nom')+'.')},
 cplan(){const r=me();copie('Programme'+(r.nom?' de '+r.nom:'')+'\n'+planifier(r,B.nb).map((s,i)=>`\nSemaine ${i+1}\n`+s.map(([c,x])=>'- '+(c?`${MA[c.m]}, ${plain(c.t)} (${NV[c.n]}) : `:'')+x).join('\n')).join('\n'),$('#tplan'))}
};
app.addEventListener('click',e=>{const v=e.target.closest('a.vcard');if(v)suivre('video',v.querySelector('.vt')?.textContent);const b=e.target.closest('[data-a]');if(b&&act[b.dataset.a]){e.preventDefault();act[b.dataset.a](b.dataset,b)}});
app.addEventListener('submit',async e=>{if(e.target.id=='finsc'){e.preventDefault();return inscrire(e.target)}
 if(e.target.id!='fgate')return;e.preventDefault();
 if(API){const p=$('#pin').value,m=$('#gmsg'),b=e.target.querySelector('button');if(!p)return;b.disabled=true;m.textContent='Connexion…';
  const x=await appel({a:'prof',mdp:p});b.disabled=false;
  if(!x.ok){m.textContent=msgErr(x.err);$('#pin').select();return}
  ouvrirDistant(x);sec='bilan';refresh();return toast(pl(B.el.length,'élève')+' dans le classeur.')}
 const p=$('#pin').value.trim(),m=$('#gmsg'),c=getCode();
 if(c){if(hashc(p)===c){setOk(true);refresh()}else{m.textContent='Code incorrect.';$('#pin').select()}return}
 if(!/^\d{4,}$/.test(p)){m.textContent='Le code doit contenir au moins 4 chiffres.';return}
 if(p!==$('#pin2').value.trim()){m.textContent='Les deux codes sont différents.';return}
 setCode(hashc(p));setOk(true);refresh();toast('Code créé. Garde-le pour toi.')});
app.addEventListener('input',e=>{const t=e.target,d=t.dataset;
 if(t.id=='classe'){me().classe=t.value.trim().slice(0,20)}
 else if(t.id=='ccode'){B.cc=t.value.trim().slice(0,30)}
 else if(t.id=='nom'){me().nom=t.value.trim().slice(0,40);const h=$('.hello');if(h)h.textContent=me().nom?'Bonjour '+me().nom+' !':'Bienvenue !'}
 else if(d.txt){const av=String(me().txt[d.txt]??'');if(me().tr[d.txt]){t.value=av;return}if(t.value.length-av.length>40){t.value=av;return toast('Le copier-coller est désactivé ici.')}enCours.add(d.txt);me().txt[d.txt]=t.value;if(!tape.has(d.txt)){tape.add(d.txt);suivre('cours',by[d.txt]?.t)}const s=$('#s-'+d.txt);if(s)s.textContent=t.value.trim()?'Enregistré':'';aEnvoyer(20000)}
 else if(t.id=='cq'){cq=t.value;$('#liste').innerHTML=listeCours();return}
 else if(d.g){const r=me();if(t.value==='')delete r.gs[d.g];else if(!isNaN(+t.value))r.gs[d.g]=Math.max(0,Math.min(+t.max,+t.value));$('#tot-'+d.u).textContent=totS(r,SU.find(u=>u.id==d.u))}
 else return;save()});
app.addEventListener('change',e=>{const t=e.target;
 if(t.dataset.g&&t.value!==''){const v=me().gs[t.dataset.g];t.value=v??''}
 if(t.id=='nb'){B.nb=+t.value;save();refresh()}
 if(t.id=='jf'){jf=t.value;refresh()}
 if(t.id=='eleve'){B.cur=+t.value;pos={};save();refresh()}});
addEventListener('keydown',e=>{if(vue!='qcm'||e.ctrlKey||e.metaKey||e.altKey||/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName))return;
 const k=e.key.toLowerCase(),i='abcd'.indexOf(k),bs=[...app.querySelectorAll('.opt button')];
 if(i>=0&&k.length==1&&bs[i]){e.preventDefault();bs[i].click()}
 else if((k=='?'||k=='0')&&bs[4]){e.preventDefault();bs[4].click()}
 else if(k=='arrowright'){const b=app.querySelector('#suiv');if(b){e.preventDefault();b.click()}}
 else if(k=='arrowleft'){const b=app.querySelector('[data-a=aller]:not([disabled])');if(b&&b.textContent=='Précédente'){e.preventDefault();b.click()}}});

async function inscrire(f){const m=$('#imsg'),b=f.querySelector('[type=submit]'),v=id=>$(id).value.trim().replace(/\s+/g,' ');
 const n=v('#inom').slice(0,40),c=v('#icl').slice(0,20),k=v('#icode').slice(0,30);
 if(!n)return m.textContent='Écris ton prénom et ton nom.',$('#inom').focus();
 if(!c)return m.textContent='Choisis ta classe.',$('#icl').focus();
 if(!k)return m.textContent='Écris le code donné par ton prof.',$('#icode').focus();
 const r=me(),change=n!=r.nom||c!=r.classe;r.nom=n;r.classe=c;B.cc=k;if(change)r.env=0;r.err='';save();
 b.disabled=true;m.textContent='Vérification du code…';const x=await envoyer();b.disabled=false;
 if(x.ok){modif=false;suivre('visite',appareil());draw(true);setTimeout(envoyerSuivi,4000);return toast('C’est parti, '+n.split(' ')[0]+' !')}
 if(PASSAGER.includes(x.err)){r.att=1;r.err='';save();modif=false;suivre('visite',appareil());draw(true);aEnvoyer(15000);return toast(x.err=='reseau'?'Pas de connexion : tes résultats partiront dès que le réseau revient.':'Ton inscription sera envoyée dans un instant.')}
 r.err='';save();m.textContent=msgErr(x.err)}
addEventListener('online',()=>{if(inscrit(me())&&me().att)aEnvoyer(1500)});
['pointerdown','keydown','scroll','touchstart','input'].forEach(n=>addEventListener(n,()=>{geste=Date.now()},{passive:true,capture:true}));
setInterval(()=>{if(document.visibilityState=='visible'&&Date.now()-geste<120000&&inscrit(me())&&!distant){actif+=5;garderFile()}},5000);
setInterval(()=>envoyerSuivi(),60000);setTimeout(()=>envoyerSuivi(),5000);
addEventListener('visibilitychange',()=>{if(document.visibilityState=='hidden'){sortie();envoyerSuivi(true)}else{veille(besoinVeille());if(vue=='qcm'&&!examen&&!dc)refresh();if(sanction){toast(sanction);sanction=''}}});
['paste','drop'].forEach(n=>app.addEventListener(n,e=>{if(e.target.matches?.('textarea[data-txt]')){e.preventDefault();toast('Le copier-coller est désactivé ici.')}}));
app.addEventListener('beforeinput',e=>{if(e.target.matches?.('textarea[data-txt]')&&/^insertFrom/.test(e.inputType)){e.preventDefault();toast('Le copier-coller est désactivé ici.')}});

const start=d=>{charger();if(d?.B?.el){B={...d.B,el:d.B.el.map(norm)};pos=d.pos||{};sec=d.sec||sec;fq=d.fq||fq;fc=d.fc||fc;cq=d.cq||''}coherent();if(nouvelleVisite())suivre('visite',appareil());draw(true);
 let j=null;try{j=API&&sessionStorage.getItem('diag-s2-jeton')}catch{}
 if(API&&inscrit(me())&&me().att&&!me().err)aEnvoyer(3000);
 if(j)appel({a:'liste',jeton:j,corr:1}).then(x=>{if(x.ok){JET=j;ouvrirDistant(x);if(vue=='prof')refresh()}else try{sessionStorage.removeItem('diag-s2-jeton')}catch{}})};
addEventListener('pagehide',()=>{if(distant&&sale.size)synchro(true);
 else if(API&&!distant&&tEnv&&me().att&&!envoiEnCours){const r=me();appel({a:'envoi',appareil:DK,code:B.cc,nom:r.nom,classe:r.classe,data:{nom:r.nom,classe:r.classe,qcm:r.qcm,done:r.done,txt:r.txt,hist:r.hist,dev:r.dev,tr:r.tr},resume:resume(r)},true)}});
start();
}
