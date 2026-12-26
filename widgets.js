const ILL={},W={};
{
const nfr=(x,d=2)=>(+x).toLocaleString('fr-FR',{maximumFractionDigits:d});
const sci=x=>{if(!x)return'0';const e=Math.floor(Math.log10(x)),m=x/10**e;return`${nfr(m,2)} × 10<sup>${e}</sup>`};
const calme=matchMedia('(prefers-reduced-motion: reduce)').matches;
let uid=0;const nid=p=>p+'-'+(++uid);
const q=(el,s)=>el.querySelector(s);

ILL.champ=`<svg viewBox="0 0 320 270" role="img" aria-label="Un champ carré de 49 mètres carrés, de 7 mètres de côté">
 <rect x="62" y="22" width="196" height="196" rx="4" fill="#cfe8b5" stroke="#4f8a2f" stroke-width="3"/>
 ${[1,2,3,4,5,6].map(i=>`<path d="M${62+i*28} 22V218M62 ${22+i*28}H258" stroke="#a9cf8c" stroke-width="1.5"/>`).join('')}
 <rect x="112" y="98" width="96" height="44" rx="8" fill="#fff" opacity=".85"/>
 <text x="160" y="129" text-anchor="middle" font-size="26" font-weight="700" fill="#2f5a1a">49 m²</text>
 <path d="M62 240H258" stroke="var(--ink)" stroke-width="2"/><path d="M62 233v14M258 233v14" stroke="var(--ink)" stroke-width="2"/>
 <text x="160" y="264" text-anchor="middle" font-size="18" font-weight="700" fill="var(--ink)">côté = √49 = 7 m</text>
 <path d="M40 22V218" stroke="var(--ink)" stroke-width="2"/><path d="M33 22h14M33 218h14" stroke="var(--ink)" stroke-width="2"/>
 <text x="26" y="124" text-anchor="middle" font-size="18" font-weight="700" fill="var(--ink)" transform="rotate(-90 26 124)">7 m</text>
</svg>`;

ILL.pytha=`<svg viewBox="-5.2 -8.2 13.6 12" role="img" aria-label="Trois carrés d’aires 9, 16 et 25 posés sur les côtés d’un triangle rectangle de côtés 3, 4 et 5">
 <path d="M0 0H3V3H0Z" fill="#c9d0ff" stroke="#2433a8" stroke-width=".08"/>
 <path d="M0 0V-4H-4V0Z" fill="#ffe58a" stroke="#b58900" stroke-width=".08"/>
 <path d="M3 0L0 -4L4 -7L7 -3Z" fill="#ffc4cc" stroke="#c8203a" stroke-width=".08"/>
 <path d="M0 0H3L0 -4Z" fill="var(--paper)" stroke="var(--ink)" stroke-width=".1"/>
 <path d="M0 -.45H.45V0" fill="none" stroke="var(--ink)" stroke-width=".06"/>
 <g font-weight="700" text-anchor="middle" font-size=".72">
  <text x="1.5" y="1.75" fill="#2433a8">3² = 9</text><text x="-2" y="-1.75" fill="#7a5c00">4² = 16</text><text x="3.5" y="-3.25" fill="#a3172d">5² = 25</text>
 </g>
 <text x="1.6" y="3.75" font-size=".62" text-anchor="middle" fill="var(--soft)">9 + 16 = 25, mais 3 + 4 = 7 ≠ 5</text>
</svg>`;

ILL.eau=`<svg viewBox="0 0 360 270" role="img" aria-label="Un château d’eau relié à un robinet par un tuyau qui se rétrécit">
 <path d="M0 246H360" stroke="var(--line)" stroke-width="3"/>
 <path d="M46 246L60 116M98 246L84 116M52 190H92M56 150H88" stroke="var(--soft)" stroke-width="5" stroke-linecap="round"/>
 <rect x="26" y="40" width="92" height="78" rx="10" fill="var(--band)"/>
 <rect x="34" y="62" width="76" height="48" rx="5" fill="#5e9cf2"/>
 <path d="M34 66q10-6 19 0t19 0 19 0 19 0" fill="none" stroke="#bcd7ff" stroke-width="3"/>
 <text x="72" y="32" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">château d’eau</text>
 <path d="M72 118V222H170" fill="none" stroke="#9aa3c7" stroke-width="16"/>
 <path d="M72 118V222H170" fill="none" stroke="#5e9cf2" stroke-width="9"/>
 <path d="M170 222H232" fill="none" stroke="#9aa3c7" stroke-width="8"/>
 <path d="M170 222H232" fill="none" stroke="#5e9cf2" stroke-width="3"/>
 <path d="M232 222H306V176H332" fill="none" stroke="#9aa3c7" stroke-width="16" stroke-linejoin="round"/>
 <path d="M232 222H306V176H332" fill="none" stroke="#5e9cf2" stroke-width="9" stroke-linejoin="round"/>
 <path d="M336 190q-4 8 0 12q4-4 0-12M336 210q-4 8 0 12q4-4 0-12" fill="#5e9cf2"/>
 <path d="M140 62V206" stroke="#c8203a" stroke-width="2.5"/><path d="M134 72l6-10 6 10M134 196l6 10 6-10" fill="none" stroke="#c8203a" stroke-width="2.5"/>
 <text x="150" y="122" font-size="14" font-weight="700" fill="#c8203a">hauteur</text><text x="150" y="140" font-size="14" fill="var(--ink)">= tension U</text>
 <text x="201" y="252" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">tuyau étroit</text><text x="201" y="267" text-anchor="middle" font-size="13" fill="var(--ink)">= résistance R</text>
 <text x="354" y="150" text-anchor="end" font-size="13" font-weight="700" fill="var(--ink)">débit</text><text x="354" y="166" text-anchor="end" font-size="13" fill="var(--ink)">= intensité I</text>
</svg>`;

ILL.oeufs=(()=>{let e='',d='';for(let j=0;j<5;j++)for(let i=0;i<6;i++)e+=`<ellipse cx="${30+i*25}" cy="${62+j*24}" rx="9.5" ry="11" fill="#fffaf0" stroke="#d6b87c" stroke-width="1.5"/>`;
 let h=11;for(let k=0;k<170;k++){h=(h*1103515245+12345)>>>0;const x=206+(h>>>8)%140;h=(h*1103515245+12345)>>>0;const y=46+(h>>>8)%118;d+=`<circle cx="${x}" cy="${y}" r="1.7"/>`}
 return`<svg viewBox="0 0 364 238" role="img" aria-label="Un plateau de 30 œufs à côté d’un paquet d’une mole d’atomes">
 <rect x="10" y="44" width="170" height="132" rx="12" fill="#e9d3a6"/>${e}
 <text x="95" y="200" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">1 plateau</text><text x="95" y="217" text-anchor="middle" font-size="13" fill="var(--ink)">= 30 œufs</text>
 <rect x="198" y="38" width="156" height="134" rx="12" fill="var(--field)" stroke="var(--pen)" stroke-width="2.5"/><g fill="var(--pen)">${d}</g>
 <text x="276" y="200" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">1 mole</text><text x="276" y="217" text-anchor="middle" font-size="13" fill="var(--ink)">= 6,02 × 10²³ atomes</text>
 <text x="276" y="233" text-anchor="middle" font-size="10.5" fill="var(--soft)">les points : un minuscule aperçu</text>
</svg>`})();

W.carre=el=>{const id=nid('aire');
 let grid='';for(let i=0;i<=10;i++)grid+=`<path d="M${i} 0V10M0 ${i}H10" stroke="var(--rule)" stroke-width=".04"/>`;
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${id}">Aire du carré : <b class="wa"></b></label><input type="range" id="${id}" min="1" max="100" step="1" value="49">
 <p class="wbig"></p><p class="wnote"></p><p class="mut small">Chaque petite case mesure 1 m².</p></div>
 <svg class="wsvg" viewBox="-0.4 -0.4 10.8 11.4" role="img" aria-label="Carré dont on fait varier l’aire">${grid}<rect class="sq" fill="#c9d0ff" fill-opacity=".85" stroke="#2433a8" stroke-width=".08"/><text class="ls" font-size=".5" font-weight="700" text-anchor="middle" fill="var(--ink)"></text></svg></div>`;
 const r=q(el,'input'),up=()=>{const a=+r.value,s=Math.sqrt(a),k=Math.floor(s),ent=k*k==a,sq=q(el,'.sq'),ls=q(el,'.ls');
  sq.setAttribute('x',0);sq.setAttribute('y',10-s);sq.setAttribute('width',s);sq.setAttribute('height',s);
  ls.setAttribute('x',s/2);ls.setAttribute('y',10.75);ls.textContent='côté '+(ent?'':'≈ ')+nfr(s)+' m';
  q(el,'.wa').textContent=a+' m²';
  q(el,'.wbig').innerHTML=`Côté = √${a} ${ent?'=':'≈'} <b>${nfr(s)} m</b>`;
  q(el,'.wnote').textContent=ent?`${a} est un carré parfait : ${k} × ${k} = ${a}.`:`Pas de nombre entier : ${k} × ${k} = ${k*k} est trop petit et ${k+1} × ${k+1} = ${(k+1)**2} trop grand. Le côté est entre ${k} et ${k+1}.`};
 r.addEventListener('input',up);up()};

W.droite=el=>{const ia=nid('a'),ix=nid('x'),R=3,X=v=>20+(v+8)*260/16;
 let t='';for(let v=-8;v<=8;v++)t+=`<path d="M${X(v)} 44V${v%5?50:53}" stroke="var(--ink)" stroke-width="1"/>${v%2?'':`<text x="${X(v)}" y="66" font-size="9" text-anchor="middle" fill="var(--soft)">${v}</text>`}`;
 el.innerHTML=`<div class="wg col"><div class="wctl row2"><div><label for="${ia}">Point a : <b class="va"></b></label><input type="range" id="${ia}" min="-4" max="4" step="1" value="2"></div>
 <div><label for="${ix}">Point x : <b class="vx"></b></label><input type="range" id="${ix}" min="-8" max="8" step="0.5" value="-0.5"></div></div>
 <svg class="wsvg wide" viewBox="0 0 300 74" role="img" aria-label="Droite des réels avec les points a et x"><rect class="zone" y="38" height="12" rx="3" fill="#ffe58a" fill-opacity=".7"/>
 <path d="M14 47H290" stroke="var(--ink)" stroke-width="1.5"/><path d="M286 43l6 4-6 4" fill="none" stroke="var(--ink)" stroke-width="1.5"/>${t}
 <path class="seg" y="0" stroke="#c8203a" stroke-width="3"/><text class="dl" y="22" font-size="10" font-weight="700" text-anchor="middle" fill="#c8203a"></text>
 <circle class="pa" cy="47" r="5" fill="#c8203a"/><circle class="px" cy="47" r="5" fill="#2433a8"/></svg>
 <p class="wbig"></p><p class="wnote"></p><p class="mut small">La bande jaune contient les réels x tels que |x − a| ≤ ${R}.</p></div>`;
 const a=q(el,'#'+ia),x=q(el,'#'+ix),up=()=>{const va=+a.value,vx=+x.value,d=Math.abs(vx-va);
  q(el,'.va').textContent=va;q(el,'.vx').textContent=nfr(vx);
  q(el,'.pa').setAttribute('cx',X(va));q(el,'.px').setAttribute('cx',X(vx));
  q(el,'.seg').setAttribute('d',`M${X(Math.min(va,vx))} 32H${X(Math.max(va,vx))}`);
  const dl=q(el,'.dl');dl.setAttribute('x',(X(va)+X(vx))/2);dl.textContent='distance '+nfr(d);
  const z=q(el,'.zone');z.setAttribute('x',X(va-R));z.setAttribute('width',X(va+R)-X(va-R));
  q(el,'.wbig').innerHTML=`|x − a| = |${nfr(vx)} − ${va<0?'('+va+')':va}| = <b>${nfr(d)}</b>`;
  q(el,'.wnote').textContent=d<=R?`x est à ${nfr(d)} unité${d>1?'s':''} de a : |x − a| ≤ ${R} est vrai, x est dans [${va-R} ; ${va+R}].`:`x est à ${nfr(d)} unités de a, c’est plus que ${R} : |x − a| ≤ ${R} est faux.`};
 a.addEventListener('input',up);x.addEventListener('input',up);up()};

W.ohm=el=>{const iu=nid('u'),ir=nid('r'),N=22;
 const P=[[50,140],[50,200],[310,200],[310,50],[50,50],[50,110]],seg=P.slice(1).map((p,i)=>[P[i],p,Math.hypot(p[0]-P[i][0],p[1]-P[i][1])]),L=seg.reduce((a,s)=>a+s[2],0);
 const pt=d=>{d=((d%L)+L)%L;for(const[a,b,l]of seg){if(d<=l)return[a[0]+(b[0]-a[0])*d/l,a[1]+(b[1]-a[1])*d/l];d-=l}return P[0]};
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${iu}">Tension de la pile : <b class="vu"></b></label><input type="range" id="${iu}" min="0" max="12" step="0.5" value="6">
 <label for="${ir}">Résistance : <b class="vr"></b></label><input type="range" id="${ir}" min="10" max="200" step="10" value="50">
 <p class="wbig"></p><p class="wnote"></p></div>
 <div class="st" style="gap:10px"><svg class="wsvg" viewBox="0 0 360 252" role="img" aria-label="Circuit : une pile, une résistance et un ampèremètre en série">
  <path d="M50 110V50H140M220 50H310V103M310 147V200H50V140" fill="none" stroke="var(--ink)" stroke-width="3"/>
  <path d="M28 112H72" stroke="var(--ink)" stroke-width="3"/><path d="M38 138H62" stroke="var(--ink)" stroke-width="7"/>
  <text x="16" y="108" font-size="16" font-weight="700" fill="#c8203a">+</text><text x="18" y="152" font-size="18" font-weight="700" fill="var(--ink)">−</text>
  <text x="80" y="130" font-size="13" font-weight="700" fill="var(--ink)" class="tu"></text>
  <rect x="140" y="38" width="80" height="24" rx="3" fill="var(--paper)" stroke="var(--ink)" stroke-width="3"/>
  <text x="180" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)" class="tr"></text>
  <circle cx="310" cy="125" r="22" fill="var(--paper)" stroke="var(--ink)" stroke-width="3"/><text x="310" y="131" text-anchor="middle" font-size="17" font-weight="700" fill="var(--ink)">A</text>
  <text x="280" y="130" text-anchor="end" font-size="14" font-weight="700" fill="#2433a8" class="ti"></text>
  <path d="M86 50h30" stroke="#c8203a" stroke-width="2"/><path d="M110 45l7 5-7 5" fill="none" stroke="#c8203a" stroke-width="2"/>
  <text x="62" y="76" font-size="11" fill="#c8203a">sens du courant</text>
  <g class="el" fill="#2433a8">${Array.from({length:N},()=>'<circle r="4"/>').join('')}</g>
  <text x="180" y="232" text-anchor="middle" font-size="11" fill="var(--soft)">Points bleus : les électrons. Ils vont du − vers le +,</text><text x="180" y="246" text-anchor="middle" font-size="11" fill="var(--soft)">dans le sens inverse du courant.</text>
 </svg>
 <svg class="wsvg graph" viewBox="0 0 230 170" role="img" aria-label="Caractéristique U en fonction de I">
  <path d="M30 140H215M30 140V12" stroke="var(--ink)" stroke-width="1.5"/><path d="M211 136l6 4-6 4M26 16l4-6 4 6" fill="none" stroke="var(--ink)" stroke-width="1.5"/>
  <text x="215" y="158" text-anchor="end" font-size="10" fill="var(--soft)">I (A)</text><text x="34" y="12" font-size="10" fill="var(--soft)">U (V)</text>
  <text x="30" y="154" text-anchor="middle" font-size="9" fill="var(--soft)">0</text><text x="110" y="154" text-anchor="middle" font-size="9" fill="var(--soft)">0,6</text><text x="190" y="154" text-anchor="middle" font-size="9" fill="var(--soft)">1,2</text>
  <text x="24" y="80" text-anchor="end" font-size="9" fill="var(--soft)">6</text><text x="24" y="23" text-anchor="end" font-size="9" fill="var(--soft)">12</text>
  <path d="M110 140v3M190 140v3M27 77h3M27 20h3" stroke="var(--ink)"/>
  <path class="ln" stroke="#2433a8" stroke-width="2.5"/><circle class="pt" r="5" fill="#c8203a"/>
 </svg><p class="mut small">La caractéristique d’un conducteur ohmique : une droite qui passe par l’origine. Plus R est grand, plus elle est raide.</p></div></div>`;
 const u=q(el,'#'+iu),r=q(el,'#'+ir),dots=[...el.querySelectorAll('.el circle')];let I=0,d0=0,t0=0;
 const gx=i=>30+i/1.2*160,gy=v=>140-v/12*120;
 const place=()=>dots.forEach((c,k)=>{const[x,y]=pt(d0+k*L/N);c.setAttribute('cx',x);c.setAttribute('cy',y)});
 const up=()=>{const U=+u.value,R=+r.value;I=U/R;
  q(el,'.vu').textContent=nfr(U)+' V';q(el,'.vr').textContent=R+' Ω';q(el,'.tu').textContent='U = '+nfr(U)+' V';q(el,'.tr').textContent='R = '+R+' Ω';
  q(el,'.ti').textContent=nfr(I*1000,0)+' mA';
  q(el,'.wbig').innerHTML=`I = U / R = ${nfr(U)} / ${R} = <b>${nfr(I,3)} A</b>`;
  q(el,'.wnote').textContent=U?`soit ${nfr(I*1000,0)} mA. Si tu doubles U, I double. Si tu doubles R, I est divisé par 2.`:'Sans tension, rien ne pousse les électrons : I = 0.';
  const ie=Math.min(1.2,12/R);q(el,'.ln').setAttribute('d',`M${gx(0)} ${gy(0)}L${gx(ie)} ${gy(R*ie)}`);
  const p=q(el,'.pt');p.setAttribute('cx',gx(I));p.setAttribute('cy',gy(U));if(calme)place()};
 u.addEventListener('input',up);r.addEventListener('input',up);up();place();
 if(!calme){const f=t=>{if(!el.isConnected)return;if(t0)d0+=I*150*(t-t0)/1000;t0=t;place();requestAnimationFrame(f)};requestAnimationFrame(f)}};

W.mole=el=>{const is=nid('s'),im=nid('m');
 const S=[['Eau','H<sub>2</sub>O',18,'molécules',0],['Sel de cuisine','NaCl',58.5,'groupes d’ions Na⁺ et Cl⁻',0],['Fer','Fe',56,'atomes',0],['Sucre','C<sub>12</sub>H<sub>22</sub>O<sub>11</sub>',342,'molécules',0],['Dioxyde de carbone (gaz)','CO<sub>2</sub>',44,'molécules',1]];
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${is}">Substance</label><select id="${is}">${S.map((s,i)=>`<option value="${i}">${s[0]}</option>`).join('')}</select>
 <label for="${im}">Masse pesée : <b class="vm"></b></label><input type="range" id="${im}" min="1" max="200" step="1" value="36">
 <p class="wnote"></p></div><div class="st" style="gap:12px"><p class="wbig"></p><div class="wpk" aria-hidden="true"></div><p class="wn"></p></div></div>`;
 const s=q(el,'select'),m=q(el,'input[type=range]'),up=()=>{const[nm,f,M,ent,gaz]=S[+s.value],g=+m.value,n=g/M,full=Math.floor(n);
  q(el,'.vm').textContent=g+' g';
  q(el,'.wnote').innerHTML=`Masse molaire de ${f} : M = ${nfr(M,1)} g/mol. Un paquet pèse ${nfr(M,1)} g.`;
  q(el,'.wbig').innerHTML=`n = ${g} / ${nfr(M,1)} = <b>${nfr(n,3)} mol</b>`;
  const k=Math.min(12,Math.ceil(n)||1);q(el,'.wpk').innerHTML=Array.from({length:k},(_,i)=>`<span><i style="width:${100*Math.min(1,Math.max(0,n-i))}%"></i></span>`).join('')+(n>12?'<b>…</b>':'');
  q(el,'.wn').innerHTML=`Chaque case est un paquet d’une mole. Cela fait environ <b>${sci(n*6.02e23)}</b> ${ent}${gaz?`, et ce gaz occupe ${nfr(n*22.4,2)} L dans les conditions normales`:''}.`};
 s.addEventListener('change',up);m.addEventListener('input',up);up()};

const sg=v=>v<0?'−'+nfr(-v):nfr(v);
ILL.ens=(()=>{const B=[['ℝ','réels',10,10,340,240,5,319,[['√2',112],['π',140],['−√3',168]]],['ℚ','rationnels',24,40,264,196,10,258,[['1/3',134],['−2/7',162]]],['𝔻','décimaux',38,70,190,152,16,202,[['0,25',150],['−1,5',178]]],['ℤ','relatifs',52,100,124,108,24,150,[['−5',160],['−1',184]]],['ℕ','',66,130,58,64,34,95,[['0 ; 3',178]]]];
 return`<svg viewBox="0 0 360 286" role="img" aria-label="Les ensembles de nombres rangés les uns dans les autres : ℕ dans ℤ, ℤ dans 𝔻, 𝔻 dans ℚ, ℚ dans ℝ">${B.map(([s,w,x,y,l,h,p,cx,ex])=>`<rect x="${x}" y="${y}" width="${l}" height="${h}" rx="12" style="fill:color-mix(in srgb,var(--pen) ${p}%,var(--paper))" stroke="var(--pen)" stroke-width="1.5"/><text x="${x+8}" y="${y+21}" font-size="15" font-weight="700" fill="var(--pen)">${s}${w?`<tspan font-size="11" font-weight="400" fill="var(--soft)" dx="5">${w}</tspan>`:''}</text>${ex.map(([t,yy])=>`<text x="${cx}" y="${yy}" text-anchor="middle" font-size="13" fill="var(--ink)">${t}</text>`).join('')}`).join('')}
 <text x="180" y="274" text-anchor="middle" font-size="12" fill="var(--soft)">Chaque ensemble est rangé dans le suivant.</text></svg>`})();

W.puiss=el=>{const ib=nid('b'),ie=nid('n'),N=[-3,-2,-1,0,1,2,3,4,5],cw=42;
 el.innerHTML=`<div class="wg col"><div class="wctl row2"><div><label for="${ib}">Le nombre a</label><select id="${ib}"><option value="2">a = 2</option><option value="3">a = 3</option><option value="10">a = 10</option><option value="-2">a = −2</option></select></div>
 <div><label for="${ie}">L’exposant n : <b class="vn"></b></label><input type="range" id="${ie}" min="-3" max="5" step="1" value="3"></div></div>
 <svg class="wsvg wide" viewBox="0 0 394 128" role="img" aria-label="Escalier des puissances : chaque pas vers la droite multiplie par a, chaque pas vers la gauche divise par a"><g class="cells"></g>
 <text x="197" y="106" text-anchor="middle" font-size="11" fill="var(--pen)" class="t1"></text><text x="197" y="122" text-anchor="middle" font-size="11" fill="#c8203a" class="t2"></text></svg>
 <p class="wbig"></p><p class="wnote"></p></div>`;
 const sb=q(el,'select'),r=q(el,'input'),up=()=>{const a=+sb.value,n=+r.value,A=a<0?`(−${-a})`:String(a);
  const neg=k=>a<0&&Math.abs(k)%2?'−':'',p=k=>nfr(Math.abs(a)**Math.abs(k),0),val=k=>k>=0?neg(k)+p(k):neg(k)+'1/'+p(k);
  q(el,'.cells').innerHTML=N.map((k,i)=>{const x=8+i*cw,on=k==n;return`<rect x="${x+3}" y="42" width="${cw-6}" height="40" rx="7" fill="${on?'var(--pen)':'var(--field)'}" stroke="var(--pen)" stroke-width="${k==0?2:1}"/>
   <text x="${x+cw/2}" y="32" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">${A}<tspan dy="-5" font-size="9">${sg(k)}</tspan></text>
   <text x="${x+cw/2}" y="66" text-anchor="middle" font-size="${val(k).length>6?9:10.5}" font-weight="700" fill="${on?'var(--onpen)':'var(--ink)'}">${val(k)}</text>`}).join('');
  q(el,'.t1').textContent=`→ × ${a<0?'(−'+(-a)+')':a} à chaque pas vers la droite`;q(el,'.t2').textContent=`← ÷ ${a<0?'(−'+(-a)+')':a} à chaque pas vers la gauche`;
  q(el,'.vn').textContent=sg(n);
  const fac=Array(Math.abs(n)).fill(A).join(' × '),fr=(s,d)=>`<span class="f"><span>${s}</span><span>${d}</span></span>`;
  q(el,'.wbig').innerHTML=n>1?`${A}<sup>${n}</sup> = ${fac} = <b>${val(n)}</b>`:n==1?`${A}<sup>1</sup> = <b>${val(1)}</b>`:n==0?`${A}<sup>0</sup> = <b>1</b>`:`${A}<sup>${sg(n)}</sup> = ${fr(1,fac)} = <b>${neg(n)}${fr(1,p(n))}</b>`;
  const sgn=a<0&&Math.abs(n)>1?` Il y a ${Math.abs(n)} signes moins : un nombre ${Math.abs(n)%2?'impair, le résultat est négatif':'pair, le résultat est positif'}.`:'';
  q(el,'.wnote').innerHTML=(n>1?`On multiplie ${n} fois le nombre ${A}.`:n==1?`Un seul facteur : ${A}<sup>1</sup> = ${A}.`:n==0?`Un pas à gauche de ${A}<sup>1</sup> = ${A} : on divise par ${A}, il reste 1. C’est vrai pour tout nombre a non nul.`:`Chaque pas à gauche de ${A}<sup>0</sup> = 1 divise encore par ${A} : ${A}<sup>${sg(n)}</sup> est l’inverse de ${A}<sup>${-n}</sup>.`)+sgn};
 sb.addEventListener('change',up);r.addEventListener('input',up);up()};

W.ident=el=>{const ia=nid('a'),ib=nid('b');
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${ia}">Longueur a : <b class="va"></b></label><input type="range" id="${ia}" min="1" max="6" step="1" value="3">
 <label for="${ib}">Longueur b : <b class="vb"></b></label><input type="range" id="${ib}" min="1" max="6" step="1" value="2">
 <p class="wbig"></p><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="-0.6 -1 11.2 11.6" role="img" aria-label="Un carré de côté a plus b découpé en un carré a², deux rectangles ab et un carré b²"><g class="pcs"></g></svg></div>`;
 const A=q(el,'#'+ia),Bv=q(el,'#'+ib),up=()=>{const a=+A.value,b=+Bv.value,s=10/(a+b),u=a*s,v=b*s;
  const P=[[0,0,u,u,'#c9d0ff','#2433a8','a²',a*a],[u,0,v,u,'#ffe58a','#9a7400','ab',a*b],[0,u,u,v,'#ffe58a','#9a7400','ab',a*b],[u,u,v,v,'#ffc9d1','#c8203a','b²',b*b]];
  q(el,'.pcs').innerHTML=P.map(([x,y,w,h,f,st,l,val])=>{const fs=Math.min(.7,w/2.6,h/2.6);return`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" stroke="${st}" stroke-width=".07"/><text x="${x+w/2}" y="${y+h/2-fs*.15}" text-anchor="middle" font-size="${fs}" font-weight="700" fill="#1a2266">${l}<tspan x="${x+w/2}" dy="${fs*1.1}" font-weight="400">= ${val}</tspan></text>`}).join('')
   +`<text x="${u/2}" y="-.35" text-anchor="middle" font-size=".5" fill="var(--ink)">a = ${a}</text><text x="${u+v/2}" y="-.35" text-anchor="middle" font-size=".5" fill="var(--ink)">b = ${b}</text>`;
  q(el,'.va').textContent=a;q(el,'.vb').textContent=b;
  q(el,'.wbig').innerHTML=`(a + b)² = (${a} + ${b})² = <b>${(a+b)**2}</b><br>a² + 2ab + b² = ${a*a} + ${2*a*b} + ${b*b} = <b>${a*a+2*a*b+b*b}</b>`;
  q(el,'.wnote').textContent=`Sans les deux rectangles jaunes, a² + b² ne fait que ${a*a+b*b} : il manque 2ab = ${2*a*b}.`};
 A.addEventListener('input',up);Bv.addEventListener('input',up);up()};

ILL.abs3=(()=>{const P=[105,180,255],row=(y,t,body)=>`<text x="20" y="${y-34}" font-size="13" font-weight="700" fill="var(--ink)">${t}</text>${body}
 <path d="M14 ${y}H338" stroke="var(--ink)" stroke-width="1.5"/><path d="M334 ${y-4}l6 4-6 4" fill="none" stroke="var(--ink)" stroke-width="1.5"/>
 ${P.map((x,i)=>`<path d="M${x} ${y-5}V${y+5}" stroke="var(--ink)" stroke-width="1.5"/><text x="${x}" y="${y+19}" text-anchor="middle" font-size="11" fill="var(--soft)">${['a − r','a','a + r'][i]}</text>`).join('')}`;
 const cote=y=>`<path d="M180 ${y-12}H105M180 ${y-12}H255" stroke="var(--soft)" stroke-dasharray="3 3"/><text x="142" y="${y-16}" text-anchor="middle" font-size="11" fill="var(--soft)">r</text><text x="218" y="${y-16}" text-anchor="middle" font-size="11" fill="var(--soft)">r</text>`;
 return`<svg viewBox="0 0 352 250" role="img" aria-label="Trois droites : |x − a| = r donne deux points, |x − a| ≤ r un segment, |x − a| ≥ r deux demi-droites">
 ${row(58,'|x − a| = r : exactement deux points',cote(58)+`<circle cx="105" cy="58" r="6" fill="#c8203a"/><circle cx="255" cy="58" r="6" fill="#c8203a"/>`)}
 ${row(140,'|x − a| ≤ r : tout un segment',cote(140)+`<path d="M105 140H255" stroke="#2433a8" stroke-width="7" stroke-linecap="round"/>`)}
 ${row(222,'|x − a| ≥ r : tout ce qui est à l’extérieur',cote(222)+`<path d="M16 222H105M255 222H332" stroke="#c8203a" stroke-width="7" stroke-linecap="round"/>`)}
</svg>`})();

W.inter=el=>{const id=['a','b','c','d'].map(nid),X=v=>20+(v+8)*260/16,init=[-3,2,0,5];
 const sl=(i,l)=>`<label for="${id[i]}">${l} : <b class="v${i}"></b></label><input type="range" id="${id[i]}" min="-7" max="7" step="1" value="${init[i]}">`;
 let t='';for(let v=-8;v<=8;v++)t+=`<path d="M${X(v)} 88V${v%5?94:97}" stroke="var(--ink)" stroke-width="1"/>${v%2?'':`<text x="${X(v)}" y="109" font-size="9" text-anchor="middle" fill="var(--soft)">${sg(v)}</text>`}`;
 el.innerHTML=`<div class="wg col"><div class="wctl row2"><div><b style="color:#2433a8">I = [a ; b]</b>${sl(0,'a')}${sl(1,'b')}</div><div><b style="color:#c8203a">J = [c ; d]</b>${sl(2,'c')}${sl(3,'d')}</div></div>
 <svg class="wsvg wide" viewBox="0 0 300 116" role="img" aria-label="Deux intervalles I et J sur la droite des réels, et leur partie commune">
 <rect class="zi" y="83" height="16" rx="3" fill="#ffd84a"/><path d="M14 91H290" stroke="var(--ink)" stroke-width="1.5"/><path d="M286 87l6 4-6 4" fill="none" stroke="var(--ink)" stroke-width="1.5"/>${t}
 <path class="bi" stroke="#2433a8" stroke-width="6" stroke-linecap="round"/><path class="gi" stroke="#2433a8" stroke-dasharray="2 3" fill="none"/><text class="li" font-size="11" font-weight="700" fill="#2433a8">I</text>
 <path class="bj" stroke="#c8203a" stroke-width="6" stroke-linecap="round"/><path class="gj" stroke="#c8203a" stroke-dasharray="2 3" fill="none"/><text class="lj" font-size="11" font-weight="700" fill="#c8203a">J</text></svg>
 <p class="wbig"></p><p class="wnote"></p><p class="mut small">La bande jaune sur la droite est l’intersection I ∩ J : les réels qui sont à la fois dans I et dans J.</p></div>`;
 const r=id.map(i=>q(el,'#'+i)),mo=c=>c<0?`x + ${nfr(-c)}`:c?`x − ${nfr(c)}`:'x';
 const up=e=>{const k=e?r.indexOf(e.target):-1;
  if(k==0&&+r[0].value>+r[1].value)r[1].value=r[0].value;if(k==1&&+r[1].value<+r[0].value)r[0].value=r[1].value;
  if(k==2&&+r[2].value>+r[3].value)r[3].value=r[2].value;if(k==3&&+r[3].value<+r[2].value)r[2].value=r[3].value;
  const[a,b,c,d]=r.map(x=>+x.value),lo=Math.max(a,c),hi=Math.min(b,d),ok=lo<=hi;
  r.forEach((x,i)=>q(el,'.v'+i).textContent=sg(+x.value));
  const bar=(s,g,l,u,v,y)=>{q(el,s).setAttribute('d',`M${X(u)} ${y}H${X(v)}`);q(el,g).setAttribute('d',`M${X(u)} ${y+4}V86M${X(v)} ${y+4}V86`);const t=q(el,l);t.setAttribute('x',X(u)-12);t.setAttribute('y',y+4)};
  bar('.bi','.gi','.li',a,b,24);bar('.bj','.gj','.lj',c,d,50);
  const z=q(el,'.zi');z.setAttribute('x',ok?X(lo)-3:0);z.setAttribute('width',ok?X(hi)-X(lo)+6:0);
  const I=`[${sg(a)} ; ${sg(b)}]`,J=`[${sg(c)} ; ${sg(d)}]`;
  q(el,'.wbig').innerHTML=`I ∩ J = <b>${ok?(lo==hi?`{${sg(lo)}}`:`[${sg(lo)} ; ${sg(hi)}]`):'∅'}</b><br>I ∪ J = <b>${ok?`[${sg(Math.min(a,c))} ; ${sg(Math.max(b,d))}]`:`${I} ∪ ${J}`}</b>`;
  const ce=(a+b)/2,ra=(b-a)/2;
  q(el,'.wnote').textContent=(ok?'':'Pas de partie commune : l’intersection est vide, et la réunion reste en deux morceaux. ')+`I a pour centre ${sg(ce)} et pour rayon ${nfr(ra)} : x ∈ I équivaut à |${mo(ce)}| ≤ ${nfr(ra)}.`};
 r.forEach(x=>x.addEventListener('input',up));up()};

ILL.miroir=(()=>{const X=v=>170+v*25;let t='';for(const y of[62,148])for(let v=-6;v<=6;v++)t+=`<path d="M${X(v)} ${y-4}V${y+4}" stroke="var(--ink)"/><text x="${X(v)}" y="${y+17}" font-size="9.5" text-anchor="middle" fill="var(--soft)">${sg(v)}</text>`;
 return`<svg viewBox="0 0 340 196" role="img" aria-label="Multiplier par moins un retourne la droite autour de zéro : 2 inférieur à 5 devient moins 2 supérieur à moins 5">
 <defs><marker id="mfl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--soft)"/></marker></defs>
 <path d="M170 34V176" stroke="var(--soft)" stroke-dasharray="4 4"/>
 ${[62,148].map(y=>`<path d="M16 ${y}H326" stroke="var(--ink)" stroke-width="1.5"/><path d="M322 ${y-4}l6 4-6 4" fill="none" stroke="var(--ink)" stroke-width="1.5"/>`).join('')}${t}
 <path d="M${X(2)} 68L${X(-2)} 140M${X(5)} 68L${X(-5)} 140" stroke="var(--soft)" stroke-dasharray="3 3" marker-end="url(#mfl)"/>
 <circle cx="${X(2)}" cy="62" r="6" fill="#2433a8"/><circle cx="${X(5)}" cy="62" r="6" fill="#2433a8"/><circle cx="${X(-2)}" cy="148" r="6" fill="#c8203a"/><circle cx="${X(-5)}" cy="148" r="6" fill="#c8203a"/>
 <text x="${X(3.5)}" y="38" text-anchor="middle" font-size="15" font-weight="700" fill="#2433a8">2 &lt; 5</text>
 <text x="${X(-3.5)}" y="190" text-anchor="middle" font-size="15" font-weight="700" fill="#c8203a">−2 &gt; −5</text>
 <text x="182" y="130" font-size="12" font-weight="700" fill="var(--ink)">× (−1)</text></svg>`})();

W.enc=el=>{const ix=nid('x'),iy=nid('y');
 const G=[['x + y',(x,y)=>x+y,3,7],['x − y',(x,y)=>x-y,-2,2],['x × y',(x,y)=>x*y,2,12]];
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${ix}">x, entre 2 et 3 : <b class="vx"></b></label><input type="range" id="${ix}" min="2" max="3" step="0.1" value="2.5">
 <label for="${iy}">y, entre 1 et 4 : <b class="vy"></b></label><input type="range" id="${iy}" min="1" max="4" step="0.1" value="2">
 <p class="wbig"></p><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 320 196" role="img" aria-label="Trois jauges : x plus y, x moins y et x fois y restent dans leur encadrement">${G.map(([l,,lo,hi],i)=>{const y=46+i*60,X=v=>74+(v-lo+1)*226/(hi-lo+2);
  return`<text x="8" y="${y+5}" font-size="14" font-weight="700" fill="var(--ink)">${l}</text><rect x="${X(lo)}" y="${y-7}" width="${X(hi)-X(lo)}" height="14" rx="4" fill="#ffe58a"/>
  <path d="M74 ${y}H300" stroke="var(--ink)" stroke-width="1.5"/><path d="M${X(lo)} ${y-9}V${y+9}M${X(hi)} ${y-9}V${y+9}" stroke="#9a7400" stroke-width="2"/>
  <text x="${X(lo)}" y="${y+23}" text-anchor="middle" font-size="11" font-weight="700" fill="#9a7400">${sg(lo)}</text><text x="${X(hi)}" y="${y+23}" text-anchor="middle" font-size="11" font-weight="700" fill="#9a7400">${sg(hi)}</text>
  <circle class="g${i}" cy="${y}" r="6.5" fill="#2433a8"/><text class="t${i}" y="${y-13}" text-anchor="middle" font-size="11" font-weight="700" fill="#2433a8"></text>`}).join('')}</svg></div>`;
 const x=q(el,'#'+ix),y=q(el,'#'+iy),up=()=>{const a=+x.value,b=+y.value;q(el,'.vx').textContent=nfr(a);q(el,'.vy').textContent=nfr(b);
  const v=G.map(([,f,lo,hi],i)=>{const r=f(a,b),X=w=>74+(w-lo+1)*226/(hi-lo+2);q(el,'.g'+i).setAttribute('cx',X(r));const t=q(el,'.t'+i);t.setAttribute('x',X(r));t.textContent=sg(Math.round(r*100)/100);return r});
  q(el,'.wbig').innerHTML=`3 ≤ x + y ≤ 7<br>−2 ≤ x − y ≤ 2<br>2 ≤ x × y ≤ 12`;
  const bord=Math.abs(v[1]+2)<1e-9?'Tu es au cas extrême : x le plus petit et y le plus grand donnent le plus petit x − y.':Math.abs(v[1]-2)<1e-9?'Tu es au cas extrême : x le plus grand et y le plus petit donnent le plus grand x − y.':'Bouge x et y jusqu’aux bords : les bornes sont atteintes aux cas extrêmes, jamais au-delà.';
  q(el,'.wnote').textContent=bord};
 x.addEventListener('input',up);y.addEventListener('input',up);up()};

ILL.zoom=(()=>{const R=[[1,2,'1','2',1.4,1.5,'1,4','1,5','1 ≤ √2 ≤ 2, à l’unité près'],[1.4,1.5,'1,4','1,5',1.41,1.42,'1,41','1,42','1,4 ≤ √2 ≤ 1,5, à 0,1 près'],[1.41,1.42,'1,41','1,42',1.414,1.415,'1,414','1,415','1,41 ≤ √2 ≤ 1,42, à 0,01 près']],Y=[44,130,216];
 return`<svg viewBox="0 0 340 262" role="img" aria-label="Trois zooms successifs sur la droite des réels pour encadrer racine de 2">${R.map(([lo,hi,s,e,il,ih,ls,le,cap],i)=>{const y=Y[i],X=v=>30+(v-lo)/(hi-lo)*280;let t='';for(let k=0;k<=10;k++)t+=`<path d="M${30+k*28} ${y-4}V${y+4}" stroke="var(--ink)"/>`;
  return`<text x="310" y="${y-14}" text-anchor="end" font-size="11.5" font-weight="700" fill="var(--ink)">${cap}</text><rect x="${X(il)}" y="${y-6}" width="${X(ih)-X(il)}" height="12" rx="2" fill="#ffd84a"/>
  <path d="M22 ${y}H318" stroke="var(--ink)" stroke-width="1.5"/>${t}${i?'':`<text x="30" y="${y+18}" text-anchor="middle" font-size="10" fill="var(--soft)">${s}</text><text x="310" y="${y+18}" text-anchor="middle" font-size="10" fill="var(--soft)">${e}</text>`}
  <text x="${X(il)-2}" y="${y+18}" text-anchor="end" font-size="10" font-weight="700" fill="#9a7400">${ls}</text><text x="${X(ih)+2}" y="${y+18}" text-anchor="start" font-size="10" font-weight="700" fill="#9a7400">${le}</text>
  <circle cx="${X(Math.SQRT2)}" cy="${y}" r="4.5" fill="#c8203a"/>
  ${i<2?`<path d="M${X(il)} ${y+24}L30 ${Y[i+1]-30}M${X(ih)} ${y+24}L310 ${Y[i+1]-30}" stroke="var(--soft)" stroke-dasharray="3 3"/>`:''}`}).join('')}
 <text x="170" y="254" text-anchor="middle" font-size="11" fill="var(--soft)">Point rouge : √2 ≈ 1,41421… À chaque zoom, on gagne un chiffre.</text></svg>`})();

const frac=(a,b)=>`<span class="f"><span>${a}</span><span>${b}</span></span>`;
const pgcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a||1};
const rep=(x0,x1,y0,y1,o={})=>{const W=o.W||300,H=o.H||240,m=o.m||18,sx=o.sx||1,sy=o.sy||1,cl=nid('clip'),X=x=>m+(x-x0)/(x1-x0)*(W-2*m),Y=y=>H-m-(y-y0)/(y1-y0)*(H-2*m);
 let g=`<defs><clipPath id="${cl}"><rect x="${m}" y="${m}" width="${W-2*m}" height="${H-2*m}"/></clipPath></defs>`;
 for(let x=Math.ceil(x0/sx)*sx;x<=x1+1e-9;x+=sx)g+=`<path d="M${X(x)} ${m}V${H-m}" stroke="var(--rule)"/>`;
 for(let y=Math.ceil(y0/sy)*sy;y<=y1+1e-9;y+=sy)g+=`<path d="M${m} ${Y(y)}H${W-m}" stroke="var(--rule)"/>`;
 g+=`<path d="M${m} ${Y(0)}H${W-m}M${X(0)} ${m}V${H-m}" stroke="var(--ink)" stroke-width="1.3"/><text x="${X(1)}" y="${Y(0)+13}" font-size="9" text-anchor="middle" fill="var(--soft)">1</text><text x="${X(0)-4}" y="${Y(sy)+3}" font-size="9" text-anchor="end" fill="var(--soft)">${sy}</text>`;
 const courbe=(f,n=300)=>{let d='',on=false,py=0;const L=3*(y1-y0);for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=f(x);if(!isFinite(y)){on=false;continue}const yy=Math.max(y0-L,Math.min(y1+L,y));if(on&&Math.abs(yy-py)>(y1-y0))on=false;d+=(on?'L':'M')+X(x).toFixed(1)+' '+Y(yy).toFixed(1);on=true;py=yy}return d};
 return{X,Y,g,courbe,clip:`clip-path="url(#${cl})"`,W,H,m}};
const fleche=(x1,y1,x2,y2,c,w=2.5)=>{const a=Math.atan2(y2-y1,x2-x1),h=9;return`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-width="${w}"/><path d="M${x2} ${y2}L${x2-h*Math.cos(a-.4)} ${y2-h*Math.sin(a-.4)}L${x2-h*Math.cos(a+.4)} ${y2-h*Math.sin(a+.4)}Z" fill="${c}"/>`};
const nomv=(x,y,t,c)=>`<text x="${x}" y="${y}" font-size="14" font-weight="700" fill="${c}" text-anchor="middle">${t}</text><path d="M${x-5} ${y-14}h10m-3 -3l3 3-3 3" fill="none" stroke="${c}" stroke-width="1.3"/>`;

W.parab=el=>{const ia=nid('a'),ib=nid('b'),ic=nid('c'),R=rep(-6,6,-10,10,{H:260,sy:2}),hu=nid('h'),hd=nid('h');
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${ia}">a : <b class="va"></b></label><input type="range" id="${ia}" min="-3" max="3" step="0.5" value="1">
 <label for="${ib}">b : <b class="vb"></b></label><input type="range" id="${ib}" min="-6" max="6" step="1" value="-1">
 <label for="${ic}">c : <b class="vc"></b></label><input type="range" id="${ic}" min="-8" max="8" step="1" value="-6">
 <p class="wbig"></p><p class="wnote"></p></div>
 <div class="st" style="gap:8px"><svg class="wsvg" viewBox="0 0 ${R.W} ${R.H}" role="img" aria-label="Parabole d’équation y = ax² + bx + c et ses points communs avec l’axe des abscisses">${R.g}
 <defs><clipPath id="${hu}"><rect x="0" y="0" width="${R.W}" height="${R.Y(0)}"/></clipPath><clipPath id="${hd}"><rect x="0" y="${R.Y(0)}" width="${R.W}" height="${R.H}"/></clipPath></defs>
 <g ${R.clip}><path class="aup" clip-path="url(#${hu})" fill="#2433a8" fill-opacity=".15"/><path class="adn" clip-path="url(#${hd})" fill="#c8203a" fill-opacity=".17"/><path class="cb" fill="none" stroke="#2433a8" stroke-width="2.5"/></g>
 <g class="rc"></g><circle class="sm" r="4" fill="var(--ink)"/></svg>
 <p class="mut small">En bleu, la courbe est au-dessus de l’axe : le trinôme est positif. En rouge, il est négatif. Le point noir est le sommet.</p></div></div>`;
 const A=q(el,'#'+ia),Bb=q(el,'#'+ib),C=q(el,'#'+ic),up=()=>{let a=+A.value;if(!a){a=.5;A.value=.5}const b=+Bb.value,c=+C.value,f=x=>a*x*x+b*x+c,D=b*b-4*a*c,d=R.courbe(f);
  q(el,'.cb').setAttribute('d',d);const ar=d+`L${R.X(6)} ${R.Y(0)}L${R.X(-6)} ${R.Y(0)}Z`;q(el,'.aup').setAttribute('d',ar);q(el,'.adn').setAttribute('d',ar);
  const rs=D>0?[(-b-Math.sqrt(D))/(2*a),(-b+Math.sqrt(D))/(2*a)].sort((u,v)=>u-v):D==0?[-b/(2*a)]:[];
  q(el,'.rc').innerHTML=rs.filter(r=>Math.abs(r)<=6).map(r=>`<circle cx="${R.X(r)}" cy="${R.Y(0)}" r="6" fill="#c8203a" stroke="var(--paper)" stroke-width="2"/>`).join('');
  const sx=-b/(2*a),sy=f(sx),s=q(el,'.sm');s.setAttribute('cx',R.X(Math.max(-6,Math.min(6,sx))));s.setAttribute('cy',R.Y(Math.max(-10,Math.min(10,sy))));
  [a,b,c].forEach((v,i)=>q(el,'.v'+'abc'[i]).textContent=sg(v));
  const p=v=>v<0?`(${sg(v)})`:sg(v),r2=v=>sg(Math.round(v*100)/100);
  q(el,'.wbig').innerHTML=`Δ = b² − 4ac = ${p(b)}² − 4 × ${p(a)} × ${p(c)} = <b>${sg(D)}</b>`;
  q(el,'.wnote').innerHTML=D>0?`Δ > 0 : la parabole coupe l’axe en deux points, x<sub>1</sub> ≈ ${r2(rs[0])} et x<sub>2</sub> ≈ ${r2(rs[1])}. Entre eux, le trinôme a le signe contraire de a.`:D==0?`Δ = 0 : la parabole touche l’axe en son sommet, en x = ${r2(rs[0])}. Une seule solution, la racine double.`:`Δ < 0 : la parabole ne touche pas l’axe. Aucune solution réelle, et le trinôme a partout le signe de a : il est toujours ${a>0?'positif':'négatif'}.`};
 [A,Bb,C].forEach(x=>x.addEventListener('input',up));up()};

W.racine=el=>{const ix=nid('x'),P=x=>x**3-2*x*x-5*x+6,R=rep(-3,4,-12,12,{H:260,sy:2});
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${ix}">x : <b class="vx"></b></label><input type="range" id="${ix}" min="-3" max="4" step="0.5" value="-3">
 <p class="wbig"></p><p class="wnote"></p><p class="wfd"></p></div>
 <svg class="wsvg" viewBox="0 0 ${R.W} ${R.H}" role="img" aria-label="Courbe de P(x) = x³ − 2x² − 5x + 6 et le point d’abscisse x">${R.g}<g ${R.clip}><path d="${R.courbe(P)}" fill="none" stroke="#2433a8" stroke-width="2.5"/><path class="vl" stroke="#c8203a" stroke-dasharray="3 3"/></g><g class="fd"></g><circle class="pt" r="6" fill="#c8203a" stroke="var(--paper)" stroke-width="2"/></svg></div>`;
 const r=q(el,'input'),vu=new Set(),fx=v=>`(x ${v<0?'+ '+nfr(-v):'− '+nfr(v)})`,up=()=>{const x=+r.value,y=P(x),p=v=>v<0?`(${sg(v)})`:sg(v);if(y===0)vu.add(x);
  const pt=q(el,'.pt'),yc=Math.max(-12,Math.min(12,y));pt.setAttribute('cx',R.X(x));pt.setAttribute('cy',R.Y(yc));q(el,'.vl').setAttribute('d',`M${R.X(x)} ${R.Y(0)}V${R.Y(yc)}`);
  q(el,'.vx').textContent=sg(x);
  q(el,'.wbig').innerHTML=`P(${sg(x)}) = ${p(x)}³ − 2 × ${p(x)}² − 5 × ${p(x)} + 6 = <b>${sg(y)}</b>`;
  q(el,'.wnote').innerHTML=y===0?`<b>${sg(x)} est une racine !</b> P(x) se factorise par ${fx(x)}.`:`P(${sg(x)}) ≠ 0 : ${sg(x)} n’est pas une racine. Continue à chercher.`;
  const L=[...vu].sort((a,b)=>a-b);
  q(el,'.fd').innerHTML=L.map(v=>`<circle cx="${R.X(v)}" cy="${R.Y(0)}" r="5" fill="#ffd84a" stroke="#9a7400" stroke-width="2"/>`).join('');
  q(el,'.wfd').innerHTML=L.length==3?`Les trois racines sont trouvées : <b>P(x) = ${L.map(fx).join('')}</b>.`:`Racines trouvées : <b>${L.length?L.map(sg).join(' ; '):'aucune pour l’instant'}</b> (il y en a 3).`};
 r.addEventListener('input',up);up()};

ILL.horner=(()=>{const X=[110,165,220,275],c=['1','−2','−5','6'],p=['','1','−1','−6'],r=['1','−1','−6','0'];
 return`<svg viewBox="0 0 320 196" role="img" aria-label="Tableau de Horner pour P(x) = x³ − 2x² − 5x + 6 et a = 1 : on obtient 1, −1, −6 et un reste nul">
 <path d="M70 16V150M16 98H305" stroke="var(--ink)" stroke-width="1.5"/>
 <text x="40" y="45" text-anchor="middle" font-size="12" fill="var(--soft)">P</text><text x="40" y="84" text-anchor="middle" font-size="15" font-weight="700" fill="#c8203a">a = 1</text>
 ${X.map((x,i)=>`<text x="${x}" y="45" text-anchor="middle" font-size="18" font-weight="700" fill="var(--ink)">${c[i]}</text><text x="${x}" y="84" text-anchor="middle" font-size="16" fill="#c8203a">${p[i]}</text><text x="${x}" y="132" text-anchor="middle" font-size="18" font-weight="700" fill="#2433a8">${r[i]}</text>`).join('')}
 ${X.slice(0,3).map((x,i)=>fleche(x+9,116,X[i+1]-12,92,'#c8203a',1.5)).join('')}
 <text x="132" y="112" font-size="10" fill="#c8203a">× 1</text>
 <rect x="${X[3]-20}" y="110" width="40" height="32" rx="6" fill="none" stroke="#c8203a" stroke-width="2"/><text x="${X[3]}" y="160" text-anchor="middle" font-size="11" fill="#c8203a">reste</text>
 <text x="160" y="186" text-anchor="middle" font-size="11.5" fill="var(--soft)">En bleu : 1, −1, −6, donc Q(x) = x² − x − 6.</text></svg>`})();

W.machine=el=>{const is=nid('f'),ix=nid('x'),R=rep(-4,4,-5,5,{H:260});
 const F=[['x²',x=>x*x,'paire'],['x³',x=>x**3,'impaire'],['1/x',x=>x?1/x:NaN,'impaire'],['√x',x=>x>=0?Math.sqrt(x):NaN,'ni'],['|x|',Math.abs,'paire'],['2x − 1',x=>2*x-1,'ni']];
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${is}">La fonction</label><select id="${is}">${F.map((f,i)=>`<option value="${i}">f(x) = ${f[0]}</option>`).join('')}</select>
 <label for="${ix}">L’entrée x : <b class="vx"></b></label><input type="range" id="${ix}" min="-4" max="4" step="0.5" value="1.5">
 <p class="mach"></p><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 ${R.W} ${R.H}" role="img" aria-label="Courbe de la fonction, le point M d’abscisse x et le point M′ d’abscisse −x">${R.g}<g ${R.clip}><path class="cb" fill="none" stroke="#2433a8" stroke-width="2.5"/><path class="lk" stroke="var(--soft)" stroke-dasharray="3 3"/></g>
 <circle class="m2" r="5.5" fill="#c8203a"/><circle class="m1" r="6" fill="#2433a8" stroke="var(--paper)" stroke-width="2"/><text class="t1" font-size="12" font-weight="700" fill="#2433a8">M</text><text class="t2" font-size="12" font-weight="700" fill="#c8203a">M′</text></svg></div>`;
 const s=q(el,'select'),r=q(el,'input'),r3=v=>sg(Math.round(v*1000)/1000),vis=v=>isFinite(v)&&Math.abs(v)<=5;
 const pl=(c,t,x,y,dx)=>{const e=q(el,c),u=q(el,t),k=vis(y);e.style.display=u.style.display=k?'':'none';if(k){e.setAttribute('cx',R.X(x));e.setAttribute('cy',R.Y(y));u.setAttribute('x',R.X(x)+dx);u.setAttribute('y',R.Y(y)-9)}};
 const up=()=>{const[n,f,par]=F[+s.value],x=+r.value,y=f(x),y2=f(-x);
  q(el,'.cb').setAttribute('d',R.courbe(f,400));q(el,'.vx').textContent=sg(x);
  pl('.m1','.t1',x,y,8);pl('.m2','.t2',-x,y2,-24);
  q(el,'.lk').setAttribute('d',vis(y)&&vis(y2)&&x?`M${R.X(x)} ${R.Y(y)}L${R.X(-x)} ${R.Y(y2)}`:'');
  q(el,'.mach').innerHTML=`<span>${sg(x)}</span><i aria-hidden="true">→</i><span class="fn">f(x) = ${n}</span><i aria-hidden="true">→</i><span class="${isFinite(y)?'':'bloq'}">${isFinite(y)?r3(y):'bloquée'}</span>`;
  q(el,'.wnote').innerHTML=!isFinite(y)?(n=='1/x'?'On ne peut pas diviser par 0 : 0 n’est pas dans l’ensemble de définition, D<sub>f</sub> = ℝ privé de 0.':'Pas de racine carrée d’un nombre négatif : D<sub>f</sub> = [0 ; +∞[.')
   :!isFinite(y2)?`Pour −x = ${sg(-x)}, la machine se bloque : D<sub>f</sub> n’est pas symétrique par rapport à 0. √x n’est ni paire ni impaire.`
   :!x?'Mets x ≠ 0 pour comparer f(x) et f(−x).'
   :par=='paire'?`f(${sg(-x)}) = ${r3(y2)} = f(${sg(x)}) : M et M′ sont à la même hauteur. f est paire, sa courbe est symétrique par rapport à l’axe des ordonnées.`
   :par=='impaire'?`f(${sg(-x)}) = ${r3(y2)} = −f(${sg(x)}) : M′ est le symétrique de M par rapport à l’origine. f est impaire.`
   :`f(${sg(-x)}) = ${r3(y2)} : ce n’est ni f(${sg(x)}) ni son opposé. f n’est ni paire ni impaire.`};
 s.addEventListener('change',up);r.addEventListener('input',up);up()};

ILL.chasles=`<svg viewBox="0 0 320 210" role="img" aria-label="Aller de A à B puis de B à C revient à aller directement de A à C">
 ${fleche(40,160,163,50,'#2433a8',3)}${fleche(172,46,272,142,'#2433a8',3)}${fleche(42,163,270,152,'#c8203a',3)}
 <circle cx="40" cy="162" r="5" fill="var(--ink)"/><circle cx="170" cy="44" r="5" fill="var(--ink)"/><circle cx="280" cy="150" r="5" fill="var(--ink)"/>
 <text x="24" y="176" font-size="15" font-weight="700" fill="var(--ink)">A</text><text x="164" y="30" font-size="15" font-weight="700" fill="var(--ink)">B</text><text x="290" y="156" font-size="15" font-weight="700" fill="var(--ink)">C</text>
 <text x="84" y="96" font-size="12" font-weight="700" fill="#2433a8" text-anchor="end">trajet 1</text><text x="236" y="88" font-size="12" font-weight="700" fill="#2433a8">trajet 2</text><text x="160" y="178" font-size="12" font-weight="700" fill="#c8203a" text-anchor="middle">trajet direct</text>
 <text x="160" y="202" font-size="12" text-anchor="middle" fill="var(--soft)">En vecteurs : AB + BC = AC (relation de Chasles).</text></svg>`;

W.bary=el=>{const ia=nid('a'),ib=nid('b'),XA=100,XB=220,Y=96;
 el.innerHTML=`<div class="wg col"><div class="wctl row2"><div><label for="${ia}">Poids a de A : <b class="va"></b></label><input type="range" id="${ia}" min="-3" max="5" step="1" value="1"></div>
 <div><label for="${ib}">Poids b de B : <b class="vb"></b></label><input type="range" id="${ib}" min="-3" max="5" step="1" value="3"></div></div>
 <svg class="wsvg wide" viewBox="0 0 320 150" role="img" aria-label="Une barre portant les points A et B avec leurs poids, et le point d’équilibre G">
 <path d="M8 ${Y}H312" stroke="var(--line)" stroke-width="2" stroke-dasharray="4 4"/><path class="barre" d="M${XA} ${Y}H${XB}" stroke="var(--ink)" stroke-width="5" stroke-linecap="round"/>
 <g class="pw"></g><path class="pied" fill="#ffd84a" stroke="#9a7400" stroke-width="2"/><circle class="g" cy="${Y}" r="6" fill="#c8203a"/><text class="tg" y="${Y+46}" font-size="14" font-weight="700" fill="#c8203a" text-anchor="middle">G</text>
 <text x="${XA}" y="${Y+26}" font-size="14" font-weight="700" fill="var(--ink)" text-anchor="middle">A</text><text x="${XB}" y="${Y+26}" font-size="14" font-weight="700" fill="var(--ink)" text-anchor="middle">B</text></svg>
 <p class="wbig"></p><p class="wnote"></p></div>`;
 const A=q(el,'#'+ia),B_=q(el,'#'+ib),up=()=>{const a=+A.value,b=+B_.value,s=a+b;q(el,'.va').textContent=sg(a);q(el,'.vb').textContent=sg(b);
  const poids=(x,w)=>w?`<path d="M${x} ${Y-4}V${Y-22}" stroke="var(--soft)"/><circle cx="${x}" cy="${Y-24-(7+3*Math.abs(w))}" r="${7+3*Math.abs(w)}" fill="${w>0?'#2433a8':'var(--paper)'}" stroke="${w>0?'#2433a8':'#c8203a'}" stroke-width="2" ${w<0?'stroke-dasharray="4 3"':''}/><text x="${x}" y="${Y-24-(7+3*Math.abs(w))+4}" font-size="11" font-weight="700" text-anchor="middle" fill="${w>0?'#fff':'#c8203a'}">${sg(w)}</text>`:'';
  q(el,'.pw').innerHTML=poids(XA,a)+poids(XB,b);
  const g=q(el,'.g'),tg=q(el,'.tg'),pd=q(el,'.pied');
  if(!s){g.style.display=tg.style.display=pd.style.display='none';q(el,'.wbig').innerHTML='a + b = 0 : <b>pas de barycentre</b>';q(el,'.wnote').textContent='Les deux poids se compensent exactement : aucun point d’appui ne peut équilibrer la barre. Le barycentre n’existe pas.';return}
  const t=b/s,xg=XA+t*(XB-XA),dans=xg>=8&&xg<=312,xc=Math.max(8,Math.min(312,xg));g.style.display=tg.style.display=pd.style.display='';
  g.setAttribute('cx',xc);tg.setAttribute('x',xc);pd.setAttribute('d',`M${xc} ${Y+4}l-11 20h22z`);
  const k=pgcd(b,s),n=b/k,d=s/k,fr=d<0?[-n,-d]:[n,d],tx=fr[1]==1?sg(fr[0]):frac(sg(fr[0]),fr[1]);
  q(el,'.wbig').innerHTML=`<span class="v">AG</span> = ${frac('b','a + b')} <span class="v">AB</span> = ${tx} <span class="v">AB</span>`;
  q(el,'.wnote').textContent=(!dans?'G est hors du dessin, très loin. ':'')+(!b?'b = 0 : G est en A.':!a?'a = 0 : G est en B.':t>0&&t<1?(a==b?'Poids égaux : G est au milieu de [AB].':`G est entre A et B, plus près de ${a>b?'A':'B'}, le plus lourd.`):'Un poids négatif tire dans l’autre sens : G sort du segment [AB].')};
 A.addEventListener('input',up);B_.addEventListener('input',up);up()};

W.cercle=el=>{const id=nid('t'),cx=150,cy=135,R=105,EX={0:['1','0'],30:['√3/2','1/2'],45:['√2/2','√2/2'],60:['1/2','√3/2'],90:['0','1']};
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${id}">Angle : <b class="vt"></b></label><input type="range" id="${id}" min="0" max="360" step="15" value="60">
 <p class="wbig"></p><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 300 270" role="img" aria-label="Cercle trigonométrique : le point M a pour coordonnées le cosinus et le sinus de l’angle">
 <path d="M20 ${cy}H285M${cx} 20V255" stroke="var(--ink)" stroke-width="1.3"/><circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="var(--ink)" stroke-width="1.5"/>
 <text x="${cx+R+4}" y="${cy+14}" font-size="10" fill="var(--soft)">1</text><text x="${cx+5}" y="${cy-R-5}" font-size="10" fill="var(--soft)">1</text><text x="${cx-R-14}" y="${cy+14}" font-size="10" fill="var(--soft)">−1</text>
 <path class="arc" fill="none" stroke="#ffb400" stroke-width="5" stroke-linecap="round"/><path class="tri" fill="#2433a8" fill-opacity=".1"/>
 <path class="pc" stroke="#2433a8" stroke-width="5"/><path class="ps" stroke="#c8203a" stroke-width="5"/><path class="ray" stroke="var(--ink)" stroke-width="2"/>
 <circle class="m" r="6.5" fill="var(--ink)"/><text class="tm" font-size="14" font-weight="700" fill="var(--ink)">M</text>
 <text class="tc" font-size="12" font-weight="700" fill="#2433a8" text-anchor="middle">cos</text><text class="ts" font-size="12" font-weight="700" fill="#c8203a">sin</text></svg></div>`;
 const ex=d=>{d%=360;let r,sc=1,ss=1;if(d<=90)r=d;else if(d<=180){r=180-d;sc=-1}else if(d<=270){r=d-180;sc=-1;ss=-1}else{r=360-d;ss=-1}const e=EX[r];if(!e)return null;const f=(s,k)=>s=='0'?'0':(k<0?'−':'')+(s.includes('/')?frac(...s.split('/')):s);return[f(e[0],sc),f(e[1],ss)]};
 const rad=d=>{const k=d/15,g=pgcd(k,12),n=k/g,m=12/g;return!n?'0':m==1?(n==1?'π':n+'π'):frac((n==1?'':n)+'π',m)};
 const r=q(el,'input'),up=()=>{const d=+r.value,t=d*Math.PI/180,c=Math.cos(t),s=Math.sin(t),mx=cx+R*c,my=cy-R*s;
  q(el,'.vt').textContent=d+'°';
  q(el,'.arc').setAttribute('d',!d?'':d==360?`M${cx+R} ${cy}A${R} ${R} 0 1 0 ${cx-R} ${cy}A${R} ${R} 0 1 0 ${cx+R} ${cy}`:`M${cx+R} ${cy}A${R} ${R} 0 ${d>180?1:0} 0 ${mx} ${my}`);
  q(el,'.tri').setAttribute('d',`M${cx} ${cy}L${mx} ${cy}L${mx} ${my}Z`);q(el,'.pc').setAttribute('d',`M${cx} ${cy}H${mx}`);q(el,'.ps').setAttribute('d',`M${mx} ${cy}V${my}`);
  q(el,'.ray').setAttribute('d',`M${cx} ${cy}L${mx} ${my}`);const m=q(el,'.m');m.setAttribute('cx',mx);m.setAttribute('cy',my);
  const tm=q(el,'.tm');tm.setAttribute('x',mx+(c>=0?8:-20));tm.setAttribute('y',my+(s>=0?-8:18));
  const tc=q(el,'.tc');tc.setAttribute('x',(cx+mx)/2);tc.setAttribute('y',cy+(s>=0?18:-9));tc.style.display=Math.abs(c)>.15?'':'none';
  const ts=q(el,'.ts');ts.setAttribute('x',mx+(c>=0?7:-30));ts.setAttribute('y',(cy+my)/2+4);ts.style.display=Math.abs(s)>.15?'':'none';
  const e=ex(d),ap=v=>sg(Math.round(v*100)/100);
  q(el,'.wbig').innerHTML=`θ = ${d}° = ${rad(d)} rad<br>cos θ ${e?'= '+e[0]:'≈ '+ap(c)} ; sin θ ${e?'= '+e[1]:'≈ '+ap(s)}`;
  q(el,'.wnote').textContent=`cos²θ + sin²θ = ${nfr(c*c,3)} + ${nfr(s*s,3)} = 1 : c’est Pythagore dans le triangle bleu, d’hypoténuse 1.`+(c<-1e-9||s<-1e-9?` Ici, ${c<-1e-9&&s<-1e-9?'le cosinus et le sinus sont négatifs':c<-1e-9?'le cosinus est négatif':'le sinus est négatif'} : M est ${c<-1e-9?'à gauche':''}${c<-1e-9&&s<-1e-9?' et ':''}${s<-1e-9?'en bas':''}.`:'')};
 r.addEventListener('input',up);up()};

W.pscal=el=>{const id=nid('t'),O=[60,150],U=40;
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${id}">Angle entre les vecteurs : <b class="vt"></b></label><input type="range" id="${id}" min="0" max="180" step="15" value="60">
 <p class="wbig"></p><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 320 210" role="img" aria-label="Le vecteur v et son ombre sur la droite portant le vecteur u"><path d="M8 150H312" stroke="var(--line)" stroke-width="1.5"/><g class="sc"></g></svg></div>`;
 const r=q(el,'input'),up=()=>{const d=+r.value,t=d*Math.PI/180,c=Math.cos(t),vx=O[0]+3*U*Math.cos(t),vy=O[1]-3*U*Math.sin(t),hx=vx,ps=12*c,z=Math.abs(ps)<1e-9,col=z?'var(--soft)':ps>0?'#18794e':'#c8203a';
  q(el,'.vt').textContent=d+'°';
  q(el,'.sc').innerHTML=`<path d="M${vx} 20V150" stroke="#ffb400" stroke-dasharray="2 4" opacity=".8"/><path d="M${O[0]} 150H${hx}" stroke="${col}" stroke-width="9" stroke-linecap="round" opacity=".55"/>
   ${fleche(O[0],150,O[0]+4*U,150,'#2433a8',3)}${fleche(O[0],150,vx,vy,'var(--ink)',3)}<path d="M${vx} ${vy}V150" stroke="var(--soft)" stroke-dasharray="3 3"/>
   <circle cx="${hx}" cy="150" r="4" fill="${col}"/><text x="${hx}" y="172" font-size="12" font-weight="700" text-anchor="middle" fill="${col}">ombre</text>
   ${nomv(O[0]+4*U-10,140,'u','#2433a8')}${nomv(vx+(c>=0?12:-12),vy-4,'v','var(--ink)')}<text x="${O[0]-6}" y="166" font-size="12" fill="var(--soft)" text-anchor="end">O</text>`;
  q(el,'.wbig').innerHTML=`<span class="v">u</span> · <span class="v">v</span> = 4 × 3 × cos ${d}° = <b>${z?'0':sg(Math.round(ps*100)/100)}</b>`;
  q(el,'.wnote').textContent=`L’ombre de v mesure ${z?'0':nfr(Math.abs(3*c),2)}${!z&&ps<0?', comptée négativement':''}. `+(z?'Angle droit : l’ombre est réduite à un point, le produit scalaire est nul. Les vecteurs sont orthogonaux.':ps>0?'Angle aigu : l’ombre va dans le sens de u, le produit scalaire est positif.':'Angle obtus : l’ombre part dans l’autre sens, le produit scalaire est négatif.')};
 r.addEventListener('input',up);up()};

W.trans=el=>{const is=nid('t'),ip=nid('p'),R=rep(-8,8,-8,8,{W:300,H:300}),Fp=[[1,1],[1.6,1],[1.6,2],[2.4,2],[2.4,2.5],[1.6,2.5],[1.6,3],[2.8,3],[2.8,3.6],[1,3.6]];
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${is}">La transformation</label><select id="${is}"><option value="t">Translation</option><option value="h">Homothétie</option><option value="r">Rotation</option><option value="s">Symétrie axiale</option></select>
 <div class="prm st" style="gap:8px"><label for="${ip}" class="lp"></label><input type="range" id="${ip}"></div>
 <p class="wbig"></p><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 300 300" role="img" aria-label="La lettre F, en bleu, et son image par la transformation, en rouge">${R.g}<g ${R.clip}><g class="ax"></g><path class="f0" fill="#2433a8" fill-opacity=".25" stroke="#2433a8" stroke-width="2"/><path class="f1" fill="#c8203a" fill-opacity=".25" stroke="#c8203a" stroke-width="2"/><g class="aid"></g></g><g class="om"></g></svg></div>`;
 const s=q(el,'select'),p=q(el,'#'+ip),pth=P=>'M'+P.map(([x,y])=>R.X(x).toFixed(1)+' '+R.Y(y).toFixed(1)).join('L')+'Z';
 q(el,'.f0').setAttribute('d',pth(Fp));let last='';
 const up=()=>{const t=s.value;if(t!=last){last=t;const box=q(el,'.prm');box.hidden=t=='t'||t=='s';if(t=='h'){p.min=-2;p.max=2;p.step=.5;p.value=2}if(t=='r'){p.min=0;p.max=360;p.step=15;p.value=90}}
  let v=+p.value;if(t=='h'&&!v){v=.5;p.value=.5}
  const f=t=='t'?([x,y])=>[x+3,y-2]:t=='h'?([x,y])=>[v*x,v*y]:t=='r'?([x,y])=>{const a=v*Math.PI/180;return[x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a)]}:([x,y])=>[-x,y];
  const I=Fp.map(f);q(el,'.f1').setAttribute('d',pth(I));
  q(el,'.lp').innerHTML=t=='h'?`Rapport k : <b>${sg(v)}</b>`:`Angle θ : <b>${v}°</b>`;
  const P0=Fp[9],P1=I[9];
  q(el,'.ax').innerHTML=t=='s'?`<path d="M${R.X(0)} ${R.m}V${R.H-R.m}" stroke="#c8203a" stroke-width="2.5" stroke-dasharray="6 4"/>`:'';
  q(el,'.aid').innerHTML=t=='t'?fleche(R.X(P0[0]),R.Y(P0[1]),R.X(P1[0]),R.Y(P1[1]),'var(--ink)',2):t=='h'?[9,7].map(i=>`<path d="M${R.X(0)} ${R.Y(0)}L${R.X(I[i][0])} ${R.Y(I[i][1])}M${R.X(0)} ${R.Y(0)}L${R.X(Fp[i][0])} ${R.Y(Fp[i][1])}" stroke="var(--soft)" stroke-dasharray="3 3"/>`).join(''):t=='r'?`<path d="M${R.X(0)} ${R.Y(0)}L${R.X(P0[0])} ${R.Y(P0[1])}M${R.X(0)} ${R.Y(0)}L${R.X(P1[0])} ${R.Y(P1[1])}" stroke="var(--soft)" stroke-dasharray="3 3"/>`:'';
  q(el,'.om').innerHTML=t=='h'||t=='r'?`<circle cx="${R.X(0)}" cy="${R.Y(0)}" r="4.5" fill="var(--ink)"/><text x="${R.X(0)-6}" y="${R.Y(0)+15}" font-size="13" font-weight="700" text-anchor="end" fill="var(--ink)">Ω</text>`:t=='s'?`<text x="${R.X(0)+6}" y="${R.m+14}" font-size="13" font-weight="700" fill="#c8203a">(d)</text>`:'';
  q(el,'.wbig').innerHTML=t=='t'?'Translation de vecteur <span class="v">u</span>(3 ; −2)':t=='h'?`Homothétie de centre Ω, de rapport ${sg(v)}`:t=='r'?`Rotation de centre Ω, d’angle ${v}°`:'Symétrie d’axe (d)';
  q(el,'.wnote').textContent=t=='t'?'Tous les points glissent du même vecteur. Longueurs, angles et orientation sont conservés.'
   :t=='h'?`Les longueurs sont multipliées par ${nfr(Math.abs(v))} et les aires par ${nfr(v*v)}.`+(v<0?' k < 0 : l’image est de l’autre côté de Ω, la tête en bas.':v==1?' k = 1 : rien ne bouge.':'')
   :t=='r'?'Chaque point reste à la même distance de Ω : la figure tourne sans se déformer et sans se retourner.'
   :'La figure est retournée, comme dans un miroir : le F se lit à l’envers. Les longueurs sont conservées.'};
 s.addEventListener('change',up);p.addEventListener('input',up);up()};

ILL.cube=(()=>{const P={A:[50,220],B:[190,220],C:[250,175],D:[110,175],E:[50,80],F:[190,80],G:[250,35],H:[110,35]},L=(a,b,c,w=2,da='')=>`<path d="M${P[a]}L${P[b]}" stroke="${c}" stroke-width="${w}" ${da?`stroke-dasharray="${da}"`:''} stroke-linecap="round"/>`;
 const fin=['BC','EF','FG','GH','HE','AE'].map(e=>L(e[0],e[1],'var(--ink)',1.5)).join('')+['CD','DA','DH'].map(e=>L(e[0],e[1],'var(--soft)',1.5,'4 4')).join('');
 const lab={A:[-16,14],B:[6,16],C:[8,6],D:[-16,-6],E:[-16,0],F:[6,-4],G:[8,-2],H:[-16,-4]};
 return`<svg viewBox="0 0 320 310" role="img" aria-label="Un cube ABCDEFGH : (AB) et (HG) sont parallèles, (AB) et (BF) sont sécantes, (AB) et (CG) sont non coplanaires">
 <path d="M${P.A}L${P.B}L${P.G}L${P.H}Z" fill="#2433a8" fill-opacity=".09"/>${fin}${L('A','B','var(--ink)',5)}${L('H','G','#2433a8',5)}${L('B','F','#9a7400',5)}${L('C','G','#c8203a',5)}
 ${Object.entries(P).map(([k,[x,y]])=>`<text x="${x+lab[k][0]}" y="${y+lab[k][1]}" font-size="14" font-weight="700" fill="var(--ink)">${k}</text>`).join('')}
 ${[['#2433a8','(AB) et (HG) : parallèles, dans le plan ABGH'],['#9a7400','(AB) et (BF) : sécantes en B'],['#c8203a','(AB) et (CG) : non coplanaires']].map(([c,t],i)=>`<path d="M20 ${256+i*20}h22" stroke="${c}" stroke-width="5" stroke-linecap="round"/><text x="50" y="${260+i*20}" font-size="12" fill="var(--ink)">${t}</text>`).join('')}</svg>`})();

ILL.toit=`<svg viewBox="0 0 330 230" role="img" aria-label="Théorème du toit : deux plans sécants P et Q contiennent deux droites parallèles d1 et d2 ; leur intersection, le faîte, leur est parallèle">
 <path d="M90 40H240L290 140H140Z" fill="#c8203a" fill-opacity=".12" stroke="#c8203a" stroke-width="1.5"/>
 <path d="M90 40H240L200 160H50Z" fill="#2433a8" fill-opacity=".14" stroke="#2433a8" stroke-width="1.5"/>
 <path d="M120 100H270" stroke="#c8203a" stroke-width="3" stroke-dasharray="7 4"/><path d="M63 120H213" stroke="#2433a8" stroke-width="3"/>
 <path d="M90 40H240" stroke="var(--ink)" stroke-width="5" stroke-linecap="round"/>
 <text x="165" y="30" font-size="13" font-weight="700" text-anchor="middle" fill="var(--ink)">Δ, le faîte : Δ = P ∩ Q</text>
 <text x="60" y="152" font-size="14" font-weight="700" fill="#2433a8">P</text><text x="276" y="130" font-size="14" font-weight="700" fill="#c8203a">Q</text>
 <text x="220" y="124" font-size="13" font-weight="700" fill="#2433a8">d₁</text><text x="276" y="96" font-size="13" font-weight="700" fill="#c8203a">d₂</text>
 <text x="165" y="196" font-size="12" text-anchor="middle" fill="var(--ink)">d₁ est dans P, d₂ est dans Q, et d₁ ∥ d₂.</text>
 <text x="165" y="216" font-size="12" font-weight="700" text-anchor="middle" fill="var(--ink)">Alors Δ est parallèle à d₁ et à d₂.</text></svg>`;

W.vol=el=>{const ic=nid('c'),ih=nid('h');
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${ic}">Côté de la base carrée : <b class="vc"></b></label><input type="range" id="${ic}" min="1" max="6" step="1" value="4">
 <label for="${ih}">Hauteur : <b class="vh"></b></label><input type="range" id="${ih}" min="1" max="8" step="1" value="6">
 <p class="wbig"></p><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 300 250" role="img" aria-label="Un pavé à base carrée et la pyramide de même base et de même hauteur dessinée à l’intérieur"><g class="dv"></g></svg></div>`;
 const C=q(el,'#'+ic),H=q(el,'#'+ih),up=()=>{const c=+C.value,h=+H.value,u=22,w=c*u,dx=c*u*.5,dy=c*u*.35,hh=h*u*.95,x0=70,y0=232;
  const A=[x0,y0],B=[x0+w,y0],Cc=[x0+w+dx,y0-dy],D=[x0+dx,y0-dy],up_=p=>[p[0],p[1]-hh],S=[x0+(w+dx)/2,y0-dy/2-hh],L=(a,b,st,da)=>`<path d="M${a}L${b}" stroke="${st}" stroke-width="1.6" ${da?'stroke-dasharray="4 4"':''}/>`;
  q(el,'.dv').innerHTML=`<path d="M${A}L${B}L${up_(B)}L${up_(A)}Z" fill="#2433a8" fill-opacity=".06"/><path d="M${A}L${B}L${S}Z" fill="#ffd84a" fill-opacity=".8"/><path d="M${B}L${Cc}L${S}Z" fill="#ffd84a" fill-opacity=".55"/>
   ${L(A,B,'var(--ink)')}${L(B,Cc,'var(--ink)')}${L(Cc,D,'var(--soft)',1)}${L(D,A,'var(--soft)',1)}${[A,B,Cc].map(p=>L(p,up_(p),'var(--ink)')).join('')}${L(D,up_(D),'var(--soft)',1)}
   ${L(up_(A),up_(B),'var(--ink)')}${L(up_(B),up_(Cc),'var(--ink)')}${L(up_(Cc),up_(D),'var(--ink)')}${L(up_(D),up_(A),'var(--ink)')}
   ${[A,B,Cc].map(p=>L(p,S,'#9a7400')).join('')}${L(D,S,'#9a7400',1)}<circle cx="${S[0]}" cy="${S[1]}" r="3.5" fill="#9a7400"/>`;
  q(el,'.vc').textContent=c;q(el,'.vh').textContent=h;
  q(el,'.wbig').innerHTML=`Pavé : ${c}² × ${h} = <b>${c*c*h}</b><br>Pyramide : ${frac(1,3)} × ${c}² × ${h} = <b>${nfr(c*c*h/3)}</b>`;
  q(el,'.wnote').textContent=`Il faut trois pyramides pleines pour remplir le pavé : 3 × ${nfr(c*c*h/3)} = ${c*c*h}.`};
 C.addEventListener('input',up);H.addEventListener('input',up);up()};

W.stat=el=>{const id=nid('s'),D=[-4.5,-3.5,-2.5,-1.5,-.5,.5,1.5,2.5,3.5,4.5],X=v=>20+v*14,Y0=150;
 let t='';for(let v=0;v<=20;v+=2)t+=`<path d="M${X(v)} ${Y0}v5" stroke="var(--ink)"/><text x="${X(v)}" y="${Y0+18}" font-size="10" text-anchor="middle" fill="var(--soft)">${v}</text>`;
 el.innerHTML=`<div class="wg col"><div class="wctl"><label for="${id}">Étalement des notes : <b class="vs"></b></label><input type="range" id="${id}" min="0.2" max="2" step="0.1" value="1"></div>
 <svg class="wsvg wide" viewBox="0 0 320 190" role="img" aria-label="Les notes de dix élèves sur un axe de 0 à 20, la moyenne et la bande moyenne plus ou moins un écart-type">
 <rect class="bd" y="40" height="${Y0-40}" fill="#ffd84a" fill-opacity=".45" rx="4"/><path d="M14 ${Y0}H306" stroke="var(--ink)" stroke-width="1.5"/>${t}
 <path d="M${X(11)} 30V${Y0}" stroke="#c8203a" stroke-width="2" stroke-dasharray="5 3"/><text x="${X(11)}" y="24" font-size="11" font-weight="700" text-anchor="middle" fill="#c8203a">moyenne 11</text><g class="pts"></g></svg>
 <p class="wbig"></p><p class="wnote"></p><p class="mut small notes"></p></div>`;
 const r=q(el,'input'),up=()=>{const s=+r.value,N=D.map(d=>11+Math.sign(d)*Math.round(Math.abs(d)*s*2)/2),V=N.reduce((a,v)=>a+(v-11)**2,0)/N.length,sd=Math.sqrt(V),cnt={};
  q(el,'.vs').textContent=s<.6?'très serré':s<1.3?'moyen':'très étalé';
  q(el,'.pts').innerHTML=N.map(v=>{const k=cnt[v]=(cnt[v]||0)+1;return`<circle cx="${X(v)}" cy="${Y0-8-(k-1)*14}" r="6" fill="#2433a8" stroke="var(--paper)" stroke-width="1.5"/>`}).join('');
  const b=q(el,'.bd');b.setAttribute('x',X(11-sd));b.setAttribute('width',X(11+sd)-X(11-sd));
  q(el,'.wbig').innerHTML=`Moyenne : <b>11</b> · Médiane : <b>11</b> · Écart-type : <b>${nfr(sd)}</b>`;
  q(el,'.wnote').textContent=`Variance : ${nfr(V)}. La bande jaune va de la moyenne moins un écart-type à la moyenne plus un écart-type. `+(sd<1.5?'Classe homogène : les notes sont serrées autour de 11.':sd>4?'Classe hétérogène : les notes sont très dispersées, alors que la moyenne n’a pas bougé.':'');
  q(el,'.notes').textContent='Les dix notes : '+N.map(v=>nfr(v)).join(' ; ')+'.'};
 r.addEventListener('input',up);up()};
W.irra=el=>{const is=nid('e'),R=rep(-6,5,-2,10,{H:260,sy:2});
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${is}">Ce qu’on dessine</label><select id="${is}"><option value="0">L’équation de départ : √(x + 6) = x</option><option value="1">Après avoir élevé au carré : x + 6 = x²</option></select><p class="wbig"></p><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 ${R.W} ${R.H}" role="img" aria-label="Les deux membres de l’équation tracés comme deux courbes, et leurs points communs">${R.g}<g ${R.clip}><path class="c1" fill="none" stroke="#2433a8" stroke-width="2.5"/><path class="c2" fill="none" stroke="#c8203a" stroke-width="2.5"/></g><g class="pts"></g></svg></div>`;
 const s=q(el,'select'),dot=(x,y,c,t,dx=9)=>`<circle cx="${R.X(x)}" cy="${R.Y(y)}" r="6.5" fill="${c}" stroke="var(--paper)" stroke-width="2"/><text x="${R.X(x)+dx}" y="${R.Y(y)-9}" font-size="12" font-weight="700" fill="${c}" text-anchor="${dx<0?'end':'start'}">${t}</text>`;
 const up=()=>{const k=+s.value;
  q(el,'.c1').setAttribute('d',R.courbe(k?x=>x+6:x=>x>=-6?Math.sqrt(x+6):NaN,400));
  q(el,'.c2').setAttribute('d',R.courbe(k?x=>x*x:x=>x));
  q(el,'.pts').innerHTML=k?dot(-2,4,'#d97a00','x = −2 : intrus',-9)+dot(3,9,'var(--vert)','x = 3',-9):dot(3,3,'var(--vert)','x = 3',-9);
  q(el,'.wbig').innerHTML=k?'x + 6 = x² ⇔ x² − x − 6 = 0 : <b>x = −2 ou x = 3</b>':'√(x + 6) = x : <b>une seule solution, x = 3</b>';
  q(el,'.wnote').innerHTML=k?'En bleu y = x + 6, en rouge y = x². Deux points communs. Mais pour x = −2, √(−2 + 6) = √4 = 2, et non −2. L’intrus vient de l’équation √(x + 6) = −x, qui a le même carré. La condition x ≥ 0 le chasse.'
   :'En bleu y = √(x + 6), en rouge y = x. Une racine carrée n’est jamais négative : la courbe bleue reste au-dessus de l’axe, et la droite rouge ne peut la rejoindre que pour x ≥ 0.'};
 s.addEventListener('change',up);up()};

{const bx=(x,y,w,t,c='#2433a8')=>`<rect x="${x-w/2}" y="${y-14}" width="${w}" height="28" rx="8" fill="var(--field)" stroke="${c}" stroke-width="2"/><text x="${x}" y="${y+5}" font-size="13" font-weight="700" text-anchor="middle" fill="var(--ink)">${t}</text>`;
ILL.bicar=`<svg viewBox="0 0 320 236" role="img" aria-label="On pose X = x² : l’équation bicarrée devient une équation du second degré, puis chaque valeur de X donne deux valeurs de x">
 ${bx(160,22,160,'x⁴ − 5x² + 4 = 0')}${fleche(160,37,160,64,'var(--soft)',2)}<text x="170" y="56" font-size="12" font-weight="700" fill="#c8203a">on pose X = x²</text>
 ${bx(160,80,160,'X² − 5X + 4 = 0')}${fleche(150,95,98,121,'var(--soft)',2)}${fleche(170,95,222,121,'var(--soft)',2)}
 ${bx(90,136,74,'X = 1')}${bx(230,136,74,'X = 4')}
 ${fleche(82,151,60,176,'var(--soft)',2)}${fleche(98,151,120,176,'var(--soft)',2)}${fleche(222,151,200,176,'var(--soft)',2)}${fleche(238,151,260,176,'var(--soft)',2)}
 ${bx(55,192,62,'x = −1','#c8203a')}${bx(125,192,62,'x = 1','#c8203a')}${bx(195,192,62,'x = −2','#c8203a')}${bx(265,192,62,'x = 2','#c8203a')}
 <text x="160" y="228" font-size="12" text-anchor="middle" fill="var(--soft)">Chaque X positif donne deux x : −√X et √X.</text></svg>`;}

ILL.pivot=`<svg viewBox="0 0 340 196" role="img" aria-label="Le pivot de Gauss transforme le système en un système triangulaire">
 <text x="80" y="24" font-size="13" font-weight="700" text-anchor="middle" fill="#2433a8">Départ</text><text x="262" y="24" font-size="13" font-weight="700" text-anchor="middle" fill="#c8203a">Triangulaire</text>
 <path d="M194 68H219V96H243V122H194Z" fill="#ffb400" fill-opacity=".3"/><g font-size="11" font-weight="700" fill="#8a5a00"><text x="203" y="87">0</text><text x="203" y="115">0</text><text x="227" y="115">0</text></g>
 <g font-size="13" fill="var(--ink)"><text x="10" y="56">x + y + z = 6</text><text x="10" y="84">2x + 3y + z = 11</text><text x="10" y="112">x − y + 2z = 5</text>
 <text x="196" y="56">x + y + z = 6</text><text x="222" y="84">y − z = −1</text><text x="246" y="112">−z = −3</text></g>
 ${fleche(140,82,184,82,'var(--soft)',2)}
 <text x="170" y="150" font-size="12" text-anchor="middle" fill="var(--soft)">L₂ − 2L₁ et L₃ − L₁ : x disparaît. Puis L₃ + 2L₂ : y disparaît.</text>
 <text x="170" y="174" font-size="12" font-weight="700" text-anchor="middle" fill="var(--ink)">On remonte : z = 3, puis y = 2, puis x = 1.</text></svg>`;

W.compo=el=>{const is=nid('g'),ix=nid('x'),R=rep(-3,3,-2,8,{H:240,sy:2}),f=x=>x+1;
 const G=[['x²',x=>x*x,'(x + 1)²','x² + 1','ℝ','ℝ'],['√x',x=>x>=0?Math.sqrt(x):NaN,'√(x + 1)','√x + 1','[−1 ; +∞[','[0 ; +∞['],['1/x',x=>x?1/x:NaN,'1/(x + 1)','1/x + 1','ℝ privé de −1','ℝ privé de 0']];
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${is}">La machine g (f est fixée : f(x) = x + 1)</label><select id="${is}">${G.map((g,i)=>`<option value="${i}">g(x) = ${g[0]}</option>`).join('')}</select>
 <label for="${ix}">L’entrée x : <b class="vx"></b></label><input type="range" id="${ix}" min="-3" max="3" step="0.5" value="1">
 <p class="mach m1"></p><p class="mach m2"></p><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 ${R.W} ${R.H}" role="img" aria-label="Courbes de g rond f, en bleu, et de f rond g, en rouge">${R.g}<g ${R.clip}><path class="gf" fill="none" stroke="#2433a8" stroke-width="2.5"/><path class="fg" fill="none" stroke="#c8203a" stroke-width="2.5" stroke-dasharray="6 4"/></g><circle class="p1" r="6" fill="#2433a8" stroke="var(--paper)" stroke-width="2"/><circle class="p2" r="6" fill="#c8203a" stroke="var(--paper)" stroke-width="2"/></svg></div>`;
 const s=q(el,'select'),r=q(el,'input'),r3=v=>sg(Math.round(v*1000)/1000),ok=v=>isFinite(v);
 const ch=(nom,x,a,na,b,nb)=>{const y=a(x),z=ok(y)?b(y):NaN;return[`<b>${nom}</b><span>${sg(x)}</span><i aria-hidden="true">→</i><span class="fn">${na}</span><i aria-hidden="true">→</i><span class="${ok(y)?'':'bloq'}">${ok(y)?r3(y):'bloquée'}</span>`+(ok(y)?`<i aria-hidden="true">→</i><span class="fn">${nb}</span><i aria-hidden="true">→</i><span class="${ok(z)?'':'bloq'}">${ok(z)?r3(z):'bloquée'}</span>`:''),z]};
 const pl=(c,x,y)=>{const e=q(el,c),k=ok(y)&&y>=-2&&y<=8;e.style.display=k?'':'none';if(k){e.setAttribute('cx',R.X(x));e.setAttribute('cy',R.Y(y))}};
 const up=()=>{const k=+s.value,[ng,g,e1,e2,d1,d2]=G[k],x=+r.value;q(el,'.vx').textContent=sg(x);
  const[h1,z1]=ch('g∘f',x,f,'f',g,'g'),[h2,z2]=ch('f∘g',x,g,'g',f,'f');q(el,'.m1').innerHTML=h1;q(el,'.m2').innerHTML=h2;
  q(el,'.gf').setAttribute('d',R.courbe(t=>g(f(t)),400));q(el,'.fg').setAttribute('d',R.courbe(t=>f(g(t)),400));pl('.p1',x,z1);pl('.p2',x,z2);
  q(el,'.wnote').innerHTML=`En bleu, (g∘f)(x) = ${e1}, définie sur ${d1}. En rouge, (f∘g)(x) = ${e2}, définie sur ${d2}. `+
   (!ok(z1)||!ok(z2)?'Une chaîne se bloque : x n’est pas dans l’ensemble de définition de cette composée.':Math.abs(z1-z2)<1e-9?'Ici les deux résultats coïncident, mais c’est un hasard : essaie une autre valeur.':`Pour x = ${sg(x)}, on obtient ${r3(z1)} d’un côté et ${r3(z2)} de l’autre : l’ordre des machines compte.`)};
 s.addEventListener('change',up);r.addEventListener('input',up);up()};

W.transl=el=>{const is=nid('f'),ia=nid('a'),ib=nid('b'),R=rep(-6,6,-6,6,{W:300,H:280});
 const F=[['x²',x=>x*x],['1/x',x=>x?1/x:NaN],['|x|',Math.abs]];
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${is}">La fonction f</label><select id="${is}">${F.map((f,i)=>`<option value="${i}">f(x) = ${f[0]}</option>`).join('')}</select>
 <label for="${ia}">a : <b class="va"></b></label><input type="range" id="${ia}" min="-3" max="3" step="1" value="2">
 <label for="${ib}">b : <b class="vb"></b></label><input type="range" id="${ib}" min="-3" max="3" step="1" value="1">
 <p class="wbig"></p><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 ${R.W} ${R.H}" role="img" aria-label="Courbe de f en pointillés gris et courbe translatée en bleu, avec le vecteur de translation en rouge">${R.g}<g ${R.clip}><g class="as"></g><path class="c0" fill="none" stroke="var(--soft)" stroke-width="2" stroke-dasharray="5 4"/><path class="c1" fill="none" stroke="#2433a8" stroke-width="2.5"/></g><g class="v"></g></svg></div>`;
 const s=q(el,'select'),A=q(el,'#'+ia),B=q(el,'#'+ib),up=()=>{const k=+s.value,f=F[k][1],a=+A.value,b=+B.value;
  q(el,'.va').textContent=sg(a);q(el,'.vb').textContent=sg(b);
  q(el,'.c0').setAttribute('d',R.courbe(f,400));q(el,'.c1').setAttribute('d',R.courbe(x=>f(x-a)+b,400));
  q(el,'.as').innerHTML=k==1?`<path d="M${R.X(a)} 0V${R.H}M0 ${R.Y(b)}H${R.W}" stroke="#c8203a" stroke-dasharray="4 4" stroke-opacity=".7"/>`:'';
  q(el,'.v').innerHTML=(a||b?fleche(R.X(0),R.Y(0),R.X(a),R.Y(b),'#c8203a',2.5):'')+`<circle cx="${R.X(a)}" cy="${R.Y(b)}" r="5" fill="#c8203a"/>`;
  const inn=a?`x ${a>0?'−':'+'} ${nfr(Math.abs(a))}`:'x',e=[a?`(${inn})²`:'x²',a?`1/(${inn})`:'1/x',`|${inn}|`][k],bb=b?` ${b>0?'+':'−'} ${nfr(Math.abs(b))}`:'';
  q(el,'.wbig').innerHTML=`y = ${e}${bb} : translation de vecteur <b>(${sg(a)} ; ${sg(b)})</b>`;
  const P=`(${sg(a)} ; ${sg(b)})`;
  q(el,'.wnote').innerHTML=[`Le sommet de la parabole passe de O(0 ; 0) à S${P}, et l’axe de symétrie devient la droite x = ${sg(a)}.`,`Le centre de symétrie passe de O à I${P}. Les asymptotes, en pointillés rouges, deviennent x = ${sg(a)} et y = ${sg(b)}.`,`La pointe du V passe de O(0 ; 0) à S${P}.`][k]+' Attention au signe : f(x − a) décale vers la droite quand a > 0.'};
 [s,A,B].forEach(e=>e.addEventListener('input',up));up()};

ILL.symfg=`<svg viewBox="0 0 320 196" role="img" aria-label="À gauche, une courbe symétrique par rapport à la droite x = a ; à droite, une courbe symétrique par rapport au point I">
 <text x="80" y="16" font-size="13" font-weight="700" text-anchor="middle" fill="#2433a8">Axe x = a</text><text x="240" y="16" font-size="13" font-weight="700" text-anchor="middle" fill="#c8203a">Centre I(a ; b)</text>
 <path d="M80 26V166" stroke="#ffb400" stroke-width="2.5" stroke-dasharray="5 4"/><path d="M14 166H146" stroke="var(--ink)" stroke-width="1.3"/>
 <path d="M20 40Q80 220 140 40" fill="none" stroke="#2433a8" stroke-width="2.5"/><path d="M50 107.5H110" stroke="var(--soft)" stroke-dasharray="3 3"/>
 <path d="M50 107.5V166M110 107.5V166" stroke="var(--soft)" stroke-dasharray="2 3"/><circle cx="50" cy="107.5" r="5" fill="#2433a8"/><circle cx="110" cy="107.5" r="5" fill="#2433a8"/>
 <g font-size="11" fill="var(--ink)" text-anchor="middle"><text x="50" y="180">a − h</text><text x="80" y="180">a</text><text x="110" y="180">a + h</text><text x="80" y="124" fill="var(--soft)" stroke="var(--paper)" stroke-width="5" paint-order="stroke">même hauteur</text></g>
 <path d="M175 40C215 40 210 95 240 95C270 95 265 150 305 150" fill="none" stroke="#2433a8" stroke-width="2.5"/><path d="M211.25 67.5L268.75 122.5" stroke="var(--soft)" stroke-dasharray="3 3"/>
 <circle cx="211.25" cy="67.5" r="5" fill="#2433a8"/><circle cx="268.75" cy="122.5" r="5" fill="#2433a8"/><circle cx="240" cy="95" r="6" fill="#c8203a" stroke="var(--paper)" stroke-width="2"/>
 <text x="250" y="88" font-size="12" font-weight="700" fill="#c8203a">I</text><text x="240" y="180" font-size="11" text-anchor="middle" fill="var(--soft)">I est au milieu des deux points</text></svg>`;

W.bary3=el=>{const P={A:[50,200],B:[280,212],C:[178,36]},I={};
 el.innerHTML=`<div class="wg"><div class="wctl">${['a','b','c'].map((n,i)=>`<label for="${I[n]=nid(n)}">Poids de ${'ABC'[i]} : <b class="v${n}"></b></label><input type="range" id="${I[n]}" min="-2" max="4" step="1" value="1">`).join('')}
 <p class="wbig"></p><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 320 250" role="img" aria-label="Triangle ABC, poids posés sur les sommets et barycentre G">
 <path d="M${P.A}L${P.B}L${P.C}Z" fill="#2433a8" fill-opacity=".06" stroke="var(--ink)" stroke-width="1.5"/><path class="ai" stroke="#ffb400" stroke-width="2.5" stroke-dasharray="6 4"/>
 <g class="pw"></g><g class="pi"></g><g class="pg"></g></svg></div>`;
 const R=['a','b','c'].map(n=>q(el,'#'+I[n])),lab=(x,y,t,c,dx=0,dy=-12)=>`<text x="${x+dx}" y="${y+dy}" font-size="14" font-weight="700" text-anchor="middle" fill="${c}">${t}</text>`;
 const up=()=>{const[a,b,c]=R.map(r=>+r.value),w={A:a,B:b,C:c},S=a+b+c;['a','b','c'].forEach((n,i)=>q(el,'.v'+n).textContent=sg([a,b,c][i]));
  q(el,'.pw').innerHTML=Object.keys(P).map(k=>{const[x,y]=P[k],v=w[k];return`<circle cx="${x}" cy="${y}" r="${5+3*Math.abs(v)}" fill="${v>0?'#2433a8':v<0?'#c8203a':'var(--soft)'}" fill-opacity="${v?.8:.4}"/>`+lab(x,y,`${k} (${sg(v)})`,'var(--ink)',0,k=='C'?-14-3*Math.abs(v):22+3*Math.abs(v))}).join('');
  const bc=b+c,ai=q(el,'.ai');let note='';
  if(bc){const ix=(b*P.B[0]+c*P.C[0])/bc,iy=(b*P.B[1]+c*P.C[1])/bc;ai.setAttribute('d',`M${P.A}L${ix} ${iy}`);
   q(el,'.pi').innerHTML=`<circle cx="${ix}" cy="${iy}" r="5" fill="#ffb400" stroke="var(--ink)"/>`+lab(ix,iy,'I','#8a5a00',12,4);
   note=`I est le barycentre de (B, ${sg(b)}) et (C, ${sg(c)}). G est le barycentre de (A, ${sg(a)}) et (I, ${sg(bc)}) : il est sur la droite (AI), en pointillés jaunes.`}
  else{ai.setAttribute('d','');q(el,'.pi').innerHTML='';note='b + c = 0 : on ne peut pas regrouper B et C. Il faudrait regrouper A avec un autre point.'}
  if(!S){q(el,'.pg').innerHTML='';q(el,'.wbig').innerHTML='a + b + c = 0 : <b>pas de barycentre</b>';
   q(el,'.wnote').textContent='La somme des poids est nulle : aucun point n’équilibre le système. Le vecteur a MA + b MB + c MC est alors le même pour tous les points M.';return}
  const gx=(a*P.A[0]+b*P.B[0]+c*P.C[0])/S,gy=(a*P.A[1]+b*P.B[1]+c*P.C[1])/S,dedans=gx>0&&gx<320&&gy>0&&gy<250;
  q(el,'.pg').innerHTML=dedans?`<circle cx="${gx}" cy="${gy}" r="7" fill="var(--vert)" stroke="var(--paper)" stroke-width="2"/>`+lab(gx,gy,'G','var(--vert)',-14,5):'';
  q(el,'.wbig').innerHTML=`a + b + c = ${sg(S)} : G existe`+(a==b&&b==c?'. C’est le <b>centre de gravité</b> du triangle.':'.');
  q(el,'.wnote').textContent=(dedans?'':'G est en dehors du dessin. ')+note};
 R.forEach(r=>r.addEventListener('input',up));up()};

ILL.niveau=`<svg viewBox="0 0 320 200" role="img" aria-label="À gauche, la médiatrice de [AB] ; à droite, le cercle de centre I milieu de [AB]">
 <path d="M75 18V170" stroke="#2433a8" stroke-width="2.5" stroke-dasharray="6 4"/><path d="M30 120L75 60L120 120" fill="none" stroke="var(--soft)" stroke-width="1.5"/>
 <path d="M48 86l8 6M94 92l8 -6" stroke="#c8203a" stroke-width="2"/>
 <circle cx="30" cy="120" r="5" fill="var(--ink)"/><circle cx="120" cy="120" r="5" fill="var(--ink)"/><circle cx="75" cy="60" r="5.5" fill="#2433a8"/>
 <g font-size="13" font-weight="700" fill="var(--ink)"><text x="20" y="140">A</text><text x="122" y="140">B</text><text x="84" y="56" fill="#2433a8">M</text></g>
 <text x="75" y="190" font-size="11" text-anchor="middle" fill="var(--ink)">MA = MB : la médiatrice</text>
 <circle cx="245" cy="110" r="50" fill="#c8203a" fill-opacity=".06" stroke="#c8203a" stroke-width="2.5"/><path d="M195 110H295" stroke="var(--soft)" stroke-width="1.5"/><path d="M245 110L270 67" stroke="#c8203a" stroke-width="2"/>
 <circle cx="195" cy="110" r="5" fill="var(--ink)"/><circle cx="295" cy="110" r="5" fill="var(--ink)"/><circle cx="245" cy="110" r="4.5" fill="#c8203a"/><circle cx="270" cy="67" r="5.5" fill="#2433a8"/>
 <g font-size="13" font-weight="700" fill="var(--ink)"><text x="180" y="128">A</text><text x="300" y="128">B</text><text x="240" y="128" fill="#c8203a">I</text><text x="276" y="62" fill="#2433a8">M</text><text x="266" y="98" font-size="11" fill="#c8203a">2</text></g>
 <text x="245" y="190" font-size="11" text-anchor="middle" fill="var(--ink)">‖MA + MB‖ = 4 : un cercle</text></svg>`;

{const rad=d=>{const k=d/15,g=pgcd(k,12),n=k/g,m=12/g;return!n?'0':m==1?(n==1?'π':n+'π'):frac((n==1?'':n)+'π',m)},radl=d=>d<0?'−'+rad(-d):rad(d);
 const radp=d=>{const s=d<0?'−':'';d=Math.abs(d);const k=d/15,g=pgcd(k,12),n=k/g,m=12/g;return!n?'0':s+(m==1?(n==1?'π':n+'π'):(n==1?'':n)+'π/'+m)};
 const cercle=(cx,cy,R)=>`<path d="M${cx-R-18} ${cy}H${cx+R+18}M${cx} ${cy-R-18}V${cy+R+18}" stroke="var(--ink)" stroke-width="1.3"/><circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="var(--ink)" stroke-width="1.5"/>`;

W.assoc=el=>{const is=nid('r'),ix=nid('x'),cx=150,cy=135,R=100;
 const T=[['−x',d=>-d,'cos(−x) = cos x ; sin(−x) = −sin x','M′ est le reflet de M dans l’axe des abscisses : même abscisse, ordonnée opposée.'],
  ['π − x',d=>180-d,'cos(π − x) = −cos x ; sin(π − x) = sin x','M′ est le reflet de M dans l’axe des ordonnées : même ordonnée, abscisse opposée.'],
  ['π + x',d=>180+d,'cos(π + x) = −cos x ; sin(π + x) = −sin x','M′ est le symétrique de M par rapport à O, un demi-tour : les deux coordonnées changent de signe.'],
  ['π/2 − x',d=>90-d,`cos(${frac('π','2')} − x) = sin x ; sin(${frac('π','2')} − x) = cos x`,'M′ est le reflet de M dans la droite y = x : abscisse et ordonnée s’échangent.']];
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${is}">L’angle associé</label><select id="${is}">${T.map((t,i)=>`<option value="${i}">${t[0]}</option>`).join('')}</select>
 <label for="${ix}">x : <b class="vx"></b></label><input type="range" id="${ix}" min="0" max="345" step="15" value="30">
 <p class="wbig"></p><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 300 270" role="img" aria-label="Cercle trigonométrique avec le point M de l’angle x et le point M′ de l’angle associé">${cercle(cx,cy,R)}
 <path class="ax" stroke="#ffb400" stroke-width="4" stroke-opacity=".7"/><path class="mm" stroke="var(--soft)" stroke-dasharray="4 4"/>
 <path class="r1" stroke="#2433a8" stroke-width="2"/><path class="r2" stroke="#c8203a" stroke-width="2"/>
 <circle class="p1" r="6.5" fill="#2433a8"/><circle class="p2" r="6.5" fill="#c8203a"/><text class="t1" font-size="14" font-weight="700" fill="#2433a8" text-anchor="middle">M</text><text class="t2" font-size="14" font-weight="700" fill="#c8203a" text-anchor="middle">M′</text></svg></div>`;
 const s=q(el,'select'),r=q(el,'input'),ap=v=>sg(Math.round(v*100)/100||0),pos=d=>{const t=d*Math.PI/180;return[cx+R*Math.cos(t),cy-R*Math.sin(t),Math.cos(t),Math.sin(t)]};
 const up=()=>{const k=+s.value,d=+r.value,d2=T[k][1](d),[x1,y1,c1,s1]=pos(d),[x2,y2,c2,s2]=pos(d2),E=R+22;
  q(el,'.vx').innerHTML=`${d}° = ${rad(d)}`;
  q(el,'.ax').setAttribute('d',[`M${cx-E} ${cy}H${cx+E}`,`M${cx} ${cy-E}V${cy+E}`,'',`M${cx-E*.75} ${cy+E*.75}L${cx+E*.75} ${cy-E*.75}`][k]);
  q(el,'.mm').setAttribute('d',`M${x1} ${y1}L${x2} ${y2}`);q(el,'.r1').setAttribute('d',`M${cx} ${cy}L${x1} ${y1}`);q(el,'.r2').setAttribute('d',`M${cx} ${cy}L${x2} ${y2}`);
  [['.p1','.t1',x1,y1,c1,s1],['.p2','.t2',x2,y2,c2,s2]].forEach(([p,t,x,y,c,si])=>{const e=q(el,p),u=q(el,t);e.setAttribute('cx',x);e.setAttribute('cy',y);u.setAttribute('x',cx+(R+16)*c);u.setAttribute('y',cy-(R+16)*si+5)});
  q(el,'.wbig').innerHTML=T[k][2];
  q(el,'.wnote').innerHTML=T[k][3]+` Ici M(${ap(c1)} ; ${ap(s1)}) et M′(${ap(c2)} ; ${ap(s2)}).`};
 s.addEventListener('change',up);r.addEventListener('input',up);up()};

W.eqtrig=el=>{const is=nid('f'),ik=nid('k'),cx=150,cy=135,R=100;
 const K=['−1','−√3/2','−√2/2','−1/2','0','1/2','√2/2','√3/2','1'],V=[-1,-Math.sqrt(3)/2,-Math.SQRT1_2,-.5,0,.5,Math.SQRT1_2,Math.sqrt(3)/2,1],AC=[180,150,135,120,90,60,45,30,0],AS=[-90,-60,-45,-30,0,30,45,60,90];
 const fr=s=>{const n=s[0]=='−',t=n?s.slice(1):s;return(n?'−':'')+(t.includes('/')?frac(...t.split('/')):t)},nr=v=>{v=((v+180)%360+360)%360-180;return v==-180?180:v};
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${is}">L’équation</label><select id="${is}"><option value="c">cos x = k</option><option value="s">sin x = k</option></select>
 <label for="${ik}">k : <b class="vk"></b></label><input type="range" id="${ik}" min="0" max="8" step="1" value="5">
 <p class="wbig"></p><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 300 270" role="img" aria-label="Cercle trigonométrique coupé par une droite : les points d’intersection donnent les solutions">${cercle(cx,cy,R)}
 <path class="dr" stroke="#ffb400" stroke-width="4"/><g class="pts"></g></svg></div>`;
 const s=q(el,'select'),r=q(el,'input'),up=()=>{const c=s.value=='c',i=+r.value,k=V[i],a=c?AC[i]:AS[i],sol=[...new Set(c?[a,nr(-a)]:[a,nr(180-a)])];
  q(el,'.vk').innerHTML=fr(K[i]);
  q(el,'.dr').setAttribute('d',c?`M${cx+R*k} ${cy-R-16}V${cy+R+16}`:`M${cx-R-16} ${cy-R*k}H${cx+R+16}`);
  q(el,'.pts').innerHTML=sol.map(d=>{const t=d*Math.PI/180,x=cx+R*Math.cos(t),y=cy-R*Math.sin(t),lx=cx+(R+12)*Math.cos(t),ly=cy-(R+12)*Math.sin(t);
   return`<path d="M${cx} ${cy}L${x} ${y}" stroke="#c8203a" stroke-width="1.5" stroke-dasharray="3 3"/><circle cx="${x}" cy="${y}" r="7" fill="#c8203a" stroke="var(--paper)" stroke-width="2"/><text x="${lx+(Math.cos(t)>=0?4:-4)}" y="${ly+(Math.sin(t)>0?-4:14)}" font-size="13" font-weight="700" fill="#c8203a" text-anchor="${Math.cos(t)>=0?'start':'end'}">${radp(d)}</text>`}).join('');
  const A=radl(a),f=c?'cos':'sin';
  q(el,'.wbig').innerHTML=`${f} x = ${fr(K[i])} = ${f} ${A}<br>`+(sol.length==1?`x = ${A} + 2kπ`:c?`x = ${A} + 2kπ ou x = −${A.replace(/^−/,'')} + 2kπ`.replace('−0','0'):`x = ${A} + 2kπ ou x = π − ${a<0?'('+A+')':A} + 2kπ`);
  q(el,'.wnote').innerHTML=(c?'cos x est l’abscisse du point : la droite jaune est verticale. ':'sin x est l’ordonnée du point : la droite jaune est horizontale. ')+
   (sol.length==1?'Elle touche le cercle en un seul point : une seule famille de solutions.':`Elle coupe le cercle en deux points, ${sol.map(radl).join(' et ')} en mesure principale : deux familles de solutions.`)};
 s.addEventListener('change',up);r.addEventListener('input',up);up()};}

W.infini=el=>{const ix=nid('x'),XS=[1,2,5,10,20,50,100,1000,10000,100000],f=x=>(3*x*x-x)/(x*x+5),R=rep(0,50,-1,4,{H:240,sx:10});
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${ix}">x : <b class="vx"></b></label><input type="range" id="${ix}" min="0" max="9" step="1" value="3">
 <p class="wbig"></p><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 ${R.W} ${R.H}" role="img" aria-label="Courbe de f qui se rapproche de l’asymptote y = 3">${R.g}<g ${R.clip}><path d="M${R.m} ${R.Y(3)}H${R.W-R.m}" stroke="#c8203a" stroke-width="2" stroke-dasharray="6 4"/><path d="${R.courbe(f,400)}" fill="none" stroke="#2433a8" stroke-width="2.5"/></g>
 <text x="${R.W-R.m-4}" y="${R.Y(3)-6}" font-size="12" font-weight="700" fill="#c8203a" text-anchor="end">y = 3</text><text x="${R.X(10)}" y="${R.Y(0)+13}" font-size="9" text-anchor="middle" fill="var(--soft)">10</text>
 <circle class="pt" r="6" fill="#2433a8" stroke="var(--paper)" stroke-width="2"/><g class="hors"></g></svg></div>`;
 const r=q(el,'input'),up=()=>{const x=XS[+r.value],y=f(x),p=q(el,'.pt'),in_=x<=50;
  q(el,'.vx').textContent=nfr(x,0);p.style.display=in_?'':'none';if(in_){p.setAttribute('cx',R.X(x));p.setAttribute('cy',R.Y(y))}
  q(el,'.hors').innerHTML=in_?'':fleche(R.W-80,R.Y(3)+22,R.W-R.m-2,R.Y(3)+22,'#2433a8',2)+`<text x="${R.W-82}" y="${R.Y(3)+26}" font-size="11" text-anchor="end" fill="#2433a8">vers x = ${nfr(x,0)}</text>`;
  q(el,'.wbig').innerHTML=`f(${nfr(x,0)}) = ${frac('3x² − x','x² + 5')} ≈ <b>${nfr(y,6)}</b><br>Écart avec 3 : ${nfr(3-y,6)}`;
  q(el,'.wnote').textContent=`Au numérateur, 3x² = ${nfr(3*x*x,0)} et −x = ${sg(-x)}. Au dénominateur, x² = ${nfr(x*x,0)} et 5. `+(x>=100?'Les petits termes ne pèsent presque plus rien : f(x) ≈ 3x²/x² = 3.':'Les petits termes comptent encore un peu. Pousse x plus loin.')};
 r.addEventListener('input',up);up()};

W.trou=el=>{const ix=nid('x'),g=x=>(x*x-4)/(x-2),R=rep(-1,4,-1,7,{H:240});
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${ix}">x : <b class="vx"></b></label><input type="range" id="${ix}" min="1.5" max="2.5" step="0.01" value="2.3">
 <p class="wbig"></p><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 ${R.W} ${R.H}" role="img" aria-label="Droite y = x + 2 trouée au point (2 ; 4)">${R.g}<g ${R.clip}><path d="${R.courbe(g,401)}" fill="none" stroke="#2433a8" stroke-width="2.5"/><path class="vl" stroke="#c8203a" stroke-dasharray="3 3"/></g>
 <circle cx="${R.X(2)}" cy="${R.Y(4)}" r="6" fill="var(--paper)" stroke="#2433a8" stroke-width="2.5"/><text x="${R.X(2)-10}" y="${R.Y(4)-10}" font-size="11" font-weight="700" fill="#2433a8" text-anchor="end">trou (2 ; 4)</text>
 <circle class="pt" r="5.5" fill="#c8203a"/></svg></div>`;
 const r=q(el,'input'),up=()=>{const x=Math.round(+r.value*100)/100,p=q(el,'.pt');q(el,'.vx').textContent=nfr(x);
  if(x==2){p.style.display='none';q(el,'.vl').setAttribute('d','');
   q(el,'.wbig').innerHTML=`g(2) = ${frac('2² − 4','2 − 2')} = ${frac('0','0')} : <b>impossible à calculer</b>`;
   q(el,'.wnote').textContent='Le calcul se bloque en x = 2. Mais tout autour, g(x) est proche de 4 : quand x tend vers 2, g(x) tend vers 4. La courbe est la droite y = x + 2, trouée en (2 ; 4).';return}
  const y=g(x);p.style.display='';p.setAttribute('cx',R.X(x));p.setAttribute('cy',R.Y(y));q(el,'.vl').setAttribute('d',`M${R.X(x)} ${R.Y(0)}V${R.Y(y)}`);
  q(el,'.wbig').innerHTML=`g(${nfr(x)}) = ${frac(nfr(x*x-4,4),nfr(x-2,2))} = <b>${nfr(y,2)}</b>`;
  q(el,'.wnote').textContent=`x est à ${nfr(Math.abs(x-2))} de 2, et g(x) est à ${nfr(Math.abs(y-4))} de 4 : c’est la même distance, car g(x) = x + 2 dès que x ≠ 2. Rapproche x de 2.`};
 r.addEventListener('input',up);up()};

W.secante=el=>{const ih=nid('h'),f=x=>x*x,R=rep(-2,4,-2,10,{H:260,sy:2});
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${ih}">h : <b class="vh"></b></label><input type="range" id="${ih}" min="-2" max="2" step="0.05" value="1.5">
 <p class="wbig"></p><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 ${R.W} ${R.H}" role="img" aria-label="Courbe de x², point A d’abscisse 1, point M d’abscisse 1 + h et la droite (AM)">${R.g}<g ${R.clip}><path d="${R.courbe(f)}" fill="none" stroke="#2433a8" stroke-width="2.5"/><path class="dr" stroke-width="2.5"/></g>
 <circle class="m" r="6" fill="#d97a00" stroke="var(--paper)" stroke-width="2"/><circle cx="${R.X(1)}" cy="${R.Y(1)}" r="6" fill="var(--ink)" stroke="var(--paper)" stroke-width="2"/><text x="${R.X(1)+10}" y="${R.Y(1)+16}" font-size="13" font-weight="700" fill="var(--ink)">A</text><text class="tm" font-size="13" font-weight="700" fill="#d97a00">M</text></svg></div>`;
 const r=q(el,'input'),up=()=>{const h=Math.round(+r.value*100)/100,m=2+h,L=x=>1+m*(x-1),dr=q(el,'.dr'),M=q(el,'.m'),t=q(el,'.tm');
  q(el,'.vh').textContent=sg(h);dr.setAttribute('d',`M${R.X(-2)} ${R.Y(L(-2))}L${R.X(4)} ${R.Y(L(4))}`);dr.setAttribute('stroke',h?'#d97a00':'#c8203a');
  M.style.display=t.style.display=h?'':'none';if(h){const x=1+h;M.setAttribute('cx',R.X(x));M.setAttribute('cy',R.Y(f(x)));t.setAttribute('x',R.X(x)-20);t.setAttribute('y',R.Y(f(x))-8)}
  q(el,'.wbig').innerHTML=h?`pente de (AM) = ${frac('f(1 + h) − f(1)','h')} = ${frac(sg(Math.round(((1+h)**2-1)*1e4)/1e4),sg(h))} = <b>${nfr(m)}</b>`:'h = 0 : la sécante devient la <b>tangente</b>, de pente f′(1) = 2';
  q(el,'.wnote').textContent=h?'Le calcul donne (2h + h²)/h = 2 + h. Rapproche h de 0 : la pente se rapproche de 2, que h soit positif ou négatif.':'Tangente en A : y = 2(x − 1) + 1 = 2x − 1. C’est la droite qui colle à la courbe au voisinage de A.'};
 r.addEventListener('input',up);up()};

ILL.carredx=`<svg viewBox="0 0 310 220" role="img" aria-label="Un carré de côté x agrandi de h : l’aire gagne deux bandes x fois h et un petit carré h fois h">
 <rect x="40" y="40" width="130" height="130" fill="#2433a8" fill-opacity=".15" stroke="#2433a8" stroke-width="2"/>
 <rect x="170" y="40" width="24" height="130" fill="#c8203a" fill-opacity=".2" stroke="#c8203a" stroke-width="1.5"/><rect x="40" y="170" width="130" height="24" fill="#c8203a" fill-opacity=".2" stroke="#c8203a" stroke-width="1.5"/>
 <rect x="170" y="170" width="24" height="24" fill="#ffb400" fill-opacity=".5" stroke="#8a5a00" stroke-width="1.5"/>
 <g font-weight="700" text-anchor="middle"><text x="105" y="112" font-size="20" fill="#2433a8">x²</text><text x="105" y="32" font-size="13" fill="var(--ink)">x</text><text x="182" y="32" font-size="13" fill="#c8203a">h</text>
 <text x="28" y="110" font-size="13" fill="var(--ink)">x</text><text x="28" y="187" font-size="13" fill="#c8203a">h</text><text x="105" y="187" font-size="12" fill="#c8203a">x × h</text>
 <text x="182" y="109" font-size="12" fill="#c8203a" transform="rotate(-90 182 105)">x × h</text><text x="182" y="186" font-size="10" fill="#8a5a00">h²</text></g>
 <g font-size="13" fill="var(--ink)"><text x="212" y="86">Gain d’aire :</text><text x="212" y="108" font-weight="700">2xh + h²</text><text x="212" y="134">Divisé par h :</text><text x="212" y="156" font-weight="700">2x + h → 2x</text></g></svg>`;

W.pente=el=>{const ix=nid('x'),f=x=>x**3-3*x,d=x=>3*x*x-3,R=rep(-2.5,2.5,-4,4,{H:260});
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${ix}">x : <b class="vx"></b></label><input type="range" id="${ix}" min="-2.5" max="2.5" step="0.1" value="-1.8">
 <p class="wbig"></p><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 ${R.W} ${R.H}" role="img" aria-label="Courbe de x³ − 3x et sa tangente au point d’abscisse x, colorée selon le signe de la dérivée">${R.g}
 <rect x="${R.X(-2.5)}" y="${R.H-12}" width="${R.X(-1)-R.X(-2.5)}" height="7" fill="var(--vert)"/><rect x="${R.X(-1)}" y="${R.H-12}" width="${R.X(1)-R.X(-1)}" height="7" fill="#c8203a"/><rect x="${R.X(1)}" y="${R.H-12}" width="${R.X(2.5)-R.X(1)}" height="7" fill="var(--vert)"/>
 <g ${R.clip}><path d="${R.courbe(f)}" fill="none" stroke="#2433a8" stroke-width="2.5"/><path class="tg" stroke-width="4" stroke-linecap="round"/></g><circle class="pt" r="6" fill="var(--ink)" stroke="var(--paper)" stroke-width="2"/></svg>
 </div><p class="mut small">La bande en bas donne le signe de f′ : vert si f′ &gt; 0, rouge si f′ &lt; 0.</p>`;
 const r=q(el,'input'),up=()=>{const x=Math.round(+r.value*10)/10,y=f(x),m=d(x),c=Math.abs(m)<1e-9?'#d97a00':m>0?'var(--vert)':'#c8203a',k=.9/Math.sqrt(1+m*m/4);
  q(el,'.vx').textContent=sg(x);const t=q(el,'.tg');t.setAttribute('d',`M${R.X(x-k)} ${R.Y(y-m*k)}L${R.X(x+k)} ${R.Y(y+m*k)}`);t.setAttribute('stroke',c);
  const p=q(el,'.pt');p.setAttribute('cx',R.X(x));p.setAttribute('cy',R.Y(Math.max(-4.5,Math.min(4.5,y))));
  q(el,'.wbig').innerHTML=`f′(x) = 3x² − 3 = <b>${sg(Math.round(m*100)/100)}</b>`;
  q(el,'.wnote').textContent=Math.abs(m)<1e-9?`f′(${sg(x)}) = 0 : la tangente est horizontale. Comme f′ change de signe, f a un ${x<0?'maximum local, f(−1) = 2':'minimum local, f(1) = −2'}.`:m>0?'f′(x) > 0 : la tangente monte, la fonction est croissante autour de ce point.':'f′(x) < 0 : la tangente descend, la fonction est décroissante autour de ce point.'};
 r.addEventListener('input',up);up()};
const ressort=(x,y1,y2,n=10,a=9)=>{const h=(y2-y1-12)/n;let d=`M${x} ${y1}V${y1+6}`;for(let i=0;i<n;i++)d+=`L${x+(i%2?-a:a)} ${(y1+6+h*(i+.5)).toFixed(1)}`;return d+`L${x} ${y2-6}V${y2}`};
const anime=(el,f)=>{if(calme)return;let t0=0;const g=t=>{if(!el.isConnected)return;f(t0?(t-t0)/1000:0);t0=t;requestAnimationFrame(g)};requestAnimationFrame(g)};
const lampe=(x,y,c='g')=>`<circle cx="${x}" cy="${y}" r="15" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.5"/><circle class="${c}" cx="${x}" cy="${y}" r="12" fill="#ffb400" fill-opacity="0"/><path d="M${x-10} ${y-10}l20 20m0 -20l-20 20" stroke="var(--ink)" stroke-width="2"/>`;
const ampm=(x,y,t='A')=>`<circle cx="${x}" cy="${y}" r="13" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.5"/><text x="${x}" y="${y+5}" font-size="13" font-weight="700" text-anchor="middle" fill="var(--ink)">${t}</text>`;

W.refer=el=>{const is=nid('r');
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${is}">Le référentiel</label><select id="${is}"><option value="t">La route (référentiel terrestre)</option><option value="c">Le car</option></select><p class="wbig"></p><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 340 200" role="img" aria-label="Un car roule le long d’arbres ; selon le référentiel choisi, c’est le car ou ce sont les arbres qui bougent">
 <rect x="0" y="150" width="340" height="50" fill="var(--rule)"/><path class="tir" d="M0 176H340" stroke="var(--paper)" stroke-width="3" stroke-dasharray="18 14"/>
 <g class="arb">${[0,1,2,3].map(()=>`<g><rect x="-4" y="110" width="8" height="40" fill="#8a5a00"/><circle cy="98" r="22" fill="var(--vert)" fill-opacity=".75"/></g>`).join('')}</g>
 <g class="car"><rect x="0" y="112" width="96" height="40" rx="8" fill="#ffb400" stroke="var(--ink)" stroke-width="2"/><rect x="58" y="118" width="30" height="16" rx="3" fill="var(--paper)" stroke="var(--ink)"/><circle cx="70" cy="127" r="5" fill="#2433a8"/><circle cx="20" cy="154" r="9" fill="var(--ink)"/><circle cx="76" cy="154" r="9" fill="var(--ink)"/></g>
 <g class="fl"></g></svg></div>`;
 const s=q(el,'select'),car=q(el,'.car'),arb=[...el.querySelectorAll('.arb>g')],tir=q(el,'.tir');let t=calme?1.6:0;
 const draw=()=>{const c=s.value=='c',L=460,d=70*t;car.setAttribute('transform',`translate(${c?122:((d%L)+L)%L-110} 0)`);
  arb.forEach((a,i)=>{const x0=i*115+30;a.setAttribute('transform',`translate(${c?(((x0-d)%L)+L)%L-60:x0} 0)`)});tir.setAttribute('stroke-dashoffset',c?d:0)};
 const up=()=>{const c=s.value=='c';
  q(el,'.fl').innerHTML=c?fleche(250,30,180,30,'#c8203a',2.5)+`<text x="260" y="34" font-size="12" font-weight="700" fill="#c8203a">les arbres reculent</text>`:fleche(130,30,200,30,'#c8203a',2.5)+`<text x="210" y="34" font-size="12" font-weight="700" fill="#c8203a">le car avance</text>`;
  q(el,'.wbig').innerHTML=c?'Le passager est <b>immobile</b> par rapport au car.':'Le passager <b>bouge</b> par rapport à la route.';
  q(el,'.wnote').textContent=c?'Dans le référentiel du car, le passager ne bouge pas. Ce sont la route et les arbres qui défilent vers l’arrière.':'Dans le référentiel terrestre, les arbres sont immobiles. Le car et son passager avancent ensemble.';draw()};
 s.addEventListener('change',up);up();anime(el,dt=>{t+=dt;draw()})};

W.chrono=el=>{const is=nid('m');
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${is}">Le mouvement</label><select id="${is}"><option value="u">Rectiligne uniforme</option><option value="a">Rectiligne accéléré</option><option value="c">Circulaire uniforme</option></select><p class="wbig">Une position toutes les τ = 40 ms</p><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 340 220" role="img" aria-label="Chronophotographie : positions successives d’un objet à intervalles de temps égaux, avec ses vecteurs vitesse"><g class="ch"></g></svg></div>`;
 const s=q(el,'select'),N={u:'Points alignés et régulièrement espacés : la vitesse garde la même valeur et la même direction. Le vecteur vitesse est constant.',
  a:'Points alignés, mais de plus en plus espacés : l’objet parcourt plus de chemin à chaque intervalle. La valeur de la vitesse augmente, le mouvement n’est pas uniforme.',
  c:'Points régulièrement espacés sur un cercle : la valeur de la vitesse est constante, v = Rω. Mais la flèche tourne : le vecteur vitesse change de direction à chaque instant.'};
 const up=()=>{const k=s.value,P=[],V=[];
  for(let i=0;i<9;i++){if(k=='u'){P.push([30+35*i,110]);V.push([26,0])}else if(k=='a'){P.push([30+3.8*i*i,110]);V.push([7.6*i,0])}else{const t=i*40*Math.PI/180;P.push([170+80*Math.cos(t),110-80*Math.sin(t)]);V.push([-34*Math.sin(t),-34*Math.cos(t)])}}
  q(el,'.ch').innerHTML=(k=='c'?'<circle cx="170" cy="110" r="80" fill="none" stroke="var(--rule)" stroke-width="2"/><circle cx="170" cy="110" r="3" fill="var(--soft)"/>':'<path d="M20 110H330" stroke="var(--rule)" stroke-width="2"/>')+
   P.map(([x,y],i)=>{const[vx,vy]=V[i],lx=k=='c'?170+98*Math.cos(i*40*Math.PI/180):x,ly=k=='c'?114-98*Math.sin(i*40*Math.PI/180):y+24;
    return(Math.hypot(vx,vy)>2?fleche(x,y,x+vx,y+vy,'#c8203a',2):'')+`<circle cx="${x}" cy="${y}" r="4.5" fill="var(--ink)"/><text x="${lx}" y="${ly}" font-size="10" text-anchor="middle" fill="var(--soft)">M${i}</text>`}).join('')+
   `<text x="170" y="212" font-size="11" text-anchor="middle" fill="var(--soft)">En rouge, le vecteur vitesse en chaque point.</text>`;
  q(el,'.wnote').textContent=N[k]};
 s.addEventListener('change',up);up()};

W.poids=el=>{const is=nid('p'),im=nid('m'),G=[['la Terre',9.8],['la Lune',1.6],['Mars',3.7],['Jupiter',24.8]];
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${is}">Où est l’objet ?</label><select id="${is}">${G.map((g,i)=>`<option value="${i}">Sur ${g[0]} (g = ${nfr(g[1])} N/kg)</option>`).join('')}</select>
 <label for="${im}">Masse : <b class="vm"></b></label><input type="range" id="${im}" min="0.1" max="2" step="0.1" value="1">
 <p class="wbig"></p><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 320 250" role="img" aria-label="À gauche, un dynamomètre dont le ressort s’allonge avec le poids ; à droite, une balance qui reste équilibrée">
 <path d="M50 14H130" stroke="var(--ink)" stroke-width="4"/><g class="gr"></g><path class="rs" fill="none" stroke="var(--ink)" stroke-width="2"/><g class="ob"></g>
 <text x="90" y="246" font-size="12" font-weight="700" text-anchor="middle" fill="var(--ink)">Dynamomètre : le poids</text>
 <path d="M240 120V200M215 200H265" stroke="var(--ink)" stroke-width="3"/><path d="M190 120H290" stroke="var(--ink)" stroke-width="3"/><path d="M236 128l4 -8 4 8z" fill="var(--ink)"/>
 <path d="M196 120V150M284 120V150M176 150H216M264 150H304" stroke="var(--ink)" stroke-width="2"/>
 <rect x="182" y="126" width="28" height="24" rx="3" fill="#2433a8"/><rect x="270" y="126" width="28" height="24" rx="3" fill="var(--soft)"/><text class="tb" x="284" y="142" font-size="9" font-weight="700" fill="var(--paper)" text-anchor="middle"></text>
 <text x="240" y="246" font-size="12" font-weight="700" text-anchor="middle" fill="var(--ink)">Balance : la masse</text></svg></div>`;
 const s=q(el,'select'),m=q(el,'#'+im);q(el,'.gr').innerHTML=[0,10,20,30,40,50].map(N=>`<path d="M128 ${40+N*3.2}h8" stroke="var(--soft)"/><text x="140" y="${43+N*3.2}" font-size="9" fill="var(--soft)">${N} N</text>`).join('');
 const up=()=>{const[nom,g]=G[+s.value],M=+m.value,P=M*g,y2=40+P*3.2;
  q(el,'.vm').textContent=nfr(M)+' kg';q(el,'.rs').setAttribute('d',ressort(90,14,y2,12,8));
  q(el,'.ob').innerHTML=`<rect x="68" y="${y2}" width="44" height="26" rx="4" fill="#2433a8"/><text x="90" y="${y2+17}" font-size="10" font-weight="700" fill="var(--paper)" text-anchor="middle">${nfr(M)} kg</text><path d="M112 ${y2}H134" stroke="#c8203a" stroke-width="2"/>`;
  q(el,'.tb').textContent=nfr(M)+' kg';
  q(el,'.wbig').innerHTML=`P = m × g = ${nfr(M)} × ${nfr(g)} = <b>${nfr(P,1)} N</b>`;
  q(el,'.wnote').textContent=`Sur ${nom}, le ressort s’allonge selon le poids : lis la graduation en face du trait rouge. La balance compare l’objet à une masse marquée de ${nfr(M)} kg : elle reste équilibrée partout, car la masse ne change pas.`+(+s.value==1?' Sur la Lune, g est environ 6 fois plus faible que sur Terre.':'')};
 [s,m].forEach(e=>e.addEventListener('input',up));up()};

ILL.recip=`<svg viewBox="0 0 320 210" role="img" aria-label="Un livre posé sur une table : le livre pousse la table vers le bas, la table pousse le livre vers le haut">
 <text x="160" y="18" font-size="12" text-anchor="middle" fill="var(--soft)">Même droite d’action, même valeur, sens opposés,</text><text x="160" y="34" font-size="12" text-anchor="middle" fill="var(--soft)">mais pas sur le même objet.</text>
 <rect x="40" y="130" width="240" height="16" fill="#8a5a00" fill-opacity=".6"/><path d="M62 146V205M258 146V205" stroke="#8a5a00" stroke-width="10" stroke-opacity=".6"/>
 <rect x="110" y="96" width="100" height="34" rx="3" fill="#2433a8" fill-opacity=".18" stroke="#2433a8" stroke-width="2"/><text x="132" y="118" font-size="13" font-weight="700" text-anchor="middle" fill="#2433a8">livre</text>
 ${fleche(160,130,160,58,'#2433a8',3)}${fleche(160,130,160,200,'#c8203a',3)}<circle cx="160" cy="130" r="4" fill="var(--ink)"/>
 <text x="170" y="66" font-size="12" font-weight="700" fill="#2433a8">table → livre</text><text x="170" y="194" font-size="12" font-weight="700" fill="#c8203a">livre → table</text></svg>`;

W.plan=el=>{const ia=nid('a'),im=nid('m');
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${ia}">Angle du plan α : <b class="va"></b></label><input type="range" id="${ia}" min="0" max="60" step="5" value="30">
 <label for="${im}">Masse : <b class="vm"></b></label><input type="range" id="${im}" min="1" max="10" step="1" value="4">
 <p class="wbig"></p><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 340 240" role="img" aria-label="Bloc retenu par un câble sur un plan incliné, avec son poids, la réaction et la tension, et le triangle des forces">
 <path d="M10 215H330" stroke="var(--ink)" stroke-width="1.5"/><path class="pl" fill="var(--rule)" stroke="var(--ink)" stroke-width="2"/><path class="cb" stroke="var(--soft)" stroke-width="2"/><circle class="pg" r="4" fill="var(--ink)"/>
 <path class="bl" fill="#ffb400" fill-opacity=".6" stroke="var(--ink)" stroke-width="2"/><g class="fs"></g><g class="tri"></g>
 <text x="285" y="22" font-size="11" font-weight="700" text-anchor="middle" fill="var(--soft)">Bout à bout</text></svg></div>`;
 const A=q(el,'#'+ia),M=q(el,'#'+im),lab=(x,y,t,c)=>`<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-size="13" font-weight="700" fill="${c}" text-anchor="middle">${t}</text>`;
 const up=()=>{const a=+A.value,m=+M.value,t=a*Math.PI/180,c=Math.cos(t),s=Math.sin(t),u=[c,-s],n=[-s,-c],O=[30,215],L=230;
  q(el,'.va').textContent=a+'°';q(el,'.vm').textContent=m+' kg';
  const p=(k,j)=>[O[0]+k*u[0]+j*n[0],O[1]+k*u[1]+j*n[1]],f=v=>v.map(z=>z.toFixed(1)).join(' '),top=p(L,0);
  q(el,'.pl').setAttribute('d',`M${f(O)}L${f(top)}L${top[0].toFixed(1)} ${O[1]}Z`);
  q(el,'.bl').setAttribute('d','M'+[p(115,0),p(145,0),p(145,30),p(115,30)].map(f).join('L')+'Z');
  const pg=p(L-4,15);q(el,'.cb').setAttribute('d',`M${f(p(145,15))}L${f(pg)}`);q(el,'.pg').setAttribute('cx',pg[0]);q(el,'.pg').setAttribute('cy',pg[1]);
  const G=p(130,15),K=70,P=[0,K],R=[K*c*n[0],K*c*n[1]],T=[K*s*u[0],K*s*u[1]],ar=(o,v,col)=>Math.hypot(...v)>3?fleche(o[0],o[1],o[0]+v[0],o[1]+v[1],col,2.5):'';
  q(el,'.fs').innerHTML=ar(G,P,'#c8203a')+ar(G,R,'#2433a8')+ar(G,T,'var(--vert)')+`<circle cx="${G[0]}" cy="${G[1]}" r="3.5" fill="var(--ink)"/>`+lab(G[0]+11,G[1]+K-2,'P','#c8203a')+(c>.05?lab(G[0]+R[0]*1.18-8,G[1]+R[1]*1.18,'R','#2433a8'):'')+(s>.05?lab(G[0]+T[0]*1.15+4,G[1]+T[1]*1.15-9,'T','var(--vert)'):'');
  const S=[285,34],S1=[S[0]+P[0],S[1]+P[1]],S2=[S1[0]+R[0],S1[1]+R[1]];q(el,'.tri').innerHTML=ar(S,P,'#c8203a')+ar(S1,R,'#2433a8')+ar(S2,T,'var(--vert)');
  q(el,'.wbig').innerHTML=`T = mg sin α = ${m*10} × ${nfr(s,3)} = <b>${nfr(m*10*s,1)} N</b><br>R = mg cos α = ${m*10} × ${nfr(c,3)} = <b>${nfr(m*10*c,1)} N</b>`;
  q(el,'.wnote').textContent=a?'Avec g = 10 N/kg. Mises bout à bout, les trois flèches forment un triangle fermé : P + R + T = 0. Plus la pente est forte, plus le câble retient, et moins le plan porte.':'Plan horizontal : le câble n’a rien à retenir, T = 0. La réaction compense tout le poids.'};
 [A,M].forEach(e=>e.addEventListener('input',up));up()};

ILL.lustre=`<svg viewBox="0 0 320 222" role="img" aria-label="Un lustre suspendu à deux câbles : les droites d’action des trois forces se coupent au point O">
 <path d="M20 20H300" stroke="var(--ink)" stroke-width="4"/><path d="M40 20l-8 -8M80 20l-8 -8M120 20l-8 -8M160 20l-8 -8M200 20l-8 -8M240 20l-8 -8M280 20l-8 -8" stroke="var(--soft)"/>
 <path d="M70 20L160 110L270 20" fill="none" stroke="var(--soft)" stroke-width="2"/><path d="M160 110V140" stroke="var(--soft)" stroke-width="2"/><path d="M140 140h40l14 28h-68z" fill="#ffb400" stroke="var(--ink)" stroke-width="2"/>
 ${fleche(160,110,115,65,'#2433a8',3)}${fleche(160,110,215,65,'var(--vert)',3)}${fleche(160,110,160,196,'#c8203a',3)}<circle cx="160" cy="110" r="5" fill="var(--ink)"/>
 <g font-size="13" font-weight="700"><text x="172" y="116" fill="var(--ink)">O</text><text x="106" y="62" fill="#2433a8" text-anchor="end">T₁</text><text x="222" y="62" fill="var(--vert)">T₂</text><text x="170" y="196" fill="#c8203a">P</text></g>
 <text x="160" y="216" font-size="11" text-anchor="middle" fill="var(--soft)">Les trois droites d’action se coupent en O : forces concourantes.</text></svg>`;

W.levier=el=>{const iF=nid('f'),id=nid('d'),O=[170,90],k=2.4;
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${iF}">Force à droite F : <b class="vf"></b></label><input type="range" id="${iF}" min="5" max="60" step="5" value="15">
 <label for="${id}">Distance à l’axe d : <b class="vd"></b></label><input type="range" id="${id}" min="10" max="60" step="5" value="50">
 <p class="wbig"></p><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 340 220" role="img" aria-label="Barre mobile autour d’un axe, avec une charge de 30 N à gauche et une force réglable à droite">
 <path d="M${O[0]-22} 205L${O[0]} ${O[1]}L${O[0]+22} 205Z" fill="var(--rule)" stroke="var(--ink)" stroke-width="2"/><path d="M20 205H320" stroke="var(--ink)" stroke-width="2"/><g class="br"></g></svg></div>`;
 const f=q(el,'#'+iF),dd=q(el,'#'+id),up=()=>{const F=+f.value,d=+dd.value,M1=12,M2=F*d/100,th=Math.max(-.2,Math.min(.2,(M2-M1)*.04)),c=Math.cos(th),s=Math.sin(th),pt=x=>[O[0]+x*c,O[1]+x*s];
  const box=(x,w,t,col)=>{const[px,py]=pt(x);return`<path d="M${px} ${py}V${py+30}" stroke="var(--ink)" stroke-width="1.5"/><rect x="${px-w/2}" y="${py+30}" width="${w}" height="24" rx="3" fill="${col}"/><text x="${px}" y="${py+46}" font-size="11" font-weight="700" fill="var(--paper)" text-anchor="middle">${t}</text>`};
  const[a1,b1]=pt(-150),[a2,b2]=pt(150);let tk='';for(let x=-60;x<=60;x+=10)if(x){const[tx,ty]=pt(x*k);tk+=`<circle cx="${tx}" cy="${ty}" r="1.6" fill="var(--paper)"/>`}
  q(el,'.br').innerHTML=`<path d="M${a1} ${b1}L${a2} ${b2}" stroke="#8a5a00" stroke-width="9" stroke-linecap="round"/>${tk}<circle cx="${O[0]}" cy="${O[1]}" r="6" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.5"/>`+box(-40*k,36,'30 N','#c8203a')+box(d*k,Math.max(32,14+F*.6),F+' N','#2433a8')+
   `<text x="${pt(-48)[0]}" y="${pt(-48)[1]-12}" font-size="11" font-weight="700" text-anchor="middle" fill="#c8203a">40 cm</text><text x="${pt(d*k/2)[0]}" y="${pt(d*k/2)[1]-12}" font-size="11" font-weight="700" text-anchor="middle" fill="#2433a8">${d} cm</text>`;
  q(el,'.vf').textContent=F+' N';q(el,'.vd').textContent=d+' cm';
  q(el,'.wbig').innerHTML=`M<sub>1</sub> = 30 × 0,40 = 12 N·m<br>M<sub>2</sub> = F × d = ${F} × ${nfr(d/100)} = <b>${nfr(M2)} N·m</b>`;
  q(el,'.wnote').textContent=Math.abs(M2-M1)<1e-9?'Les deux moments sont égaux : la barre est en équilibre. C’est le théorème des moments.':M2>M1?'M₂ > M₁ : la barre penche à droite. Diminue F, ou rapproche-la de l’axe.':'M₁ > M₂ : la barre penche à gauche. Augmente F, ou éloigne-la de l’axe : avec un grand bras de levier, une petite force suffit.'};
 [f,dd].forEach(e=>e.addEventListener('input',up));up()};

ILL.bras=`<svg viewBox="0 0 330 210" role="img" aria-label="À gauche, une clé : le bras de levier est la distance de l’axe à la droite d’action. À droite, un volant tourné par un couple de forces">
 <path d="M110 179L185 49" stroke="var(--soft)" stroke-dasharray="5 4"/><rect x="58" y="104" width="94" height="12" rx="5" fill="var(--soft)" fill-opacity=".45" stroke="var(--ink)" stroke-width="1.5"/>
 <circle cx="50" cy="110" r="10" fill="var(--paper)" stroke="var(--ink)" stroke-width="3"/>${fleche(150,110,176,65,'#2433a8',3)}
 <path d="M50 110L125 153.3" stroke="#c8203a" stroke-width="2.5"/><path d="M129 146.4L122.1 142.4L118.1 149.3" fill="none" stroke="#c8203a" stroke-width="1.5"/>
 <g font-size="13" font-weight="700"><text x="44" y="94" fill="var(--ink)">O</text><text x="182" y="62" fill="#2433a8">F</text><text x="78" y="148" fill="#c8203a">d</text></g>
 <text x="100" y="202" font-size="11" text-anchor="middle" fill="var(--ink)">d : de l’axe à la droite d’action</text>
 <circle cx="266" cy="105" r="42" fill="none" stroke="var(--ink)" stroke-width="5"/><path d="M266 63V147M224 105H308" stroke="var(--ink)" stroke-width="2"/><circle cx="266" cy="105" r="5" fill="var(--ink)"/>
 <path d="M222 63H314M218 147H314" stroke="var(--soft)" stroke-dasharray="4 4"/>${fleche(266,63,304,63,'#2433a8',3)}${fleche(266,147,228,147,'#2433a8',3)}
 <path d="M316 63V147" stroke="#c8203a" stroke-width="2"/><g font-size="13" font-weight="700"><text x="286" y="56" fill="#2433a8">F</text><text x="240" y="164" fill="#2433a8">F</text><text x="320" y="110" fill="#c8203a">d</text></g>
 <text x="266" y="202" font-size="11" text-anchor="middle" fill="var(--ink)">Couple : M = F × d</text></svg>`;

W.noeud=el=>{const i1=nid('r'),i2=nid('r');
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${i1}">Résistance de la lampe 1 : <b class="v1"></b></label><input type="range" id="${i1}" min="10" max="60" step="5" value="20">
 <label for="${i2}">Résistance de la lampe 2 : <b class="v2"></b></label><input type="range" id="${i2}" min="10" max="60" step="5" value="40">
 <p class="wbig"></p><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 340 240" role="img" aria-label="Générateur de 6 V et deux lampes en dérivation, avec trois ampèremètres">
 <g fill="none" stroke="var(--ink)" stroke-width="3"><path d="M40 100V40H200"/><path d="M200 200H40V140"/><path d="M200 40V200"/><path d="M200 40H300V200H200"/></g>
 <g fill="none" stroke="#ffb400" stroke-width="3.5" stroke-dasharray="4 12" stroke-linecap="round"><path class="f0" d="M40 100V40H200"/><path class="f0" d="M200 200H40V140"/><path class="f1" d="M200 40V200"/><path class="f2" d="M200 40H300V200H200"/></g>
 <path d="M18 102H62" stroke="var(--ink)" stroke-width="3"/><path d="M28 138H52" stroke="var(--ink)" stroke-width="7"/><text x="8" y="98" font-size="15" font-weight="700" fill="#c8203a">+</text><text x="66" y="125" font-size="12" font-weight="700" fill="var(--ink)">6 V</text>
 ${lampe(200,115,'g1')}${lampe(300,115,'g2')}${ampm(120,40)}${ampm(200,165)}${ampm(300,165)}
 <circle cx="200" cy="40" r="5" fill="var(--ink)"/><circle cx="200" cy="200" r="5" fill="var(--ink)"/><text x="206" y="32" font-size="12" font-weight="700" fill="var(--ink)">N</text><text x="206" y="218" font-size="12" font-weight="700" fill="var(--ink)">M</text>
 <g font-size="11" font-weight="700" fill="#2433a8"><text class="a0" x="120" y="22" text-anchor="middle"></text><text class="a1" x="185" y="169" text-anchor="end"></text><text class="a2" x="285" y="169" text-anchor="end"></text></g>
 <g font-size="10" fill="var(--soft)"><text x="181" y="119" text-anchor="end">L1</text><text x="281" y="119" text-anchor="end">L2</text></g></svg></div>`;
 const r1=q(el,'#'+i1),r2=q(el,'#'+i2),F=[0,1,2].map(k=>[...el.querySelectorAll('.f'+k)]);let I=[0,0,0],ph=[0,0,0];
 const draw=()=>F.forEach((a,k)=>a.forEach(p=>p.setAttribute('stroke-dashoffset',-ph[k])));
 const up=()=>{const R1=+r1.value,R2=+r2.value,a=6/R1,b=6/R2;I=[a+b,a,b];
  q(el,'.v1').textContent=R1+' Ω';q(el,'.v2').textContent=R2+' Ω';
  q(el,'.a0').textContent=`I = ${nfr(a+b)} A`;q(el,'.a1').textContent=`I₁ = ${nfr(a)} A`;q(el,'.a2').textContent=`I₂ = ${nfr(b)} A`;
  q(el,'.g1').setAttribute('fill-opacity',(.15+.85*6/R1/.6).toFixed(2));q(el,'.g2').setAttribute('fill-opacity',(.15+.85*6/R2/.6).toFixed(2));
  q(el,'.wbig').innerHTML=`I = I<sub>1</sub> + I<sub>2</sub> = ${nfr(a)} + ${nfr(b)} = <b>${nfr(a+b)} A</b>`;
  q(el,'.wnote').textContent='Les tirets jaunes montrent le courant : plus ils filent vite, plus l’intensité est grande. Tout ce qui arrive en N repart dans les deux branches. Les lampes sont en dérivation : chacune a 6 V à ses bornes. La plus résistante laisse passer le moins de courant et brille moins.';draw()};
 [r1,r2].forEach(e=>e.addEventListener('input',up));up();anime(el,dt=>{ph=ph.map((p,k)=>p+I[k]*110*dt);draw()})};

ILL.tensions=`<svg viewBox="0 0 320 196" role="img" aria-label="Deux lampes en série entre A, B et C : la tension entre A et C est la somme des tensions entre A et B, et entre B et C">
 <path d="M30 140H290" stroke="var(--ink)" stroke-width="3"/>${lampe(95,140)}${lampe(225,140)}
 <circle cx="30" cy="140" r="5" fill="var(--ink)"/><circle cx="160" cy="140" r="5" fill="var(--ink)"/><circle cx="290" cy="140" r="5" fill="var(--ink)"/>
 <g font-size="13" font-weight="700" fill="var(--ink)" text-anchor="middle"><text x="30" y="166">A</text><text x="160" y="166">B</text><text x="290" y="166">C</text></g>
 <path d="M30 126Q95 80 160 126" fill="none" stroke="#2433a8" stroke-width="2"/><path d="M160 126Q225 80 290 126" fill="none" stroke="#2433a8" stroke-width="2"/><path d="M30 118Q160 0 290 118" fill="none" stroke="#c8203a" stroke-width="2"/>
 <g font-size="12" font-weight="700" text-anchor="middle"><text x="95" y="98" fill="#2433a8">U<tspan baseline-shift="sub" font-size="9">AB</tspan> = 3,5 V</text><text x="225" y="98" fill="#2433a8">U<tspan baseline-shift="sub" font-size="9">BC</tspan> = 2,5 V</text><text x="160" y="50" fill="#c8203a">U<tspan baseline-shift="sub" font-size="9">AC</tspan> = 6 V</text></g>
 <text x="160" y="190" font-size="12" text-anchor="middle" fill="var(--soft)">En série, les tensions s’ajoutent : 3,5 V + 2,5 V = 6 V.</text></svg>`;

ILL.eclipse=`<svg viewBox="0 0 330 200" role="img" aria-label="Éclipse de Soleil : la Lune, entre le Soleil et la Terre, projette son ombre sur la Terre">
 <path d="M190 89L190 111L266 134L266 66Z" fill="var(--soft)" fill-opacity=".22"/><path d="M190 89L190 111L268 104L268 96Z" fill="var(--ink)" fill-opacity=".55"/>
 <path d="M40 65L266 134M40 135L266 66M40 65L268 96M40 135L268 104" stroke="#ffb400" stroke-width="1" stroke-opacity=".8"/>
 <circle cx="40" cy="100" r="35" fill="#ffb400"/><circle cx="190" cy="100" r="11" fill="var(--soft)"/><circle cx="292" cy="100" r="26" fill="#2433a8" fill-opacity=".85"/>
 <g font-size="12" font-weight="700" text-anchor="middle" fill="var(--ink)"><text x="40" y="154">Soleil</text><text x="190" y="80">Lune</text><text x="292" y="146">Terre</text></g>
 <text x="165" y="182" font-size="11" text-anchor="middle" fill="var(--soft)">Dans la zone sombre, le Soleil est caché : éclipse totale.</text><text x="165" y="196" font-size="10" text-anchor="middle" fill="var(--soft)">Les tailles et les distances ne sont pas à l’échelle.</text></svg>`;

W.snell=el=>{const im=nid('m'),idr=nid('s'),ii=nid('i'),cx=150,cy=130,L=112,MI=[['l’eau',1.33],['le verre',1.5],['le diamant',2.42]];
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${im}">Le second milieu</label><select id="${im}">${MI.map((m,i)=>`<option value="${i}">${m[0][0].toUpperCase()+m[0].slice(1)} (n = ${nfr(m[1])})</option>`).join('')}</select>
 <label for="${idr}">Sens de la lumière</label><select id="${idr}"><option value="0">De l’air vers ce milieu</option><option value="1">De ce milieu vers l’air</option></select>
 <label for="${ii}">Angle d’incidence i<sub>1</sub> : <b class="vi"></b></label><input type="range" id="${ii}" min="0" max="85" step="1" value="40">
 <p class="wbig"></p><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 300 260" role="img" aria-label="Rayon lumineux réfléchi et réfracté à la surface entre l’air et un autre milieu">
 <rect x="0" y="${cy}" width="300" height="${260-cy}" fill="#2433a8" fill-opacity=".12"/><path d="M0 ${cy}H300" stroke="var(--ink)" stroke-width="1.5"/><path d="M${cx} 10V250" stroke="var(--soft)" stroke-dasharray="5 4"/>
 <text x="8" y="22" font-size="12" font-weight="700" fill="var(--soft)">air (n = 1)</text><text class="tm" x="8" y="252" font-size="12" font-weight="700" fill="#2433a8"></text><text x="${cx+5}" y="22" font-size="10" fill="var(--soft)">normale</text>
 <g class="ry"></g></svg></div>`;
 const M=q(el,'#'+im),D=q(el,'#'+idr),I=q(el,'#'+ii),tx=(x,y,t)=>`<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-size="12" font-weight="700" fill="#c8203a" text-anchor="middle">${t}</text>`;
 const up=()=>{const[nm,n]=MI[+M.value],rev=D.value=='1',i1=+I.value,t1=i1*Math.PI/180,n1=rev?n:1,n2=rev?1:n,sn=n1*Math.sin(t1)/n2,tot=sn>1+1e-9,sy=rev?1:-1;
  q(el,'.vi').textContent=i1+'°';q(el,'.tm').textContent=`${nm} (n = ${nfr(n)})`;
  const S=[cx-L*Math.sin(t1),cy+sy*L*Math.cos(t1)],Rf=[cx+L*Math.sin(t1),cy+sy*L*Math.cos(t1)];
  let h=fleche(S[0],S[1],cx,cy,'#c8203a',3)+`<g opacity="${tot?1:.4}">${fleche(cx,cy,Rf[0],Rf[1],'#c8203a',tot?3:2)}</g>`+(i1>8?tx(cx-34*Math.sin(t1/2),cy+sy*34*Math.cos(t1/2)+4,'i₁'):'');
  let i2=0;if(!tot){const t2=Math.asin(Math.min(1,sn));i2=t2*180/Math.PI;h+=fleche(cx,cy,cx+L*Math.sin(t2),cy-sy*L*Math.cos(t2),'#c8203a',3)+(i2>8?tx(cx+34*Math.sin(t2/2),cy-sy*34*Math.cos(t2/2)+4,'i₂'):'')}
  q(el,'.ry').innerHTML=h;const lim=Math.asin(1/n)*180/Math.PI;
  q(el,'.wbig').innerHTML=tot?`n<sub>1</sub> sin i<sub>1</sub> = ${nfr(n1)} × sin ${i1}° ≈ ${nfr(n1*Math.sin(t1),3)}<br>sin i<sub>2</sub> vaudrait ${nfr(sn)} > 1 : <b>réflexion totale</b>`:`${nfr(n1)} × sin ${i1}° = ${nfr(n2)} × sin i<sub>2</sub><br>sin i<sub>2</sub> ≈ ${nfr(sn,3)}, donc <b>i<sub>2</sub> ≈ ${nfr(i2,1)}°</b>`;
  q(el,'.wnote').textContent=(i1?'':'Incidence normale : le rayon traverse sans être dévié. ')+(rev?`Le rayon sort vers l’air, moins réfringent : il s’écarte de la normale. Au-delà de l’angle limite, ${nfr(lim,1)}° pour ${nm}, il ne peut plus sortir : toute la lumière est réfléchie.`:`Le rayon entre dans ${nm}, plus réfringent que l’air : il se rapproche de la normale. Une partie de la lumière est aussi réfléchie, avec r = i₁ = ${i1}°.`)};
 [M,D,I].forEach(e=>e.addEventListener('input',up));up()};

W.travail=el=>{const ia=nid('a');
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${ia}">Angle α entre la force et le déplacement : <b class="va"></b></label><input type="range" id="${ia}" min="0" max="180" step="15" value="60">
 <p class="wbig"></p><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 340 214" role="img" aria-label="Une caisse tirée par une force inclinée ; seule la partie de la force parallèle au déplacement travaille">
 <path d="M10 150H330" stroke="var(--ink)" stroke-width="2"/><rect x="140" y="112" width="60" height="38" rx="3" fill="#ffb400" fill-opacity=".6" stroke="var(--ink)" stroke-width="2"/>
 ${fleche(40,182,300,182,'var(--ink)',2)}<text x="170" y="204" font-size="12" font-weight="700" text-anchor="middle" fill="var(--ink)">déplacement AB = 20 m</text><g class="fz"></g></svg></div>`;
 const a=q(el,'#'+ia),C=[170,131],K=90,up=()=>{const d=+a.value,t=d*Math.PI/180,c=Math.abs(Math.cos(t))<1e-9?0:Math.cos(t),s=Math.sin(t),E=[C[0]+K*c,C[1]-K*s],col=!c?'#d97a00':c>0?'var(--vert)':'#c8203a';
  q(el,'.va').textContent=d+'°';
  q(el,'.fz').innerHTML=`<path d="M${E[0]} ${E[1]}V${C[1]}" stroke="var(--soft)" stroke-dasharray="3 3"/>`+(Math.abs(c)>.05?fleche(C[0],C[1],C[0]+K*c,C[1],col,5):'')+fleche(C[0],C[1],E[0],E[1],'#2433a8',3)+
   `<circle cx="${C[0]}" cy="${C[1]}" r="4" fill="var(--ink)"/><text x="${E[0]+(c>=0?8:-8)}" y="${E[1]-6}" font-size="12" font-weight="700" fill="#2433a8" text-anchor="${c>=0?'start':'end'}">F = 100 N</text>`+
   (d&&d<180?`<text x="${C[0]+30*Math.cos(t/2)}" y="${C[1]-30*Math.sin(t/2)+4}" font-size="12" font-weight="700" fill="var(--ink)" text-anchor="middle">α</text>`:'');
  q(el,'.wbig').innerHTML=`W = F × AB × cos α = 100 × 20 × ${nfr(c,3)} = <b>${nfr(2000*c,0)} J</b>`;
  q(el,'.wnote').textContent=!c?'α = 90° : la force est perpendiculaire au déplacement. Elle ne travaille pas : W = 0.':c>0?`La partie utile de la force, F cos α = ${nfr(100*c,1)} N, aide le mouvement : le travail est moteur.`:`La partie F cos α = ${nfr(100*c,1)} N s’oppose au mouvement : le travail est résistant, comme celui d’un frottement.`};
 a.addEventListener('input',up);up()};

ILL.chemin=`<svg viewBox="0 0 330 210" role="img" aria-label="Deux chemins de A à B, un toboggan et un escalier : le travail du poids est le même">
 <path d="M60 40L260 170" stroke="#2433a8" stroke-width="3"/><path d="M60 40H100V72H140V105H180V137H220V170H260" fill="none" stroke="#c8203a" stroke-width="3"/>
 <path d="M60 40H300M260 170H300" stroke="var(--soft)" stroke-dasharray="3 3"/><path d="M296 40V170" stroke="var(--ink)" stroke-width="1.5"/><path d="M292 46l4 -6 4 6M292 164l4 6 4 -6" fill="none" stroke="var(--ink)" stroke-width="1.5"/>
 <circle cx="60" cy="40" r="5" fill="var(--ink)"/><circle cx="260" cy="170" r="5" fill="var(--ink)"/>
 <g font-size="13" font-weight="700"><text x="46" y="36" fill="var(--ink)">A</text><text x="248" y="190" fill="var(--ink)">B</text><text x="150" y="88" fill="#2433a8">toboggan</text><text x="96" y="124" fill="#c8203a">escalier</text><text x="290" y="110" fill="var(--ink)" text-anchor="end">h</text></g>
 <text x="165" y="204" font-size="11" text-anchor="middle" fill="var(--soft)">Par les deux chemins : W = mg(z<tspan baseline-shift="sub" font-size="8">A</tspan> − z<tspan baseline-shift="sub" font-size="8">B</tspan>) = mgh.</text></svg>`;

W.freinage=el=>{const iv=nid('v'),m=1000,f=5000,gx=v=>40+v*280/130,gy=e=>250-e*.2;
 let cb='';for(let v=0;v<=130;v+=2){const e=.5*m*(v/3.6)**2/1000;cb+=(v?'L':'M')+gx(v).toFixed(1)+' '+gy(e).toFixed(1)}
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${iv}">Vitesse : <b class="vv"></b></label><input type="range" id="${iv}" min="10" max="130" step="10" value="50">
 <p class="wbig"></p><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 340 272" role="img" aria-label="Distance de freinage d’une voiture et courbe de l’énergie cinétique en fonction de la vitesse">
 <rect x="10" y="30" width="320" height="44" fill="var(--rule)"/><path d="M10 52H330" stroke="var(--paper)" stroke-width="2" stroke-dasharray="14 10"/>
 <rect class="dz" x="48" y="42" height="20" fill="#c8203a" fill-opacity=".35"/><rect x="14" y="38" width="34" height="28" rx="6" fill="#2433a8"/><text class="td" x="12" y="22" font-size="11" font-weight="700" fill="#c8203a"></text>
 <path d="M40 252V100M38 250H324" stroke="var(--ink)" stroke-width="1.5"/>${[200,400,600].map(e=>`<path d="M40 ${gy(e)}H320" stroke="var(--rule)"/><text x="36" y="${gy(e)+3}" font-size="9" text-anchor="end" fill="var(--soft)">${e}</text>`).join('')}
 ${[50,100].map(v=>`<text x="${gx(v)}" y="264" font-size="9" text-anchor="middle" fill="var(--soft)">${v}</text>`).join('')}<text x="322" y="264" font-size="9" text-anchor="end" fill="var(--soft)">v (km/h)</text><text x="44" y="98" font-size="9" fill="var(--soft)">E<tspan baseline-shift="sub" font-size="7">c</tspan> (kJ)</text>
 <path d="${cb}" fill="none" stroke="#2433a8" stroke-width="2.5"/><path class="gl" fill="none" stroke="var(--soft)" stroke-dasharray="3 3"/><circle class="pt" r="6" fill="#c8203a" stroke="var(--paper)" stroke-width="2"/></svg></div>`;
 const r=q(el,'input'),up=()=>{const v=+r.value,ms=v/3.6,E=.5*m*ms*ms,d=E/f,p=q(el,'.pt');
  q(el,'.vv').textContent=v+' km/h';q(el,'.dz').setAttribute('width',d*2.1);q(el,'.td').textContent=`distance de freinage : ${nfr(d,0)} m`;
  p.setAttribute('cx',gx(v));p.setAttribute('cy',gy(E/1000));q(el,'.gl').setAttribute('d',`M${gx(v)} 250V${gy(E/1000)}H40`);
  q(el,'.wbig').innerHTML=`v = ${v} km/h ≈ ${nfr(ms,1)} m/s<br>E<sub>c</sub> = ½ m v² ≈ <b>${nfr(E/1000,0)} kJ</b>`;
  q(el,'.wnote').textContent=`Voiture de 1 000 kg, freinage constant de 5 000 N : il faut d = Ec / f ≈ ${nfr(d,0)} m pour s’arrêter. `+(v<=60?`À ${2*v} km/h, il faudrait ${nfr(4*d,0)} m : 4 fois plus.`:`À ${v/2} km/h, il suffirait de ${nfr(d/4,0)} m : 4 fois moins.`)};
 r.addEventListener('input',up);up()};

W.pendule=el=>{const is=nid('f'),P0=[110,26],L=150,A0=50*Math.PI/180,E0=10*2*(1-Math.cos(A0)),bx=a=>P0[0]+L*Math.sin(a),by=a=>P0[1]+L*Math.cos(a),H=170;
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${is}">Les frottements</label><select id="${is}"><option value="0">Sans frottement</option><option value="1">Avec frottements</option></select>
 <p class="wbig"></p><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 340 250" role="img" aria-label="Pendule qui oscille, avec les barres d’énergie cinétique, potentielle et mécanique">
 <path d="M60 26H160" stroke="var(--ink)" stroke-width="4"/><path d="M${bx(-A0)} ${by(-A0)}A${L} ${L} 0 0 0 ${bx(A0)} ${by(A0)}" fill="none" stroke="var(--soft)" stroke-width="1.5" stroke-dasharray="4 4"/>
 <path d="M20 ${P0[1]+L}H200" stroke="var(--soft)" stroke-dasharray="3 3"/><text x="20" y="${P0[1]+L+28}" font-size="10" fill="var(--soft)">z = 0 (référence)</text>
 <path class="fil" stroke="var(--ink)" stroke-width="2"/><circle class="bob" r="13" fill="#2433a8"/>
 <rect x="298" y="${230-H}" width="24" height="${H}" fill="none" stroke="var(--vert)" stroke-dasharray="3 3"/><rect class="bc" x="228" width="24" fill="#c8203a"/><rect class="bp" x="263" width="24" fill="#2433a8"/><rect class="bm" x="298" width="24" fill="var(--vert)"/>
 <path d="M222 230H328" stroke="var(--ink)" stroke-width="1.5"/><g font-size="11" font-weight="700" text-anchor="middle"><text x="240" y="245" fill="#c8203a">Ec</text><text x="275" y="245" fill="#2433a8">Ep</text><text x="310" y="245" fill="var(--vert)">Em</text></g></svg></div>`;
 const s=q(el,'select');let t=0;const fr=()=>s.value=='1';
 const draw=()=>{const A=fr()?A0*Math.exp(-.12*t):A0,th=calme?A0*.5:A*Math.cos(2*Math.PI*t/2.4),Ep=20*(1-Math.cos(th)),Em=20*(1-Math.cos(calme?A0:A)),Ec=Math.max(0,Em-Ep);
  if(fr()&&A<3*Math.PI/180)t=0;const x=bx(th),y=by(th);q(el,'.fil').setAttribute('d',`M${P0[0]} ${P0[1]}L${x} ${y}`);const b=q(el,'.bob');b.setAttribute('cx',x);b.setAttribute('cy',y);
  [['.bc',Ec],['.bp',Ep],['.bm',Em]].forEach(([c,v])=>{const e=q(el,c),h=v/E0*H;e.setAttribute('y',230-h);e.setAttribute('height',h)});
  q(el,'.wbig').innerHTML=`E<sub>c</sub> = ${nfr(Ec,1)} J · E<sub>p</sub> = ${nfr(Ep,1)} J<br>E<sub>m</sub> = <b>${nfr(Em,1)} J</b>`};
 const up=()=>{t=0;q(el,'.wnote').textContent=(fr()?'À chaque aller-retour, le pendule monte moins haut : Em diminue. L’énergie perdue n’a pas disparu, elle a chauffé l’air et l’axe.':'Masse 1 kg, fil de 2 m. En haut, Ec = 0 ; en bas, Ep = 0. La barre verte ne bouge pas : Em se conserve.')+(calme?' (Animation désactivée : le pendule est figé à mi-hauteur.)':'');draw()};
 s.addEventListener('change',up);up();anime(el,dt=>{t+=dt;draw()})};

W.melange=el=>{const I={};['m1','t1','m2','t2'].forEach(k=>I[k]=nid(k));const V={m1:200,t1:20,m2:200,t2:80};
 const sl=(k,lab,mn,mx,st,u)=>`<label for="${I[k]}">${lab} : <b class="v${k}"></b></label><input type="range" id="${I[k]}" min="${mn}" max="${mx}" step="${st}" value="${V[k]}" data-u="${u}">`;
 el.innerHTML=`<div class="wg"><div class="wctl">${sl('m1','Eau 1, masse',50,500,50,' g')}${sl('t1','Eau 1, température',0,100,5,' °C')}${sl('m2','Eau 2, masse',50,500,50,' g')}${sl('t2','Eau 2, température',0,100,5,' °C')}
 <p class="wbig"></p><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 340 222" role="img" aria-label="Deux récipients d’eau à des températures différentes, et leur mélange"><g class="bk"></g>${fleche(178,125,208,125,'var(--soft)',2.5)}</svg></div>`;
 const col=t=>{const k=t/100,m=(a,b)=>Math.round(a+(b-a)*k);return`rgb(${m(47,224)} ${m(111,69)} ${m(220,58)})`},bk=(x,w,h,t,nom,m)=>`<rect x="${x+2}" y="${180-h}" width="${w-4}" height="${h}" fill="${col(t)}" fill-opacity=".75"/><path d="M${x} 68V180H${x+w}V68" fill="none" stroke="var(--ink)" stroke-width="2.5"/>
  <text x="${x+w/2}" y="56" font-size="14" font-weight="700" text-anchor="middle" fill="var(--ink)">${nfr(t,1)} °C</text><text x="${x+w/2}" y="198" font-size="11" font-weight="700" text-anchor="middle" fill="var(--ink)">${nom}</text><text x="${x+w/2}" y="214" font-size="10" text-anchor="middle" fill="var(--soft)">${nfr(m,0)} g</text>`;
 const R=Object.fromEntries(Object.keys(I).map(k=>[k,q(el,'#'+I[k])])),up=()=>{const v=Object.fromEntries(Object.keys(R).map(k=>[k,+R[k].value])),tf=(v.m1*v.t1+v.m2*v.t2)/(v.m1+v.m2),Q1=v.m1/1000*4180*(tf-v.t1),Q2=v.m2/1000*4180*(tf-v.t2);
  Object.keys(R).forEach(k=>q(el,'.v'+k).textContent=v[k]+R[k].dataset.u);
  q(el,'.bk').innerHTML=bk(14,64,v.m1*.2,v.t1,'eau 1',v.m1)+bk(100,64,v.m2*.2,v.t2,'eau 2',v.m2)+bk(218,110,(v.m1+v.m2)*.1,tf,'mélange',v.m1+v.m2);
  const ec=(n,Q)=>Math.abs(Q)<.5?`l’eau ${n} n’échange rien`:`l’eau ${n} ${Q>0?'reçoit':'cède'} ${nfr(Math.abs(Q),0)} J`;
  q(el,'.wbig').innerHTML=`θ<sub>f</sub> = ${frac('m₁θ₁ + m₂θ₂','m₁ + m₂')} = <b>${nfr(tf,1)} °C</b>`;
  q(el,'.wnote').textContent=`Avec c = 4 180 J·kg⁻¹·K⁻¹ : ${ec(1,Q1)} et ${ec(2,Q2)}. Ce que l’une cède, l’autre le reçoit : Q₁ + Q₂ = 0. La plus grande masse tire la température finale vers la sienne.`};
 Object.values(R).forEach(e=>e.addEventListener('input',up));up()};

ILL.palier=`<svg viewBox="0 0 330 220" role="img" aria-label="Courbe de chauffage de l’eau : la température monte, puis reste constante pendant la fusion et pendant l’ébullition">
 <path d="M40 196V16M36 190H322" stroke="var(--ink)" stroke-width="1.5"/><path d="M36 20l4 -6 4 6M316 186l6 4 -6 4" fill="none" stroke="var(--ink)" stroke-width="1.5"/>
 <path d="M36 150H75M36 50H200" stroke="var(--soft)" stroke-dasharray="3 3"/><g font-size="10" fill="var(--soft)" text-anchor="end"><text x="34" y="153">0 °C</text><text x="34" y="53">100 °C</text></g>
 <text x="46" y="14" font-size="10" fill="var(--soft)">θ (°C)</text><text x="322" y="206" font-size="10" fill="var(--soft)" text-anchor="end">temps</text>
 <path d="M40 170L75 150H140L200 50H275L310 32" fill="none" stroke="#2433a8" stroke-width="3"/><path d="M75 150H140M200 50H275" stroke="#c8203a" stroke-width="5" stroke-opacity=".6"/>
 <g font-size="11" font-weight="700" text-anchor="middle"><text x="107" y="140" fill="#c8203a">fusion</text><text x="107" y="166" fill="#c8203a" font-weight="400">Q = m L</text><text x="237" y="40" fill="#c8203a">ébullition</text><text x="237" y="66" fill="#c8203a" font-weight="400">Q = m L</text></g>
 <g font-size="10" fill="var(--ink)"><text x="56" y="186">glace</text><text x="154" y="104" text-anchor="end">eau liquide :</text><text x="154" y="118" text-anchor="end">Q = m c Δθ</text><text x="306" y="24" text-anchor="end">vapeur</text></g></svg>`;

W.coulomb=el=>{const i1=nid('q'),i2=nid('q'),id=nid('d');
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${i1}">Charge q<sub>1</sub> : <b class="v1"></b></label><input type="range" id="${i1}" min="-3" max="3" step="1" value="2">
 <label for="${i2}">Charge q<sub>2</sub> : <b class="v2"></b></label><input type="range" id="${i2}" min="-3" max="3" step="1" value="-1">
 <label for="${id}">Distance d : <b class="vd"></b></label><input type="range" id="${id}" min="2" max="10" step="1" value="5">
 <p class="wbig"></p><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 340 180" role="img" aria-label="Deux charges ponctuelles et les forces qu’elles exercent l’une sur l’autre"><g class="cq"></g></svg></div>`;
 const R=[i1,i2,id].map(i=>q(el,'#'+i)),ch=(x,v)=>`<circle cx="${x}" cy="90" r="17" fill="${v>0?'#c8203a':v<0?'#2433a8':'var(--soft)'}"/><text x="${x}" y="96" font-size="15" font-weight="700" text-anchor="middle" fill="var(--paper)">${v>0?'+':v<0?'−':'0'}</text>`;
 const up=()=>{const[a,b,d]=R.map(r=>+r.value),F=9e9*Math.abs(a*b)*1e-12/(d/100)**2,x1=170-d*13,x2=170+d*13,len=F?Math.min(85,12+24*Math.log10(1+F)):0,att=a*b<0,s1=att?1:-1;
  q(el,'.v1').textContent=sg(a)+' µC';q(el,'.v2').textContent=sg(b)+' µC';q(el,'.vd').textContent=d+' cm';
  q(el,'.cq').innerHTML=`<path d="M10 90H330" stroke="var(--rule)" stroke-width="2"/>`+ch(x1,a)+ch(x2,b)+(F?`<path d="M${x1} 72V52M${x2} 108V128" stroke="var(--soft)" stroke-dasharray="2 3"/>`+fleche(x1,52,x1+s1*len,52,'#d97a00',3)+fleche(x2,128,x2-s1*len,128,'#d97a00',3)+
   `<text x="${x1+s1*len/2}" y="44" font-size="11" font-weight="700" text-anchor="middle" fill="#d97a00">sur q₁</text><text x="${x2-s1*len/2}" y="146" font-size="11" font-weight="700" text-anchor="middle" fill="#d97a00">sur q₂</text>`:'')+
   `<path d="M${x1} 166H${x2}" stroke="var(--ink)"/><path d="M${x1} 161v10M${x2} 161v10" stroke="var(--ink)"/><text x="170" y="160" font-size="11" text-anchor="middle" fill="var(--ink)">d = ${d} cm</text>`;
  q(el,'.wbig').innerHTML=F?`F = k ${frac('|q₁ q₂|','d²')} ≈ <b>${nfr(F,F<10?2:1)} N</b>`:'Une charge nulle : <b>aucune force</b>';
  q(el,'.wnote').textContent=(F?(att?'Signes contraires : les charges s’attirent. ':'Même signe : les charges se repoussent. ')+'Les deux forces ont la même valeur et des sens opposés. ':'')+'Divise d par 2 : F est multipliée par 4. Les longueurs des flèches ne sont pas à l’échelle.'};
 R.forEach(e=>e.addEventListener('input',up));up()};

ILL.lignes=`<svg viewBox="0 0 330 210" role="img" aria-label="À gauche, le champ d’une charge positive s’éloigne d’elle ; à droite, le champ entre deux plaques est uniforme">
 ${[0,45,90,135,180,225,270,315].map(a=>{const t=a*Math.PI/180;return fleche(80+20*Math.cos(t),100-20*Math.sin(t),80+66*Math.cos(t),100-66*Math.sin(t),'#c8203a',2)}).join('')}
 <circle cx="80" cy="100" r="15" fill="#c8203a"/><text x="80" y="106" font-size="16" font-weight="700" text-anchor="middle" fill="var(--paper)">+</text>
 <text x="82" y="196" font-size="11" text-anchor="middle" fill="var(--ink)">Il s’éloigne de la charge +</text>
 <rect x="188" y="40" width="120" height="7" fill="#c8203a"/><rect x="188" y="153" width="120" height="7" fill="#2433a8"/><g font-size="13" font-weight="700" text-anchor="middle"><text x="248" y="34" fill="#c8203a">+ + + + +</text><text x="248" y="176" fill="#2433a8">− − − − −</text></g>
 ${[204,228,252,276,300].map(x=>fleche(x-4,54,x-4,146,'#d97a00',2)).join('')}<text x="248" y="196" font-size="11" text-anchor="middle" fill="var(--ink)">Champ uniforme : E = U / d</text></svg>`;

ILL.potentiel=`<svg viewBox="0 0 330 200" role="img" aria-label="Lignes de potentiel de 300 V à 0 V ; le champ va vers les potentiels décroissants ; un proton suit le champ, un électron va en sens inverse">
 ${[[60,'300 V'],[130,'200 V'],[200,'100 V'],[270,'0 V']].map(([x,t])=>`<path d="M${x} 36V170" stroke="var(--soft)" stroke-dasharray="5 4"/><text x="${x}" y="28" font-size="11" font-weight="700" text-anchor="middle" fill="var(--ink)">${t}</text>`).join('')}
 ${fleche(40,60,300,60,'#d97a00',3)}<text x="306" y="64" font-size="13" font-weight="700" fill="#d97a00">E</text>
 ${fleche(110,110,170,110,'#c8203a',2.5)}<circle cx="100" cy="110" r="10" fill="#c8203a"/><text x="100" y="115" font-size="13" font-weight="700" text-anchor="middle" fill="var(--paper)">+</text>
 ${fleche(220,150,160,150,'#2433a8',2.5)}<circle cx="230" cy="150" r="10" fill="#2433a8"/><text x="230" y="155" font-size="13" font-weight="700" text-anchor="middle" fill="var(--paper)">−</text>
 <g stroke="var(--paper)" stroke-width="4" paint-order="stroke" font-size="11"><text x="180" y="114" fill="#c8203a">descend les potentiels</text><text x="150" y="154" fill="#2433a8" text-anchor="end">remonte les potentiels</text></g>
 <text x="165" y="192" font-size="11" text-anchor="middle" fill="var(--soft)">Le champ est dirigé vers les potentiels décroissants.</text></svg>`;

W.accel=el=>{const ip=nid('p'),iu=nid('u'),XL=60,XR=280,span=XR-XL-22;
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${ip}">La particule</label><select id="${ip}"><option value="e">Un électron</option><option value="p">Un proton</option></select>
 <label for="${iu}">Tension entre les plaques U : <b class="vu"></b></label><input type="range" id="${iu}" min="50" max="500" step="50" value="200">
 <p class="wbig"></p><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 340 210" role="img" aria-label="Particule chargée accélérée entre deux plaques"><rect x="${XL-7}" y="40" width="7" height="130" fill="var(--ink)"/><rect x="${XR}" y="40" width="7" height="130" fill="var(--ink)"/>
 <g class="sg" font-size="14" font-weight="700" text-anchor="middle"></g><g class="ch"></g><g class="tr"></g><circle class="pa" cy="105" r="9"/><g font-size="11" text-anchor="middle" fill="var(--ink)" class="vv"></g></svg></div>`;
 const P=q(el,'select'),U=q(el,'input');let t=0;
 q(el,'.tr').innerHTML=Array.from({length:9},(_,i)=>`<circle cx="${XL+11+span*(i/8)**2}" cy="105" r="2.5" fill="var(--soft)"/>`).join('');
 const draw=()=>{const k=(t%2.2)/1.6,x=XL+11+span*Math.min(1,k)**2;q(el,'.pa').setAttribute('cx',calme?XL+11+span*.5:x)};
 const up=()=>{const e=P.value=='e',u=+U.value,m=e?9.11e-31:1.67e-27,Ec=u*1.6e-19,v=Math.sqrt(2*Ec/m),pl=e?['−','+']:['+','−'],dir=e?-1:1;
  q(el,'.vu').textContent=u+' V';q(el,'.pa').setAttribute('fill',e?'#2433a8':'#c8203a');
  q(el,'.sg').innerHTML=`<text x="${XL-4}" y="32" fill="${e?'#2433a8':'#c8203a'}">${pl[0]}</text><text x="${XR+4}" y="32" fill="${e?'#c8203a':'#2433a8'}">${pl[1]}</text>`;
  q(el,'.ch').innerHTML=[60,150].map(y=>dir>0?fleche(XL+40,y,XR-40,y,'#d97a00',2):fleche(XR-40,y,XL+40,y,'#d97a00',2)).join('')+`<text x="170" y="52" font-size="12" font-weight="700" text-anchor="middle" fill="#d97a00">champ E</text>`;
  q(el,'.vv').innerHTML=`<text x="${XL-4}" y="190">V = ${e?0:u} V</text><text x="${XR+4}" y="190">V = ${e?u:0} V</text>`;
  q(el,'.wbig').innerHTML=`E<sub>c</sub> = |q| U = <b>${u} eV</b> = ${sci(Ec)} J<br>v ≈ <b>${sci(v)} m/s</b>`;
  q(el,'.wnote').textContent=(e?'L’électron, négatif, est attiré par la plaque + : il va vers les potentiels élevés, en sens inverse du champ. ':'Le proton, positif, est poussé dans le sens du champ, vers les potentiels bas. Il gagne la même énergie qu’un électron, mais il est 1 836 fois plus lourd : il va environ 43 fois moins vite. ')+'Les points gris, pris à intervalles de temps égaux, s’écartent : la particule accélère.';draw()};
 [P,U].forEach(e=>e.addEventListener('input',up));up();anime(el,dt=>{t+=dt;draw()})};

const joue=(el,dur,f,fin)=>{let fini=0;if(calme){f(1);fin&&fin();return()=>{}}let t0=0;const g=t=>{if(fini||!el.isConnected)return;if(!t0)t0=t;const p=Math.min(1,(t-t0)/1000/dur);f(p);if(p<1)requestAnimationFrame(g);else{fini=1;fin&&fin()}};requestAnimationFrame(g);return()=>{fini=1}};
const doux=p=>p<.5?2*p*p:1-2*(1-p)**2;
const lerp=(a,b,p)=>a+(b-a)*p;
const seg=(p,a,b)=>Math.max(0,Math.min(1,(p-a)/(b-a)));
const hasard=s=>()=>(s=s*16807%2147483647)/2147483647;
const melc=(c1,c2,t)=>{const h=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),A=h(c1),B=h(c2);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*Math.max(0,Math.min(1,t))).toString(16).padStart(2,'0')).join('')};
const ATC={H:['#f4f4f4',6],C:['#3b3b3b',9],O:['#d8262f',8.5],N:['#3456d6',8.5],Cl:['#38a845',9.5],Fe:['#c0692a',10],S:['#e3c11c',9.5],Al:['#aab4c0',10]};
const bille=(e,x,y,s=1,o=1)=>{const[c,r]=ATC[e]||['#999',8];return`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(r*s).toFixed(1)}" fill="${c}" stroke="#222" stroke-width="1.1"${o<1?` opacity="${Math.max(0,o).toFixed(2)}"`:''}/>`};
const MOL={H2:[['H',-5,0],['H',5,0]],O2:[['O',-7,0],['O',7,0]],N2:[['N',-7,0],['N',7,0]],Cl2:[['Cl',-8,0],['Cl',8,0]],HCl:[['H',-8,0],['Cl',5,0]],
 H2O:[['H',-9,5],['H',9,5],['O',0,-1]],CO2:[['O',-14,0],['O',14,0],['C',0,0]],CH4:[['H',-9,-7],['H',9,-7],['H',-9,7],['H',9,7],['C',0,0]],
 NH3:[['H',-10,5],['H',10,5],['H',0,-10],['N',0,1]],Fe:[['Fe',0,0]],S:[['S',0,0]],FeS:[['Fe',-8,0],['S',8,0]],
 Fe2O3:[['O',-15,6],['O',0,7],['O',15,6],['Fe',-8,-5],['Fe',8,-5]],
 C3H8:[['H',-22,0],['H',-13,-11],['H',-13,11],['H',0,-11],['H',0,11],['H',13,-11],['H',13,11],['H',22,0],['C',-13,0],['C',0,0],['C',13,0]]};
const FM={H2:'H<sub>2</sub>',O2:'O<sub>2</sub>',N2:'N<sub>2</sub>',Cl2:'Cl<sub>2</sub>',HCl:'HCl',H2O:'H<sub>2</sub>O',CO2:'CO<sub>2</sub>',CH4:'CH<sub>4</sub>',NH3:'NH<sub>3</sub>',Fe:'Fe',S:'S',FeS:'FeS',Fe2O3:'Fe<sub>2</sub>O<sub>3</sub>',C3H8:'C<sub>3</sub>H<sub>8</sub>'};
const pose=(m,x,y,s=1)=>MOL[m].map(([e,dx,dy])=>({e,x:x+dx*s,y:y+dy*s}));
const dessine=(A,s=1)=>A.map(a=>bille(a.e,a.x,a.y,s,a.o??1)).join('');
const vole=(A,B,p,h=26)=>{const P=doux(p),pile={},n={};B.forEach(b=>(pile[b.e]=pile[b.e]||[]).push(b));return A.map(a=>{const i=n[a.e]=(n[a.e]??-1)+1,b=(pile[a.e]||[])[i]||a;return{e:a.e,x:lerp(a.x,b.x,P),y:lerp(a.y,b.y,P)-h*Math.sin(Math.PI*P),o:a.o}})};
const compte=L=>{const c={};L.forEach(([m,k])=>MOL[m].forEach(([e])=>c[e]=(c[e]||0)+k));return c};
const legende=(L,x,y)=>L.map((e,i)=>bille(e,x+i*46,y,.75)+`<text x="${x+i*46+10}" y="${y+4}" font-size="11" fill="var(--soft)">${e}</text>`).join('');
const btns=(...L)=>`<div class="wbtns">${L.map(([c,t])=>`<button type="button" class="${c}">${t}</button>`).join('')}</div>`;
const tx=(x,y,s,a='start',c='var(--ink)',f=12,w=700)=>`<text x="${x}" y="${y}" font-size="${f}" font-weight="${w}" text-anchor="${a}" fill="${c}">${s}</text>`;
const EAU='#7fb8ea',co=k=>k>1?k+' ':'';

W.separer=el=>{const is=nid('s'),cb=nid('c'),R=hasard(11);let stop=()=>{};
 const G={huile:[...Array(18)].map(()=>({x:122+R()*96,y:100+R()*96,r:3+R()*4,fx:118+R()*104,fy:93+R()*8})),
  sable:[...Array(46)].map(()=>({x:118+R()*104,y:96+R()*104,r:1.4+R()*1.6,fx:115+R()*110,fy:199+R()*7,a:R(),b:R()})),
  sel:[...Array(26)].map(()=>({u:R(),v:R(),ph:R()*6}))};
 const MX={huile:['Eau + huile','Mélange hétérogène : on distingue deux liquides.'],sable:['Eau + sable','Mélange hétérogène : on voit les grains de sable.'],sel:['Eau salée limpide','Mélange homogène : une seule phase visible, pourtant il y a deux constituants, l’eau et le sel.']};
 const NOM={dec:'Décantation',fil:'Filtration',dist:'Distillation'};
 const V={huile:{dec:[2,'L’huile, moins dense que l’eau, remonte et forme une couche au-dessus. Avec une ampoule à décanter, on ouvre le robinet pour faire couler l’eau, puis on change de récipient pour l’huile.'],fil:[0,'Les deux liquides traversent le papier filtre : un filtre ne retient que les solides.'],dist:[1,'L’eau bout à 100 °C, bien avant l’huile : on récupère de l’eau pure. Mais chauffer est long et coûteux, une décantation suffit.']},
  sable:{dec:[1,'Le sable tombe au fond : on peut verser l’eau doucement dans un autre récipient. Mais les grains les plus fins restent et troublent l’eau.'],fil:[2,'Les grains sont trop gros pour passer dans les pores du papier : ils restent sur le filtre. Le liquide qui coule, le filtrat, est limpide.'],dist:[1,'L’eau recueillie est pure, mais chauffer est inutile : une filtration suffit pour retenir un solide.']},
  sel:{dec:[0,'Rien ne se dépose : le sel est dissous. Ses ions sont dispersés parmi les molécules d’eau et ne tombent jamais.'],fil:[0,'Le sel dissous passe à travers le filtre avec l’eau : le filtrat est toujours salé.'],dist:[2,'L’eau s’évapore, se condense dans le réfrigérant et coule, pure, dans le tube. Le sel ne s’évapore pas : il reste au fond du ballon.']}};
 const ions=(t,x,y,w,h,k=26)=>G.sel.slice(0,k).map((g,i)=>`<circle cx="${(x+g.u*w+2.5*Math.sin(t*9+g.ph)).toFixed(1)}" cy="${(y+g.v*h+2.5*Math.cos(t*7+g.ph)).toFixed(1)}" r="1.9" fill="${i%2?'#6a3fb0':'#1f7a45'}"/>`).join('');
 const goutte=(g,x,y,k=1)=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(g.r*k).toFixed(1)}" fill="#f2c230" stroke="#b88a00" stroke-width=".8"/>`;
 const dec=(m,p)=>{const P=doux(p);let s=`<rect x="112" y="90" width="116" height="118" fill="${EAU}" fill-opacity=".55"/>`;
  if(m=='sable')s+=`<rect x="112" y="90" width="116" height="118" fill="#a8803f" fill-opacity="${(.45*(1-P)).toFixed(2)}"/>`+G.sable.map(g=>`<circle cx="${lerp(g.x,g.fx,P).toFixed(1)}" cy="${lerp(g.y,g.fy,P).toFixed(1)}" r="${g.r.toFixed(1)}" fill="#9a6e28"/>`).join('');
  if(m=='huile')s+=`<rect x="112" y="90" width="116" height="13" fill="#f2c230" fill-opacity="${seg(P,.55,1).toFixed(2)}"/>`+G.huile.map(g=>goutte(g,lerp(g.x,g.fx,P),lerp(g.y,g.fy,P),1-.5*seg(P,.6,1))).join('');
  if(m=='sel')s+=ions(p*3,116,96,108,106)+tx(170,240,'points : ions dissous, invisibles en vrai','middle','var(--soft)',10,400);
  s+=`<path d="M110 70V210H230V70" fill="none" stroke="var(--ink)" stroke-width="2.5"/>`;
  if(p>.98)s+=m=='huile'?tx(240,101,'huile','start','#b88a00')+tx(240,160,'eau'):m=='sable'?tx(240,150,'eau')+tx(240,206,'sable','start','#9a6e28'):tx(240,150,'toujours salée','start','var(--red)');
  return s};
 const fil=(m,p)=>{const P=doux(p),yt=lerp(50,92,P),d=(yt-44)*44/54,lev=lerp(222,186,P),liq=m=='sable'?'#b39867':m=='huile'?'#b9c88e':EAU;
  let s=`<rect x="117" y="${lev.toFixed(1)}" width="106" height="${(223-lev).toFixed(1)}" fill="${EAU}" fill-opacity=".55"/>`;
  if(m=='sel'&&p>.05)s+=ions(p*3,120,lev+3,100,Math.max(0,218-lev),Math.round(26*P));
  if(m=='huile'&&p>.05)s+=G.huile.slice(0,Math.round(18*P)).map(g=>goutte(g,120+(g.x-122)*1.04,lev+4+(g.y-100)/96*(218-lev-4),.8)).join('');
  s+=`<path d="M115 150V225H225V150" fill="none" stroke="var(--ink)" stroke-width="2.5"/><path d="M126 44H214L170 98Z" fill="#efe6cc" fill-opacity=".5" stroke="#b9a670" stroke-width="1.5"/>`;
  if(yt<91)s+=`<path d="M${(126+d).toFixed(1)} ${yt.toFixed(1)}H${(214-d).toFixed(1)}L170 98Z" fill="${liq}" fill-opacity=".75"/>`;
  if(m=='sable')s+=G.sable.slice(0,Math.round(46*P)).map(g=>{const y=96-g.a*15;return`<circle cx="${(170+(g.b-.5)*1.3*(98-y)).toFixed(1)}" cy="${y.toFixed(1)}" r="${g.r.toFixed(1)}" fill="#9a6e28"/>`}).join('');
  s+=`<path d="M118 40L163 100V128M177 128V100L222 40" fill="none" stroke="var(--ink)" stroke-width="2.5"/>`;
  if(p>0&&p<.97)s+=[0,1,2].map(i=>{const f=(p*7+i/3)%1;return`<circle cx="170" cy="${(130+f*(lev-130)).toFixed(1)}" r="2.6" fill="${EAU}"/>`}).join('');
  if(p>.98)s+=m=='sable'?tx(226,72,'sable retenu','start','#9a6e28')+tx(232,205,'filtrat limpide'):m=='sel'?tx(232,205,'filtrat salé','start','var(--red)'):tx(232,198,'eau et huile','start','var(--red)')+tx(232,214,'ont traversé','start','var(--red)');
  return s};
 const dist=(m,p)=>{const P=doux(p),lv=lerp(150,186,P),lev=lerp(223,192,P),on=p>0;
  let s=`<rect x="45" y="${lv.toFixed(1)}" width="80" height="${(205-lv).toFixed(1)}" fill="${EAU}" fill-opacity=".55" clip-path="url(#${cb})"/>`;
  if(m=='huile')s+=`<rect x="45" y="${(lv-9).toFixed(1)}" width="80" height="9" fill="#f2c230" clip-path="url(#${cb})"/>`;
  if(m=='sable')s+=G.sable.slice(0,30).map(g=>`<circle cx="${(66+g.a*38).toFixed(1)}" cy="${(196+g.b*5).toFixed(1)}" r="${g.r.toFixed(1)}" fill="#9a6e28" clip-path="url(#${cb})"/>`).join('');
  if(m=='sel')s+=ions(p*3,58,lv+4,54,Math.max(0,192-lv))+[...Array(12)].map((_,i)=>`<rect x="${(70+i*2.6).toFixed(1)}" y="${196-(i%3)*3}" width="3.5" height="3.5" fill="#fff" stroke="#999" stroke-width=".5" opacity="${P.toFixed(2)}"/>`).join('');
  if(on&&p<.98)s+=[0,1,2,3,4,5].map(i=>{const f=(p*4+i/6)%1;return`<circle cx="${68+i*6}" cy="${lerp(198,lv+3,f).toFixed(1)}" r="1.8" fill="none" stroke="#fff" stroke-width="1.2"/>`}).join('');
  s+=`<path d="M79 127.5A38 38 0 1 0 91 127.5M79 127.5V86M91 127.5V86" fill="none" stroke="var(--ink)" stroke-width="2.5"/>
  <path d="M144.1 102.4L230.1 127.4L225.1 144.6L139.1 119.6Z" fill="#cfe6f7" fill-opacity=".8" stroke="var(--ink)" stroke-width="1.5"/>
  <path d="M90 96L262 146" stroke="#8796a6" stroke-width="5" stroke-linecap="round"/>
  <text x="189" y="106" font-size="10" text-anchor="middle" fill="var(--soft)" transform="rotate(16 189 106)">réfrigérant</text>
  <path d="M85 92V58" stroke="#c8203a" stroke-width="3"/><circle cx="85" cy="92" r="3.5" fill="#c8203a"/>
  <rect x="250" y="${lev.toFixed(1)}" width="24" height="${(224-lev).toFixed(1)}" fill="${EAU}" fill-opacity=".6"/>
  <path d="M248 150V214Q248 226 260 226H264Q276 226 276 214V150" fill="none" stroke="var(--ink)" stroke-width="2.5"/>`;
  if(on)s+=tx(95,64,'100 °C','start','#c8203a',11)+`<path d="M73 228Q85 ${(204-3*Math.sin(p*70)).toFixed(1)} 97 228Z" fill="#ff8a00"/><path d="M79 228Q85 ${(212-2*Math.sin(p*90)).toFixed(1)} 91 228Z" fill="#ffd23a"/>`;
  if(on&&p<.97)s+=[0,1,2,3].map(i=>{const f=(p*6+i/4)%1;return`<circle cx="${(90+172*f).toFixed(1)}" cy="${(96+50*f).toFixed(1)}" r="2.3" fill="${EAU}"/>`}).join('')+`<circle cx="262" cy="${(150+((p*5)%1)*(lev-150)).toFixed(1)}" r="2.3" fill="${EAU}"/>`;
  if(p>.98)s+=tx(262,244,'eau pure','middle')+tx(85,244,'reste : '+{sel:'le sel',sable:'le sable',huile:'l’huile'}[m],'middle','#9a6e28');
  return s};
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${is}">Le mélange</label><select id="${is}">${Object.keys(MX).map(k=>`<option value="${k}">${MX[k][0]}</option>`).join('')}</select>
 <p class="wnote wmx"></p>${btns(['dec','Décanter'],['fil','Filtrer'],['dist','Distiller'])}<p class="wbig"></p><p class="wnote wv"></p></div>
 <svg class="wsvg" viewBox="0 0 340 250" role="img" aria-label="Séparation d’un mélange par décantation, filtration ou distillation"><defs><clipPath id="${cb}"><circle cx="85" cy="165" r="36.5"/></clipPath></defs><g class="sc"></g></svg></div>`;
 const s=q(el,'select'),sc=q(el,'.sc'),B=[...el.querySelectorAll('.wbtns button')],S={dec,fil,dist};
 const draw=(m,t,p)=>{sc.innerHTML=tx(12,22,t?NOM[t]:'Le mélange, bien agité','start','var(--soft)')+(t?S[t]:dec)(m,t?p:0)};
 const reset=()=>{stop();B.forEach(b=>b.setAttribute('aria-pressed','false'));const m=s.value;q(el,'.wmx').textContent=MX[m][1];q(el,'.wbig').textContent='Choisis une méthode.';q(el,'.wv').textContent='';draw(m,null,0)};
 B.forEach(b=>b.addEventListener('click',()=>{stop();const m=s.value,t=b.className;B.forEach(x=>x.setAttribute('aria-pressed',x==b));q(el,'.wbig').textContent='…';q(el,'.wv').textContent='';
  stop=joue(el,3.4,p=>draw(m,t,p),()=>{const[k,v]=V[m][t];q(el,'.wbig').innerHTML=`<b style="color:${['var(--red)','#d97a00','var(--vert)'][k]}">${['✗ Ça ne marche pas','≈ Possible, mais pas la meilleure','✓ La bonne méthode'][k]}</b>`;q(el,'.wv').textContent=v})}));
 s.addEventListener('change',reset);reset()};

W.ebullition=el=>{let stop=()=>{};const X=t=>186+t*14.2,Y=th=>200-th*1.6,tp=t=>Math.min(100,20+16*t),ts=t=>t<5.125?20+16*t:102+.8*(t-5.125);
 el.innerHTML=`<div class="wg"><div class="wctl">${btns(['go','Chauffer les deux béchers'])}<p class="wbig"></p><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 340 250" role="img" aria-label="Eau pure et eau salée chauffées, avec leurs courbes de température"><g class="sc"></g></svg></div>`;
 const bk=(x,nom,th,bout,sale,t,ch)=>`<rect x="${x+2}" y="148" width="60" height="55" fill="${EAU}" fill-opacity=".55"/>${sale?[...Array(14)].map((_,i)=>`<circle cx="${x+6+(i*37)%54}" cy="${152+(i*23)%48}" r="1.5" fill="var(--ink)" fill-opacity=".45"/>`).join(''):''}
 ${bout?[0,1,2,3].map(i=>{const f=(t*1.7+i/4)%1;return`<circle cx="${x+9+i*9}" cy="${(200-f*50).toFixed(1)}" r="${(1.5+f*2).toFixed(1)}" fill="none" stroke="#fff" stroke-width="1.4"/>`}).join(''):''}
 <path d="M${x} 130V205H${x+64}V130" fill="none" stroke="var(--ink)" stroke-width="2.5"/>
 <rect x="${x+44}" y="72" width="8" height="126" rx="4" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.5"/><rect x="${x+46}" y="${(196-th*1.05).toFixed(1)}" width="4" height="${(th*1.05).toFixed(1)}" fill="#c8203a"/><circle cx="${x+48}" cy="198" r="5" fill="#c8203a"/>
 ${ch?`<path d="M${x+18} 228Q${x+32} ${(208-3*Math.sin(t*40)).toFixed(1)} ${x+46} 228Z" fill="#ff8a00"/>`:''}
 ${tx(x+32,64,nfr(th,1)+' °C','middle','var(--ink)',13)}${tx(x+32,244,nom,'middle','var(--ink)',11)}`;
 const courbe=(f,T,c)=>{let d='';for(let u=0;u<=T+1e-9;u+=.1)d+=(d?'L':'M')+X(u).toFixed(1)+' '+Y(f(u)).toFixed(1);return d?`<path d="${d}" fill="none" stroke="${c}" stroke-width="2.5"/>`:''};
 const draw=T=>{const a=tp(T),b=ts(T);
  q(el,'.sc').innerHTML=bk(8,'eau pure',a,a>=100,0,T,T>0)+bk(92,'eau salée',b,b>=102,1,T,T>0)+
  `<path d="M186 204V24M182 200H334" stroke="var(--ink)" stroke-width="1.5"/><path d="M182 ${Y(100)}H330" stroke="var(--soft)" stroke-dasharray="3 3"/>
  <g font-size="10" fill="var(--soft)"><text x="182" y="${Y(100)+3}" text-anchor="end">100</text><text x="182" y="${Y(20)+3}" text-anchor="end">20</text><text x="190" y="20">θ (°C)</text><text x="334" y="214" text-anchor="end">t (min)</text></g>
  ${courbe(ts,T,'#c8203a')}${courbe(tp,T,'#2433a8')}${T>=6.5?tx(X(7.8),Y(100)+17,'palier','middle','#2433a8',11):''}
  <path d="M192 232h16" stroke="#2433a8" stroke-width="3"/>${tx(212,236,'eau pure','start','var(--ink)',10,400)}<path d="M262 232h16" stroke="#c8203a" stroke-width="3"/>${tx(282,236,'eau salée','start','var(--ink)',10,400)}`;
  q(el,'.wbig').innerHTML=`Eau pure : <b>${nfr(a,1)} °C</b><br>Eau salée : <b>${nfr(b,1)} °C</b>`;
  q(el,'.wnote').textContent=T>=9.99?'L’eau pure bout à 100 °C et sa température ne bouge plus tant qu’il reste du liquide : c’est un palier, la signature d’un corps pur. L’eau salée commence à bouillir un peu au-dessus de 100 °C et sa température continue de monter : un mélange n’a pas de palier.':T>0?'Le réchaud chauffe les deux béchers de la même façon…':'Les deux béchers partent de 20 °C. Prédis : lequel aura une température qui se bloque ?'};
 const go=q(el,'.go');go.addEventListener('click',()=>{stop();go.disabled=true;stop=joue(el,8,p=>draw(10*p),()=>{go.disabled=false;go.textContent='Recommencer'})});draw(0)};

ILL.noyau=`<svg viewBox="0 0 330 200" role="img" aria-label="Notation du noyau : le nombre de nucléons A en haut et le numéro atomique Z en bas, devant le symbole Cl">
 <text x="74" y="64" font-size="24" font-weight="700" text-anchor="end" fill="#c8203a">35</text>
 <text x="74" y="122" font-size="24" font-weight="700" text-anchor="end" fill="#2433a8">17</text>
 <text x="80" y="112" font-size="68" font-weight="700" fill="var(--ink)">Cl</text>
 <g font-size="13" font-weight="700"><text x="178" y="56" fill="#c8203a">A = 35 nucléons</text><text x="178" y="72" font-weight="400" fill="#c8203a">protons + neutrons</text>
 <text x="178" y="110" fill="#2433a8">Z = 17 protons</text><text x="178" y="126" font-weight="400" fill="#2433a8">le numéro atomique</text></g>
 <path d="M20 148H310" stroke="var(--line)"/>
 <text x="165" y="174" font-size="14" font-weight="700" text-anchor="middle" fill="var(--ink)">N = A − Z = 35 − 17 = 18 neutrons</text>
 <text x="165" y="194" font-size="12" text-anchor="middle" fill="var(--soft)">Atome neutre : autant d’électrons que de protons, 17</text></svg>`;

W.atome=el=>{const iz=nid('z');
 const EL=[['H','hydrogène',1],['He','hélium',4],['Li','lithium',7],['Be','béryllium',9],['B','bore',11],['C','carbone',12],['N','azote',14],['O','oxygène',16],['F','fluor',19],['Ne','néon',20],['Na','sodium',23],['Mg','magnésium',24],['Al','aluminium',27],['Si','silicium',28],['P','phosphore',31],['S','soufre',32],['Cl','chlore',35],['Ar','argon',40]];
 const RO=['','I','II','III','IV','V','VI','VII','VIII'],RS=[40,66,92],GR={2:'l’hélium',10:'le néon',18:'l’argon'},CX=150,CY=124;
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${iz}">Numéro atomique : <b class="vz"></b></label><input type="range" id="${iz}" min="1" max="18" step="1" value="16">
 <p class="wbig"></p>${btns(['go','Former l’ion'])}<p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 300 250" role="img" aria-label="Modèle de l’atome : le noyau et les électrons qui tournent sur les couches K, L et M"><g class="sc"></g></svg></div>`;
 const z=q(el,'input'),go=q(el,'.go');let t=0,ip=0,ib=0;
 const info=Z=>{const c=[Math.min(Z,2),Math.min(Math.max(Z-2,0),8),Math.max(Z-10,0)].filter(x=>x),e=c.at(-1),gaz=!!GR[Z];let d=0;if(!gaz){if(Z==1)d=-1;else if(e<=3&&Z!=5)d=-e;else if(e>=5)d=8-e}return{c,e,gaz,d}};
 const cfg=Z=>info(Z).c.map((n,k)=>`${'KLM'[k]}<sup>${n}</sup>`).join(''),chg=k=>k==0?'':(Math.abs(k)>1?Math.abs(k):'')+(k>0?'+':'−');
 const pt=(x,y,o,c)=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5" fill="${c}"${o<1?` opacity="${Math.max(0,o).toFixed(2)}"`:''}/>`;
 const draw=()=>{const Z=+z.value,[X,,A]=EL[Z-1],I=info(Z),P=doux(ip);let s='';
  I.c.forEach((n,k)=>{const r=RS[k];s+=`<circle cx="${CX}" cy="${CY}" r="${r}" fill="none" stroke="var(--line)" stroke-width="1.5"/><text x="${(CX+r*.71+5).toFixed(0)}" y="${(CY-r*.71-3).toFixed(0)}" font-size="11" font-weight="700" fill="var(--soft)">${'KLM'[k]}</text>`});
  s+=`<circle cx="${CX}" cy="${CY}" r="21" fill="#c8203a" fill-opacity=".85"/><text x="${CX}" y="${CY-2}" font-size="10" font-weight="700" text-anchor="middle" fill="#fff">${Z} p⁺</text><text x="${CX}" y="${CY+10}" font-size="10" text-anchor="middle" fill="#fff">${A-Z} n</text>`;
  I.c.forEach((n,k)=>{const r=RS[k],w=[1.1,.75,.5][k]*t,ext=k==I.c.length-1;
   if(ext&&I.d<0)for(let i=0;i<n;i++){const a=2*Math.PI*i/n+w,rr=r+110*P;s+=pt(CX+rr*Math.cos(a),CY+rr*Math.sin(a),1-P,'#2433a8')}
   else if(ext&&I.d>0){const N=n+I.d;for(let i=0;i<N;i++){const a=2*Math.PI*i/(i<n?lerp(n,N,P):N)+w,rr=i<n?r:r+110*(1-P);s+=pt(CX+rr*Math.cos(a),CY+rr*Math.sin(a),i<n?1:P,i<n?'#2433a8':'#c8203a')}}
   else for(let i=0;i<n;i++){const a=2*Math.PI*i/n+w;s+=pt(CX+r*Math.cos(a),CY+r*Math.sin(a),1,'#2433a8')}});
  const ion=ip>.5&&I.d;s+=`<text x="12" y="40" font-size="30" font-weight="700" fill="var(--ink)">${X}${ion?`<tspan dy="-13" font-size="16">${chg(-I.d)}</tspan>`:''}</text>`+tx(12,242,`${Z} protons · ${Z+(ion?I.d:0)} électrons`,'start','var(--soft)',11,400);
  q(el,'.sc').innerHTML=s};
 const up=()=>{const Z=+z.value,[X,nm]=EL[Z-1],I=info(Z),per=I.c.length,col=I.gaz?'VIII':RO[I.e],io=`${X}<sup>${chg(-I.d)}</sup>`,g=GR[Z+I.d],k=Math.abs(I.d),es=k>1?'s':'';
  q(el,'.vz').textContent=`Z = ${Z}, ${nm}`;
  q(el,'.wbig').innerHTML=`<b>${X}</b> : ${cfg(Z)}<br><span style="font-size:.72em">${per==1?'1<sup>re</sup>':per+'<sup>e</sup>'} période, colonne ${col}, ${I.gaz?'couche externe pleine':I.e+' électron'+(I.e>1?'s':'')+' externe'+(I.e>1?'s':'')}</span>`;
  go.disabled=!I.d;go.textContent=ib?'Revenir à l’atome':'Former l’ion';
  let n;if(I.gaz)n=`${GR[Z][0].toUpperCase()+GR[Z].slice(1)} a déjà sa couche externe pleine : il ne forme pas d’ion et ne réagit presque pas.`;
  else if(!I.d)n=Z==5?'Le bore a 3 électrons externes, mais il préfère les mettre en commun avec d’autres atomes : il ne forme pas d’ion simple.':`Avec 4 électrons externes, en perdre ou en gagner 4 coûte trop : le ${nm} met plutôt ses électrons en commun (liaisons covalentes).`;
  else if(Z==1)n=ib?'L’hydrogène a perdu son unique électron : l’ion H⁺ n’est plus qu’un proton.':'L’hydrogène n’a qu’un électron. Clique sur « Former l’ion ».';
  else if(!ib)n=I.d<0?`Il lui suffit de perdre ${k} électron${es} pour avoir la structure de ${g}. Clique sur « Former l’ion ».`:`Il lui manque ${k} électron${es} pour avoir 8 électrons externes, comme ${g}. Clique sur « Former l’ion ».`;
  else n=I.d<0?`Il a perdu ${k} électron${es} : c’est l’ion ${io}, de structure ${cfg(Z+I.d)} comme ${g}. Le noyau n’a pas changé, toujours ${Z} protons, mais il n’y a plus que ${Z+I.d} électrons : une charge + de trop${k>1?' par électron perdu':''}.`:`Il a gagné ${k} électron${es} : c’est l’ion ${io}, de structure ${cfg(Z+I.d)} comme ${g}. ${Z} protons pour ${Z+I.d} électrons : il y a plus de charges − que de charges +.`;
  q(el,'.wnote').innerHTML=n};
 z.addEventListener('input',()=>{ib=0;ip=0;up();draw()});go.addEventListener('click',()=>{ib=1-ib;if(calme)ip=ib;up();draw()});
 up();draw();anime(el,dt=>{t+=dt;ip+=Math.sign(ib-ip)*Math.min(Math.abs(ib-ip),dt/1.2);draw()})};

W.lewis=el=>{const is=nid('s'),CX=150,CY=104;let stop=()=>{},p=0;
 const NE={H:1,C:4,N:5,O:6,Cl:7};
 const LW={H2O:['H₂O, l’eau',[['O',0,-12],['H',-48,26],['H',48,26]],[[0,1,1],[0,2,1]],[[-130,-50],[],[]]],
  H2:['H₂, le dihydrogène',[['H',-30,0],['H',30,0]],[[0,1,1]],[[],[]]],
  Cl2:['Cl₂, le dichlore',[['Cl',-36,0],['Cl',36,0]],[[0,1,1]],[[90,180,270],[90,0,270]]],
  HCl:['HCl, le chlorure d’hydrogène',[['H',-36,0],['Cl',36,0]],[[0,1,1]],[[],[90,0,270]]],
  NH3:['NH₃, l’ammoniac',[['N',0,-14],['H',-52,18],['H',52,18],['H',0,50]],[[0,1,1],[0,2,1],[0,3,1]],[[-90],[],[],[]]],
  CH4:['CH₄, le méthane',[['C',0,0],['H',0,-54],['H',54,0],['H',0,54],['H',-54,0]],[[0,1,1],[0,2,1],[0,3,1],[0,4,1]],[[],[],[],[],[]]],
  CO2:['CO₂, le dioxyde de carbone',[['O',-62,0],['C',0,0],['O',62,0]],[[0,1,2],[1,2,2]],[[135,225],[],[-45,45]]],
  N2:['N₂, le diazote',[['N',-30,0],['N',30,0]],[[0,1,3]],[[180],[0]]]};
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${is}">Molécule</label><select id="${is}">${Object.keys(LW).map(k=>`<option value="${k}">${LW[k][0]}</option>`).join('')}</select>
 ${btns(['go','Rapprocher les atomes'])}<p class="wbig" style="font-size:clamp(16px,1.9vw,19px)"></p><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 300 210" role="img" aria-label="Les atomes se rapprochent et mettent en commun leurs électrons externes : schéma de Lewis"><g class="sc"></g></svg></div>`;
 const s=q(el,'select'),go=q(el,'.go');
 const ligne=(x1,y1,x2,y2,c,o)=>`<path d="M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="${c}" stroke-width="2.5" stroke-linecap="round" opacity="${o.toFixed(2)}"/>`;
 const draw=()=>{const[,A,B,L]=LW[s.value],P=doux(seg(p,0,.6)),Q=seg(p,.62,1),k=lerp(1.9,1,P),X=A.map(([e,dx,dy])=>({e,x:CX+dx*k,y:CY+dy*k}));let o='';
  const dir=(i,j)=>Math.atan2(A[j][2]-A[i][2],A[j][1]-A[i][1]);
  B.forEach(([i,j,n])=>{const a=X[i],b=X[j],d=Math.hypot(b.x-a.x,b.y-a.y),ux=(b.x-a.x)/d,uy=(b.y-a.y)/d;[[0],[-3.5,3.5],[-6,0,6]][n-1].forEach(w=>o+=ligne(a.x+ux*15-uy*w,a.y+uy*15+ux*w,b.x-ux*15-uy*w,b.y-uy*15+ux*w,'var(--ink)',Q))});
  X.forEach((a,i)=>{L[i].forEach(g=>{const r=g*Math.PI/180,cx=a.x+19*Math.cos(r),cy=a.y+19*Math.sin(r),px=-Math.sin(r)*6,py=Math.cos(r)*6;o+=ligne(cx-px,cy-py,cx+px,cy+py,'#c8203a',Q);
    if(Q<1)[-4,4].forEach(w=>o+=`<circle cx="${(cx+px*w/6).toFixed(1)}" cy="${(cy+py*w/6).toFixed(1)}" r="2.7" fill="#c8203a" opacity="${(1-Q).toFixed(2)}"/>`)});
   if(Q<1)B.forEach(([u,v,n])=>{if(u!=i&&v!=i)return;const r=dir(i,u==i?v:u),cx=a.x+17*Math.cos(r),cy=a.y+17*Math.sin(r);[[0],[-4,4],[-6,0,6]][n-1].forEach(w=>o+=`<circle cx="${(cx-Math.sin(r)*w).toFixed(1)}" cy="${(cy+Math.cos(r)*w).toFixed(1)}" r="2.7" fill="#2433a8" opacity="${(1-Q).toFixed(2)}"/>`)})});
  X.forEach(a=>o+=`<text x="${a.x.toFixed(1)}" y="${(a.y+7).toFixed(1)}" font-size="20" font-weight="700" text-anchor="middle" fill="var(--ink)">${a.e}</text>`);
  q(el,'.sc').innerHTML=o+(Q>=1?tx(150,200,'trait noir : doublet liant · trait rouge : doublet non liant','middle','var(--soft)',10,400):tx(150,200,'points bleus : électrons prêts à se partager · rouges : déjà en paires','middle','var(--soft)',10,400))};
 const up=()=>{const[,A,B,L]=LW[s.value],vu={};
  q(el,'.wbig').innerHTML=A.map(([e],i)=>{if(vu[e])return'';vu[e]=1;const li=B.filter(b=>b[0]==i||b[1]==i).reduce((t,b)=>t+b[2],0),nl=L[i].length;return`<b>${e}</b> : ${li} liant${li>1?'s':''}${nl?` + ${nl} non liant${nl>1?'s':''}`:''} → ${2*(li+nl)} électrons ${e=='H'?'(duet)':'(octet)'} ✓`}).filter(x=>x).join('<br>');
  const ne=[...new Set(A.map(a=>a[0]))].map(e=>`${e} en a ${NE[e]}`).join(', '),mx=Math.max(...B.map(b=>b[2]));
  q(el,'.wnote').textContent=p>=1?`Chaque trait est un doublet : deux électrons mis en commun, un venu de chaque atome.${mx==2?' Entre C et O, il en faut deux : c’est une double liaison.':mx==3?' Les deux N partagent trois doublets : une triple liaison.':''} Compte autour de chaque atome : traits et doublets non liants valent 2 électrons chacun.`:`Électrons externes : ${ne}. Chaque atome va partager juste assez d’électrons pour en avoir 8 autour de lui (2 pour H).`};
 const reset=()=>{stop();p=0;go.textContent='Rapprocher les atomes';up();draw()};
 go.addEventListener('click',()=>{if(p>=1){reset();return}stop();go.disabled=true;stop=joue(el,2.6,x=>{p=x;draw()},()=>{go.disabled=false;go.textContent='Recommencer';up()})});
 s.addEventListener('change',reset);reset()};

W.ionique=el=>{const ic=nid('c'),ia=nid('a');let stop=()=>{},p=0;
 const CA=[['Na',1,'sodium'],['K',1,'potassium'],['Mg',2,'magnésium'],['Ca',2,'calcium'],['Al',3,'aluminium']],AN=[['Cl',1,'chlorure'],['O',2,'oxyde'],['S',2,'sulfure']];
 const SP={1:'⁺',2:'²⁺',3:'³⁺'},SM={1:'⁻',2:'²⁻'},SB='₀₁₂₃₄₅₆₇₈₉';
 el.innerHTML=`<div class="wg"><div class="wctl"><div class="wctl row2"><div><label for="${ic}">Cation</label><select id="${ic}">${CA.map((c,i)=>`<option value="${i}"${i==4?' selected':''}>${c[0]}${SP[c[1]]}, ion ${c[2]}</option>`).join('')}</select></div>
 <div><label for="${ia}">Anion</label><select id="${ia}">${AN.map((a,i)=>`<option value="${i}"${i==1?' selected':''}>${a[0]}${SM[a[1]]}, ion ${a[2]}</option>`).join('')}</select></div></div>
 ${btns(['go','Assembler les ions'])}<p class="wbig"></p><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 300 220" role="img" aria-label="Les ions tombent un par un et la charge totale s’équilibre"><g class="sc"></g></svg></div>`;
 const sc=q(el,'#'+ic),sa=q(el,'#'+ia),go=q(el,'.go');
 const calc=()=>{const c=CA[+sc.value],a=AN[+sa.value],g=pgcd(c[1],a[1]),nc=a[1]/g,na=c[1]/g,seq=[];let t=0,rc=nc,ra=na;while(rc||ra){if((t<=0&&rc)||!ra){seq.push(1);t+=c[1];rc--}else{seq.push(-1);t-=a[1];ra--}}return{c,a,nc,na,seq}};
 const draw=()=>{const{c,a,nc,na,seq}=calc(),N=seq.length;let o='',tot=0;
  seq.forEach((sg_,k)=>{const u=seg(p,k/N,(k+.8)/N);if(u<=0)return;if(u>=1)tot+=sg_>0?c[1]:-a[1];const x=150+(k-(N-1)/2)*52,y=lerp(16,104,doux(u)),cat=sg_>0;
   o+=`<g opacity="${Math.min(1,u*3).toFixed(2)}"><circle cx="${x}" cy="${y.toFixed(1)}" r="${cat?17:22}" fill="${cat?'#2433a8':'#d97a00'}" stroke="#222" stroke-width="1.2"/><text x="${x}" y="${(y+4).toFixed(1)}" font-size="11" font-weight="700" text-anchor="middle" fill="#fff">${cat?c[0]+SP[c[1]]:a[0]+SM[a[1]]}</text></g>`});
  o+=`<path d="M30 176H270" stroke="var(--ink)" stroke-width="1.5"/>${[-4,-3,-2,-1,0,1,2,3,4].map(v=>`<path d="M${150+v*30} 171v10" stroke="var(--ink)" stroke-width="${v?1:2}"/><text x="${150+v*30}" y="196" font-size="10" text-anchor="middle" fill="${v?'var(--soft)':'var(--vert)'}">${v>0?'+'+v:v<0?'−'+(-v):'0'}</text>`).join('')}
  <path d="M${150+tot*30} 168l-7 -12h14z" fill="${tot?'var(--ink)':'var(--vert)'}"/>${tx(150,214,'charge totale : '+(tot>0?'+'+tot:tot<0?'−'+(-tot):'0'),'middle',tot?'var(--ink)':'var(--vert)',11)}`;
  if(p>=1)o+=tx(150,50,c[0]+(nc>1?SB[nc]:'')+a[0]+(na>1?SB[na]:''),'middle','var(--ink)',26);
  q(el,'.sc').innerHTML=o};
 const up=()=>{const{c,a,nc,na}=calc(),f=`${c[0]}${nc>1?'<sub>'+nc+'</sub>':''}${a[0]}${na>1?'<sub>'+na+'</sub>':''}`,nm=`${a[2]} ${/^[aeiouy]/.test(c[2])?'d’':'de '}${c[2]}`;
  q(el,'.wbig').innerHTML=p>=1?`<b>${f}</b>, ${nm}`:'Il faut autant de charges + que de charges −.';
  q(el,'.wnote').textContent=p>=1?`${nc} × (+${c[1]}) + ${na} × (−${a[1]}) = 0 : le solide est neutre. La formule ne compte pas des molécules, elle donne les proportions : ${nc} ion${nc>1?'s':''} ${c[0]} pour ${na} ion${na>1?'s':''} ${a[0]}.`:'Prédis la formule, puis assemble : chaque ion qui tombe déplace l’aiguille de la charge totale.'};
 const reset=()=>{stop();p=0;go.textContent='Assembler les ions';go.disabled=false;up();draw()};
 go.addEventListener('click',()=>{if(p>=1){reset();return}stop();go.disabled=true;stop=joue(el,calc().seq.length*.9,x=>{p=x;draw()},()=>{go.disabled=false;go.textContent='Recommencer';up()})});
 [sc,sa].forEach(x=>x.addEventListener('change',reset));reset()};

W.equil=el=>{const is=nid('s');let stop=()=>{},K=[],p=0;
 const RX=[{n:'Combustion du dihydrogène',r:['H2','O2'],p:['H2O']},{n:'Combustion du méthane',r:['CH4','O2'],p:['CO2','H2O']},{n:'Synthèse de l’ammoniac',r:['N2','H2'],p:['NH3']},{n:'Combustion du propane',r:['C3H8','O2'],p:['CO2','H2O']},{n:'Le fer qui rouille',r:['Fe','O2'],p:['Fe2O3']}];
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${is}">Réaction</label><select id="${is}">${RX.map((r,i)=>`<option value="${i}">${r.n}</option>`).join('')}</select>
 <div class="eqn"></div>${btns(['go','Faire réagir'])}<p class="wbig" style="font-size:clamp(16px,1.9vw,19px)"></p><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 340 250" role="img" aria-label="Les molécules des réactifs et des produits, dessinées atome par atome"><g class="sc"></g></svg></div>`;
 const s=q(el,'select'),go=q(el,'.go'),eqn=q(el,'.eqn');
 const R_=()=>RX[+s.value],sp=()=>[...R_().r,...R_().p];
 const cols=n=>n==1?[85]:[42,128],colp=n=>n==1?[257]:[218,296];
 const atomes=(L,X,k0)=>L.flatMap((m,i)=>[...Array(K[k0+i])].flatMap((_,j)=>pose(m,X[i],122+(j-(K[k0+i]-1)/2)*30,1.25)));
 const bilan=()=>{const r=R_(),a=compte(r.r.map((m,i)=>[m,K[i]])),b=compte(r.p.map((m,i)=>[m,K[r.r.length+i]]));return Object.keys(a).map(e=>[e,a[e],b[e]||0])};
 const draw=()=>{const r=R_(),A=atomes(r.r,cols(r.r.length),0),B=atomes(r.p,colp(r.p.length),r.r.length);let o='';
  if(r.r.length>1)o+=tx(86,127,'+','middle','var(--soft)',16);if(r.p.length>1)o+=tx(257,127,'+','middle','var(--soft)',16);o+=fleche(152,122,186,122,'var(--soft)',2.5);
  if(p<=0)o+=dessine(A,1.25)+dessine(B,1.25);else o+=`<g opacity=".18">${dessine(B,1.25)}</g>`+(p<1?dessine(vole(A,B,p,40),1.25):dessine(B,1.25));
  o+=legende([...new Set(A.map(a=>a.e))],16,236);q(el,'.sc').innerHTML=o};
 const up=()=>{const L=bilan(),ok=L.every(([,a,b])=>a==b),g=K.reduce((x,y)=>pgcd(x,y));
  eqn.querySelectorAll('b').forEach((b,i)=>b.textContent=K[i]);
  q(el,'.wbig').innerHTML=L.map(([e,a,b])=>`<span style="color:${a==b?'var(--vert)':'var(--red)'}">${e} : ${a} → ${b} ${a==b?'✓':'✗'}</span>`).join(' · ');
  go.disabled=!ok&&p<1;go.textContent=p>=1?'Recommencer':'Faire réagir';
  q(el,'.wnote').textContent=p>=1?'Aucun atome n’a disparu, aucun n’est apparu : ils ont seulement changé de partenaires. C’est pour cela que la masse totale se conserve.':ok?(g>1?`Équilibrée, mais tout est divisible par ${g} : on garde les plus petits nombres entiers.`:'Équilibrée : chaque atome se retrouve de l’autre côté. Clique sur « Faire réagir » pour voir les atomes changer de partenaires.'):'Ajuste les nombres devant les formules avec − et +. On ne touche jamais aux petits chiffres : H₂O reste H₂O, on change seulement le nombre de molécules.'};
 const build=()=>{stop();p=0;const r=R_(),L=sp();K=L.map(()=>1);
  eqn.innerHTML=L.map((m,i)=>`${i==r.r.length?'<i>→</i>':i?'<i>+</i>':''}<span class="cf"><button type="button" data-i="${i}" data-d="-1" aria-label="Une molécule de ${m} en moins">−</button><b>1</b><button type="button" data-i="${i}" data-d="1" aria-label="Une molécule de ${m} en plus">+</button><span>${FM[m]}</span></span>`).join('');
  up();draw()};
 eqn.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;stop();p=0;const i=+b.dataset.i;K[i]=Math.max(1,Math.min(6,K[i]+ +b.dataset.d));up();draw()});
 go.addEventListener('click',()=>{if(p>=1){p=0;up();draw();return}stop();go.disabled=true;stop=joue(el,2.4,x=>{p=x;draw()},()=>{p=1;up();draw()})});
 s.addEventListener('change',build);build()};

W.limitant=el=>{const ih=nid('h'),io=nid('o');let stop=()=>{},p=0;
 const R=hasard(5),SL=[...Array(20)].map((_,i)=>({x:44+(i%5)*63+(R()-.5)*16,y:44+Math.floor(i/5)*50+(R()-.5)*10})),OR=[...Array(20).keys()],Dm=(m,x,y)=>dessine(pose(m,x,y,1.2),1.2);
 for(let i=19;i>0;i--){const j=Math.floor(R()*(i+1));[OR[i],OR[j]]=[OR[j],OR[i]]}
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${ih}">Dihydrogène H<sub>2</sub> : <b class="vh"></b></label><input type="range" id="${ih}" min="2" max="12" step="2" value="6">
 <label for="${io}">Dioxygène O<sub>2</sub> : <b class="vo"></b></label><input type="range" id="${io}" min="1" max="6" step="1" value="4">
 ${btns(['go','Faire réagir'])}<p class="wbig" style="font-size:clamp(17px,2vw,21px)"></p><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 340 250" role="img" aria-label="Molécules de dihydrogène et de dioxygène qui réagissent par groupes pour former de l’eau"><g class="sc"></g></svg></div>`;
 const h=q(el,'#'+ih),o=q(el,'#'+io),go=q(el,'.go');
 const nb=()=>{const nH=+h.value,nO=+o.value;return{nH,nO,x:Math.min(nH/2,nO)}};
 const dur=x=>x?.7*(x-1)+1.3:.6;
 const draw=()=>{const{nH,nO,x}=nb(),D=dur(x),tau=p*D;let s=`<rect x="6" y="14" width="328" height="206" rx="12" fill="none" stroke="var(--line)" stroke-width="1.5"/>`,fl='';
  const H=i=>SL[OR[i]],O=j=>SL[OR[12+j]];
  for(let j=0;j<nO;j++){const P0=O(j);if(j>=x){s+=Dm('O2',P0.x,P0.y);if(p>=1)fl+=`<circle cx="${P0.x}" cy="${P0.y}" r="22" fill="none" stroke="var(--red)" stroke-width="2" stroke-dasharray="4 3"/>`;continue}
   const u=seg(tau,.7*j,.7*j+1.3);
   if(u<.55){s+=Dm('O2',P0.x,P0.y);[0,1].forEach(k=>{const A=H(2*j+k),P=doux(u/.55),tx_=P0.x+(k?20:-20),ty=P0.y+13;s+=Dm('H2',lerp(A.x,tx_,P),lerp(A.y,ty,P))})}
   else{const v=seg(u,.55,1);s+=Dm('H2O',P0.x-14,P0.y+2)+Dm('H2O',P0.x+14,P0.y+2);if(v<1)fl+=`<circle cx="${P0.x}" cy="${P0.y}" r="${(10+22*v).toFixed(1)}" fill="none" stroke="#ffb400" stroke-width="3" opacity="${(1-v).toFixed(2)}"/>`}}
  for(let i=2*x;i<nH;i++){const A=H(i);s+=Dm('H2',A.x,A.y);if(p>=1)fl+=`<circle cx="${A.x}" cy="${A.y}" r="17" fill="none" stroke="var(--red)" stroke-width="2" stroke-dasharray="4 3"/>`}
  q(el,'.sc').innerHTML=s+fl+legende(['H','O'],18,238)+(p>=1&&x<Math.max(nH/2,nO)?tx(322,242,'en pointillés : en excès','end','var(--red)',11):'')};
 const up=()=>{const{nH,nO,x}=nb(),a=nH/2,lim=a<nO?'H<sub>2</sub>':a>nO?'O<sub>2</sub>':'';
  q(el,'.vh').textContent=nH+' mol';q(el,'.vo').textContent=nO+' mol';
  q(el,'.wbig').innerHTML=`2 H<sub>2</sub> + O<sub>2</sub> → 2 H<sub>2</sub>O<br>${frac('n(H<sub>2</sub>)','2')} = ${nfr(a)} · ${frac('n(O<sub>2</sub>)','1')} = ${nO}`;
  q(el,'.wnote').innerHTML=p<1?'Chaque dessin représente une mole. Avant de cliquer, prédis : lequel des deux sera épuisé le premier ?':lim?`Réactif limitant : <b>${lim}</b>, celui dont le rapport n / coefficient est le plus petit. On a formé ${2*x} mol d’eau et il reste ${a<nO?nO-x+' mol de O<sub>2</sub>':nH-2*x+' mol de H<sub>2</sub>'} en excès.`:`Aucun reste : les réactifs étaient dans les proportions de l’équation. On a formé ${2*x} mol d’eau.`;
  go.textContent=p>=1?'Recommencer':'Faire réagir'};
 const reset=()=>{stop();p=0;go.disabled=false;up();draw()};
 go.addEventListener('click',()=>{if(p>=1){reset();return}stop();go.disabled=true;stop=joue(el,dur(nb().x),x=>{p=x;draw()},()=>{go.disabled=false;up();draw()})});
 [h,o].forEach(x=>x.addEventListener('input',reset));reset()};

W.dilution=el=>{const I={c:nid('c'),v:nid('v'),f:nid('f')},fc=nid('fc'),R=hasard(23),DOT=[...Array(25)].map(()=>{const a=R()*Math.PI*2,r=Math.sqrt(R())*30;return[250+r*Math.cos(a),192+r*Math.sin(a)]}),MD=[...Array(40)].map(()=>[26+R()*68,156+R()*64]);let stop=()=>{},p=0;
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${I.c}">Solution mère : <b class="vc"></b></label><input type="range" id="${I.c}" min="0.2" max="1" step="0.1" value="0.5">
 <label for="${I.v}">Volume prélevé à la pipette : <b class="vv"></b></label><input type="range" id="${I.v}" min="5" max="50" step="5" value="20">
 <label for="${I.f}">Fiole jaugée</label><select id="${I.f}">${[50,100,200,250].map(v=>`<option value="${v}"${v==100?' selected':''}>${v} mL</option>`).join('')}</select>
 ${btns(['go','Diluer'])}<p class="wbig"></p><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 340 255" role="img" aria-label="On prélève la solution mère à la pipette, on la verse dans la fiole, puis on complète avec de l’eau"><defs><clipPath id="${fc}"><circle cx="250" cy="186" r="42.5"/><rect x="243.5" y="40" width="13" height="120"/></clipPath></defs><g class="sc"></g></svg></div>`;
 const c=q(el,'#'+I.c),v=q(el,'#'+I.v),f=q(el,'#'+I.f),go=q(el,'.go');
 const val=()=>({Ci:+c.value,Vi:+v.value,Vf:+f.value}),op=x=>.06+.8*Math.min(1,x),VI='#7b2d8e';
 const niv=fr=>fr<=.9?230-fr/.9*87:143-(fr-.9)/.1*73;
 const draw=()=>{const{Ci,Vi,Vf}=val(),N=Math.max(2,Math.min(25,Math.round(Ci*Vi/2.5)));let px=60,ty=100,fi=0,vol=0;
  const a=seg(p,0,.2),b=seg(p,.2,.45),cc=seg(p,.45,.6),d=seg(p,.6,1);
  if(p<.2){ty=lerp(100,205,doux(a));fi=seg(a,.6,1)}else if(p<.45){fi=1;const B=doux(b);if(B<.3)ty=lerp(205,100,B/.3);else if(B<.75)px=lerp(60,250,(B-.3)/.45);else{px=250;ty=lerp(100,80,(B-.75)/.25)}}
  else if(p<.6){px=250;ty=80;fi=1-cc;vol=Vi*cc}else{px=250;ty=lerp(80,-40,seg(d,0,.25));vol=Vi+(Vf-Vi)*doux(seg(d,.1,1))}
  const C=vol?Ci*Vi/vol:0,lev=niv(vol/Vf),spread=p<.6?.25:lerp(.25,1,doux(seg(d,.1,1)));
  let s=`<rect x="22" y="150" width="76" height="73" fill="${VI}" fill-opacity="${op(Ci).toFixed(2)}"/>${MD.slice(0,Math.round(Ci*40)).map(([x,y])=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="1.8" fill="#fff" fill-opacity=".8"/>`).join('')}<path d="M20 120V225H100V120" fill="none" stroke="var(--ink)" stroke-width="2.5"/>
  ${tx(60,243,'solution mère','middle','var(--ink)',11)}${tx(60,140,nfr(Ci,1)+' mol/L','middle','var(--soft)',10,400)}`;
  if(vol>0)s+=`<rect x="200" y="${lev.toFixed(1)}" width="100" height="${(240-lev).toFixed(1)}" fill="${VI}" fill-opacity="${op(C).toFixed(2)}" clip-path="url(#${fc})"/>`+(p>=.5?DOT.slice(0,N).map(([x,y])=>`<circle cx="${(250+(x-250)*spread).toFixed(1)}" cy="${(224+(y-224)*spread).toFixed(1)}" r="2.2" fill="#fff" fill-opacity=".85"/>`).join(''):'');
  s+=`<path d="M242 40V142.7A44 44 0 1 0 258 142.7V40" fill="none" stroke="var(--ink)" stroke-width="2.5"/><path d="M237 70H263" stroke="#c8203a" stroke-width="2"/>${tx(268,74,'trait de jauge','start','var(--soft)',10,400)}`;
  if(ty>-30)s+=`<rect x="${px-2.5}" y="${ty-42}" width="5" height="42" fill="${fi?VI:'var(--paper)'}" fill-opacity="${fi?op(Ci).toFixed(2):1}" stroke="var(--ink)" stroke-width="1.3"/><ellipse cx="${px}" cy="${ty-58}" rx="7" ry="16" fill="${fi?VI:'var(--paper)'}" fill-opacity="${fi?(op(Ci)*fi).toFixed(2):1}" stroke="var(--ink)" stroke-width="1.3"/><rect x="${px-2.5}" y="${ty-114}" width="5" height="40" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.3"/>`;
  if(p>.62&&p<.99)s+=`<path d="M318 12h14v34h-14zM318 18L253 30" fill="none" stroke="var(--ink)" stroke-width="1.5"/>${[0,1,2].map(i=>`<circle cx="250" cy="${lerp(34,lev,(p*14+i/3)%1).toFixed(1)}" r="2.4" fill="${EAU}"/>`).join('')}${tx(300,58,'eau','middle','var(--soft)',10,400)}`;
  if(p>=1)s+=tx(250,250,'fille : '+nfr(Ci*Vi/Vf,3)+' mol/L','middle','var(--ink)',11);
  q(el,'.sc').innerHTML=s};
 const up=()=>{const{Ci,Vi,Vf}=val(),Cf=Ci*Vi/Vf,F=Vf/Vi;q(el,'.vc').textContent=nfr(Ci,1)+' mol/L';q(el,'.vv').textContent=Vi+' mL';
  q(el,'.wbig').innerHTML=`C<sub>f</sub> = ${frac('C<sub>i</sub> × V<sub>i</sub>','V<sub>f</sub>')} = ${frac(nfr(Ci,1)+' × '+Vi,Vf)} = <b style="white-space:nowrap">${nfr(Cf,3)} mol/L</b>`;
  q(el,'.wnote').textContent=`Facteur de dilution : ${Vf} / ${Vi} = ${nfr(F,2)}, la solution fille est ${nfr(F,2)} fois moins concentrée. Les points blancs représentent le soluté : il y en a autant dans la pipette que dans la fiole. Ils ont seulement plus de place.`;go.textContent=p>=1?'Recommencer':'Diluer'};
 const reset=()=>{stop();p=0;go.disabled=false;up();draw()};
 go.addEventListener('click',()=>{if(p>=1){reset();return}stop();go.disabled=true;stop=joue(el,6,x=>{p=x;draw()},()=>{go.disabled=false;up()})});
 [c,v].forEach(x=>x.addEventListener('input',reset));f.addEventListener('change',reset);reset()};

W.bbt=el=>{const ib=nid('b');let stop=()=>{},V=0,pts=[[0,1]],pour=0;const Ca=.1,Va=20;
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${ib}">Soude (NaOH) dans la burette</label><select id="${ib}"><option value="0.1">0,1 mol/L</option><option value="0.2">0,2 mol/L</option></select>
 ${btns(['u1','Verser 1 mL'],['u02','Verser 0,2 mL'],['tout','Verser en continu'],['vide','Vider le bécher'])}<p class="wbig"></p><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 340 250" role="img" aria-label="On verse de la soude goutte à goutte dans de l’acide chlorhydrique avec du BBT : la couleur change et la courbe du pH se trace"><g class="sc"></g></svg></div>`;
 const sel=q(el,'select'),B=[...el.querySelectorAll('.wbtns button')];
 const Cb=()=>+sel.value,VE=()=>Ca*Va/Cb();
 const pH=v=>{const d=Ca*Va-Cb()*v,Vt=Va+v;if(Math.abs(d)<1e-9)return 7;return d>0?-Math.log10(d/Vt):14+Math.log10(-d/Vt)};
 const coul=x=>x<6?'#f2d02b':x<6.8?melc('#f2d02b','#49b04a',(x-6)/.8):x<7.3?'#49b04a':x<7.8?melc('#49b04a','#2c6fd6',(x-7.3)/.5):'#2c6fd6';
 const X=v=>172+v*5.2,Y=x=>214-x*13.4;
 const draw=(t=0)=>{const ph=pH(V),lev=205-(Va+V),bl=16+V*(100/30);
  let s=`<rect x="32" y="${lev}" width="86" height="${223-lev}" fill="${coul(ph)}" fill-opacity=".85"/><rect x="${66+10*Math.cos(t*14)}" y="216" width="${18*Math.abs(Math.sin(t*14))+4}" height="4" rx="2" fill="#555"/><path d="M30 140V225H120V140" fill="none" stroke="var(--ink)" stroke-width="2.5"/>
  <rect x="67" y="${bl.toFixed(1)}" width="10" height="${(118-bl).toFixed(1)}" fill="#cfe0f5"/><rect x="66" y="12" width="12" height="108" fill="none" stroke="var(--ink)" stroke-width="1.5"/>${[0,1,2,3,4,5,6].map(k=>`<path d="M66 ${16+k*100/6}h5" stroke="var(--ink)" stroke-width="1"/>`).join('')}
  <path d="M68 120h8l-2 14h-4z" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.3"/><rect x="${pour?62:66}" y="124" width="${pour?20:12}" height="4" fill="var(--ink)"/>
  ${pour?[0,1].map(i=>`<circle cx="72" cy="${(138+((t*3+i/2)%1)*(lev-138)).toFixed(1)}" r="2.4" fill="#cfe0f5" stroke="var(--soft)" stroke-width=".6"/>`).join(''):''}
  ${tx(75,243,'HCl + BBT','middle','var(--ink)',11)}${tx(90,30,'soude','start','var(--soft)',10,400)}
  <path d="M172 218V20M168 214H334" stroke="var(--ink)" stroke-width="1.5"/><path d="M168 ${Y(7)}H330" stroke="var(--line)" stroke-dasharray="3 3"/>
  <g font-size="10" fill="var(--soft)">${[0,7,14].map(k=>`<text x="166" y="${Y(k)+3}" text-anchor="end">${k}</text>`).join('')}${[0,10,20,30].map(k=>`<text x="${X(k)}" y="228" text-anchor="middle">${k}</text>`).join('')}<text x="176" y="18">pH</text><text x="334" y="244" text-anchor="end">V soude (mL)</text></g>`;
  if(V>=VE()-1e-6)s+=`<path d="M${X(VE())} 214V${Y(13)}" stroke="#c8203a" stroke-dasharray="4 3"/>${tx(X(VE())+4,Y(13)+4,'équivalence','start','#c8203a',10)}`;
  s+=`<path d="${pts.map((q_,i)=>(i?'L':'M')+X(q_[0]).toFixed(1)+' '+Y(q_[1]).toFixed(1)).join('')}" fill="none" stroke="#2433a8" stroke-width="2"/>${pts.map(q_=>`<circle cx="${X(q_[0]).toFixed(1)}" cy="${Y(q_[1]).toFixed(1)}" r="2" fill="${coul(q_[1])}" stroke="#222" stroke-width=".5"/>`).join('')}`;
  q(el,'.sc').innerHTML=s;
  q(el,'.wbig').innerHTML=`V = ${nfr(V,1)} mL · pH = <b>${nfr(ph,1)}</b>`;
  const ve=VE(),pre=Math.abs(V-ve)<.05;
  q(el,'.wnote').innerHTML=pre?`<b>Équivalence !</b> Les ions OH⁻ versés ont détruit exactement tous les H<sub>3</sub>O⁺ : H<sub>3</sub>O⁺ + OH⁻ → 2 H<sub>2</sub>O. Le BBT est vert. C<sub>a</sub>V<sub>a</sub> = C<sub>b</sub>V<sub>bE</sub> : 0,1 × 20 = ${nfr(Cb(),1)} × ${nfr(ve,1)}.`:ph<6?'Milieu acide : il reste des ions H<sub>3</sub>O⁺, le BBT est jaune. Chaque goutte de soude en détruit une partie.':ph>7.8?`La soude est en excès : milieu basique, le BBT est bleu. Le saut de pH s’est produit vers ${nfr(ve,1)} mL.`:'Tout près de l’équivalence : une seule goutte suffit à faire basculer la couleur.'};
 const verse=(dv,dur)=>{const v0=V,cible=Math.min(30,v0+dv);if(cible<=v0)return;stop();pour=1;B.forEach(b=>b.disabled=!b.classList.contains('vide'));
  stop=joue(el,dur*(cible-v0)/dv,x=>{V=lerp(v0,cible,x);if(V-pts.at(-1)[0]>=.1)pts.push([V,pH(V)]);draw(x*dur)},()=>{V=Math.round(cible*10)/10;pour=0;if(pts.at(-1)[0]<V)pts.push([V,pH(V)]);B.forEach(b=>b.disabled=false);if(V>=30)B.slice(0,3).forEach(b=>b.disabled=true);draw()})};
 const vide=()=>{stop();V=0;pts=[[0,1]];pour=0;B.forEach(b=>b.disabled=false);draw()};
 q(el,'.u1').addEventListener('click',()=>verse(1,.7));q(el,'.u02').addEventListener('click',()=>verse(.2,.4));q(el,'.tout').addEventListener('click',()=>verse(30-V,7.5));q(el,'.vide').addEventListener('click',vide);
 sel.addEventListener('change',vide);vide()};

ILL.tetra=`<svg viewBox="0 0 330 210" role="img" aria-label="Le carbone forme toujours quatre liaisons, orientées vers les sommets d’un tétraèdre, et trois exemples">
 <path d="M80 104V50M80 104L32 132" stroke="var(--ink)" stroke-width="3"/><path d="M80 104L126 140L117 150Z" fill="var(--ink)"/><path d="M80 104L138 94" stroke="var(--ink)" stroke-width="3" stroke-dasharray="3 3"/>
 <g font-size="17" font-weight="700" text-anchor="middle" fill="var(--ink)"><text x="80" y="44">H</text><text x="22" y="142">H</text><text x="128" y="167">H</text><text x="150" y="99">H</text></g>
 <text x="80" y="111" font-size="20" font-weight="700" text-anchor="middle" fill="#c8203a" stroke="var(--paper)" stroke-width="8" paint-order="stroke">C</text>
 <text x="52" y="92" font-size="10" fill="var(--soft)">109,5°</text>
 <path d="M172 30V172" stroke="var(--line)"/>
 <g font-size="16" font-weight="700" fill="var(--ink)"><text x="190" y="52">H₃C−CH₃</text><text x="190" y="102">O=C=O</text><text x="190" y="152">H−C≡N</text></g>
 <g font-size="11" fill="var(--soft)"><text x="190" y="70">3 H + 1 C : 4 liaisons</text><text x="190" y="120">2 + 2 : 4 liaisons</text><text x="190" y="170">1 + 3 : 4 liaisons</text></g>
 <text x="165" y="202" font-size="10" text-anchor="middle" fill="var(--soft)">trait plein : dans le plan · triangle : vers toi · pointillés : derrière</text></svg>`;

W.isomeres=el=>{const is=nid('s');let stop=()=>{},i=0,from=null,p=1;
 const ISO={C4H10:{f:'C₄H₁₀',z:'CCCC',t:'Mêmes atomes, 4 C et 10 H : seul l’enchaînement change, et avec lui les propriétés. La molécule ramifiée, plus compacte, bout plus bas.',L:[{n:'butane',s:'CH₃−CH₂−CH₂−CH₃',e:'bout à −0,5 °C',a:[[0,0],[1,0],[2,0],[3,0]],b:[[0,1],[1,2],[2,3]]},{n:'méthylpropane',s:'CH₃−CH(CH₃)−CH₃',e:'bout à −12 °C',a:[[0,0],[1,0],[2,0],[1,-1]],b:[[0,1],[1,2],[1,3]]}]},
  C5H12:{f:'C₅H₁₂',z:'CCCCC',t:'Trois façons d’enchaîner 5 carbones. Plus la molécule est ramifiée, plus elle est compacte et plus elle bout bas.',L:[{n:'pentane',s:'CH₃−CH₂−CH₂−CH₂−CH₃',e:'bout à 36 °C',a:[[0,0],[1,0],[2,0],[3,0],[4,0]],b:[[0,1],[1,2],[2,3],[3,4]]},{n:'2-méthylbutane',s:'CH₃−CH(CH₃)−CH₂−CH₃',e:'bout à 28 °C',a:[[0,0],[1,0],[2,0],[3,0],[1,-1]],b:[[0,1],[1,2],[2,3],[1,4]]},{n:'2,2-diméthylpropane',s:'C(CH₃)₄',e:'bout à 10 °C',a:[[0,0],[1,0],[2,0],[1,-1],[1,1]],b:[[0,1],[1,2],[1,3],[1,4]]}]},
  C2H6O:{f:'C₂H₆O',z:'CCO',t:'Même formule brute, mais pas la même famille : l’éthanol est un alcool (groupe OH), le méthoxyméthane non. L’un est liquide, l’autre gazeux.',L:[{n:'éthanol',s:'CH₃−CH₂−OH',e:'bout à 78 °C : liquide',a:[[0,0],[1,0],[2,0]],b:[[0,1],[1,2]]},{n:'méthoxyméthane',s:'CH₃−O−CH₃',e:'bout à −24 °C : gaz',a:[[0,0],[2,0],[1,0]],b:[[0,2],[2,1]]}]}};
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${is}">Formule brute</label><select id="${is}">${Object.keys(ISO).map(k=>`<option value="${k}">${ISO[k].f}</option>`).join('')}</select>
 ${btns(['go','Isomère suivant'])}<p class="wbig"></p><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 340 200" role="img" aria-label="Les atomes d’une même formule brute se réarrangent pour former un autre isomère"><g class="sc"></g></svg></div>`;
 const s=q(el,'select'),go=q(el,'.go');
 const pos=L=>{const xs=L.a.map(a=>a[0]),ys=L.a.map(a=>a[1]),mx=(Math.min(...xs)+Math.max(...xs))/2,my=(Math.min(...ys)+Math.max(...ys))/2;return L.a.map(([x,y])=>[170+(x-mx)*62,95+(y-my)*56])};
 const lab=(z,L,k)=>{const d=L.b.filter(b=>b.includes(k)).length,h=(z=='C'?4:2)-d;return z=='O'?(h?'OH':'O'):'C'+(h?'H'+(h>1?'<tspan dy="4" font-size="12">'+h+'</tspan>':''):'')};
 const draw=()=>{const F=ISO[s.value],Bm=F.L[i],Am=from==null?Bm:F.L[from],P=doux(p),pa=pos(Am),pb=pos(Bm),X=pa.map((a,k)=>[lerp(a[0],pb[k][0],P),lerp(a[1],pb[k][1],P)]);let o='';
  const hw=t=>t.replace(/<[^>]+>/g,'').length*5.5+3,ray=(k,L,dx,dy)=>{const d=Math.hypot(dx,dy)||1,w=hw(lab(F.z[k],L,k));return Math.min(w/Math.max(Math.abs(dx/d),.01),12/Math.max(Math.abs(dy/d),.01))};
  const liens=(L,op)=>L.b.map(([u,v])=>{const dx=X[v][0]-X[u][0],dy=X[v][1]-X[u][1],d=Math.hypot(dx,dy)||1,r1=ray(u,L,dx,dy),r2=ray(v,L,dx,dy);return`<path d="M${(X[u][0]+dx/d*r1).toFixed(1)} ${(X[u][1]+dy/d*r1).toFixed(1)}L${(X[v][0]-dx/d*r2).toFixed(1)} ${(X[v][1]-dy/d*r2).toFixed(1)}" stroke="var(--ink)" stroke-width="2.5" opacity="${op.toFixed(2)}"/>`}).join('');
  if(from!=null&&P<1)o+=liens(Am,1-P);o+=liens(Bm,from!=null?P:1);const L=from!=null&&P<.5?Am:Bm;
  [...F.z].forEach((z,k)=>o+=`<text x="${X[k][0].toFixed(1)}" y="${(X[k][1]+6).toFixed(1)}" font-size="17" font-weight="700" text-anchor="middle" fill="${z=='O'?'#c8203a':'var(--ink)'}" >${lab(z,L,k)}</text>`);
  q(el,'.sc').innerHTML=o+tx(170,190,`${F.f} · isomère ${i+1} sur ${F.L.length}`,'middle','var(--soft)',12,400)};
 const up=()=>{const F=ISO[s.value],L=F.L[i];q(el,'.wbig').innerHTML=`<b>${L.n}</b><br><span style="font-size:.72em">${L.s} · ${L.e}</span>`;q(el,'.wnote').textContent=F.t};
 go.addEventListener('click',()=>{stop();from=i;i=(i+1)%ISO[s.value].L.length;p=0;up();stop=joue(el,1.3,x=>{p=x;draw()},()=>{from=null;draw()})});
 s.addEventListener('change',()=>{stop();i=0;from=null;p=1;up();draw()});up();draw()};

const chaine=(n,cx,cy,s=1)=>{const A=[],B=[],C=[];for(let i=0;i<n;i++){const x=cx+(i-(n-1)/2)*26*s,y=cy+(n==1?0:(i%2?8:-8))*s;C.push({e:'C',x,y})}
 const H=(c,dx,dy)=>{const h={e:'H',x:c.x+dx*s,y:c.y+dy*s};A.push(h);B.push([c.x,c.y,h.x,h.y])};
 if(n==1)[[-13,-11],[13,-11],[-13,11],[13,11]].forEach(([a,b])=>H(C[0],a,b));
 else C.forEach((c,i)=>{const u=i%2?1:-1;H(c,-7,16*u);H(c,7,16*u);if(!i)H(c,-18,0);if(i==n-1)H(c,18,0);if(i<n-1)B.push([c.x,c.y,C[i+1].x,C[i+1].y])});
 return{A:[...A,...C],B}};
const liens=(B,o=1,w=3)=>B.map(([a,b,c,d])=>`<path d="M${a.toFixed(1)} ${b.toFixed(1)}L${c.toFixed(1)} ${d.toFixed(1)}" stroke="var(--soft)" stroke-width="${w}" opacity="${o.toFixed(2)}"/>`).join('');

W.alcane=el=>{const iz=nid('n');let stop=()=>{},p=0;
 const NOMS=['méthane','éthane','propane','butane','pentane','hexane'],fo=n=>n==1?'CH<sub>4</sub>':`C<sub>${n}</sub>H<sub>${2*n+2}</sub>`;
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${iz}">Nombre de carbones : <b class="vn"></b></label><input type="range" id="${iz}" min="1" max="6" step="1" value="3">
 ${btns(['go','Brûler'])}<p class="wbig"></p><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 340 250" role="img" aria-label="Modèle moléculaire d’un alcane, puis sa combustion : les atomes se réarrangent en dioxyde de carbone et en eau"><defs><radialGradient id="${iz}g"><stop offset="0" stop-color="#ffb400" stop-opacity=".9"/><stop offset="1" stop-color="#ff5a00" stop-opacity="0"/></radialGradient></defs><g class="sc"></g></svg></div>`;
 const z=q(el,'input'),go=q(el,'.go');
 const scene=n=>{const nm=(3*n+1)%2?2:1,k=nm*(3*n+1)/2,s=.85,ch=nm==1?[chaine(n,170,125,s)]:[chaine(n,170,100,s),chaine(n,170,152,s)];
  const top=Math.ceil(k/2),O=[...Array(k)].flatMap((_,j)=>{const r=j<top?0:1,c=r?j-top:j,m=r?k-top:top;return pose('O2',30+(c+.5)*(280/m),r?214:34,s)});
  const P=[...Array(nm*n)].map(()=>'CO2').concat([...Array(nm*(n+1))].map(()=>'H2O')).flatMap((m,j)=>pose(m,50+(j%6)*48,40+Math.floor(j/6)*34,s));
  return{nm,k,ch,A:[...ch.flatMap(c=>c.A),...O],O,P}};
 const draw=()=>{const n=+z.value;let o='';
  if(p<=0){const{A,B}=chaine(n,170,112,1.25);o=liens(B,1,4)+dessine(A,1.25)}
  else{const S=scene(n),a=seg(p,0,.18),b=seg(p,.2,.9);o+=`<circle cx="170" cy="125" r="${(60+90*b).toFixed(0)}" fill="url(#${iz}g)" opacity="${(Math.sin(Math.PI*b)*.9).toFixed(2)}"/>`;
   if(b<=0)o+=S.ch.map(c=>liens(c.B,1,3)).join('')+dessine(S.ch.flatMap(c=>c.A),.85)+dessine(S.O.map(x=>({...x,o:a})),.85);
   else o+=dessine(b<1?vole(S.A,S.P,b,30):S.P,.85)}
  q(el,'.sc').innerHTML=o+legende(['C','H','O'],18,242)};
 const up=()=>{const n=+z.value,o3=3*n+1,f=fo(n),nm=o3%2?2:1;q(el,'.vn').textContent=n+', '+NOMS[n-1];
  q(el,'.wbig').innerHTML=p<1?`<b>${NOMS[n-1]}</b> : ${f}<br><span style="font-size:.72em">M = ${14*n+2} g/mol · ${n<=4?'gaz':'liquide'} à 25 °C</span>`:`${co(nm)}${f} + ${o3%2?o3:o3/2} O<sub>2</sub> → ${co(nm*n)}CO<sub>2</sub> + ${nm*(n+1)} H<sub>2</sub>O`;
  q(el,'.wnote').innerHTML=p<1?`Chaque carbone (noir) fait 4 liaisons, chaque hydrogène (blanc) une seule. Un carbone de plus apporte un CH<sub>2</sub> : on passe de C<sub>n</sub>H<sub>2n+2</sub> à C<sub>n+1</sub>H<sub>2n+4</sub>.`:`Tout le carbone finit dans CO<sub>2</sub>, tout l’hydrogène dans H<sub>2</sub>O : compte les billes, aucune n’a disparu.${o3%2?` Pour une seule molécule, il faudrait ${o3}/2 O<sub>2</sub> : on double tout pour avoir des entiers.`:''}`;
  go.textContent=p>=1?'Recommencer':'Brûler'};
 const reset=()=>{stop();p=0;go.disabled=false;up();draw()};
 go.addEventListener('click',()=>{if(p>=1){reset();return}stop();go.disabled=true;stop=joue(el,3.6,x=>{p=x;draw()},()=>{go.disabled=false;up()})});
 z.addEventListener('input',reset);reset()};

W.chloration=el=>{let stop=()=>{},k=0,p=0,run=0;const C0=[120,128],SL=[[120,80],[168,128],[120,176],[72,128]],S=1.3;
 const NM=['méthane','chlorométhane','dichlorométhane','trichlorométhane (chloroforme)','tétrachlorométhane'],F=j=>'C'+(4-j?'H'+(4-j>1?'<sub>'+(4-j)+'</sub>':''):'')+(j?'Cl'+(j>1?'<sub>'+j+'</sub>':''):'');
 const SH=j=>[[268,120+j*26],[282,120+j*26]];
 el.innerHTML=`<div class="wg"><div class="wctl">${btns(['go','Allumer la lumière'],['raz','Recommencer'])}<p class="wbig"></p><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 340 250" role="img" aria-label="Sous la lumière, un atome de chlore prend la place d’un atome d’hydrogène du méthane"><g class="sc"></g></svg></div>`;
 const go=q(el,'.go'),raz=q(el,'.raz');
 const draw=()=>{let o='',at=[];const u=run?p:1;
  o+=`<circle cx="300" cy="34" r="13" fill="#ffb400"/>${[0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4;return`<path d="M${(300+17*Math.cos(a)).toFixed(1)} ${(34+17*Math.sin(a)).toFixed(1)}L${(300+23*Math.cos(a)).toFixed(1)} ${(34+23*Math.sin(a)).toFixed(1)}" stroke="#ffb400" stroke-width="2"/>`}).join('')}`;
  if(run&&u<.45)o+=`<path d="M282 44q-10 -8 -20 0t-20 0t-20 0t-20 0t-20 0t-20 0t-20 0t-20 0" fill="none" stroke="#ffb400" stroke-width="2.5" opacity="${Math.sin(Math.PI*seg(u,0,.45)).toFixed(2)}"/>`;
  o+=tx(275,104,'HCl formé','middle','var(--soft)',10,400);
  for(let j=0;j<4;j++){const[x,y]=SL[j];if(run&&j==k){const L=seg(u,.45,.6),N=seg(u,.7,.9);o+=`<path d="M${C0[0]} ${C0[1]}L${x} ${y}" stroke="var(--soft)" stroke-width="3" opacity="${Math.max(1-L,N).toFixed(2)}"/>`}else o+=`<path d="M${C0[0]} ${C0[1]}L${x} ${y}" stroke="var(--soft)" stroke-width="3"/>`}
  for(let j=0;j<k;j++){const[h,c]=SH(j);at.push({e:'H',x:h[0],y:h[1]},{e:'Cl',x:c[0],y:c[1]})}
  for(let j=0;j<4;j++){if(run&&j==k)continue;at.push({e:j<k?'Cl':'H',x:SL[j][0],y:SL[j][1]})}
  if(run){const m=doux(seg(u,0,.3)),sp=doux(seg(u,.3,.45)),mv=doux(seg(u,.45,.8)),c1=[lerp(-20,52,m)-8*sp,lerp(40,50,m)],c2=[lerp(-4,68,m)+8*sp,lerp(40,50,m)],[hx,hy]=SH(k)[0],[lx,ly]=SH(k)[1];
   at.push({e:'H',x:lerp(SL[k][0],hx,mv),y:lerp(SL[k][1],hy,mv)},{e:'Cl',x:lerp(c1[0],SL[k][0],mv),y:lerp(c1[1],SL[k][1],mv)},{e:'Cl',x:lerp(c2[0],lx,mv),y:lerp(c2[1],ly,mv)})}
  at.push({e:'C',x:C0[0],y:C0[1]});
  o+=dessine(at,S)+tx(120,228,NM[run&&u>=.8?k+1:k],'middle','var(--ink)',12)+legende(['C','H','Cl'],16,246);
  q(el,'.sc').innerHTML=o};
 const up=()=>{q(el,'.wbig').innerHTML=k?`${F(k-1)} + Cl<sub>2</sub> → <b>${F(k)}</b> + HCl`:'CH<sub>4</sub> + Cl<sub>2</sub> → ?';
  q(el,'.wnote').textContent=k==0?'Dans le noir, rien ne se passe. Allume la lumière : elle casse les molécules Cl₂ en atomes de chlore très réactifs.':k<4?'Un atome Cl a pris la place d’un atome H : c’est une substitution. Le H parti s’associe à l’autre Cl pour donner HCl. Le carbone garde ses 4 liaisons simples. Recommence pour remplacer un autre H.':'Plus aucun H à remplacer : CCl₄. Chaque étape a remplacé un H par un Cl, sans jamais ouvrir de liaison : un alcane ne fait pas d’addition.';
  go.disabled=k>=4||run};
 go.addEventListener('click',()=>{if(run||k>=4)return;stop();run=1;up();stop=joue(el,2.6,x=>{p=x;draw()},()=>{run=0;k++;up();draw()})});
 raz.addEventListener('click',()=>{stop();run=0;k=0;up();draw()});up();draw()};

W.addition=el=>{const ia=nid('a'),ir=nid('r');let stop=()=>{},p=0;
 const RG=[['H₂, avec un catalyseur (nickel)','H','H'],['Cl₂','Cl','Cl'],['HCl','H','Cl'],['H₂O, en milieu acide','H','OH']];
 const PR=[[['CH₃−CH₃','éthane'],['CH₂Cl−CH₂Cl','1,2-dichloroéthane'],['CH₃−CH₂Cl','chloroéthane'],['CH₃−CH₂OH','éthanol']],[['CH₃−CH₂−CH₃','propane'],['CH₂Cl−CHCl−CH₃','1,2-dichloropropane'],['CH₃−CHCl−CH₃','2-chloropropane','1-chloropropane'],['CH₃−CHOH−CH₃','propan-2-ol','propan-1-ol']]];
 const BA={H:['#f4f4f4',11,'#222'],Cl:['#38a845',13,'#fff'],OH:['#d8262f',14,'#fff']};
 el.innerHTML=`<div class="wg"><div class="wctl"><div class="wctl row2"><div><label for="${ia}">Alcène</label><select id="${ia}"><option value="0">éthylène</option><option value="1">propène</option></select></div>
 <div><label for="${ir}">Réactif</label><select id="${ir}">${RG.map((r,i)=>`<option value="${i}">${r[0].split(',')[0]}</option>`).join('')}</select></div></div>
 ${btns(['go','Faire l’addition'])}<p class="wbig"></p><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 340 230" role="img" aria-label="Une molécule s’approche de la double liaison, qui s’ouvre pour accrocher deux nouveaux atomes"><g class="sc"></g></svg></div>`;
 const sa=q(el,'#'+ia),sr=q(el,'#'+ir),go=q(el,'.go');
 const ball=(t,x,y)=>{const[c,r,f]=BA[t];return`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${c}" stroke="#222" stroke-width="1.2"/><text x="${x.toFixed(1)}" y="${(y+4).toFixed(1)}" font-size="${t=='OH'?9:10}" font-weight="700" text-anchor="middle" fill="${f}">${t}</text>`};
 const draw=()=>{const a=+sa.value,[,ta,tb]=RG[+sr.value],P1=doux(seg(p,0,.45)),P2=doux(seg(p,.45,.75)),L=seg(p,.45,.7),N=seg(p,.7,.95),c1=a?95:125,c2=a?175:205,y=140;
  let o=`<path d="M${c1+18} ${y-4}H${c2-18}" stroke="var(--ink)" stroke-width="2.5" opacity="${(1-L).toFixed(2)}"/><path d="M${c1+18} ${(y+4-4*L).toFixed(1)}H${c2-18}" stroke="var(--ink)" stroke-width="2.5"/>`;
  if(a)o+=`<path d="M${c2+18} ${y}H${c2+52}" stroke="var(--ink)" stroke-width="2.5"/>`;
  const pa=[lerp((c1+c2)/2-15,c1,P2),lerp(lerp(30,86,P1),96,P2)],pb=[lerp((c1+c2)/2+15,c2,P2),pa[1]];
  if(p<.6)o+=`<path d="M${pa[0].toFixed(1)} ${pa[1].toFixed(1)}L${pb[0].toFixed(1)} ${pb[1].toFixed(1)}" stroke="var(--ink)" stroke-width="2.5" opacity="${(1-seg(p,.45,.6)).toFixed(2)}"/>`;
  o+=`<path d="M${c1} 126V${96+14}M${c2} 126V${96+14}" stroke="var(--ink)" stroke-width="2.5" opacity="${N.toFixed(2)}"/>`;
  [[c1,'CH₂'],[c2,a?'CH':'CH₂']].concat(a?[[c2+70,'CH₃']]:[]).forEach(([x,t],i)=>o+=tx(x,y+6,t,'middle','var(--ink)',17)+(a?tx(x,y+26,i+1,'middle','var(--soft)',10,400):''));
  o+=ball(ta,pa[0],pa[1])+ball(tb,pb[0],pb[1]);
  const pr=PR[a][+sr.value];o+=tx(170,212,p>=.85?pr[0]:a?'CH₂=CH−CH₃':'CH₂=CH₂','middle',p>=.85?'var(--vert)':'var(--ink)',16);
  q(el,'.sc').innerHTML=o};
 const up=()=>{const a=+sa.value,r=+sr.value,pr=PR[a][r],mk=a&&r>=2;
  q(el,'.wbig').innerHTML=p>=1?`<b>${pr[1]}</b>${mk?' (majoritaire)':''}<br><span style="font-size:.72em">${pr[0]}</span>`:`${a?'CH<sub>2</sub>=CH−CH<sub>3</sub>':'CH<sub>2</sub>=CH<sub>2</sub>'} + ${RG[r][0].split(',')[0]} → ?`;
  q(el,'.wnote').textContent=p<1?`Conditions : ${RG[r][0].includes(',')?RG[r][0].split(', ')[1]:'à température ordinaire'}. Regarde la double liaison : c’est elle qui va s’ouvrir.`:mk?`Règle de Markovnikov : le H se fixe sur le carbone de la double liaison qui porte déjà le plus d’H, le carbone 1 (CH₂). ${RG[r][2]} va donc sur le carbone 2. On obtient surtout le ${pr[1]}, et un peu de ${pr[2]}.`:'Une des deux liaisons de C=C s’est ouverte : elle a servi à accrocher les deux nouveaux atomes, un sur chaque carbone. Rien n’est parti : c’est une addition, et le produit est saturé.';
  go.textContent=p>=1?'Recommencer':'Faire l’addition'};
 const reset=()=>{stop();p=0;go.disabled=false;up();draw()};
 go.addEventListener('click',()=>{if(p>=1){reset();return}stop();go.disabled=true;stop=joue(el,2.8,x=>{p=x;draw()},()=>{go.disabled=false;up();draw()})});
 [sa,sr].forEach(x=>x.addEventListener('change',reset));reset()};

ILL.ze=(()=>{const P=(cx,z)=>{const cy=78,S=[[-50,-34,1],[-50,34,0],[50,-34,1],[50,34,0]].map(([dx,dy,m],i)=>[cx+dx,cy+dy,z?m:(i==0||i==3?1:0)]);
  return`<path d="M${cx-78} ${cy}H${cx+78}" stroke="var(--line)" stroke-dasharray="4 4"/>${S.map(([x,y],i)=>`<path d="M${cx+(i<2?-22:22)} ${cy}L${x} ${y}" stroke="var(--ink)" stroke-width="2"/>`).join('')}
  <path d="M${cx-10} ${cy-4}H${cx+10}M${cx-10} ${cy+4}H${cx+10}" stroke="var(--ink)" stroke-width="2.5"/>
  <g font-size="15" font-weight="700" text-anchor="middle" stroke="var(--paper)" stroke-width="7" paint-order="stroke"><text x="${cx-22}" y="${cy+5}" fill="var(--ink)">C</text><text x="${cx+22}" y="${cy+5}" fill="var(--ink)">C</text>
  ${S.map(([x,y,m])=>`<text x="${x}" y="${y+5}" fill="${m?'#c8203a':'var(--ink)'}">${m?'CH<tspan dy="4" font-size="11">3</tspan>':'H'}</text>`).join('')}</g>
  <text x="${cx}" y="150" font-size="13" font-weight="700" text-anchor="middle" fill="var(--ink)">(${z?'Z':'E'})-but-2-ène</text><text x="${cx}" y="168" font-size="11" text-anchor="middle" fill="var(--soft)">${z?'les CH₃ du même côté':'les CH₃ de part et d’autre'}</text>`};
 return`<svg viewBox="0 0 330 180" role="img" aria-label="Les deux isomères du but-2-ène : Z, avec les groupes CH3 du même côté de la double liaison, et E, avec les CH3 de part et d’autre">${P(85,1)}${P(245,0)}<path d="M165 20V160" stroke="var(--line)"/></svg>`})();

W.polymere=el=>{let stop=()=>{},p=0;const N=5,R=hasard(3),M0=[...Array(N)].map((_,k)=>({x:48+k*61+(R()-.5)*14,y:62+R()*100,a:(R()-.5)*1.4}));
 el.innerHTML=`<div class="wg col"><div class="wctl">${btns(['go','Polymériser'])}<p class="wnote"></p></div>
 <svg class="wsvg" style="max-width:480px;margin-inline:auto" viewBox="0 0 340 230" role="img" aria-label="Des molécules d’éthylène ouvrent leur double liaison et s’accrochent les unes aux autres en une longue chaîne"><g class="sc"></g></svg></div>`;
 const go=q(el,'.go');
 const draw=()=>{const P=doux(seg(p,0,.7)),D=seg(p,.45,.75),J=seg(p,.7,1);let o='',at=[];
  const M=M0.map((m,k)=>{const r=(dx,dy)=>{const c=Math.cos(m.a*(1-P)),s=Math.sin(m.a*(1-P));return[m.x+dx*c-dy*s,m.y+dx*s+dy*c]},X1=40+58*k,X2=69+58*k,
   f=(a,b)=>[lerp(a[0],b[0],P),lerp(a[1],b[1],P)];
   return{c1:f(r(-9,0),[X1,120]),c2:f(r(9,0),[X2,120]),h:[f(r(-17,-12),[X1,98]),f(r(-17,12),[X1,142]),f(r(17,-12),[X2,98]),f(r(17,12),[X2,142])]}});
  const l=(a,b,w=3,op=1,c='var(--soft)')=>`<path d="M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${b[0].toFixed(1)} ${b[1].toFixed(1)}" stroke="${c}" stroke-width="${w}" opacity="${op.toFixed(2)}"/>`;
  M.forEach((m,k)=>{const dx=m.c2[0]-m.c1[0],dy=m.c2[1]-m.c1[1],L=Math.hypot(dx,dy),nx=-dy/L*3.5,ny=dx/L*3.5;
   o+=l([m.c1[0]+nx,m.c1[1]+ny],[m.c2[0]+nx,m.c2[1]+ny],3,1,'var(--ink)')+l([m.c1[0]-nx,m.c1[1]-ny],[m.c2[0]-nx,m.c2[1]-ny],3,1-D,'var(--ink)');
   m.h.forEach((h,i)=>o+=l(i<2?m.c1:m.c2,h));if(k<N-1)o+=l(m.c2,M[k+1].c1,3,J,'var(--ink)');at.push(...m.h.map(h=>({e:'H',x:h[0],y:h[1]})),{e:'C',x:m.c1[0],y:m.c1[1]},{e:'C',x:m.c2[0],y:m.c2[1]})});
  o+=l(M[0].c1,[14,120],3,J,'var(--ink)')+l(M[N-1].c2,[326,120],3,J,'var(--ink)')+dessine(at,1.1);
  if(J>0)o+=`<g opacity="${J.toFixed(2)}" font-size="22" fill="var(--soft)"><text x="6" y="128">…</text><text x="318" y="128">…</text></g>`;
  o+=tx(170,212,p>=1?'… −CH₂−CH₂−CH₂−CH₂− … : le polyéthylène':'5 molécules d’éthylène CH₂=CH₂','middle',p>=1?'var(--vert)':'var(--ink)',14);
  q(el,'.sc').innerHTML=o};
 const up=()=>{q(el,'.wnote').textContent=p>=1?'Chaque double liaison s’est ouverte : la liaison libérée sert à s’accrocher au voisin. Avec des milliers de motifs −CH₂−CH₂−, on obtient le polyéthylène des sachets et des bidons : n CH₂=CH₂ → −(CH₂−CH₂)ₙ−.':'Chaque molécule d’éthylène a une double liaison. Que va-t-il se passer si on les force à s’assembler ?';go.textContent=p>=1?'Recommencer':'Polymériser'};
 go.addEventListener('click',()=>{if(p>=1){stop();p=0;up();draw();return}stop();go.disabled=true;stop=joue(el,3,x=>{p=x;draw()},()=>{go.disabled=false;up()})});up();draw()};

W.benzene=el=>{const is=nid('s');let stop=()=>{},p=0,t=0;
 const CX=135,CY=124,RC=42,RH=72,ang=k=>(-90+60*k)*Math.PI/180,C=[...Array(6)].map((_,k)=>[CX+RC*Math.cos(ang(k)),CY+RC*Math.sin(ang(k))]),HP=(k,d=0)=>[CX+RH*Math.cos(ang(k)+d),CY+RH*Math.sin(ang(k)+d)];
 const MD=[['struct','La molécule'],['cl','Chloration : Cl₂, avec FeCl₃'],['nit','Nitration : HNO₃, avec H₂SO₄'],['h2','Hydrogénation : 3 H₂, nickel, chaleur']];
 const EQ={cl:'C<sub>6</sub>H<sub>6</sub> + Cl<sub>2</sub> → C<sub>6</sub>H<sub>5</sub>Cl + HCl',nit:'C<sub>6</sub>H<sub>6</sub> + HNO<sub>3</sub> → C<sub>6</sub>H<sub>5</sub>NO<sub>2</sub> + H<sub>2</sub>O',h2:'C<sub>6</sub>H<sub>6</sub> + 3 H<sub>2</sub> → C<sub>6</sub>H<sub>12</sub>'};
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${is}">Que fait-on ?</label><select id="${is}">${MD.map(([k,n])=>`<option value="${k}">${n}</option>`).join('')}</select>
 ${btns(['go','Faire réagir'])}<p class="wbig" style="font-size:clamp(16px,1.9vw,19px)"></p><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 340 250" role="img" aria-label="La molécule de benzène, ses électrons partagés, et ses réactions de substitution ou d’addition"><g class="sc"></g></svg></div>`;
 const s=q(el,'select'),go=q(el,'.go');
 const l=(a,b,w,c,op=1)=>`<path d="M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${b[0].toFixed(1)} ${b[1].toFixed(1)}" stroke="${c}" stroke-width="${w}" opacity="${Math.max(0,op).toFixed(2)}"/>`;
 const kek=(par,op)=>[0,1,2].map(i=>{const k=2*i+par,a=C[k],b=C[(k+1)%6],f=(P,u)=>[lerp(P[0],CX,.2),lerp(P[1],CY,.2)],A=f(a),B=f(b);return l([lerp(A[0],B[0],.15),lerp(A[1],B[1],.15)],[lerp(A[0],B[0],.85),lerp(A[1],B[1],.85)],3,'var(--ink)',op)}).join('');
 const draw=()=>{const m=s.value;let o='',at=[],cap='';
  for(let k=0;k<6;k++)o+=l(C[k],C[(k+1)%6],3.5,'var(--ink)');
  if(m=='struct'){const T=calme?5:t%6,kA=T<2?1:T<2.5?1-(T-2)*2:T>5.5?(T-5.5)*2:0,kB=T<2?0:T<2.5?(T-2)*2:T<3.5?1:T<4?1-(T-3.5)*2:0,ci=T<3.5?0:T<4?(T-3.5)*2:T<5.5?1:1-(T-5.5)*2;
   o+=kek(0,kA)+kek(1,kB)+`<circle cx="${CX}" cy="${CY}" r="24" fill="none" stroke="var(--ink)" stroke-width="2.5" opacity="${ci.toFixed(2)}"/>`;
   for(let k=0;k<6;k++){const a=ang(k)+t*1.4;o+=`<circle cx="${(CX+31*Math.cos(a)).toFixed(1)}" cy="${(CY+31*Math.sin(a)).toFixed(1)}" r="3.2" fill="#2433a8" opacity="${ci.toFixed(2)}"/>`}
   for(let k=0;k<6;k++){o+=l(C[k],HP(k),2.5,'var(--soft)');at.push({e:'H',x:HP(k)[0],y:HP(k)[1]})}
   cap=T<2?'une formule de Kekulé…':T<3.5?'… ou l’autre ?':'en réalité : 6 électrons partagés par tout le cycle'}
  else{const a=doux(seg(p,0,.35)),b=doux(seg(p,.35,.8)),ci=m=='h2'?1-seg(p,.35,.75):1;
   o+=`<circle cx="${CX}" cy="${CY}" r="24" fill="none" stroke="var(--ink)" stroke-width="2.5" opacity="${ci.toFixed(2)}"/>`;
   for(let k=(m=='h2'?0:1);k<6;k++){const H=m=='h2'?HP(k,-.22*b):HP(k);o+=l(C[k],H,2.5,'var(--soft)');at.push({e:'H',x:H[0],y:H[1]})}
   if(m=='cl'){const H0=HP(0),c1=[lerp(300,H0[0]+16,a),lerp(26,H0[1]-24,a)],c2=[c1[0]+16,c1[1]];o+=l(C[0],H0,2.5,'var(--soft)');
    at.push({e:'H',x:lerp(H0[0],282,b),y:lerp(H0[1],168,b)},{e:'Cl',x:lerp(c1[0],H0[0],b),y:lerp(c1[1],H0[1],b)},{e:'Cl',x:lerp(c2[0],298,b),y:lerp(c2[1],168,b)});cap=p>=1?'C₆H₅Cl, le chlorobenzène, et HCl':''}
   if(m=='nit'){const H0=HP(0),N=[lerp(270,135,b)+0*a,lerp(lerp(-10,32,a),54,b)];o+=l(C[0],H0,2.5,'var(--soft)');
    at.push({e:'H',x:lerp(H0[0],301,b),y:lerp(H0[1],172,b)},{e:'O',x:lerp(lerp(300,300,a),290,b),y:lerp(lerp(-10,32,a),165,b)},{e:'H',x:lerp(lerp(312,312,a),279,b),y:lerp(lerp(-16,26,a),172,b)},{e:'O',x:N[0]-13,y:N[1]-12},{e:'O',x:N[0]+13,y:N[1]-12},{e:'N',x:N[0],y:N[1]});cap=p>=1?'C₆H₅NO₂, le nitrobenzène, et H₂O':''}
   if(m=='h2'){for(let j=0;j<3;j++){const y0=lerp(-20,40+j*60,a);[0,1].forEach(i=>{const k=2*j+i,T=HP(k,.22),x0=300+(i?6:-6);at.push({e:'H',x:lerp(x0,T[0],b),y:lerp(y0,T[1],b)});if(b>=.98)o+=l(C[k],T,2.5,'var(--soft)')})}cap=p>=1?'C₆H₁₂, le cyclohexane : le cycle a perdu ses électrons partagés':''}}
  at.push(...C.map(([x,y])=>({e:'C',x,y})));o+=dessine(at,1.1)+tx(170,240,cap,'middle','var(--ink)',11)+legende(m=='cl'?['C','H','Cl']:m=='nit'?['C','H','N','O']:['C','H'],12,16);
  q(el,'.sc').innerHTML=o};
 const up=()=>{const m=s.value;go.disabled=m=='struct';go.textContent=p>=1?'Recommencer':'Faire réagir';
  q(el,'.wbig').innerHTML=m=='struct'?'C<sub>6</sub>H<sub>6</sub> : un hexagone plan':EQ[m];
  q(el,'.wnote').textContent=m=='struct'?'On peut dessiner deux formules avec trois doubles liaisons, mais aucune n’est la bonne : les six liaisons C−C ont la même longueur. Les 6 électrons sont partagés par tout le cycle, ce qui le rend très stable.':m=='h2'?(p>=1?'Trois H₂ se sont ajoutés : c’est une addition. Le cycle a perdu sa stabilité particulière, c’est pourquoi il faut un catalyseur, de la chaleur et de la pression.':'Peut-on ajouter des H sur le cycle ? Oui, mais difficilement.'):p>=1?'Un groupe a pris la place d’un H : c’est une substitution. Le cercle est intact, le cycle et sa stabilité sont conservés. C’est la réaction préférée du benzène.':'Le réactif va-t-il s’ajouter au cycle ou remplacer un H ?'};
 const reset=()=>{stop();p=0;up();draw()};
 go.addEventListener('click',()=>{if(p>=1){reset();return}stop();go.disabled=true;stop=joue(el,3,x=>{p=x;draw()},()=>{up();draw()})});
 s.addEventListener('change',reset);reset();anime(el,dt=>{t+=dt;if(s.value=='struct')draw()})};

W.tests=el=>{const is=nid('s'),cl=[0,1,2].map(()=>nid('t')),R=hasard(31),GR=[...Array(26)].map(()=>({x:R()*20-10,y:130+R()*60,f:180+R()*24,d:R()}));let st=[null,null,null],stops=[()=>{},()=>{},()=>{}];
 const SB=[['Éthanol','CH<sub>3</sub>−CH<sub>2</sub>−<b>OH</b>','un alcool',0,0,0],['Éthanal','CH<sub>3</sub>−<b>CHO</b>','un aldéhyde',1,1,0],['Propanone','CH<sub>3</sub>−<b>CO</b>−CH<sub>3</sub>','une cétone',1,0,0],['Acide éthanoïque','CH<sub>3</sub>−<b>COOH</b>','un acide carboxylique',0,0,1]];
 const XS=[60,170,280],NM=['2,4-DNPH','Fehling','BBT'],DC=['#f3b320','#2f6fd0','#49b04a'],DU=[2.6,3.6,2],BASE='#dfeef8';
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${is}">Le flacon inconnu contient</label><select id="${is}">${SB.map((x,i)=>`<option value="${i}">${x[0]}</option>`).join('')}</select>
 <p class="wbig"></p>${btns(['t0','Ajouter la 2,4-DNPH'],['t1','Ajouter Fehling et chauffer'],['t2','Ajouter du BBT'])}<p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 340 255" role="img" aria-label="Trois tubes à essais : on ajoute un réactif dans chacun et on observe la couleur ou le précipité"><defs>${XS.map((x,i)=>`<clipPath id="${cl[i]}"><path d="M${x-13} 60V196A13 13 0 0 0 ${x+13} 196V60Z"/></clipPath>`).join('')}</defs><g class="sc"></g></svg></div>`;
 const s=q(el,'select');
 const tube=(i,p)=>{const x=XS[i],sb=SB[+s.value],pos=sb[3+i],cp=`clip-path="url(#${cl[i]})"`;let o='',col=BASE,lev=140,res='';
  if(p!=null){const d=seg(p,0,i==1?.25:i==2?.4:.3);lev=140-12*d;
   if(i==0)col=melc(BASE,DC[0],d);
   if(i==1){col=melc(BASE,DC[1],d);if(pos)col=melc(col,'#c2512a',seg(p,.45,.9))}
   if(i==2)col=melc(BASE,sb[5]?'#f2d02b':DC[2],d);
   if(d<1)o+=`<ellipse cx="${x}" cy="30" rx="8" ry="9" fill="#666"/><rect x="${x-2.5}" y="38" width="5" height="18" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.2"/>${[0,1].map(k=>{const f=(d*3+k/2)%1;return`<circle cx="${x}" cy="${lerp(58,lev,f).toFixed(1)}" r="2.6" fill="${DC[i]}"/>`}).join('')}`;
   if(i==1&&p>.25&&p<1)o+=`<path d="M${x-10} 236Q${x} ${(214-3*Math.sin(p*60)).toFixed(1)} ${x+10} 236Z" fill="#ff8a00"/>`;
   if(p>=1)res=[[pos?'précipité jaune':'rien'],[pos?'rouge brique':'reste bleu'],[sb[5]?'jaune : acide':'vert : neutre']][i][0]}
  o+=`<rect x="${x-14}" y="${lev.toFixed(1)}" width="28" height="${(214-lev).toFixed(1)}" fill="${col}" fill-opacity=".85" ${cp}/>`;
  if(p!=null&&i==0&&pos)o+=GR.map(g=>{const u=seg(p,.35+g.d*.25,.95);return u?`<circle cx="${(x+g.x).toFixed(1)}" cy="${lerp(g.y,g.f,doux(u)).toFixed(1)}" r="2.2" fill="#e07a00" opacity="${Math.min(1,u*3).toFixed(2)}" ${cp}/>`:''}).join('');
  if(p!=null&&i==1){if(pos)o+=`<rect x="${x-14}" y="${lerp(212,194,seg(p,.5,1)).toFixed(1)}" width="28" height="22" fill="#a63d1c" ${cp}/>`;if(p>.3&&p<1)o+=[0,1,2].map(k=>{const f=(p*5+k/3)%1;return`<circle cx="${x-6+k*6}" cy="${lerp(204,lev+4,f).toFixed(1)}" r="1.6" fill="none" stroke="#fff" stroke-width="1"/>`}).join('')}
  o+=`<path d="M${x-15} 56V196A15 15 0 0 0 ${x+15} 196V56" fill="none" stroke="var(--ink)" stroke-width="2"/>${tx(x,14,NM[i],'middle','var(--soft)',11)}${res?tx(x,250,res,'middle',i==2||pos?'var(--ink)':'var(--soft)',11):''}`;
  return o};
 const draw=()=>{q(el,'.sc').innerHTML=st.map((p,i)=>tube(i,p)).join('')};
 const up=()=>{const sb=SB[+s.value],fait=st.map(p=>p!=null&&p>=1);
  q(el,'.wbig').innerHTML=`${sb[1]}<br><span style="font-size:.72em">${fait.every(x=>x)?`c’est <b>${sb[2]}</b>`:'Fais les trois tests pour trouver sa famille.'}</span>`;
  const L=[];if(fait[0])L.push(sb[3]?'2,4-DNPH : précipité jaune, il y a un groupe C=O (aldéhyde ou cétone).':'2,4-DNPH : rien, ce n’est ni un aldéhyde ni une cétone.');
  if(fait[1])L.push(sb[4]?'Fehling : rouge brique, c’est un aldéhyde. Il a réduit les ions Cu²⁺ bleus en oxyde de cuivre rouge.':'Fehling : reste bleu, ce n’est pas un aldéhyde.');
  if(fait[2])L.push(sb[5]?'BBT : jaune, la solution est acide, il y a un groupe COOH.':'BBT : vert, la solution n’est pas acide.');
  q(el,'.wnote').textContent=L.join(' ')||'Choisis un test : le compte-gouttes verse le réactif dans le tube correspondant.'};
 [0,1,2].forEach(i=>q(el,'.t'+i).addEventListener('click',()=>{stops[i]();st[i]=0;up();stops[i]=joue(el,DU[i],x=>{st[i]=x;draw()},()=>{st[i]=1;up();draw()})}));
 s.addEventListener('change',()=>{stops.forEach(f=>f());st=[null,null,null];up();draw()});up();draw()};

ILL.classe=(()=>{const t=(x,y,s,c='var(--ink)',f=16)=>`<text x="${x}" y="${y}" font-size="${f}" font-weight="700" text-anchor="middle" fill="${c}">${s}</text>`,b=(x1,y1,x2,y2)=>`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="var(--ink)" stroke-width="2.2"/>`;
 const P=(cx,lab,nb,nom)=>{const v=[[-52,0],[52,0],[0,50]].slice(0,nb);return`<circle cx="${cx}" cy="100" r="21" fill="#ffe58a"/>${t(cx,50,'OH','#c8203a')}${b(cx,56,cx,82)}${t(cx,106,lab)}
  ${v.map(([dx,dy])=>(dy?b(cx,120,cx,134):b(cx+(dx<0?-36:20),100,cx+(dx<0?-20:36),100))+t(cx+dx,106+dy,'CH₃','#2433a8')).join('')}
  ${t(cx,192,nom,'var(--ink)',17)}<text x="${cx}" y="212" font-size="14" text-anchor="middle" fill="var(--soft)">${nb} carbone${nb>1?'s':''} voisin${nb>1?'s':''}</text>`};
 return`<svg viewBox="0 0 440 220" role="img" aria-label="Classe d’un alcool : on compte les carbones liés au carbone qui porte le groupe OH, un pour primaire, deux pour secondaire, trois pour tertiaire">${P(78,'CH₂',1,'primaire')}${P(220,'CH',2,'secondaire')}${P(362,'C',3,'tertiaire')}</svg>`})();

W.ester=el=>{const ia=nid('a'),ib=nid('b'),R_=nid('r');let stop=()=>{},p=0;
 const AC=[['acide méthanoïque','H−CO','méthanoate'],['acide éthanoïque','CH₃−CO','éthanoate'],['acide propanoïque','CH₃−CH₂−CO','propanoate']],AL=[['méthanol','−O−CH₃','méthyle'],['éthanol','−O−CH₂−CH₃','éthyle'],['propan-1-ol','−O−CH₂−CH₂−CH₃','propyle']];
 el.innerHTML=`<div class="wg"><div class="wctl"><div class="wctl row2"><div><label for="${ia}">Acide</label><select id="${ia}">${AC.map((a,i)=>`<option value="${i}"${i==1?' selected':''}>${a[0]}</option>`).join('')}</select></div>
 <div><label for="${ib}">Alcool</label><select id="${ib}">${AL.map((a,i)=>`<option value="${i}"${i==1?' selected':''}>${a[0]}</option>`).join('')}</select></div></div>
 ${btns(['go','Chauffer avec un peu d’acide sulfurique'])}<p class="wbig"></p><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 340 240" role="img" aria-label="L’acide perd OH, l’alcool perd H : ils forment de l’eau, et le reste s’assemble en ester"><g class="sc"></g></svg></div>`;
 const sa=q(el,'#'+ia),sb=q(el,'#'+ib),go=q(el,'.go');
 const nom=()=>{const a=AC[+sa.value],b=AL[+sb.value];return`${a[2]} ${/^[aeiouyé]/.test(b[2])?'d’':'de '}${b[2]}`};
 const draw=()=>{const a=AC[+sa.value],b=AL[+sb.value],A=doux(seg(p,0,.3)),W_=doux(seg(p,.3,.6)),W2=doux(seg(p,.4,.7)),J=doux(seg(p,.65,1)),F=seg(p,.7,.9);
  const xr=lerp(lerp(108,120,A),160,J),xo=lerp(lerp(196,184,A),160,J),y=86;let o='';
  const T=(x,yy,s,an,c,op=1)=>`<text x="${x.toFixed(1)}" y="${yy.toFixed(1)}" font-size="15" font-weight="700" text-anchor="${an}" fill="${c}" opacity="${op.toFixed(2)}">${s}</text>`;
  o+=T(xr,y,a[1],'end','var(--ink)')+T(xo,y,b[1],'start','var(--ink)');
  o+=T(lerp(lerp(108,120,A),136,W_),lerp(y,170,W_),W_>0?'OH':'−OH','start','#c8203a',1-F)+T(lerp(lerp(196,184,A),136,W2),lerp(y,170,W2),'H','end','#c8203a',1-F)+T(150,170,'H₂O','middle','#c8203a',F);
  o+=(p<.65?tx(70,40,'acide','middle','var(--soft)',11,400)+tx(250,40,'alcool','middle','var(--soft)',11,400):'')+(p>=1?tx(160,40,'ester','middle','var(--vert)',12)+tx(150,192,'eau','middle','var(--soft)',11,400)+tx(160,124,nom(),'middle','var(--vert)',14):'');
  o+=`<rect x="40" y="212" width="260" height="12" rx="6" fill="none" stroke="var(--line)" stroke-width="1.5"/><rect x="40" y="212" width="${(260*.67*J).toFixed(1)}" height="12" rx="6" fill="var(--vert)"/>${tx(170,206,J>0?'acide transformé : '+Math.round(67*J)+' %':'avancement','middle','var(--soft)',10,400)}`;
  q(el,'.sc').innerHTML=o};
 const up=()=>{const a=AC[+sa.value],b=AL[+sb.value];q(el,'.wbig').innerHTML=p>=1?`<b>${nom()}</b><br><span style="font-size:.72em">${(a[1]+b[1]).replace('CO−O','COO')}</span>`:`${a[0]} + ${b[0]} ⇌ ?`;
  q(el,'.wnote').textContent=p>=1?'L’acide a perdu son OH, l’alcool son H : ensemble, ils forment une molécule d’eau, et les deux restes s’assemblent en ester. La réaction est lente et limitée : avec un alcool primaire, elle s’arrête vers 67 %, car l’ester et l’eau réagissent en sens inverse (hydrolyse).':'Repère en rouge les atomes qui vont partir. Le nom de l’ester se construit avec l’acide (…oate) puis l’alcool (…yle).';go.textContent=p>=1?'Recommencer':'Chauffer avec un peu d’acide sulfurique'};
 const reset=()=>{stop();p=0;go.disabled=false;up();draw()};
 go.addEventListener('click',()=>{if(p>=1){reset();return}stop();go.disabled=true;stop=joue(el,3.4,x=>{p=x;draw()},()=>{go.disabled=false;up()})});
 [sa,sb].forEach(x=>x.addEventListener('change',reset));reset()};

W.clou=el=>{const im=nid('m'),is=nid('s'),zc=nid('z'),R=hasard(41),DP=[...Array(44)].map(()=>({s:R()<.5?-1:1,y:R(),r:1.6+R()*2.2,l:5+R()*9,a:(R()-.5)*1.3})),BG=[...Array(5)].map(()=>({x:264+R()*50,y:72+R()*96,ph:R()*6}));let stop=()=>{},p=0;
 const MT=[['Fe','Un clou en fer'],['Zn','Une lame de zinc'],['Cu','Un fil de cuivre']],SO=[['Cu','Sulfate de cuivre (ions Cu²⁺)'],['Ag','Nitrate d’argent (ions Ag⁺)'],['Zn','Sulfate de zinc (ions Zn²⁺)'],['Fe','Sulfate de fer II (ions Fe²⁺)']];
 const RD={Zn:3,Fe:2,Cu:1,Ag:0},CH={Fe:2,Zn:2,Cu:2,Ag:1},ION={Fe:'Fe²⁺',Zn:'Zn²⁺',Cu:'Cu²⁺',Ag:'Ag⁺'},IH={Fe:'Fe<sup>2+</sup>',Zn:'Zn<sup>2+</sup>',Cu:'Cu<sup>2+</sup>',Ag:'Ag<sup>+</sup>'},IC={Fe:'#7fbf5e',Zn:'#c3ccd5',Cu:'#2f7fd8',Ag:'#c3ccd5'},MC={Fe:'#8d949c',Zn:'#a9b6c4',Cu:'#c46a2c'},DEP={Cu:'#a5441b',Ag:'#b9c0c7',Fe:'#4d5156',Zn:'#a9b6c4'},SOL={Cu:['#2f7fd8','bleue'],Fe:['#9fcf86','vert pâle']},NOMI={Fe:'fer',Zn:'zinc',Cu:'cuivre',Ag:'argent'},HW={Fe:5,Zn:10,Cu:4};
 const DUR=10,T=1.15,ORD=[3,4,2,5,1,6,0,7];
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${im}">Le métal</label><select id="${im}">${MT.map((m,i)=>`<option value="${i}">${m[1]}</option>`).join('')}</select>
 <label for="${is}">La solution</label><select id="${is}">${SO.map((x,i)=>`<option value="${i}">${x[1]}</option>`).join('')}</select>
 ${btns(['go','Plonger le métal'])}<p class="wbig" style="font-size:clamp(17px,2vw,21px)"></p><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 340 250" role="img" aria-label="Un métal plongé dans une solution d’ions métalliques : dépôt, changement de couleur et, à la loupe, les électrons qui passent du métal aux ions"><defs><clipPath id="${zc}"><circle cx="262" cy="118" r="70"/></clipPath></defs><g class="sc"></g></svg></div>`;
 const sm=q(el,'#'+im),ss=q(el,'#'+is),go=q(el,'.go');
 const rond=(x,y,c,r=7,o=1)=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${c}" stroke="#333" stroke-width="1"${o<1?` opacity="${Math.max(0,o).toFixed(2)}"`:''}/>`;
 const draw=()=>{const M=MT[+sm.value][0],N=SO[+ss.value][0],ok=RD[M]>RD[N],tau=p*DUR,dip=doux(seg(tau,0,.8)),Rx=ok?1-(1-seg(tau,.8,DUR))**2:0,yt=lerp(-14,70,dip),hw=HW[M];
  let o=`<rect x="20" y="112" width="120" height="114" fill="#e9f2f8" fill-opacity=".5"/>`;
  if(SOL[N])o+=`<rect x="20" y="112" width="120" height="114" fill="${SOL[N][0]}" fill-opacity="${(.6*(1-.85*Rx)).toFixed(2)}"/>`;
  if(ok&&SOL[M])o+=`<rect x="20" y="112" width="120" height="114" fill="${SOL[M][0]}" fill-opacity="${(.45*Rx).toFixed(2)}"/>`;
  if(M=='Fe')o+=`<rect x="75" y="${yt.toFixed(1)}" width="10" height="120" fill="${MC.Fe}" stroke="#555"/><rect x="67" y="${(yt-6).toFixed(1)}" width="26" height="7" rx="2" fill="${MC.Fe}" stroke="#555"/><path d="M75 ${(yt+120).toFixed(1)}L80 ${(yt+132).toFixed(1)}L85 ${(yt+120).toFixed(1)}Z" fill="${MC.Fe}" stroke="#555"/>`;
  else o+=`<rect x="${80-hw}" y="${yt.toFixed(1)}" width="${2*hw}" height="126" fill="${MC[M]}" stroke="#555"/>`;
  DP.slice(0,Math.round(44*Rx)).forEach(d=>{const y=yt+50+d.y*70,x=80+d.s*hw;o+=N=='Ag'?`<path d="M${x} ${y.toFixed(1)}l${(d.s*d.l*Math.cos(d.a)).toFixed(1)} ${(d.l*Math.sin(d.a)).toFixed(1)}m${(-d.s*d.l*.4).toFixed(1)} 0l${(d.s*4).toFixed(1)} -4" stroke="#8f98a1" stroke-width="2" fill="none"/>`:rond(x+d.s*d.r*.5,y,DEP[N],d.r.toFixed(1))});
  o+=`<path d="M18 92V228H142V92" fill="none" stroke="var(--ink)" stroke-width="2.5"/>`;
  const zo=p>0?seg(tau,.3,.8):.35,mx=80+hw+9;
  o+=`<circle cx="${mx}" cy="150" r="10" fill="none" stroke="var(--soft)" stroke-dasharray="3 3"/><path d="M${mx} 140L206.8 71.7M${mx} 160L206.8 164.3" stroke="var(--soft)" stroke-dasharray="3 3"/>`;
  let z=`<rect x="186" y="40" width="36" height="160" fill="${MC[M]}" fill-opacity=".3"/>`;
  const done=ok?Math.min(8,Math.floor(Math.max(0,tau-.8)/T)):0,u=((Math.max(0,tau-.8))/T)%1,cur=ok&&p>0&&done<8&&tau>.8?ORD[done]:-1,g=pgcd(CH[M],CH[N]),ni=CH[M]/CH[N],gone=new Set(ORD.slice(0,done)),flo=c=>[292+(c%3)*13+3*Math.sin(tau*2+c),62+c*13+3*Math.cos(tau*2.3+c)];
  for(let j=0;j<9;j++){const y=54+j*16;z+=rond(200,y,MC[M]);if(!gone.has(j)&&!(j==cur&&u>=.65))z+=rond(216,y,MC[M])}
  const off=i=>ni==2?(i?8:-8):0;
  for(let c=0;c<done;c++){const y=54+ORD[c]*16;for(let i=0;i<ni;i++)z+=rond(231,y+off(i),DEP[N],ni==2?6:7);const[fx,fy]=flo(c);z+=rond(fx,fy,IC[M],7,.9)}
  BG.slice(0,ok?Math.round(5*(1-.6*Rx)):5).forEach(b=>z+=rond(b.x+4*Math.sin(tau*1.7+b.ph),b.y+4*Math.cos(tau*1.3+b.ph),IC[N]));
  if(cur>=0){const y=54+cur*16,a=doux(seg(u,0,.35)),e=doux(seg(u,.35,.65)),d=doux(seg(u,.65,.8)),f=doux(seg(u,.65,1));
   for(let i=0;i<ni;i++){const x=lerp(330,246,a),yy=lerp(y-25+40*i,y+off(i),a);z+=u<.65?rond(x,yy,IC[N]):rond(lerp(246,231,d),y+off(i),DEP[N],ni==2?6:7)}
   if(u>=.35&&u<.68)for(let k=0;k<CH[M];k++){const i=Math.floor(k/CH[N]),ex=lerp(216,246,e),ey=lerp(y+(k%2?4:-4),y+off(i)+(CH[N]>1?(k%2?4:-4):0),e);z+=`<circle cx="${ex.toFixed(1)}" cy="${ey.toFixed(1)}" r="3.5" fill="#ffd23a" stroke="#8a5a00" stroke-width="1"/>`}
   if(u>=.65){const[fx,fy]=flo(done);z+=rond(lerp(216,fx,f),lerp(y,fy,f),IC[M],7,.9)}}
  if(!ok&&p>0&&tau>.8){const c=Math.floor((tau-.8)/T),y=54+ORD[c%8]*16,v=1-Math.abs(1-2*u);z+=rond(lerp(330,240,doux(v)),lerp(y-20,y,doux(v)),IC[N])}
  o+=`<g clip-path="url(#${zc})" opacity="${zo.toFixed(2)}">${z}</g><circle cx="262" cy="118" r="70" fill="none" stroke="var(--ink)" stroke-width="2"/>${tx(262,38,'à la loupe (vue imaginée)','middle','var(--soft)',10,400)}`;
  if(p==0)o+=tx(262,122,'Plonge le métal…','middle','var(--ink)',12);
  const lg=[[IC[N],ION[N]],[DEP[N],NOMI[N]],[IC[M],ION[M]],['#ffd23a','e⁻']].filter((x,i,a)=>a.findIndex(y=>y[1]==x[1])==i);o+=lg.map(([c,t_],i)=>rond(200+i*38,210,c,5)+tx(207+i*38,214,t_,'start','var(--ink)',9,400)).join('');
  q(el,'.sc').innerHTML=o};
 const up=()=>{const M=MT[+sm.value][0],N=SO[+ss.value][0],ok=RD[M]>RD[N],m=CH[M],n=CH[N],g=pgcd(m,n),a=n/g,b=m/g;
  go.textContent=p>=1?'Recommencer':'Plonger le métal';
  if(p<1){q(el,'.wbig').textContent=p>0?'Observe le métal et la couleur…':'Que va-t-il se passer ? Fais ta prédiction.';q(el,'.wnote').textContent=p>0?'':'Indice : plus un métal est réducteur, plus il cède facilement ses électrons. Du plus au moins réducteur : zinc, fer, cuivre, argent.';return}
  if(!ok){q(el,'.wbig').innerHTML='<b>Rien ne se passe.</b>';q(el,'.wnote').textContent=M==N?'C’est le même couple : il n’y a rien à échanger.':`Les ions ${ION[N]} ne prennent pas les électrons du ${NOMI[M]} : le ${NOMI[M]} est un réducteur plus faible que le ${NOMI[N]}. Essaie l’inverse : du ${NOMI[N]} dans une solution d’ions ${ION[M]}.`;return}
  const dep={Cu:'un dépôt rouge de cuivre recouvre le métal',Ag:'des aiguilles d’argent brillant poussent sur le métal',Fe:'un dépôt gris foncé de fer recouvre le zinc'}[N],sol=SOL[N]&&SOL[M]?`la solution passe de ${SOL[N][1]=='bleue'?'bleue':'vert pâle'} à ${SOL[M][1]=='bleue'?'bleue':'vert pâle'}`:SOL[N]?`la solution ${SOL[N][1]} se décolore`:SOL[M]?`la solution devient ${SOL[M][1]=='bleue'?'bleue':'vert pâle'}`:'la solution reste incolore';
  q(el,'.wbig').innerHTML=`${co(a)}${M} + ${co(b)}${IH[N]} → ${co(a)}${IH[M]} + ${co(b)}${N}`;
  q(el,'.wnote').innerHTML=`On voit que ${dep} et que ${sol}. À la loupe : chaque atome de ${NOMI[M]} cède ${m} électrons et part en solution. Il est <b>oxydé</b> : ${M} → ${IH[M]} + ${m} e⁻. Les ions ${IH[N]} captent ces électrons et se déposent. Ils sont <b>réduits</b> : ${IH[N]} + ${co(n)}e⁻ → ${N}.`};
 const reset=()=>{stop();p=0;go.disabled=false;up();draw()};
 go.addEventListener('click',()=>{if(p>=1){reset();return}stop();go.disabled=true;p=1e-6;up();stop=joue(el,DUR,x=>{p=x;draw()},()=>{p=1;go.disabled=false;up();draw()})});
 [sm,ss].forEach(x=>x.addEventListener('change',reset));reset()};

W.demi=el=>{const is=nid('s');let stop=()=>{},a=1,b=1,p=0;
 const RE=[['Al','Cu'],['Cu','Ag'],['Zn','Cu'],['Fe','Ag'],['Al','Ag']],CH={Al:3,Zn:2,Fe:2,Cu:2,Ag:1},IH=X=>`${X}<sup>${CH[X]>1?CH[X]:''}+</sup>`,UI={Cu:'Cu²⁺',Ag:'Ag⁺'},NM={Al:'aluminium',Zn:'zinc',Fe:'fer',Cu:'cuivre'};
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${is}">Réaction</label><select id="${is}">${RE.map(([m,n],i)=>`<option value="${i}">${NM[m][0].toUpperCase()+NM[m].slice(1)} + ions ${UI[n]}</option>`).join('')}</select>
 <div class="demi"></div><p class="wbig" style="font-size:clamp(17px,2vw,21px)"></p><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 340 170" role="img" aria-label="Les électrons cédés par le métal doivent tous être captés par les ions"><g class="sc"></g></svg></div>`;
 const s=q(el,'select'),dm=q(el,'.demi');
 const cf=k=>`<span class="cf"><button type="button" data-k="${k}" data-d="-1" aria-label="Diminuer">−</button><b class="v${k}">1</b><button type="button" data-k="${k}" data-d="1" aria-label="Augmenter">+</button></span>`;
 const draw=()=>{const[M,N]=RE[+s.value],A=a*CH[M],B=b*CH[N],xs=(n,i)=>170+(i-(n-1)/2)*24,P=doux(p);let o='';
  o+=tx(170,20,`électrons cédés par ${M} : ${A}`,'middle','var(--ink)',12)+tx(170,164,`électrons captés par ${N}${CH[N]>1?'²⁺':'⁺'} : ${B}`,'middle','var(--ink)',12);
  for(let j=0;j<B;j++)o+=`<circle cx="${xs(B,j)}" cy="122" r="8" fill="none" stroke="${j>=A?'var(--red)':'var(--soft)'}" stroke-width="1.5" stroke-dasharray="3 2"/>`;
  for(let i=0;i<A;i++){const eq=A==B,x=eq?lerp(xs(A,i),xs(B,i),P):xs(A,i),y=eq?lerp(46,122,P)-14*Math.sin(Math.PI*P):46;o+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="7" fill="#ffd23a" stroke="${!eq&&i>=B?'var(--red)':'#8a5a00'}" stroke-width="${!eq&&i>=B?2.5:1}"/>`}
  if(A==B&&P>=1)o+=tx(170,88,'✓ tous captés','middle','var(--vert)',13);
  q(el,'.sc').innerHTML=o};
 const up=()=>{const[M,N]=RE[+s.value],m=CH[M],n=CH[N],A=a*m,B=b*n,g=pgcd(a,b);q(el,'.va').textContent=a;q(el,'.vb').textContent=b;
  q(el,'.wbig').innerHTML=A==B?`${co(a)}${M} + ${co(b)}${IH(N)} → ${co(a)}${IH(M)} + ${co(b)}${N}`:`${A} cédés, ${B} captés ✗`;
  q(el,'.wnote').textContent=A==B?(g>1?`Ça marche, mais tout est divisible par ${g} : garde les plus petits nombres.`:'Autant d’électrons cédés que captés : on additionne les deux demi-équations, les électrons s’annulent et disparaissent du bilan.'):A>B?`${A-B} électron${A-B>1?'s':''} cédé${A-B>1?'s':''} sans preneur (en rouge) : il faut plus d’ions ${UI[N]}. Un électron ne reste jamais seul dans la solution.`:`Il manque ${B-A} électron${B-A>1?'s':''} pour les ions (places rouges) : il faut plus d’atomes ${M}.`};
 const build=()=>{stop();a=1;b=1;p=0;const[M,N]=RE[+s.value];dm.innerHTML=`<div class="eqn">${cf('a')}<span>× ( ${M} → ${IH(M)} + ${CH[M]} e⁻ )</span></div><div class="eqn">${cf('b')}<span>× ( ${IH(N)} + ${CH[N]} e⁻ → ${N} )</span></div>`;up();draw()};
 const lance=()=>{stop();p=0;const[M,N]=RE[+s.value];if(a*CH[M]==b*CH[N])stop=joue(el,1.2,x=>{p=x;draw()});else draw()};
 dm.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;const k=t.dataset.k,v=Math.max(1,Math.min(4,(k=='a'?a:b)+ +t.dataset.d));if(k=='a')a=v;else b=v;up();lance()});
 s.addEventListener('change',build);build()};

W.rouille=el=>{let stop=()=>{},J=0;const R=hasard(17),XS=[45,125,205,285],K=[0,.05,.6,1],cl=XS.map(()=>nid('r')),SP=XS.map(()=>[...Array(36)].map(()=>({y:R(),s:R()<.5?-1:1,r:1.5+R()*2.6})));
 const NM=[['air sec','rien'],['eau sans air','presque rien'],['eau + air','rouille'],['eau salée + air','beaucoup de rouille']];
 el.innerHTML=`<div class="wg"><div class="wctl">${btns(['go','Laisser passer 10 jours'])}<p class="wbig"></p><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 340 262" role="img" aria-label="Quatre clous en fer dans quatre tubes différents : la rouille n’apparaît qu’avec de l’eau et de l’air"><defs>${XS.map((x,i)=>`<clipPath id="${cl[i]}"><path d="M${x-18} 30V200A18 18 0 0 0 ${x+18} 200V30Z"/></clipPath>`).join('')}</defs><g class="sc"></g></svg></div>`;
 const go=q(el,'.go');
 const draw=()=>{let o='';XS.forEach((x,i)=>{const r=K[i]*J/10,c=`clip-path="url(#${cl[i]})"`,top=[0,82,96,96][i];
   if(i==0)o+=`<rect x="${x-18}" y="34" width="36" height="14" fill="#f3f0e6" stroke="#bbb"/>${[...Array(10)].map((_,k)=>`<circle cx="${x-13+(k%5)*6.5}" cy="${210+Math.floor(k/5)*6}" r="3" fill="#fff" stroke="#aaa"/>`).join('')}`;
   else o+=`<rect x="${x-20}" y="${top}" width="40" height="${222-top}" fill="${EAU}" fill-opacity=".5" ${c}/>`+(r>0?`<rect x="${x-20}" y="${top}" width="40" height="${222-top}" fill="#b5501c" fill-opacity="${(.22*r).toFixed(2)}" ${c}/>`:'');
   if(i==1)o+=`<rect x="${x-18}" y="74" width="36" height="8" fill="#f2c230"/><rect x="${x-16}" y="24" width="32" height="12" rx="2" fill="#5b4636"/>`;
   if(i==3)o+=[...Array(12)].map((_,k)=>`<circle cx="${x-12+(k*7)%25}" cy="${110+(k*29)%95}" r="1.4" fill="var(--ink)" fill-opacity=".4"/>`).join('');
   o+=`<rect x="${x-3}" y="52" width="6" height="150" fill="#8d949c" stroke="#555" stroke-width=".8"/><rect x="${x-9}" y="46" width="18" height="6" rx="1.5" fill="#8d949c" stroke="#555" stroke-width=".8"/><path d="M${x-3} 202L${x} 212L${x+3} 202Z" fill="#8d949c" stroke="#555" stroke-width=".8"/>`;
   if(r>0){const y0=i==1?84:100;o+=`<rect x="${x-3}" y="${y0}" width="6" height="${202-y0}" fill="#b5501c" fill-opacity="${(.45*r).toFixed(2)}"/>`+SP[i].slice(0,Math.round(36*r)).map(d=>`<circle cx="${(x+d.s*3.2).toFixed(1)}" cy="${(y0+d.y*(200-y0)).toFixed(1)}" r="${d.r.toFixed(1)}" fill="#a4441a"/>`).join('')}
   o+=`<path d="M${x-20} 30V200A20 20 0 0 0 ${x+20} 200V30" fill="none" stroke="var(--ink)" stroke-width="2"/>${tx(x,240,NM[i][0],'middle','var(--ink)',10)}${J>=10?tx(x,255,NM[i][1],'middle',i>1?'#a4441a':'var(--soft)',10,i>1?700:400):''}`});
  q(el,'.sc').innerHTML=o;q(el,'.wbig').innerHTML=`Jour <b>${Math.round(J)}</b>`;
  q(el,'.wnote').textContent=J>=10?'La rouille n’apparaît que s’il y a à la fois de l’eau et du dioxygène de l’air. Le sel l’accélère beaucoup. Le fer perd des électrons, il est oxydé : Fe → Fe²⁺ + 2 e⁻. Le dioxygène les capte. C’est une oxydoréduction lente.':J>0?'Le temps passe…':'Quatre clous neufs. Le tube 1 contient un produit qui absorbe l’humidité, le tube 2 de l’eau bouillie (sans air) sous une couche d’huile. Prédis : où le fer va-t-il rouiller ?'};
 go.addEventListener('click',()=>{if(J>=10){stop();J=0;go.textContent='Laisser passer 10 jours';draw();return}stop();go.disabled=true;stop=joue(el,6,x=>{J=10*x;draw()},()=>{J=10;go.disabled=false;go.textContent='Recommencer';draw()})});draw()};

const par=v=>v<0?`(${sg(v)})`:nfr(v);
const vec=n=>`<span class="v">${n}</span>`;
/* tableau de variation. T : {x:[..], s:[signes], z:[0 | || | ''], f:[[début,niveau,fin,niveau]], sl, fl}. o.n : 0 rien, 1 signes, 2 tout */
const tabvar=(T,o={})=>{const Wd=o.W||300,c0=50,n=T.x.length,cx=i=>c0+22+(Wd-c0-44)*i/(n-1),hs=T.s?28:0,yr=28+hs,H=yr+58,show=o.n??2;
 let g=`<rect x="1" y="1" width="${Wd-2}" height="${H-2}" rx="3" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.2"/><path d="M${c0} 1V${H-1}M1 28H${Wd-1}${T.s?`M1 ${yr}H${Wd-1}`:''}" stroke="var(--ink)" stroke-width="1.2"/>`;
 g+=tx(c0/2,19,'x','middle','var(--ink)',13,700);T.x.forEach((l,i)=>g+=tx(cx(i),19,l,'middle','var(--ink)',12,700));
 const bar=(i,y1,y2)=>`<path d="M${cx(i)-2} ${y1}V${y2}M${cx(i)+2} ${y1}V${y2}" stroke="var(--ink)" stroke-width="1.2"/>`;
 const Z=T.z||[];
 if(T.s){g+=tx(c0/2,47,T.sl||'f′(x)','middle','var(--ink)',12,700);
  if(show>=1){T.s.forEach((s,i)=>g+=tx((cx(i)+cx(i+1))/2,49,s,'middle',s=='+'?'var(--vert)':'#c8203a',16,700));Z.forEach((z,j)=>g+=z=='||'?bar(j+1,28,yr):z?tx(cx(j+1),47,z,'middle','var(--ink)',12,700):'')}}
 g+=tx(c0/2,yr+34,T.fl||'f(x)','middle','var(--ink)',12,700);
 if(show>=2){const LY=l=>l?yr+19:yr+50,AY=l=>l?yr+15:yr+44,lab=(x,l,s,a='middle')=>tx(x,LY(l),s,a,'var(--ink)',12,700);
  T.f.forEach((sg_,i)=>{const[a,la,b,lb]=sg_,bl=Z[i-1]=='||',br=Z[i]=='||';
   if(i==0)g+=lab(cx(0),la,a);else if(bl)g+=lab(cx(i)+6,la,a,'start')+bar(i,yr,H-1);
   if(i==T.f.length-1)g+=lab(cx(i+1),lb,b);else if(br)g+=lab(cx(i+1)-6,lb,b,'end');else g+=lab(cx(i+1),lb,b);
   g+=fleche(cx(i)+(bl?26:13),AY(la),cx(i+1)-(br?26:13),AY(lb),'var(--ink)',1.5)})}
 return{svg:g,H,W:Wd}};
const trace=(path,p)=>{const L=path.getTotalLength?path.getTotalLength():0;if(!L)return;path.style.strokeDasharray=L;path.style.strokeDashoffset=L*(1-p)};

W.refs=el=>{const is=nid('f'),R=rep(-4,4,-4,4,{H:250});let stop=()=>{};
 const F={aff:['x ↦ 2x − 1 (affine)',x=>2*x-1,'D = ℝ','ni paire ni impaire',{x:['−∞','+∞'],f:[['−∞',0,'+∞',1]]},'Une fonction affine x ↦ ax + b est croissante si a > 0, décroissante si a < 0 : a est la pente de la droite. Ici a = 2 : un pas vers la droite fait monter de 2. b = −1 est l’ordonnée à l’origine.'],
  aff2:['x ↦ −x + 2 (affine)',x=>-x+2,'D = ℝ','ni paire ni impaire',{x:['−∞','+∞'],f:[['+∞',1,'−∞',0]]},'a = −1 < 0 : la droite descend. b = 2 : elle coupe l’axe vertical en 2. Une fonction affine garde le même sens de variation sur tout ℝ.'],
  car:['x ↦ x² (carré)',x=>x*x,'D = ℝ','paire : (−x)² = x²',{x:['−∞','0','+∞'],z:[''],f:[['+∞',1,'0',0],['0',0,'+∞',1]]},'La parabole descend jusqu’en 0, puis remonte. Un carré n’est jamais négatif : le minimum vaut 0, atteint en x = 0.'],
  inv:['x ↦ 1/x (inverse)',x=>1/x,'D = ℝ* = ]−∞ ; 0[ ∪ ]0 ; +∞[','impaire : 1/(−x) = −1/x',{x:['−∞','0','+∞'],z:['||'],f:[['0',1,'−∞',0],['+∞',1,'0',0]]},'Deux branches d’hyperbole, chacune décroissante. Mais f n’est pas décroissante sur ℝ* tout entier : −1 < 1 et pourtant 1/(−1) < 1/1. La double barre marque la valeur interdite 0.'],
  rac:['x ↦ √x (racine carrée)',x=>x<0?NaN:Math.sqrt(x),'D = [0 ; +∞[','ni paire ni impaire (D n’est pas symétrique)',{x:['0','+∞'],f:[['0',0,'+∞',1]]},'Elle n’existe que pour x ≥ 0 et monte de plus en plus lentement : √100 ne vaut que 10. C’est une demi-parabole couchée.'],
  abs:['x ↦ |x| (valeur absolue)',x=>Math.abs(x),'D = ℝ','paire : |−x| = |x|',{x:['−∞','0','+∞'],z:[''],f:[['+∞',1,'0',0],['0',0,'+∞',1]]},'Un V : sur ]−∞ ; 0], |x| = −x, et sur [0 ; +∞[, |x| = x. Deux demi-droites qui se rejoignent en (0 ; 0).'],
  cub:['x ↦ x³ (cube)',x=>x**3,'D = ℝ','impaire : (−x)³ = −x³',{x:['−∞','+∞'],f:[['−∞',0,'+∞',1]]},'Toujours croissante, avec un passage presque à plat en 0. La courbe est symétrique par rapport à l’origine.']};
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${is}">Fonction de référence</label><select id="${is}">${Object.keys(F).map(k=>`<option value="${k}">${F[k][0]}</option>`).join('')}</select>
 <p class="wbig" style="font-size:clamp(16px,1.9vw,19px)"></p><svg class="tv" viewBox="0 0 300 86" role="img" aria-label="Tableau de variation de la fonction"></svg><p class="wnote"></p></div>
 <svg class="wsvg graph" viewBox="0 0 ${R.W} ${R.H}" role="img" aria-label="Courbe de la fonction choisie">${R.g}<g ${R.clip}><path class="cb" fill="none" stroke="#2433a8" stroke-width="3" stroke-linecap="round"/></g><circle class="pt" r="5.5" fill="#c8203a" stroke="var(--paper)" stroke-width="2"/></svg></div>`;
 const s=q(el,'select'),cb=q(el,'.cb'),pt=q(el,'.pt');
 const up=()=>{stop();const[,f,D,pa,T,no]=F[s.value],t=tabvar(T),tv=q(el,'.tv');tv.setAttribute('viewBox',`0 0 ${t.W} ${t.H}`);tv.innerHTML=t.svg;
  cb.setAttribute('d',R.courbe(f,400));q(el,'.wbig').innerHTML=`${D}<br>${pa}`;q(el,'.wnote').textContent=no;
  const x0=s.value=='rac'?0:-4;
  stop=joue(el,2,p=>{trace(cb,p);const x=lerp(x0,4,p),y=f(x);const ok=isFinite(y)&&Math.abs(y)<4.3;pt.style.display=ok?'':'none';if(ok){pt.setAttribute('cx',R.X(x));pt.setAttribute('cy',R.Y(y))}},()=>{cb.style.strokeDasharray='';pt.style.display='none'})};
 s.addEventListener('change',up);up()};

const eqtxt=(a,b,c)=>{let s='';const t=(k,v)=>{if(!k)return;const m=Math.abs(k);s+=s?(k<0?' − ':' + '):(k<0?'−':'');s+=(v&&m==1?'':nfr(m))+v};t(a,'x');t(b,'y');t(c,'');return(s||'0')+' = 0'};
W.eqdroite=el=>{const N=['a','b','c'],I=N.map(nid),R=rep(-6,6,-6,6,{W:300,H:280}),V=[2,-3,6];
 el.innerHTML=`<div class="wg"><div class="wctl">${N.map((n,i)=>`<label for="${I[i]}">${n} : <b class="v${n}"></b></label><input type="range" id="${I[i]}" min="-6" max="6" step="1" value="${V[i]}">`).join('')}
 <p class="wbig" style="font-size:clamp(17px,2vw,21px)"></p><p class="wnote"></p></div>
 <svg class="wsvg graph" viewBox="0 0 ${R.W} ${R.H}" role="img" aria-label="La droite d’équation ax + by + c = 0 et un vecteur directeur">${R.g}<g ${R.clip}><path class="dr" stroke="#2433a8" stroke-width="3"/></g><g class="vu"></g></svg></div>`;
 const r=N.map(n=>q(el,'#'+I[N.indexOf(n)]));
 const up=()=>{const[a,b,c]=r.map(x=>+x.value);N.forEach((n,i)=>q(el,'.v'+n).textContent=sg([a,b,c][i]));
  const dr=q(el,'.dr'),vu=q(el,'.vu');
  if(!a&&!b){dr.setAttribute('d','');vu.innerHTML='';q(el,'.wbig').innerHTML=eqtxt(a,b,c)+' : <b>pas une droite</b>';q(el,'.wnote').textContent='Si a = b = 0, l’équation devient c = 0 : elle est vraie partout ou nulle part. Pour une droite, a et b ne doivent pas être nuls tous les deux.';return}
  const P0=b?[0,-c/b]:[-c/a,0];
  dr.setAttribute('d',b?`M${R.X(-7)} ${R.Y((-a*-7-c)/b)}L${R.X(7)} ${R.Y((-a*7-c)/b)}`:`M${R.X(-c/a)} ${R.Y(-7)}V${R.Y(7)}`);
  const k=Math.hypot(a,b)>5?.6:1,E=[P0[0]-b*k,P0[1]+a*k],ins=v=>Math.abs(v[0])<=6&&Math.abs(v[1])<=6;
  vu.innerHTML=ins(P0)&&ins(E)?fleche(R.X(P0[0]),R.Y(P0[1]),R.X(E[0]),R.Y(E[1]),'#c8203a',3)+`<circle cx="${R.X(P0[0])}" cy="${R.Y(P0[1])}" r="4.5" fill="var(--ink)"/>`+tx(R.X(E[0])+8,R.Y(E[1])-6,'u','start','#c8203a',14):'';
  let red;if(b){const fr=(n,d)=>{if(d<0){n=-n;d=-d}const g=pgcd(n,d);n/=g;d/=g;return{n,s:d==1?String(Math.abs(n)):frac(Math.abs(n),d)}},M=fr(-a,b),Q=fr(-c,b);let t='';
   if(M.n)t=(M.n<0?'−':'')+(M.s=='1'?'':M.s)+'x';if(Q.n)t+=t?(Q.n<0?' − ':' + ')+Q.s:(Q.n<0?'−':'')+Q.s;red=`forme réduite : y = ${t||'0'}`}else red=`droite verticale : x = ${nfr(-c/a,2)}`;
  q(el,'.wbig').innerHTML=`<b>${eqtxt(a,b,c)}</b><br>vecteur directeur ${vec('u')}(${sg(b?-b:0)} ; ${sg(a)})<br><span style="font-size:.9em">${red}</span>`;
  q(el,'.wnote').textContent=b?`Pente −a/b = ${nfr(-a/b,2)} : un pas vers la droite fait ${-a/b>=0?'monter':'descendre'} de ${nfr(Math.abs(a/b),2)}. Pourquoi u(−b ; a) ? Pour deux points de la droite, a × Δx + b × Δy = 0, et le déplacement (−b ; a) vérifie a(−b) + b × a = 0.`:'b = 0 : y n’apparaît pas, x est fixé. La droite est parallèle à l’axe des ordonnées, et u(0 ; a) est vertical.'};
 r.forEach(x=>x.addEventListener('input',up));up()};

W.det=el=>{const ix=nid('x'),iy=nid('y'),R=rep(-5,5,-4,5,{W:300,H:270}),u=[3,1];
 el.innerHTML=`<div class="wg"><div class="wctl"><p class="mut small" style="margin:0">${vec('u')}(3 ; 1) est fixé. Règle ${vec('v')}(x′ ; y′).</p>
 <label for="${ix}">x′ : <b class="vx"></b></label><input type="range" id="${ix}" min="-4" max="4" step="0.5" value="1">
 <label for="${iy}">y′ : <b class="vy"></b></label><input type="range" id="${iy}" min="-3" max="4" step="0.5" value="3">
 <p class="wbig" style="font-size:clamp(17px,2vw,21px)"></p><p class="wnote"></p></div>
 <svg class="wsvg graph" viewBox="0 0 ${R.W} ${R.H}" role="img" aria-label="Le parallélogramme construit sur u et v : son aire est la valeur absolue du déterminant">${R.g}<g ${R.clip}><path class="pa" stroke="#b58900" stroke-width="1.5"/></g><g class="ar"></g></svg></div>`;
 const X=q(el,'#'+ix),Y=q(el,'#'+iy);
 const up=()=>{const x=+X.value,y=+Y.value,d=u[0]*y-x*u[1],O=[R.X(0),R.Y(0)],P=(a,b)=>`${R.X(a)} ${R.Y(b)}`;
  q(el,'.vx').textContent=sg(x);q(el,'.vy').textContent=sg(y);
  const pa=q(el,'.pa');pa.setAttribute('d',`M${P(0,0)}L${P(3,1)}L${P(3+x,1+y)}L${P(x,y)}Z`);pa.setAttribute('fill',d?(d>0?'#ffe58a':'#ffc4cc'):'none');
  q(el,'.ar').innerHTML=fleche(O[0],O[1],R.X(3),R.Y(1),'#2433a8',3)+tx(R.X(3)+6,R.Y(1)+14,'u','start','#2433a8',14)+(x||y?fleche(O[0],O[1],R.X(x),R.Y(y),'#c8203a',3)+tx(R.X(x)+6,R.Y(y)-6,'v','start','#c8203a',14):'');
  q(el,'.wbig').innerHTML=`det(${vec('u')} ; ${vec('v')}) = xy′ − x′y<br>= 3 × ${par(y)} − ${par(x)} × 1 = <b>${sg(d)}</b>`;
  q(el,'.wnote').textContent=d?`Le parallélogramme a une aire de ${nfr(Math.abs(d))} carreaux : c’est |det|. Il n’est pas aplati, donc u et v ne sont pas colinéaires.${d>0?' Le déterminant est positif : v est « à gauche » de u.':' Le déterminant est négatif : v est « à droite » de u.'}`:`Le parallélogramme est aplati : aire nulle, det = 0. u et v sont colinéaires${x||y?` : v = ${nfr(x/3,2)} × u`:''}. Règle de calcul : det = 0 ⇔ coordonnées proportionnelles.`};
 X.addEventListener('input',up);Y.addEventListener('input',up);up()};

W.region=el=>{const ix=nid('x'),iy=nid('y'),pat=nid('h'),R=rep(-2,6,-2,6,{W:300,H:290});
 const C=[['x + y ≤ 4',(x,y)=>x+y,'≤',4,[[-2,6],[6,-2]],(x,y)=>`${nfr(x)} + ${par(y)}`],
  ['x − 2y ≥ −2',(x,y)=>x-2*y,'≥',-2,[[-2,0],[6,4]],(x,y)=>`${nfr(x)} − 2 × ${par(y)}`],
  ['y ≥ 0',(x,y)=>y,'≥',0,[[-2,0],[6,0]],(x,y)=>'y'],
  ['x ≥ 0',(x,y)=>x,'≥',0,[[0,-2],[0,6]],(x,y)=>'x']],on=[1,0,0,0];
 const g=k=>(x,y)=>{const[,f,op,b]=C[k],v=f(x,y);return op=='≤'?b-v:v-b};
 const coupe=(P,h)=>{const o=[];P.forEach((a,i)=>{const b=P[(i+1)%P.length],ha=h(...a),hb=h(...b);if(ha>=0)o.push(a);if((ha>=0)!=(hb>=0)){const t=ha/(ha-hb);o.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}});return o};
 const RC=[[-2,-2],[6,-2],[6,6],[-2,6]],pth=P=>P.length?'M'+P.map(([x,y])=>`${R.X(x).toFixed(1)} ${R.Y(y).toFixed(1)}`).join('L')+'Z':'';
 el.innerHTML=`<div class="wg"><div class="wctl"><span class="small mut">Contraintes (clique pour les ajouter)</span>${btns(...C.map((c,i)=>['c'+i,c[0]]))}
 <label for="${ix}">Point P, abscisse : <b class="vx"></b></label><input type="range" id="${ix}" min="-2" max="6" step="0.5" value="1">
 <label for="${iy}">Point P, ordonnée : <b class="vy"></b></label><input type="range" id="${iy}" min="-2" max="6" step="0.5" value="1">
 <p class="wbig" style="font-size:clamp(16px,1.9vw,19px)"></p><p class="wnote"></p></div>
 <svg class="wsvg graph" viewBox="0 0 ${R.W} ${R.H}" role="img" aria-label="Demi-plans hachurés : la zone blanche restante est l’ensemble des solutions"><defs><pattern id="${pat}" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V7" stroke="#8a90b0" stroke-width="2.2"/></pattern></defs>${R.g}
 <path class="sol" fill="var(--vert)" fill-opacity=".14"/><g class="hh"></g><g class="dd"></g><circle class="pp" r="6" stroke="var(--paper)" stroke-width="2"/><text class="tp" font-size="13" font-weight="700" fill="var(--ink)">P</text></svg></div>`;
 const X=q(el,'#'+ix),Y=q(el,'#'+iy),B=C.map((_,i)=>q(el,'.c'+i));
 const up=()=>{const x=+X.value,y=+Y.value,act=C.map((_,i)=>i).filter(i=>on[i]);q(el,'.vx').textContent=sg(x);q(el,'.vy').textContent=sg(y);
  B.forEach((b,i)=>b.setAttribute('aria-pressed',on[i]?'true':'false'));
  let S=RC;act.forEach(k=>S=coupe(S,g(k)));q(el,'.sol').setAttribute('d',pth(S));
  q(el,'.hh').innerHTML=act.map(k=>`<path d="${pth(coupe(RC,(a,b)=>-g(k)(a,b)))}" fill="url(#${pat})" fill-opacity=".75"/>`).join('');
  q(el,'.dd').innerHTML=act.map(k=>{const[[x1,y1],[x2,y2]]=C[k][4];return`<path d="M${R.X(x1)} ${R.Y(y1)}L${R.X(x2)} ${R.Y(y2)}" stroke="#2433a8" stroke-width="2.5"/>`}).join('');
  const ok=act.every(k=>g(k)(x,y)>=0),pp=q(el,'.pp'),tp=q(el,'.tp');pp.setAttribute('cx',R.X(x));pp.setAttribute('cy',R.Y(y));pp.setAttribute('fill',act.length?(ok?'var(--vert)':'#c8203a'):'var(--ink)');tp.setAttribute('x',R.X(x)+8);tp.setAttribute('y',R.Y(y)-8);
  q(el,'.wbig').innerHTML=act.length?act.map(k=>{const[,f,op,b,,e]=C[k],v=f(x,y),t=g(k)(x,y)>=0,ex=e(x,y);return`${ex=='x'||ex=='y'?ex+' = '+sg(v):ex+' = '+sg(v)} ${op} ${sg(b)} ${t?'<b style="color:var(--vert)">✓</b>':'<b style="color:#c8203a">✗</b>'}`}).join('<br>'):'Choisis au moins une contrainte.';
  q(el,'.wnote').textContent=!act.length?'Chaque inéquation du premier degré à deux inconnues coupe le plan en deux par une droite.':ok?`P(${sg(x)} ; ${sg(y)}) vérifie ${act.length>1?'toutes les inéquations':'l’inéquation'} : il est dans la zone non hachurée. La méthode : tracer la droite, tester un point facile (souvent O), puis hachurer le côté qui ne convient pas.`:`P(${sg(x)} ; ${sg(y)}) ne vérifie pas tout : il est dans une zone hachurée. Les solutions du système sont les points qui restent dans la zone blanche, bords compris.`};
 B.forEach((b,i)=>b.addEventListener('click',()=>{on[i]=!on[i];up()}));X.addEventListener('input',up);Y.addEventListener('input',up);up()};

const arcA=(C,P1,P2,r)=>{const a1=Math.atan2(P1[1]-C[1],P1[0]-C[0]);let d=Math.atan2(P2[1]-C[1],P2[0]-C[0])-a1;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;
 const E=[C[0]+r*Math.cos(a1+d),C[1]+r*Math.sin(a1+d)],m=a1+d/2;return{d:`M${(C[0]+r*Math.cos(a1)).toFixed(1)} ${(C[1]+r*Math.sin(a1)).toFixed(1)}A${r} ${r} 0 0 ${d>0?1:0} ${E[0].toFixed(1)} ${E[1].toFixed(1)}`,m:[C[0]+(r+15)*Math.cos(m),C[1]+(r+15)*Math.sin(m)],deg:Math.abs(d)*180/Math.PI}};
W.inscrit=el=>{const it=nid('t'),cx=150,cy=128,Rr=100,P=a=>[cx+Rr*Math.cos(a*Math.PI/180),cy-Rr*Math.sin(a*Math.PI/180)],A=P(205),B=P(335),O=[cx,cy];
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${it}">Position de M sur le cercle</label><input type="range" id="${it}" min="-12" max="192" step="1" value="60">
 <p class="wbig"></p><p class="wnote"></p></div>
 <svg class="wsvg graph" viewBox="0 0 300 250" role="img" aria-label="Cercle de centre O, angle au centre AOB et angle inscrit AMB qui interceptent le même arc">
 <circle cx="${cx}" cy="${cy}" r="${Rr}" fill="none" stroke="var(--ink)" stroke-width="2"/>
 <path d="M${A[0]} ${A[1]}A${Rr} ${Rr} 0 0 0 ${B[0]} ${B[1]}" fill="none" stroke="#c8203a" stroke-width="5" stroke-linecap="round"/>
 <path d="M${A[0]} ${A[1]}L${cx} ${cy}L${B[0]} ${B[1]}" fill="none" stroke="#2433a8" stroke-width="2.5"/>
 <path class="ao" fill="none" stroke="#2433a8" stroke-width="2"/><text class="to" font-size="13" font-weight="700" fill="#2433a8" text-anchor="middle"></text>
 <path class="mm" fill="none" stroke="#d97a00" stroke-width="2.5"/><path class="am" fill="none" stroke="#d97a00" stroke-width="2"/><text class="tm" font-size="13" font-weight="700" fill="#d97a00" text-anchor="middle"></text>
 ${[[A,'A',-16,14],[B,'B',8,14],[O,'O',6,-6]].map(([p,n,dx,dy])=>`<circle cx="${p[0]}" cy="${p[1]}" r="4.5" fill="var(--ink)"/>`+tx(p[0]+dx,p[1]+dy,n,'start','var(--ink)',14)).join('')}
 <circle class="pm" r="6" fill="#d97a00" stroke="var(--paper)" stroke-width="2"/><text class="lm" font-size="14" font-weight="700" fill="#d97a00">M</text>
 ${tx(150,246,'arc AB intercepté, en rouge','middle','#c8203a',11,400)}</svg></div>`;
 const r=q(el,'input'),ao=arcA(O,A,B,22);q(el,'.ao').setAttribute('d',ao.d);const to=q(el,'.to');to.setAttribute('x',ao.m[0]);to.setAttribute('y',ao.m[1]+4);to.textContent=Math.round(ao.deg)+'°';
 const up=()=>{const M=P(+r.value),am=arcA(M,A,B,26),pm=q(el,'.pm'),lm=q(el,'.lm');pm.setAttribute('cx',M[0]);pm.setAttribute('cy',M[1]);
  lm.setAttribute('x',M[0]+(M[0]>cx?8:-20));lm.setAttribute('y',M[1]-8);q(el,'.mm').setAttribute('d',`M${A[0]} ${A[1]}L${M[0]} ${M[1]}L${B[0]} ${B[1]}`);
  q(el,'.am').setAttribute('d',am.d);const tm=q(el,'.tm');tm.setAttribute('x',am.m[0]);tm.setAttribute('y',am.m[1]+4);tm.textContent=Math.round(am.deg)+'°';
  q(el,'.wbig').innerHTML=`angle inscrit AMB = <b style="color:#d97a00">${Math.round(am.deg)}°</b><br>angle au centre AOB = <b style="color:#2433a8">${Math.round(ao.deg)}°</b>`;
  q(el,'.wnote').textContent=`Déplace M : l’angle inscrit ne change pas, il vaut toujours la moitié de l’angle au centre (${Math.round(ao.deg)} ÷ 2 = ${Math.round(ao.deg/2)}°). Deux angles inscrits qui interceptent le même arc sont donc égaux.`};
 r.addEventListener('input',up);up()};

W.metrique=el=>{const ix=nid('x'),k=26,Y0=212,X0=20,BC=10;
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${ix}">BH : <b class="vx"></b> (avec BC = 10)</label><input type="range" id="${ix}" min="1" max="9" step="0.5" value="3.5">
 <p class="wbig" style="font-size:clamp(16px,1.9vw,19px)"></p><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 300 236" role="img" aria-label="Triangle ABC rectangle en A, H pied de la hauteur issue de A">
 <path d="M${X0} ${Y0}A${BC*k/2} ${BC*k/2} 0 0 1 ${X0+BC*k} ${Y0}" fill="none" stroke="var(--rule)" stroke-width="2" stroke-dasharray="5 5"/>
 <path class="tr" fill="#c9d0ff" fill-opacity=".45" stroke="var(--ink)" stroke-width="2.5" stroke-linejoin="round"/><path class="ha" stroke="#c8203a" stroke-width="2.5" stroke-dasharray="6 4"/><path class="ra" fill="none" stroke="var(--ink)" stroke-width="1.5"/>
 <g class="lb"></g></svg></div>`;
 const r=q(el,'input');
 const up=()=>{const x=+r.value,h=Math.sqrt(x*(BC-x)),B=[X0,Y0],C=[X0+BC*k,Y0],H=[X0+x*k,Y0],A=[X0+x*k,Y0-h*k];q(el,'.vx').textContent=nfr(x);
  q(el,'.tr').setAttribute('d',`M${B}L${C}L${A}Z`);q(el,'.ha').setAttribute('d',`M${A}L${H}`);
  const u=(P,Q)=>{const d=Math.hypot(Q[0]-P[0],Q[1]-P[1]);return[(Q[0]-P[0])/d,(Q[1]-P[1])/d]},ub=u(A,B),uc=u(A,C),s=10;
  q(el,'.ra').setAttribute('d',`M${A[0]+ub[0]*s} ${A[1]+ub[1]*s}l${uc[0]*s} ${uc[1]*s}l${-ub[0]*s} ${-ub[1]*s}M${H[0]+8} ${Y0}v-8h-8`);
  q(el,'.lb').innerHTML=tx(A[0],A[1]-8,'A','middle','var(--ink)',14)+tx(B[0]-2,Y0+18,'B','middle','var(--ink)',14)+tx(C[0]+2,Y0+18,'C','middle','var(--ink)',14)+tx(H[0],Y0+18,'H','middle','#c8203a',14)
   +tx((B[0]+H[0])/2,Y0-6,nfr(x),'middle','var(--soft)',11,400)+tx((H[0]+C[0])/2,Y0-6,nfr(BC-x),'middle','var(--soft)',11,400);
  const f=v=>nfr(v,2);
  q(el,'.wbig').innerHTML=`AB² = BH × BC = ${nfr(x)} × 10 = <b>${f(10*x)}</b><br>AC² = CH × BC = ${nfr(BC-x)} × 10 = <b>${f(10*(BC-x))}</b><br>AH² = HB × HC = ${nfr(x)} × ${nfr(BC-x)} = <b>${f(x*(BC-x))}</b><br>AB × AC = BC × AH = <b>${f(10*h)}</b>`;
  q(el,'.wnote').textContent=`Contrôle avec Pythagore : AB² + AC² = ${f(10*x)} + ${f(10*(BC-x))} = 100 = BC². A reste sur le cercle de diamètre [BC] : c’est pour cela que l’angle en A reste droit. AH = √${f(x*(BC-x))} ≈ ${f(h)}.`};
 r.addEventListener('input',up);up()};

W.thales=el=>{const ik=nid('k'),A=[95,64],B=[305,64],C=[226,180],L={AB:6,AC:5,BC:4};
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${ik}">Rapport k = AM/AB : <b class="vk"></b></label><input type="range" id="${ik}" min="-0.4" max="1.25" step="0.05" value="0.6">
 <p class="wbig" style="font-size:clamp(16px,1.9vw,19px)"></p><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 370 250" role="img" aria-label="Triangle ABC, M sur (AB), N sur (AC), (MN) parallèle à (BC)">
 <path d="M${A[0]-1.4*(B[0]-A[0])*.4} ${A[1]}H362M${A[0]-.42*(C[0]-A[0])} ${A[1]-.42*(C[1]-A[1])}L${A[0]+1.35*(C[0]-A[0])} ${A[1]+1.35*(C[1]-A[1])}" stroke="var(--rule)" stroke-width="2"/>
 <path d="M${A}L${B}L${C}Z" fill="#c9d0ff" fill-opacity=".35" stroke="var(--ink)" stroke-width="2.5" stroke-linejoin="round"/>
 <path class="mn" stroke="#c8203a" stroke-width="3.5" stroke-linecap="round"/><g class="lb"></g>
 ${tx(A[0]-14,A[1]-8,'A','middle','var(--ink)',14)+tx(B[0]+4,B[1]-8,'B','middle','var(--ink)',14)+tx(C[0]+12,C[1]+12,'C','middle','var(--ink)',14)}
 ${tx(200,40,'AB = 6','middle','var(--soft)',11,400)+tx(278,128,'BC = 4','start','var(--soft)',11,400)+tx(150,132,'AC = 5','end','var(--soft)',11,400)}</svg></div>`;
 const r=q(el,'input');
 const up=()=>{const k=Math.round(+r.value*100)/100,M=[A[0]+k*(B[0]-A[0]),A[1]+k*(B[1]-A[1])],N=[A[0]+k*(C[0]-A[0]),A[1]+k*(C[1]-A[1])],a=Math.abs(k);q(el,'.vk').textContent=sg(k);
  q(el,'.mn').setAttribute('d',k?`M${M}L${N}`:'');
  q(el,'.lb').innerHTML=k?[[M,'M',0,k<0?-10:-10],[N,'N',-14,6]].map(([p,n,dx,dy])=>`<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="#c8203a"/>`+tx(p[0]+dx,p[1]+dy,n,'middle','#c8203a',14)).join(''):'';
  const f=v=>nfr(v,2);
  q(el,'.wbig').innerHTML=k?`${frac('AM','AB')} = ${frac(f(6*a),'6')} &nbsp; ${frac('AN','AC')} = ${frac(f(5*a),'5')} &nbsp; ${frac('MN','BC')} = ${frac(f(4*a),'4')}<br>trois rapports égaux à <b>${f(a)}</b>`:'k = 0 : M et N sont en A.';
  q(el,'.wnote').textContent=!k?'Fais glisser k.':k<0?'k < 0 : M et N passent de l’autre côté de A. C’est la configuration « papillon » : (MN) reste parallèle à (BC) et les rapports restent égaux.':k>1?'k > 1 : M est au-delà de B. Le théorème marche toujours : (MN) ∥ (BC) et les rapports valent k.':`(MN) est parallèle à (BC). N est l’image de C par l’homothétie de centre A et de rapport ${f(k)} : c’est pour cela que toutes les longueurs sont multipliées par ${f(a)}.`};
 r.addEventListener('input',up);up()};

W.tvi=el=>{const is=nid('f'),ik=nid('k'),R=rep(-.5,4.5,-1.5,3.5,{H:250});
 const F={c1:['continue, pas monotone',x=>.5*(x-.5)*(x-2)*(x-3.5)+1,0],c2:['continue et strictement croissante',x=>x**3/32+x/2-1,0],d1:['avec un saut en x = 2',x=>x<2?.4*x-1:.6*x+.6,1]};
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${is}">Fonction sur [0 ; 4]</label><select id="${is}">${Object.keys(F).map(k=>`<option value="${k}">${F[k][0]}</option>`).join('')}</select>
 <label for="${ik}">k : <b class="vk"></b></label><input type="range" id="${ik}" min="-1.4" max="3.4" step="0.05" value="1">
 <p class="wbig" style="font-size:clamp(17px,2vw,21px)"></p><p class="wnote"></p></div>
 <svg class="wsvg graph" viewBox="0 0 ${R.W} ${R.H}" role="img" aria-label="Courbe de f sur [0 ; 4] et droite horizontale y = k">${R.g}
 <rect class="bd" x="${R.X(-.42)}" width="9" fill="#d97a00" fill-opacity=".45" rx="3"/><g ${R.clip}><path class="cb" fill="none" stroke="#2433a8" stroke-width="3"/><path class="hk" stroke="#c8203a" stroke-width="2"/></g><g class="pp"></g></svg></div>`;
 const s=q(el,'select'),K=q(el,'#'+ik);
 const up=()=>{const[,f,saut]=F[s.value],k=Math.round(+K.value*100)/100,fa=f(0),fb=f(4);q(el,'.vk').textContent=sg(k);
  const dom=x=>x<0||x>4?NaN:f(x);q(el,'.cb').setAttribute('d',saut?R.courbe(x=>x>=2?NaN:dom(x),300)+R.courbe(x=>x<2?NaN:dom(x),300):R.courbe(dom,400));
  q(el,'.hk').setAttribute('d',`M${R.m} ${R.Y(k)}H${R.W-R.m}`);const bd=q(el,'.bd'),lo=Math.min(fa,fb),hi=Math.max(fa,fb);bd.setAttribute('y',R.Y(hi));bd.setAttribute('height',R.Y(lo)-R.Y(hi));
  const S=[];const n=800;for(let i=0;i<n;i++){const x1=4*i/n,x2=4*(i+1)/n,g1=f(x1)-k,g2=f(x2)-k;if(saut&&x1<2&&x2>=2)continue;if(g1==0)S.push(x1);else if(g1*g2<0)S.push(x1-g1*(x2-x1)/(g2-g1))}if(f(4)==k)S.push(4);
  let o=[[0,fa],[4,fb]].map(([x,y])=>`<circle cx="${R.X(x)}" cy="${R.Y(y)}" r="4.5" fill="#2433a8"/>`).join('');
  if(saut)o+=`<circle cx="${R.X(2)}" cy="${R.Y(-.2)}" r="4.5" fill="var(--paper)" stroke="#2433a8" stroke-width="2"/><circle cx="${R.X(2)}" cy="${R.Y(1.8)}" r="4.5" fill="#2433a8"/>`;
  o+=S.map(x=>`<path d="M${R.X(x)} ${R.Y(k)}V${R.Y(0)}" stroke="#c8203a" stroke-dasharray="3 3"/><circle cx="${R.X(x)}" cy="${R.Y(k)}" r="5.5" fill="#c8203a" stroke="var(--paper)" stroke-width="2"/>`).join('');
  o+=tx(R.X(0)-3,R.Y(fa)+(fa<k?14:-6),'f(0)','end','#2433a8',10)+tx(R.X(4)+3,R.Y(fb)-8,'f(4)','end','#2433a8',10);q(el,'.pp').innerHTML=o;
  const dans=k>=lo&&k<=hi,ns=S.length;
  q(el,'.wbig').innerHTML=`f(x) = ${sg(k)} a <b>${ns} solution${ns>1?'s':''}</b> dans [0 ; 4]`;
  let t;if(s.value=='c1')t=dans?`k est entre f(0) = ${nfr(fa,2)} et f(4) = ${nfr(fb,2)}, et f est continue : il y a au moins une solution. Ici ${ns}, car f n’est pas monotone : le théorème promet « au moins une », pas « une seule ».`:`k n’est pas entre f(0) et f(4) (bande orange) : le théorème ne dit rien. ${ns?'Il y a pourtant des solutions : le théorème donne une condition suffisante, pas nécessaire.':'Ici, aucune solution.'}`;
  else if(s.value=='c2')t=dans?`Continue et strictement croissante : exactement une solution α ≈ ${nfr(S[0],2)}. C’est le corollaire du théorème : f réalise une bijection de [0 ; 4] sur [${nfr(fa,2)} ; ${nfr(fb,2)}].`:'k est hors de [f(0) ; f(4)] : comme f est croissante, la courbe n’atteint jamais cette hauteur.';
  else t=dans&&!ns?`k est bien entre f(0) et f(4), et pourtant aucune solution : la courbe saute par-dessus la droite y = k en x = 2. Sans continuité, le théorème ne s’applique plus.`:dans?'Ici la droite coupe la courbe, mais choisis k entre −0,2 et 1,8 : la courbe saute par-dessus.':'k est hors de [f(0) ; f(4)].';
  q(el,'.wnote').textContent=t};
 s.addEventListener('change',up);K.addEventListener('input',up);up()};

ILL.coin=`<svg viewBox="0 0 440 190" role="img" aria-label="La valeur absolue fait un coin en 0, la racine carrée a une tangente verticale en 0">
 <g transform="translate(10 10)"><path d="M10 150H200M105 160V10" stroke="var(--ink)" stroke-width="1.3"/>
 <path d="M25 70L105 150L185 70" fill="none" stroke="#2433a8" stroke-width="3" stroke-linejoin="round"/>
 <path d="M105 150L45 90" stroke="#c8203a" stroke-width="2" stroke-dasharray="5 4"/><path d="M105 150L165 90" stroke="#d97a00" stroke-width="2" stroke-dasharray="5 4"/>
 <text x="105" y="20" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">|x| en 0 : un coin</text>
 <text x="22" y="138" font-size="11" fill="#c8203a">pente −1</text><text x="140" y="138" font-size="11" fill="#d97a00">pente +1</text>
 <text x="105" y="176" text-anchor="middle" font-size="11" fill="var(--soft)">deux demi-tangentes : pas dérivable</text></g>
 <g transform="translate(230 10)"><path d="M10 150H200M40 160V10" stroke="var(--ink)" stroke-width="1.3"/>
 <path d="${[...Array(41)].map((_,i)=>{const x=i/40*4;return(i?'L':'M')+(40+x*38).toFixed(1)+' '+(150-Math.sqrt(x)*55).toFixed(1)}).join('')}" fill="none" stroke="#2433a8" stroke-width="3"/>
 <path d="M40 150V40" stroke="#c8203a" stroke-width="2.5" stroke-dasharray="5 4"/>
 <text x="105" y="20" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">√x en 0 : une falaise</text>
 <text x="48" y="60" font-size="11" fill="#c8203a">tangente verticale</text>
 <text x="105" y="176" text-anchor="middle" font-size="11" fill="var(--soft)">pente infinie : pas dérivable</text></g></svg>`;

W.etude=el=>{const is=nid('f');let stop=()=>{},n=0;
 const F={f1:{nm:'f(x) = x³ − 3x + 1',f:x=>x**3-3*x+1,R:rep(-3,3,-4,6,{W:380,H:230,sy:2}),
   T:{x:['−∞','−1','1','+∞'],s:['+','−','+'],z:['0','0'],f:[['−∞',0,'3',1],['3',1,'−1',0],['−1',0,'+∞',1]]},
   E:[['Ensemble de définition','D = ℝ : un polynôme se calcule pour tout x.'],
    ['Limites aux bornes','En ±∞, le terme de plus haut degré l’emporte : f(x) se comporte comme x³.<br>lim f = −∞ en −∞ et +∞ en +∞.'],
    ['Dérivée','f′(x) = 3x² − 3 = <b>3(x − 1)(x + 1)</b>'],
    ['Signe de la dérivée','f′ s’annule en −1 et en 1. C’est un trinôme de coefficient 3 > 0 : positif à l’extérieur des racines, négatif entre.'],
    ['Tableau de variation','f(−1) = −1 + 3 + 1 = <b>3</b>, maximum local<br>f(1) = 1 − 3 + 1 = <b>−1</b>, minimum local'],
    ['Courbe','On place les extremums avec leurs tangentes horizontales. Tangente en 0 : y = f′(0)(x − 0) + f(0), soit <b>y = −3x + 1</b>.']],
   pts:[[-1,3],[1,-1]],tg:[[-1,3,0],[1,-1,0]],ex:R=>`<path d="M${R.X(-1.5)} ${R.Y(5.5)}L${R.X(2)} ${R.Y(-5)}" stroke="#d97a00" stroke-width="2" stroke-dasharray="6 4"/>`,as:()=>''},
  f2:{nm:'f(x) = x + 4/x',f:x=>x+4/x,R:rep(-8,8,-10,10,{W:380,H:230,sx:2,sy:2}),
   T:{x:['−∞','−2','0','2','+∞'],s:['+','−','−','+'],z:['0','||','0'],f:[['−∞',0,'−4',1],['−4',1,'−∞',0],['+∞',1,'4',0],['4',0,'+∞',1]]},
   E:[['Ensemble de définition','D = ℝ* = ]−∞ ; 0[ ∪ ]0 ; +∞[ : on ne divise pas par 0.'],
    ['Limites aux bornes','En ±∞, 4/x → 0 : lim f = −∞ en −∞, +∞ en +∞. En 0, 4/x → −∞ à gauche et +∞ à droite : <b>x = 0</b> est asymptote verticale. Et f(x) − x = 4/x → 0 : <b>y = x</b> est asymptote oblique.'],
    ['Dérivée','f′(x) = 1 − 4/x² = <b>(x − 2)(x + 2)/x²</b>'],
    ['Signe de la dérivée','x² > 0, donc f′ a le signe de (x − 2)(x + 2) : positif à l’extérieur de −2 et 2, négatif entre. La double barre rappelle que 0 est interdit.'],
    ['Tableau de variation','f(−2) = −2 − 2 = <b>−4</b>, maximum local<br>f(2) = 2 + 2 = <b>4</b>, minimum local'],
    ['Courbe','On trace d’abord les asymptotes, on place (−2 ; −4) et (2 ; 4), puis on dessine les deux branches qui longent les asymptotes.']],
   pts:[[-2,-4],[2,4]],tg:[[-2,-4,0],[2,4,0]],ex:()=>'',as:R=>`<path d="M${R.X(-8)} ${R.Y(-8)}L${R.X(8)} ${R.Y(8)}M${R.X(0)} ${R.Y(-10)}V${R.Y(10)}" stroke="#c8203a" stroke-width="2" stroke-dasharray="6 4"/>`+tx(R.X(5.5)+6,R.Y(5.5)+16,'y = x','start','#c8203a',11)}};
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${is}">Fonction à étudier</label><select id="${is}">${Object.keys(F).map(k=>`<option value="${k}">${F[k].nm}</option>`).join('')}</select>
 ${btns(['nx','Étape suivante'],['rz','Recommencer'])}<p class="small mut et" style="margin:0"></p><p class="wbig" style="font-size:clamp(16px,1.9vw,19px)"></p><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 380 352" role="img" aria-label="Tableau de variation et courbe construits étape par étape"><g class="tb"></g><g class="gr" transform="translate(0 120)"></g></svg></div>`;
 const s=q(el,'select'),nx=q(el,'.nx');
 const draw=()=>{const D=F[s.value],R=D.R,t=tabvar(D.T,{W:380,n:n>=5?2:n>=4?1:0});q(el,'.tb').innerHTML=t.svg;
  let g=R.g+(n>=2?D.as(R):'');
  if(n>=5)g+=D.pts.map(([x,y])=>`<circle cx="${R.X(x)}" cy="${R.Y(y)}" r="5" fill="#c8203a"/>`+tx(R.X(x),R.Y(y)+(y>0?-10:18),`(${sg(x)} ; ${sg(y)})`,'middle','#c8203a',11)).join('');
  if(n>=6)g+=D.tg.map(([x,y])=>`<path d="M${R.X(x)-22} ${R.Y(y)}h44" stroke="#d97a00" stroke-width="3"/>`).join('')+`<g ${R.clip}>${D.ex(R)}<path class="cb" d="${R.courbe(D.f,500)}" fill="none" stroke="#2433a8" stroke-width="3"/></g>`;
  q(el,'.gr').innerHTML=g;
  q(el,'.et').textContent=n?`Étape ${n} sur 6 : ${D.E[n-1][0]}`:'6 étapes, toujours dans le même ordre.';
  q(el,'.wbig').innerHTML=n?D.E[n-1][1]:D.nm;
  q(el,'.wnote').textContent=n==0?'Clique sur « Étape suivante ». Chaque étape sert à la suivante : les limites et la dérivée remplissent le tableau, le tableau guide la courbe.':n==6?'Contrôle : la courbe monte là où f′ > 0, descend là où f′ < 0, et passe par les points du tableau.':'';
  nx.disabled=n>=6};
 const reset=()=>{stop();n=0;draw()};
 nx.addEventListener('click',()=>{if(n>=6)return;n++;stop();draw();if(n==6){const cb=q(el,'.cb');stop=joue(el,1.6,p=>trace(cb,p),()=>cb.style.strokeDasharray='')}});
 q(el,'.rz').addEventListener('click',reset);s.addEventListener('change',reset);reset()};

W.electrise=el=>{const is=nid('m');let stop=()=>{},st=0,ch=0,p=0;
 const MT={eb:['Bâton d’ébonite frotté avec de la laine','#2c2c2c','laine','#e8d9b0',-1],ve:['Baguette de verre frottée avec de la soie','#bfe3f0','soie','#f3c6d8',1]};
 const PV=[268,22],Lf=118;
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${is}">Matériau</label><select id="${is}">${Object.keys(MT).map(k=>`<option value="${k}">${MT[k][0]}</option>`).join('')}</select>
 ${btns(['fr','Frotter'],['ap','Approcher du pendule'],['rz','Recommencer'])}<p class="wbig" style="font-size:clamp(16px,1.9vw,19px)"></p><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 330 230" role="img" aria-label="Un bâton frotté arrache ou cède des électrons, puis attire et repousse une petite boule suspendue"><g class="sc"></g></svg></div>`;
 const s=q(el,'select'),fr=q(el,'.fr'),ap=q(el,'.ap');
 const sig=(x,y,sgn,r=6)=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${sgn<0?'#ffd84d':'#ff9a9a'}" stroke="${sgn<0?'#8a6a00':'#a3172d'}" stroke-width="1"/><text x="${x.toFixed(1)}" y="${(y+3.5).toFixed(1)}" font-size="10" font-weight="700" text-anchor="middle" fill="${sgn<0?'#5a4500':'#7a0f20'}">${sgn<0?'−':'+'}</text>`;
 const draw=()=>{const[,rc,cn,cc,sR]=MT[s.value],rub=st==1?p:st>=2?1:0,ne=Math.round(6*rub),ax=st==3?doux(seg(p,0,.3))*52:st==4?52:0;
  let o='',ang=0,ballQ=0;
  if(st==3){const P2=seg(p,.3,.45),P3=seg(p,.5,1);ang=P3>0?lerp(-.18,.3,doux(P3)):lerp(0,-.18,doux(P2));ballQ=p>=.5?2:0}else if(st==4){ang=.3;ballQ=2}
  const bx=PV[0]+Lf*Math.sin(ang),by=PV[1]+Lf*Math.cos(ang);
  o+=`<path d="M${PV[0]-40} ${PV[1]}H${PV[0]+40}" stroke="var(--ink)" stroke-width="4"/><path d="M${PV[0]} ${PV[1]}L${bx.toFixed(1)} ${by.toFixed(1)}" stroke="var(--soft)" stroke-width="1.5"/>`;
  o+=`<circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="19" fill="#f2f2f2" stroke="var(--ink)" stroke-width="2"/>`;
  const pol=st==3&&p<.5?doux(seg(p,0,.28)):0;
  [[-1,-7,-6],[1,7,-6],[1,-7,7],[-1,7,7]].forEach(([q_,dx,dy])=>{const tx_=q_==-sR?-9:9;o+=sig(bx+lerp(dx,tx_,pol),by+dy,q_,4.5)});
  if(ballQ)[-14,14].forEach(dy=>o+=sig(bx,by+dy,sR,4.5));
  const x0=26+ax,y0=134,len=150;o+=`<rect x="${x0}" y="${y0-9}" width="${len}" height="18" rx="9" fill="${rc}" stroke="var(--ink)" stroke-width="1.5"/>`;
  if(st<=2){const cxp=st==1?x0+40+50*Math.sin(p*Math.PI*8):x0+60,cyp=st==1?y0-22:y0-46;o+=`<path d="M${cxp-28} ${cyp-10}q14 -8 28 0t28 0v22q-14 8 -28 0t-28 0Z" fill="${cc}" stroke="#8a7a50" stroke-width="1.5"/>`+tx(cxp,cyp-16,cn,'middle','var(--soft)',11,400);
   const ncl=Math.round(6*rub);for(let i=0;i<ncl;i++)o+=sig(cxp-14+(i%3)*14,cyp-3+Math.floor(i/3)*10,-sR,4)}
  const qR=Math.max(0,ne-(st>=3&&p>=.5||st==4?2:0));for(let i=0;i<qR;i++)o+=sig(x0+len-14-i*18,y0,sR,6);
  if(st==1&&p<1){const k=(p*6)%1,cxp=x0+40+50*Math.sin(p*Math.PI*8);const from=sR<0?[cxp,y0-22]:[x0+len-14-ne*18,y0],to=sR<0?[x0+len-14-ne*18,y0]:[cxp,y0-22];o+=sig(lerp(from[0],to[0],k),lerp(from[1],to[1],k)-10*Math.sin(Math.PI*k),-1,4)}
  q(el,'.sc').innerHTML=o+tx(165,224,'jaune : électron (−) · rose : charge + (proton)','middle','var(--soft)',10,400);
  const nm=sR<0?'L’ébonite':'Le verre';
  q(el,'.wbig').innerHTML=st==0?'Bâton et pendule sont <b>neutres</b> : autant de + que de −.':st==1?'Frottement…':st==2?`${nm} est chargé <b>${sR<0?'négativement':'positivement'}</b>`:st==3&&p<.5?'Le pendule est <b>attiré</b>':'Le pendule est <b>repoussé</b>';
  q(el,'.wnote').textContent=st==0?'Frotte le bâton : le frottement fait passer des électrons d’un corps à l’autre.':st==1?'':st==2?(sR<0?'La laine a cédé des électrons à l’ébonite : l’ébonite porte un excès d’électrons, la laine en manque. Rien n’est créé : les charges passent d’un corps à l’autre.':'Le verre a cédé des électrons à la soie : il lui en manque, il est chargé +. La soie, elle, est chargée −.')+' Approche maintenant le bâton du pendule.':st==3&&p<.5?'Les charges de la boule se séparent : les charges de signe contraire au bâton se rapprochent de lui. Une boule neutre est donc attirée.':'Au contact, la boule a pris une partie de la charge du bâton : les deux portent maintenant des charges de même signe, et se repoussent.';
  fr.disabled=st!=0;ap.disabled=st!=2};
 const reset=()=>{stop();st=0;p=0;ch=0;draw()};
 fr.addEventListener('click',()=>{st=1;stop=joue(el,2.6,x=>{p=x;draw()},()=>{st=2;ch=1;p=0;draw()})});
 ap.addEventListener('click',()=>{st=3;stop=joue(el,3.4,x=>{p=x;draw()},()=>{st=4;draw()})});
 q(el,'.rz').addEventListener('click',reset);s.addEventListener('change',reset);reset()};

W.diode=el=>{const ie=nid('e'),N=16;let sens=1,I=0,d0=0;
 const P=[[60,60],[300,60],[300,200],[60,200],[60,60]],sg_=P.slice(1).map((p,i)=>[P[i],p,Math.hypot(p[0]-P[i][0],p[1]-P[i][1])]),L=sg_.reduce((a,s)=>a+s[2],0);
 const pt=d=>{d=((d%L)+L)%L;for(const[a,b,l]of sg_){if(d<=l)return[a[0]+(b[0]-a[0])*d/l,a[1]+(b[1]-a[1])*d/l];d-=l}return P[0]};
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${ie}">Tension du générateur : <b class="ve"></b></label><input type="range" id="${ie}" min="0" max="6" step="0.1" value="4">
 ${btns(['rv','Retourner la diode'])}<p class="wbig" style="font-size:clamp(17px,2vw,21px)"></p><p class="wnote"></p></div>
 <div class="st" style="gap:10px"><svg class="wsvg" viewBox="0 0 360 240" role="img" aria-label="Circuit série : générateur, résistance de protection, diode et lampe">
  <path d="M60 60H150M190 60H300V112M300 148V200H200M140 200H60V145M60 115V60" fill="none" stroke="var(--ink)" stroke-width="3"/>
  <path d="M38 118H82" stroke="var(--ink)" stroke-width="3"/><path d="M48 142H72" stroke="var(--ink)" stroke-width="7"/><text x="24" y="114" font-size="16" font-weight="700" fill="#c8203a">+</text>
  <rect x="140" y="189" width="60" height="22" rx="3" fill="var(--paper)" stroke="var(--ink)" stroke-width="3"/><text x="170" y="230" text-anchor="middle" font-size="12" fill="var(--soft)">R = 100 Ω (protection)</text>
  <path d="M150 60H190" stroke="var(--ink)" stroke-width="3"/><g class="dio"></g>${lampe(300,130,'lp')}
  <g class="el" fill="#d97a00">${Array.from({length:N},()=>'<circle r="4"/>').join('')}</g></svg>
 <svg class="wsvg graph" viewBox="0 0 240 170" role="img" aria-label="Caractéristique intensité-tension de la diode">
  <path d="M20 140H228M150 160V10" stroke="var(--ink)" stroke-width="1.3"/><path d="M${[...Array(61)].map((_,i)=>{const u=-2+i*3/60,ii=u<.6?0:Math.min(70,(u-.6)*280);return`${(150+u*40).toFixed(1)} ${(140-ii*1.8).toFixed(1)}`}).join('L')}" fill="none" stroke="#2433a8" stroke-width="2.5"/>
  <text x="226" y="155" text-anchor="end" font-size="10" fill="var(--soft)">U (V)</text><text x="156" y="16" font-size="10" fill="var(--soft)">I (mA)</text><text x="174" y="155" font-size="9" fill="var(--soft)">0,6</text><path d="M174 140v4" stroke="var(--ink)"/>
  <text x="60" y="130" font-size="10" fill="var(--soft)" text-anchor="middle">bloquée : I = 0</text><circle class="op" r="5.5" fill="#c8203a" stroke="var(--paper)" stroke-width="2"/></svg>
 <p class="mut small">Points orange : le sens du courant. La caractéristique n’est pas une droite : la diode n’est pas un conducteur ohmique.</p></div></div>`;
 const E=q(el,'input'),dots=[...el.querySelectorAll('.el circle')];
 const place=()=>dots.forEach((c,k)=>{const[x,y]=pt(d0+k*L/N);c.setAttribute('cx',x);c.setAttribute('cy',y);c.style.display=I>0?'':'none'});
 const up=()=>{const e=+E.value,on=sens>0&&e>.6;I=on?(e-.6)/100:0;q(el,'.ve').textContent=nfr(e)+' V';
  q(el,'.dio').innerHTML=`<g transform="translate(170 60) scale(${sens} 1)"><path d="M-14 -13L12 0L-14 13Z" fill="${on?'#c9d0ff':'var(--paper)'}" stroke="var(--ink)" stroke-width="2.5" stroke-linejoin="round"/><path d="M13 -14V14" stroke="var(--ink)" stroke-width="3"/></g>`+tx(170,38,sens>0?'diode dans le sens passant':'diode dans le sens bloquant','middle',sens>0?'var(--vert)':'#c8203a',12);
  q(el,'.lp').setAttribute('fill-opacity',Math.min(1,I*1000/45).toFixed(2));
  const Ud=on?.6+I*1000/280:sens>0?e:-e,op=q(el,'.op');op.setAttribute('cx',150+Math.max(-2,Math.min(1,Ud))*40);op.setAttribute('cy',140-I*1000*1.8);
  q(el,'.wbig').innerHTML=on?`I = (E − 0,6) / R = <b>${nfr(I*1000,0)} mA</b>`:`I = <b>0</b>`;
  q(el,'.wnote').textContent=sens<0?'Diode retournée : elle bloque le courant, quelle que soit la tension. La lampe reste éteinte. C’est un « sens interdit » pour le courant.':on?'Sens passant : au-delà d’environ 0,6 V (la tension de seuil), la diode laisse passer le courant. La résistance limite l’intensité : sans elle, la diode grillerait.':'Sens passant, mais la tension est trop faible : en dessous du seuil d’environ 0,6 V, la diode ne conduit pas encore.';if(calme)place()};
 q(el,'.rv').addEventListener('click',()=>{sens=-sens;up()});E.addEventListener('input',up);up();place();
 if(!calme){let t0=0;const f=t=>{if(!el.isConnected)return;if(t0)d0+=I*2500*(t-t0)/1000;t0=t;place();requestAnimationFrame(f)};requestAnimationFrame(f)}};

W.joule=el=>{const ii=nid('i'),ir=nid('r');let stop=()=>{},T=20,p=0;const m=.2,c=4180,t=120;
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${ii}">Intensité : <b class="vi"></b></label><input type="range" id="${ii}" min="0" max="3" step="0.1" value="1.5">
 <label for="${ir}">Résistance : <b class="vr"></b></label><input type="range" id="${ir}" min="5" max="40" step="5" value="10">
 ${btns(['go','Chauffer pendant 2 minutes'])}<p class="wbig" style="font-size:clamp(17px,2vw,21px)"></p><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 300 230" role="img" aria-label="Une résistance plongée dans 200 g d’eau chauffe l’eau ; un thermomètre mesure la température"><g class="sc"></g></svg></div>`;
 const I_=q(el,'#'+ii),R_=q(el,'#'+ir),go=q(el,'.go');
 const draw=()=>{const I=+I_.value,R=+R_.value,P=R*I*I,glow=Math.min(1,P/90),Tf=20+P*t/(m*c),Tn=lerp(20,Tf,p);T=Tn;
  let o=`<path d="M70 70V200H200V70" fill="${EAU}" fill-opacity=".45" stroke="none"/><path d="M70 50V200H200V50" fill="none" stroke="var(--ink)" stroke-width="3"/>`;
  o+=`<path d="M110 20V120q0 10 8 10M160 20V120q0 10 -8 10" fill="none" stroke="var(--ink)" stroke-width="3"/><path d="M118 130${[...Array(4)].map((_,k)=>`q4.25 ${k%2?-12:12} 8.5 0`).join('')}" fill="none" stroke="${melc('#6b6b6b','#ff4a1c',glow)}" stroke-width="5" stroke-linecap="round"/>`;
  if(p>0&&p<1&&!calme){const R2=hasard(Math.floor(p*40)+1);for(let k=0;k<Math.round(4+glow*10);k++){const x=112+R2()*50,y=lerp(150,72,(R2()+p*6)%1);o+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(1.5+R2()*2).toFixed(1)}" fill="none" stroke="#fff" stroke-width="1.2"/>`}}
  const th=(Tn-20)/70,h=Math.min(150,10+th*150);o+=`<rect x="234" y="40" width="14" height="164" rx="7" fill="var(--paper)" stroke="var(--ink)" stroke-width="2"/><circle cx="241" cy="206" r="12" fill="#c8203a"/><rect x="238" y="${200-h}" width="6" height="${h}" fill="#c8203a"/>`;
  o+=tx(258,200-h+4,nfr(Tn,1)+' °C','start','#c8203a',13)+tx(135,222,'200 g d’eau','middle','var(--soft)',11,400);
  q(el,'.sc').innerHTML=o;q(el,'.vi').textContent=nfr(I)+' A';q(el,'.vr').textContent=R+' Ω';
  q(el,'.wbig').innerHTML=`P = R × I² = ${R} × ${nfr(I)}² = <b>${nfr(P,1)} W</b><br>W = P × t = <b>${nfr(P*t,0)} J</b> en 2 min`;
  q(el,'.wnote').textContent=p>=1?`L’eau a gagné ${nfr(Tf-20,1)} °C : toute l’énergie électrique reçue par la résistance est devenue de la chaleur. C’est l’effet Joule, utilisé dans le fer à repasser, le chauffe-eau, la bouilloire.`:`Double l’intensité : la puissance est multipliée par 4, car I est au carré. C’est pourquoi un fil trop fin parcouru par un fort courant chauffe et peut provoquer un incendie.`};
 const reset=()=>{stop();p=0;go.disabled=false;draw()};
 go.addEventListener('click',()=>{stop();go.disabled=true;stop=joue(el,3,x=>{p=x;draw()},()=>go.disabled=false)});
 [I_,R_].forEach(x=>x.addEventListener('input',reset));reset()};

W.polar=el=>{const is=nid('l');let stop=()=>{},cur=0;
 const XN={H:2.2,C:2.55,N:3.04,O:3.44,Cl:3.16,Na:.93},CL={...Object.fromEntries(Object.entries(ATC).map(([k,v])=>[k,v[0]])),Na:'#9b7be0'};
 const LI={HH:['H','H'],ClCl:['Cl','Cl'],CH:['C','H'],HCl:['H','Cl'],OH:['H','O'],NaCl:['Na','Cl']};
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${is}">Liaison</label><select id="${is}">${Object.entries(LI).map(([k,[a,b]])=>`<option value="${k}">${a}–${b}</option>`).join('')}</select>
 <p class="wbig" style="font-size:clamp(17px,2vw,21px)"></p><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 320 230" role="img" aria-label="Le doublet de la liaison se déplace vers l’atome le plus électronégatif"><defs><radialGradient id="${is}g"><stop offset="0" stop-color="#ffd84d" stop-opacity=".95"/><stop offset="1" stop-color="#ffd84d" stop-opacity="0"/></radialGradient></defs><g class="sc"></g></svg></div>`;
 const s=q(el,'select');
 const sh=k=>{const[a,b]=LI[k],d=XN[b]-XN[a];return Math.max(-1,Math.min(1,d/1.8))};
 const draw=v=>{const[a,b]=LI[s.value],d=Math.abs(XN[b]-XN[a]),ion=d>1.7,XA=100,XB=220,Y=92,cx=lerp(160,v>0?XB:XA,Math.abs(v)*(ion?1:.75));
  let o=`<ellipse cx="${cx.toFixed(1)}" cy="${Y}" rx="${ion?58:72-Math.abs(v)*18}" ry="${ion?50:44}" fill="url(#${is}g)"/>`;
  [[XA,a],[XB,b]].forEach(([x,e])=>{o+=`<circle cx="${x}" cy="${Y}" r="30" fill="${CL[e]}" stroke="#222" stroke-width="1.5" fill-opacity=".9"/>`+tx(x,Y+7,e,'middle',e=='C'||e=='Na'?'#fff':'#111',20)});
  [-4,4].forEach(w=>o+=ion?`<circle cx="${XB+36}" cy="${Y+w*1.6}" r="4" fill="#8a6a00"/>`:`<circle cx="${(cx+w*1.6).toFixed(1)}" cy="${Y}" r="4" fill="#8a6a00"/>`);
  const qa=XN[b]>XN[a],lab=ion?['+','−']:d<.4?['','']:['δ+','δ−'];if(lab[0]){const[la,lb]=qa?lab:[lab[1],lab[0]];o+=tx(XA,Y-40,la,'middle',la.includes('+')?'#c8203a':'#2433a8',16)+tx(XB,Y-40,lb,'middle',lb.includes('+')?'#c8203a':'#2433a8',16)}
  o+=tx(XA,Y+50,'χ = '+nfr(XN[a]),'middle','var(--soft)',12,400)+tx(XB,Y+50,'χ = '+nfr(XN[b]),'middle','var(--soft)',12,400);
  const gx=v=>30+v/3*260;o+=`<rect x="${gx(0)}" y="176" width="${gx(.4)-gx(0)}" height="12" fill="#c9d0ff"/><rect x="${gx(.4)}" y="176" width="${gx(1.7)-gx(.4)}" height="12" fill="#ffe58a"/><rect x="${gx(1.7)}" y="176" width="${gx(3)-gx(1.7)}" height="12" fill="#ffc4cc"/>`;
  o+=tx((gx(0)+gx(.4))/2,204,'covalente','middle','var(--soft)',9,400)+tx((gx(.4)+gx(1.7))/2,204,'covalente polarisée','middle','var(--soft)',10,400)+tx((gx(1.7)+gx(3))/2,204,'ionique','middle','var(--soft)',10,400)+tx(160,222,'écart d’électronégativité Δχ','middle','var(--ink)',10);
  o+=`<path d="M${gx(d)} 168l-6 -10h12Z" fill="var(--ink)"/>`;q(el,'.sc').innerHTML=o};
 const up=()=>{const[a,b]=LI[s.value],d=Math.abs(XN[b]-XN[a]),hi=XN[b]>XN[a]?b:a,lo=hi==a?b:a,v=sh(s.value);stop();const v0=cur;stop=joue(el,.9,p=>{cur=lerp(v0,v,doux(p));draw(cur)});
  q(el,'.wbig').innerHTML=`Δχ = ${nfr(d,2)} : <b>${d<.4?'covalente non polarisée':d<=1.7?'covalente polarisée':'ionique'}</b>`;
  q(el,'.wnote').textContent=d<.4?`Les deux atomes attirent les électrons avec la même force : le doublet reste au milieu.${a==b?' Entre deux atomes identiques, le partage est parfait.':' C–H est considérée comme non polarisée : l’écart est très faible.'}`:d<=1.7?`${hi} est plus électronégatif que ${lo} : il attire le doublet vers lui et porte une charge partielle δ−. ${lo} porte δ+. La liaison reste un partage, mais inégal.`:`L’écart est si grand que ${hi} garde tout le doublet : ${lo} a perdu son électron. Le partage devient un don : la liaison est ionique, ${lo}⁺ et ${hi}⁻.`};
 s.addEventListener('change',up);draw(0);up()};

W.colonne=el=>{let stop=()=>{},p=0;const R=hasard(53),gid=nid('cg');
 const FR=[['gaz','C1 à C4','&lt; 20 °C','#9fd3ff',44],['essence','C5 à C10','40 à 150 °C','#ffd84d',82],['kérosène','C10 à C16','150 à 250 °C','#ffb04d',120],['gazole','C14 à C20','250 à 350 °C','#e88a3a',158],['fioul, bitume','&gt; C20','&gt; 350 °C','#5a3a22',196]];
 const PT=[...Array(70)].map(()=>{const k=Math.min(4,Math.floor(R()*5));return{k,t:R()*.55,x:R()*40-20,v:.25+R()*.12}});
 el.innerHTML=`<div class="wg"><div class="wctl">${btns(['go','Chauffer le pétrole brut'])}<p class="wbig" style="font-size:clamp(16px,1.9vw,19px)"></p><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 360 250" role="img" aria-label="Colonne de distillation : chaque fraction du pétrole se condense à sa hauteur"><defs><linearGradient id="${gid}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ffb3a0"/><stop offset="1" stop-color="#cfe6ff"/></linearGradient></defs><g class="sc"></g></svg></div>`;
 const go=q(el,'.go');
 const draw=()=>{let o=`<rect x="96" y="28" width="80" height="196" rx="14" fill="url(#${gid})" stroke="var(--ink)" stroke-width="2.5"/>`;
  FR.forEach(([n,c,t,col,y],i)=>{const lv=seg(p,.35+i*.08,1);o+=`<path d="M100 ${y+6}H172" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="4 3"/><path d="M176 ${y}H210" stroke="var(--ink)" stroke-width="5"/>`;
   o+=`<rect x="212" y="${y-12}" width="18" height="24" rx="3" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.5"/><rect x="214" y="${y+10-20*lv}" width="14" height="${20*lv}" fill="${col}"/>`;
   o+=tx(236,y-1,n,'start','var(--ink)',11)+tx(236,y+11,`${c} · ${t}`,'start','var(--soft)',9,400)});
  o+=`<path d="M60 216H96" stroke="var(--ink)" stroke-width="6"/><path d="M20 206h40v22h-40Z" fill="#2b2b2b"/>`+tx(40,242,'pétrole brut','middle','var(--ink)',10);
  if(p>0){const fl=.6+.4*Math.sin(p*60);o+=`<path d="M112 240q8 -${14*fl} 16 0q8 -${18*fl} 16 0q8 -${12*fl} 16 0" fill="#ff8a1c" stroke="#d94a00" stroke-width="1.2"/>`}
  o+=tx(80,40,'froid','end','#2433a8',10,400)+tx(92,200,'chaud','end','#c8203a',10,400)+tx(136,248,'four','middle','var(--soft)',9,400);
  PT.forEach(a=>{const u=(p-a.t)/a.v;if(u<=0||p>=1)return;const yE=FR[a.k][4],up_=Math.min(1,u),y=lerp(214,yE,up_),x=136+a.x*(1-up_*.6);if(u<1)o+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3" fill="${FR[a.k][3]}" stroke="#555" stroke-width=".6"/>`;else if(u<1.6)o+=`<circle cx="${lerp(172,212,(u-1)/.6).toFixed(1)}" cy="${yE}" r="3" fill="${FR[a.k][3]}" stroke="#555" stroke-width=".6"/>`});
  q(el,'.sc').innerHTML=o;
  q(el,'.wbig').innerHTML=p==0?'Le pétrole brut est un <b>mélange</b> de centaines d’hydrocarbures.':p<1?'Les vapeurs montent et refroidissent…':'Chaque fraction s’est condensée <b>à sa hauteur</b>';
  q(el,'.wnote').textContent=p==0?'On le chauffe vers 400 °C au bas de la colonne : presque tout se vaporise.':p<1?'Plus une molécule est longue, plus elle bout haut : elle se condense tôt, dans le bas de la colonne. Les petites montent jusqu’en haut.':'C’est une distillation fractionnée : on sépare un mélange selon les températures d’ébullition. Les fractions lourdes, peu demandées, sont ensuite « craquées » : on casse leurs longues chaînes pour faire de l’essence.'};
 go.addEventListener('click',()=>{stop();p=0;go.disabled=true;stop=joue(el,5,x=>{p=x;draw()},()=>{go.disabled=false;go.textContent='Recommencer'})});draw()};

W.gamma=el=>{const io=nid('o'),ir=nid('r');let I=0;
 const C=[['Ag⁺','Ag',.8,1],['Cu²⁺','Cu',.34,2],['H₃O⁺','H₂',0,1],['Pb²⁺','Pb',-.13,2],['Fe²⁺','Fe',-.44,2],['Zn²⁺','Zn',-.76,2],['Al³⁺','Al',-1.66,3]];
 const Y=i=>30+i*30,XO=70,XR=230;
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${io}">L’oxydant (la solution)</label><select id="${io}">${C.map((c,i)=>`<option value="${i}">${c[0]}</option>`).join('')}</select>
 <label for="${ir}">Le réducteur (le métal)</label><select id="${ir}">${C.map((c,i)=>i==2?'':`<option value="${i}">${c[1]}</option>`).join('')}</select>
 <p class="wbig" style="font-size:clamp(16px,1.9vw,19px)"></p><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 330 250" role="img" aria-label="Classification des couples : oxydants à gauche, réducteurs à droite, du plus fort oxydant en haut au plus fort réducteur en bas">
 ${fleche(150,232,150,14,'var(--soft)',2)}${tx(156,20,'pouvoir oxydant croissant ↑','start','var(--soft)',9,400)}
 ${C.map((c,i)=>tx(XO,Y(i)+5,c[0],'end','var(--ink)',14)+tx(XR,Y(i)+5,c[1],'start','var(--ink)',14)+`<path d="M${XO+6} ${Y(i)}H${XR-6}" stroke="var(--rule)" stroke-width="1.5"/>`+tx(326,Y(i)+4,(c[2]>0?'+':c[2]<0?'−':'')+nfr(Math.abs(c[2]),2)+' V','end','var(--soft)',10,400)).join('')}
 ${tx(XO-22,244,'oxydants','middle','var(--soft)',10,400)+tx(XR+16,244,'réducteurs','middle','var(--soft)',10,400)+tx(326,14,'E°','end','var(--soft)',10,400)}
 <g class="gm"></g><g class="ee"></g></svg></div>`;
 const so=q(el,'#'+io),sr=q(el,'#'+ir);so.value='1';sr.value='4';
 const eq=(i,j)=>{const[o,,,a]=C[i],[,r,,b]=C[j],ox=C[j][0];if(i==2){const k=b%2?2:1,h=b*k/2;return`${k>1?k+' ':''}${r} + ${b*k} H₃O⁺ → ${k>1?k+' ':''}${ox} + ${h>1?h+' ':''}H₂ + ${2*h} H₂O`}
  const g=pgcd(a,b),A=b/g,B=a/g;return`${A>1?A+' ':''}${o} + ${B>1?B+' ':''}${r} → ${A>1?A+' ':''}${C[i][1]} + ${B>1?B+' ':''}${ox}`};
 const up=()=>{const i=+so.value,j=+sr.value,ok=i<j,c=ok?'var(--vert)':'#c8203a';I=ok?1:0;
  q(el,'.gm').innerHTML=i==j?'':`<path d="M${XO+6} ${Y(i)}L${XR-6} ${Y(j)}" stroke="${c}" stroke-width="3.5" stroke-linecap="round"${ok?'':' stroke-dasharray="7 5"'}/>`+[[XO-24,Y(i),C[i][0]],[XR+14,Y(j),C[j][1]]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="17" fill="none" stroke="${c}" stroke-width="2.5"/>`).join('')+(ok?[[XO-24,Y(j)],[XR+14,Y(i)]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="17" fill="none" stroke="#d97a00" stroke-width="2" stroke-dasharray="4 3"/>`).join(''):'');
  q(el,'.wbig').innerHTML=i==j?'Même couple : rien ne se passe.':ok?`Réaction : <b>${eq(i,j)}</b>`:'<b>Pas de réaction</b>';
  q(el,'.wnote').textContent=i==j?'Choisis deux couples différents.':ok?`L’oxydant ${C[i][0]} est au-dessus du réducteur ${C[j][1]} : le trait descend de gauche à droite, c’est la « règle du gamma ». Les électrons passent du métal ${C[j][1]} aux ions ${C[i][0]}, en jaune. Les produits, entourés en pointillés, sont les deux autres membres des couples : ${C[i][1]} et ${C[j][0]}.`:`L’oxydant ${C[i][0]} est en dessous du réducteur ${C[j][1]} : le trait monte, aucune réaction spontanée. C’est la réaction inverse qui se ferait : ${C[j][0]} avec ${C[i][1]}.`};
 so.addEventListener('change',up);sr.addEventListener('change',up);up();
 const ee=q(el,'.ee');if(!calme){let t=0,t0=0;const f=T=>{if(!el.isConnected)return;if(t0)t+=(T-t0)/1000;t0=T;const i=+so.value,j=+sr.value;
   ee.innerHTML=I&&i!=j?[0,1,2].map(k=>{const u=((t*.6+k/3)%1);return`<circle cx="${lerp(XR-6,XO+6,u).toFixed(1)}" cy="${lerp(Y(j),Y(i),u).toFixed(1)}" r="4.5" fill="#ffd84d" stroke="#8a6a00"/>`}).join(''):'';requestAnimationFrame(f)};requestAnimationFrame(f)}};

W.suite=el=>{const it=nid('t'),iu=nid('u'),ir=nid('r');let stop=()=>{};
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${it}">Type de suite</label><select id="${it}"><option value="a">arithmétique : on ajoute r</option><option value="g">géométrique : on multiplie par q</option></select>
 <label for="${iu}">Premier terme u<sub>0</sub> : <b class="vu"></b></label><input type="range" id="${iu}" min="-4" max="8" step="1" value="1">
 <label for="${ir}"><span class="lr">Raison r</span> : <b class="vr"></b></label><input type="range" id="${ir}" min="-3" max="3" step="0.5" value="1.5">
 <p class="wbig" style="font-size:clamp(16px,1.9vw,19px)"></p><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 330 250" role="img" aria-label="Les termes u0 à u10 de la suite, dessinés en barres"><g class="sc"></g></svg></div>`;
 const T=q(el,'select'),U=q(el,'#'+iu),Rr=q(el,'#'+ir);
 const terms=()=>{const g=T.value=='g',u0=+U.value,r=+Rr.value;return[...Array(11)].map((_,n)=>g?u0*r**n:u0+n*r)};
 const draw=p=>{const L=terms(),M=Math.max(1,...L.map(Math.abs)),neg=L.some(v=>v<0),Y0=neg?122:212,k=(neg?92:180)/M,X=n=>38+n*26;
  let o=`<path d="M26 ${Y0}H312" stroke="var(--ink)" stroke-width="1.3"/><path d="M26 ${Y0-(neg?92:180)}V${neg?Y0+92:Y0}" stroke="var(--rule)"/>`+tx(22,Y0-(neg?92:180)+4,nfr(M,M<10?2:0),'end','var(--soft)',9,400)+tx(22,Y0+4,'0','end','var(--soft)',9,400);
  L.forEach((v,n)=>{const a=seg(p,n/12,n/12+.15),h=v*k*doux(a),c=v<0?'#c8203a':'#2433a8';
   o+=`<rect x="${X(n)-9}" y="${(h>0?Y0-h:Y0).toFixed(1)}" width="18" height="${Math.abs(h).toFixed(1)}" rx="2" fill="${c}" fill-opacity=".75"/>`+tx(X(n),(neg?Y0+108:Y0+16),n,'middle','var(--soft)',10,400);
   if(a>=1&&Math.abs(v)*k>14&&n<6)o+=tx(X(n),h>0?Y0-h-4:Y0-h+12,nfr(v,1),'middle',c,9,700)});
  o+=tx(326,neg?Y0+108:Y0+16,'n','end','var(--soft)',10,400);q(el,'.sc').innerHTML=o};
 const up=()=>{stop();const g=T.value=='g',u0=+U.value,r=+Rr.value,L=terms(),f=v=>nfr(v,2);q(el,'.lr').textContent=g?'Raison q':'Raison r';q(el,'.vu').textContent=sg(u0);q(el,'.vr').textContent=sg(r);
  q(el,'.wbig').innerHTML=(g?`u<sub>n</sub> = ${sg(u0)} × ${par(r)}<sup>n</sup>`:`u<sub>n</sub> = ${sg(u0)} + ${par(r)} × n`)+`<br><span style="font-size:.85em">${L.slice(0,5).map(v=>sg(Math.round(v*100)/100)).join(' ; ')} …</span>`;
  let t;if(!g)t=r>0?`On ajoute ${f(r)} à chaque pas : la suite est croissante et les sommets des barres sont alignés. Elle tend vers +∞.`:r<0?`On ajoute ${f(r)} à chaque pas : la suite est décroissante, en escalier régulier. Elle tend vers −∞.`:'r = 0 : la suite est constante.';
  else t=!u0?'u₀ = 0 : tous les termes sont nuls.':r==1?'q = 1 : la suite est constante.':r==0?'q = 0 : tous les termes sont nuls à partir de u₁.':r<0?`q < 0 : le signe change à chaque pas. ${Math.abs(r)<1?'Comme |q| < 1, les termes s’écrasent vers 0.':'Comme |q| > 1, les termes grandissent en valeur absolue.'}`:r<1?`0 < q < 1 : chaque terme est une fraction du précédent. La suite tend vers 0.`:`q > 1 : chaque pas multiplie par ${f(r)}. La croissance accélère : la suite tend vers ${u0>0?'+∞':'−∞'}.`;
  q(el,'.wnote').textContent=t;stop=joue(el,1.6,draw)};
 T.addEventListener('change',()=>{const g=T.value=='g';Object.assign(Rr,g?{min:-1.5,max:2.5,step:.1}:{min:-3,max:3,step:.5});Rr.value=g?1.5:1.5;up()});
 [U,Rr].forEach(x=>x.addEventListener('input',up));up()};

W.gauss=el=>{const iN=nid('n');let stop=()=>{},p=0;
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${iN}">n : <b class="vn"></b></label><input type="range" id="${iN}" min="3" max="12" step="1" value="6">
 ${btns(['go','Retourner et assembler'])}<p class="wbig" style="font-size:clamp(17px,2vw,21px)"></p><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 310 240" role="img" aria-label="Deux escaliers 1 + 2 + … + n s’emboîtent en un rectangle de n sur n + 1"><g class="sc"></g></svg></div>`;
 const N=q(el,'input'),go=q(el,'.go');
 const draw=()=>{const n=+N.value,s=Math.min(18,276/(2*n),196/(n+1)),x0=14,y0=222,dx=lerp(n*s+16,0,doux(p));let o='';
  for(let i=1;i<=n;i++){for(let j=0;j<i;j++)o+=`<rect x="${x0+(i-1)*s}" y="${y0-(j+1)*s}" width="${s-1}" height="${s-1}" rx="1.5" fill="#2433a8" fill-opacity=".7"/>`;
   for(let j=i;j<=n;j++)o+=`<rect x="${(x0+(i-1)*s+dx).toFixed(1)}" y="${y0-(j+1)*s}" width="${s-1}" height="${s-1}" rx="1.5" fill="#d97a00" fill-opacity=".75"/>`}
  if(p>=1)o+=tx(x0+n*s/2,y0+14,`${n} colonnes`,'middle','var(--ink)',11)+tx(x0+n*s+6,y0-(n+1)*s/2,`${n+1} lignes`,'start','var(--ink)',11);
  q(el,'.sc').innerHTML=o};
 const up=()=>{const n=+N.value,S=n*(n+1)/2;q(el,'.vn').textContent=n;
  q(el,'.wbig').innerHTML=p>=1?`2S = ${n} × ${n+1} = ${n*(n+1)}<br>S = <b>${S}</b>`:`S = 1 + 2 + … + ${n} = ?`;
  q(el,'.wnote').textContent=p>=1?`Les deux escaliers forment un rectangle de ${n} × ${n+1} carreaux : c’est le double de la somme. Donc 1 + 2 + … + n = n(n + 1)/2.`:'En bleu, l’escalier 1 + 2 + … + n. En orange, le même escalier, retourné. Assemble-les.';go.textContent=p>=1?'Séparer':'Retourner et assembler'};
 go.addEventListener('click',()=>{stop();const a=p>=1?1:0;go.disabled=true;stop=joue(el,1.4,x=>{p=a?1-x:x;draw()},()=>{go.disabled=false;up()})});
 N.addEventListener('input',()=>{stop();p=0;up();draw()});up();draw()};

ILL.arbre=(()=>{const E=['salade','pastels'],P=['thiéb','yassa','mafé'],D=['thiakry','fruit'];let o='',k=0;const Y0=40;
 E.forEach((e,i)=>{const ye=Y0+i*140+57;o+=`<path d="M58 160L118 ${ye}" stroke="#8f95c4" stroke-width="2"/>`;
  P.forEach((pp,j)=>{const yp=ye+(j-1)*44;o+=`<path d="M170 ${ye}L224 ${yp}" stroke="#8f95c4" stroke-width="2"/>`;
   D.forEach((d,l)=>{const yd=yp+(l?11:-11);k++;o+=`<path d="M266 ${yp}L326 ${yd}" stroke="#8f95c4" stroke-width="1.5"/><text x="330" y="${yd+4}" font-size="11" fill="var(--ink)">${d}</text><text x="398" y="${yd+4}" font-size="10" fill="var(--soft)">${k}</text>`});
   o+=`<text x="228" y="${yp+4}" font-size="12" font-weight="700" fill="#2433a8">${pp}</text>`});
  o+=`<text x="120" y="${ye+4}" font-size="12" font-weight="700" fill="#c8203a">${e}</text>`});
 return`<svg viewBox="0 0 430 330" role="img" aria-label="Arbre des menus : 2 entrées, puis 3 plats, puis 2 desserts, soit 12 menus">
 <g font-size="11" fill="var(--soft)" text-anchor="middle"><text x="140" y="18">entrée : 2</text><text x="246" y="18">plat : 3</text><text x="350" y="18">dessert : 2</text></g>
 <circle cx="50" cy="160" r="6" fill="var(--ink)"/><text x="40" y="180" font-size="11" text-anchor="middle" fill="var(--ink)">menu</text>${o}
 <text x="215" y="324" font-size="14" font-weight="700" text-anchor="middle" fill="var(--ink)">2 × 3 × 2 = 12 menus</text></svg>`})();

ILL.pascal=(()=>{const C=(n,p)=>{let r=1;for(let i=0;i<p;i++)r=r*(n-i)/(i+1);return r};let o='';
 for(let n=0;n<=6;n++)for(let p=0;p<=n;p++){const x=185+(p-n/2)*38,y=26+n*34,hi=(n==5&&p==2),up=(n==4&&(p==1||p==2));
  o+=`<circle cx="${x}" cy="${y}" r="14" fill="${hi?'#ffd84d':up?'#c9d0ff':'var(--paper)'}" stroke="${hi?'#b58900':up?'#2433a8':'var(--line)'}" stroke-width="2"/><text x="${x}" y="${y+4.5}" font-size="12" font-weight="700" text-anchor="middle" fill="var(--ink)">${C(n,p)}</text>`}
 for(let n=0;n<=6;n++)o+=`<text x="8" y="${30+n*34}" font-size="10" fill="var(--soft)">n = ${n}</text>`;
 return`<svg viewBox="0 0 360 290" role="img" aria-label="Triangle de Pascal : chaque nombre est la somme des deux nombres au-dessus">${o}
 <path d="M151 175L161 184M181 175L171 184" stroke="#b58900" stroke-width="2.5" stroke-linecap="round"/>
 <text x="185" y="282" font-size="13" font-weight="700" text-anchor="middle" fill="#8a6a00">4 + 6 = 10 : la somme des deux du dessus</text></svg>`})();

W.denb=el=>{const iN=nid('n'),iP=nid('p');let stop=()=>{},md=0;
 const M=[['Ordre, répétitions permises','p-listes'],['Ordre, sans répétition','arrangements'],['Sans ordre, sans répétition','combinaisons']];
 el.innerHTML=`<div class="wg"><div class="wctl">${btns(...M.map((m,i)=>['m'+i,m[0]]))}
 <label for="${iN}">Nombre de lettres n : <b class="vn"></b></label><input type="range" id="${iN}" min="3" max="5" step="1" value="4">
 <label for="${iP}">Nombre de tirages p : <b class="vp"></b></label><input type="range" id="${iP}" min="1" max="3" step="1" value="2">
 <p class="wbig" style="font-size:clamp(17px,2vw,21px)"></p><p class="wnote"></p></div>
 <div class="lst" style="display:flex;flex-wrap:wrap;gap:4px;align-content:flex-start;max-height:340px;overflow:auto" aria-live="polite"></div></div>`;
 const N=q(el,'#'+iN),P=q(el,'#'+iP),B=M.map((_,i)=>q(el,'.m'+i)),lst=q(el,'.lst');
 const up=()=>{stop();const n=+N.value,p=+P.value,L='ABCDE'.slice(0,n).split('');q(el,'.vn').textContent=n;q(el,'.vp').textContent=p;B.forEach((b,i)=>b.setAttribute('aria-pressed',i==md?'true':'false'));
  let R=[[]];for(let k=0;k<p;k++)R=R.flatMap(r=>L.filter(x=>md==0||!r.includes(x)).map(x=>[...r,x]));
  const keep=r=>md<2||r.every((x,i)=>!i||r[i-1]<x),nk=R.filter(keep).length,fact=[1,1,2,6][p];
  lst.innerHTML=R.map(r=>{const k=keep(r);return`<span style="display:inline-block;padding:3px 7px;border-radius:7px;font:700 15px/1.3 ui-monospace,monospace;letter-spacing:1px;background:${k?'#c9d0ff':'#eeeef3'};color:${k?'var(--ink)':'#9a9ab0'};${k?'':'text-decoration:line-through;'}opacity:0">${r.join('')}</span>`}).join('');
  const A=R.length,prod=[...Array(p)].map((_,i)=>n-i).join(' × ');
  q(el,'.wbig').innerHTML=md==0?`n<sup>p</sup> = ${n}<sup>${p}</sup> = <b>${nk}</b>`:md==1?`A<sub>${n}</sub><sup>${p}</sup> = ${prod} = <b>${nk}</b>`:`C<sub>${n}</sub><sup>${p}</sup> = ${frac('A<sub>'+n+'</sub><sup>'+p+'</sup>',p+'!')} = ${frac(A,fact)} = <b>${nk}</b>`;
  q(el,'.wnote').textContent=md==0?`Chaque tirage a ${n} possibilités, et on en fait ${p} : ${n} multiplié ${p} fois par lui-même. AA est permis.`:md==1?`${n} choix pour la première lettre, puis une de moins à chaque tirage, car on ne répète pas. AB et BA sont deux résultats différents.`:`On part des ${A} arrangements, et on barre ceux qui ne sont que des réarrangements d’un même groupe. Chaque groupe apparaît ${fact} fois (p! = ${fact}) : il en reste ${A} ÷ ${fact} = ${nk}.`;
  const S=[...lst.children];stop=joue(el,Math.min(2.2,.4+S.length*.03),x=>S.forEach((c,i)=>c.style.opacity=x*S.length>=i?1:0))};
 B.forEach((b,i)=>b.addEventListener('click',()=>{md=i;up()}));[N,P].forEach(x=>x.addEventListener('input',up));up()};

ILL.cercpy=`<svg viewBox="0 0 330 240" role="img" aria-label="Le cercle de centre Omega : le triangle rectangle de côtés x − a et y − b a pour hypoténuse le rayon r">
 <circle cx="140" cy="130" r="92" fill="#c9d0ff" fill-opacity=".25" stroke="#2433a8" stroke-width="2.5"/>
 <path d="M140 130H215.4V77.2Z" fill="#ffe58a" fill-opacity=".6" stroke="var(--ink)" stroke-width="2" stroke-linejoin="round"/><path d="M207.4 130v-8h8" fill="none" stroke="var(--ink)" stroke-width="1.5"/>
 <circle cx="140" cy="130" r="4.5" fill="var(--ink)"/><circle cx="215.4" cy="77.2" r="5" fill="#c8203a"/>
 <g font-weight="700"><text x="132" y="150" font-size="14" text-anchor="end" fill="var(--ink)">Ω(a ; b)</text><text x="222" y="72" font-size="14" fill="#c8203a">M(x ; y)</text>
 <text x="178" y="148" font-size="12" text-anchor="middle" fill="var(--ink)">x − a</text><text x="210" y="120" font-size="12" text-anchor="end" fill="var(--ink)">y − b</text><text x="168" y="98" font-size="13" fill="#2433a8">r</text></g>
 <text x="165" y="234" font-size="13" font-weight="700" text-anchor="middle" fill="var(--ink)">(x − a)² + (y − b)² = r²</text></svg>`;

W.cercq=el=>{const N=['a','b','c'],I=N.map(nid),R=rep(-6,6,-6,6,{W:300,H:300}),V=[1,-1,-2];
 el.innerHTML=`<div class="wg"><div class="wctl"><p class="small mut" style="margin:0">x² + y² − 2ax − 2by + c = 0</p>${N.map((n,i)=>`<label for="${I[i]}">${n} : <b class="v${n}"></b></label><input type="range" id="${I[i]}" min="${n=='c'?-10:-3}" max="${n=='c'?14:3}" step="1" value="${V[i]}">`).join('')}
 <p class="wbig" style="font-size:clamp(16px,1.9vw,19px)"></p><p class="wnote"></p></div>
 <svg class="wsvg graph" viewBox="0 0 ${R.W} ${R.H}" role="img" aria-label="Le cercle, le point ou rien, selon le signe de a² + b² − c">${R.g}<g ${R.clip}><circle class="cc" fill="#c9d0ff" fill-opacity=".3" stroke="#2433a8" stroke-width="3"/><path class="rr" stroke="#c8203a" stroke-width="2"/></g><circle class="om" r="4.5" fill="var(--ink)"/><text class="to" font-size="13" font-weight="700" fill="var(--ink)">Ω</text></svg></div>`;
 const r=N.map((_,i)=>q(el,'#'+I[i])),u=R.X(1)-R.X(0);
 const t=(k,v)=>k?(k<0?' − ':' + ')+(Math.abs(k)==1&&v?'':Math.abs(k))+v:'',pa=(v,a)=>a?`(${v} ${a>0?'−':'+'} ${Math.abs(a)})²`:`${v}²`;
 const up=()=>{const[a,b,c]=r.map(x=>+x.value),k=a*a+b*b-c;N.forEach((n,i)=>q(el,'.v'+n).textContent=sg([a,b,c][i]));
  const cc=q(el,'.cc'),om=q(el,'.om'),to=q(el,'.to'),rr=q(el,'.rr');om.setAttribute('cx',R.X(a));om.setAttribute('cy',R.Y(b));to.setAttribute('x',R.X(a)+7);to.setAttribute('y',R.Y(b)-7);
  cc.style.display=k>0?'':'none';om.style.display=to.style.display=k>=0?'':'none';
  if(k>0){const rad=Math.sqrt(k);cc.setAttribute('cx',R.X(a));cc.setAttribute('cy',R.Y(b));cc.setAttribute('r',rad*u);rr.setAttribute('d',`M${R.X(a)} ${R.Y(b)}h${rad*u}`)}else rr.setAttribute('d','');
  q(el,'.wbig').innerHTML=`x² + y²${t(-2*a,'x')}${t(-2*b,'y')}${t(c,'')} = 0<br>⇔ ${pa('x',a)} + ${pa('y',b)} = ${a*a} + ${b*b} ${c<0?'+ '+(-c):'− '+c} = <b>${sg(k)}</b>`;
  q(el,'.wnote').textContent=k>0?`${k} > 0 : c’est le cercle de centre Ω(${sg(a)} ; ${sg(b)}) et de rayon √${k}${Number.isInteger(Math.sqrt(k))?' = '+Math.sqrt(k):' ≈ '+nfr(Math.sqrt(k),2)}.`:k==0?`Le membre de droite est nul : seul le point Ω(${sg(a)} ; ${sg(b)}) convient. Le cercle a un rayon nul.`:`${sg(k)} < 0 : une somme de deux carrés ne peut pas être négative. Aucun point ne vérifie l’équation, l’ensemble est vide.`};
 r.forEach(x=>x.addEventListener('input',up));up()};

W.bilan=el=>{const ic=nid('c');let blo=0,ang=0,hm=0,I=1,Ep=9;const E=12,r=1,rp=2;
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${ic}">Charge à soulever : <b class="vc"></b></label><input type="range" id="${ic}" min="0" max="1" step="0.05" value="0.2">
 ${btns(['bl','Bloquer le moteur'])}<p class="wbig" style="font-size:clamp(16px,1.9vw,19px)"></p><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 340 272" role="img" aria-label="Une batterie alimente un moteur qui soulève une charge ; barres des puissances"><g class="ci">
  <path d="M60 60V30H200V52M60 100V140H200V88" fill="none" stroke="var(--ink)" stroke-width="3"/><path d="M40 72H80" stroke="var(--ink)" stroke-width="3"/><path d="M48 88H72" stroke="var(--ink)" stroke-width="7"/>
  <text x="26" y="70" font-size="14" font-weight="700" fill="#c8203a">+</text><text x="60" y="160" font-size="11" text-anchor="middle" fill="var(--soft)">E = 12 V, r = 1 Ω</text>
  <circle cx="200" cy="70" r="20" fill="var(--paper)" stroke="var(--ink)" stroke-width="3"/><text x="200" y="76" font-size="15" font-weight="700" text-anchor="middle" fill="var(--ink)">M</text><text x="200" y="160" font-size="11" text-anchor="middle" fill="var(--soft)">r′ = 2 Ω</text>
  <path d="M220 70H262" stroke="var(--ink)" stroke-width="4"/><g class="po"></g><path class="fil" stroke="var(--soft)" stroke-width="1.5"/><rect class="ms" x="276" width="24" height="20" rx="3" fill="#8a6a00"/></g>
  <g class="br"></g></svg></div>`;
 const C=q(el,'input'),bl=q(el,'.bl');
 const draw=()=>{const po=q(el,'.po'),cx=275,cy=70;po.innerHTML=`<circle cx="${cx}" cy="${cy}" r="13" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.5"/>`+[0,1,2].map(k=>{const a=ang+k*2.094;return`<path d="M${cx} ${cy}L${(cx+12*Math.cos(a)).toFixed(1)} ${(cy+12*Math.sin(a)).toFixed(1)}" stroke="var(--ink)" stroke-width="2"/>`}).join('');
  const ym=150-hm;q(el,'.fil').setAttribute('d',`M288 ${cy}V${ym}`);q(el,'.ms').setAttribute('y',ym)};
 const up=()=>{const c=+C.value;Ep=blo?0:9-6*c;I=(E-Ep)/(r+rp);const P=E*I,pr=r*I*I,pm=rp*I*I,pu=Ep*I,k=300/48,X0=20;
  q(el,'.vc').textContent=c<.3?'légère':c<.7?'moyenne':'lourde';bl.setAttribute('aria-pressed',blo?'true':'false');bl.textContent=blo?'Débloquer le moteur':'Bloquer le moteur';
  let o=tx(X0,186,`Puissance fournie EI = ${nfr(P,1)} W`,'start','var(--ink)',11),x=X0;
  [[pr,'#c8203a','chaleur, batterie'],[pm,'#d97a00','chaleur, moteur'],[pu,'var(--vert)','travail utile']].forEach(([v,cl,l],i)=>{o+=`<rect x="${x.toFixed(1)}" y="194" width="${(v*k).toFixed(1)}" height="22" fill="${cl}"/>`;o+=`<rect x="${X0}" y="${226+i*15}" width="10" height="10" fill="${cl}"/>`+tx(X0+14,235+i*15,`${l} : ${nfr(v,1)} W`,'start','var(--ink)',9,400);x+=v*k});
  q(el,'.br').innerHTML=o;
  q(el,'.wbig').innerHTML=`E′ = ${nfr(Ep,1)} V · I = ${frac('E − E′','r + r′')} = <b>${nfr(I,2)} A</b><br>rendement : ${frac('E′I','EI')} = <b>${nfr(100*pu/P,0)} %</b>`;
  q(el,'.wnote').textContent=blo?'Moteur bloqué : il ne tourne plus, E′ = 0. Le courant monte à 4 A et toute l’énergie part en chaleur : un moteur bloqué grille vite.':`Plus la charge est lourde, plus le moteur ralentit : E′ baisse, le courant augmente, et les pertes rI² + r′I² grandissent plus vite que le travail utile.`;if(calme)draw()};
 C.addEventListener('input',up);bl.addEventListener('click',()=>{blo=!blo;up()});up();draw();
 anime(el,dt=>{const w=Ep/9*6;ang+=w*dt;hm=(hm+w*dt*6)%60;draw()})};

W.cond=el=>{const ic=nid('c'),iu=nid('u');let stop=()=>{},s=0,dir=0,cur=0,hist=[],t=0,d0=0;
 const PC=[[180,95],[180,40],[60,40],[60,200],[180,200],[180,125]],PD=[[180,125],[180,200],[300,200],[300,40],[180,40],[180,95]];
 const along=(P,d)=>{const S=P.slice(1).map((p,i)=>[P[i],p,Math.hypot(p[0]-P[i][0],p[1]-P[i][1])]),L=S.reduce((a,x)=>a+x[2],0);d=((d%L)+L)%L;for(const[a,b,l]of S){if(d<=l)return[a[0]+(b[0]-a[0])*d/l,a[1]+(b[1]-a[1])*d/l];d-=l}return P[0]};
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${ic}">Capacité C : <b class="vc"></b></label><input type="range" id="${ic}" min="10" max="100" step="10" value="50">
 <label for="${iu}">Tension de la pile U : <b class="vu"></b></label><input type="range" id="${iu}" min="2" max="12" step="1" value="9">
 ${btns(['ch','Charger'],['de','Décharger dans la lampe'])}<p class="wbig" style="font-size:clamp(16px,1.9vw,19px)"></p><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 360 320" role="img" aria-label="Un condensateur se charge sur une pile puis se décharge dans une lampe ; courbe de sa tension">
  <path d="M60 40H140M220 40H300V112M300 148V200H60V128M60 104V40M180 40V95M180 125V200" fill="none" stroke="var(--ink)" stroke-width="3"/>
  <path d="M40 106H80" stroke="var(--ink)" stroke-width="3"/><path d="M48 124H72" stroke="var(--ink)" stroke-width="7"/><text x="26" y="104" font-size="14" font-weight="700" fill="#c8203a">+</text>
  <path d="M150 95H210M150 125H210" stroke="var(--ink)" stroke-width="5"/>${lampe(300,130,'lp')}
  <circle cx="180" cy="40" r="4" fill="var(--ink)"/><circle cx="140" cy="40" r="4" fill="var(--ink)"/><circle cx="220" cy="40" r="4" fill="var(--ink)"/><path class="sw" stroke="var(--ink)" stroke-width="3.5" stroke-linecap="round"/>
  <g class="qq"></g><g class="el"></g>${tx(100,30,'charge','middle','var(--soft)',10,400)+tx(260,30,'décharge','middle','var(--soft)',10,400)}
  <text class="tu" x="230" y="116" font-size="13" font-weight="700" fill="#2433a8"></text>
  <path d="M30 305H340M30 305V228" stroke="var(--ink)" stroke-width="1.3"/>${tx(336,318,'t','end','var(--soft)',10,400)+tx(34,232,'u','start','var(--soft)',10,400)}<path class="cu" fill="none" stroke="#2433a8" stroke-width="2.5"/></svg></div>`;
 const Ci=q(el,'#'+ic),Ui=q(el,'#'+iu),ch=q(el,'.ch'),de=q(el,'.de');
 const draw=()=>{const U=+Ui.value,n=Math.round(6*s),sw=q(el,'.sw');sw.setAttribute('d',dir>=0?'M180 40L146 28':'M180 40L214 28');
  let o='';for(let i=0;i<n;i++){const x=157.5+i*9;o+=tx(x,88,'+','middle','#c8203a',12)+tx(x,141,'−','middle','#2433a8',14)}q(el,'.qq').innerHTML=o;
  q(el,'.tu').textContent='u = '+nfr(s*U,1)+' V';q(el,'.lp').setAttribute('fill-opacity',dir<0?Math.min(1,cur*3).toFixed(2):'0');
  q(el,'.el').innerHTML=cur>.02&&!calme?[...Array(6)].map((_,k)=>{const[x,y]=along(dir>0?PC:PD,d0+k*60);return`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" fill="#ffd84d" stroke="#8a6a00"/>`}).join(''):'';
  q(el,'.cu').setAttribute('d',hist.length?'M'+hist.map(([tt,v])=>`${(30+tt*30).toFixed(1)} ${(305-v*72).toFixed(1)}`).join('L'):'')};
 const up=()=>{const C=+Ci.value,U=+Ui.value,qv=C*1e-6*U*s,En=.5*C*1e-6*(U*s)**2;q(el,'.vc').textContent=C+' µF';q(el,'.vu').textContent=U+' V';
  q(el,'.wbig').innerHTML=`q = C × u = ${C} × 10<sup>−6</sup> × ${nfr(U*s,1)} = <b>${sci(qv)} C</b><br>W = ½ C u² = <b>${sci(En)} J</b>`;
  q(el,'.wnote').textContent=dir>0&&s<.99?'Les électrons quittent l’armature du haut et s’entassent sur celle du bas. Plus il y en a, plus ils repoussent les suivants : la tension monte de moins en moins vite.':s>=.99?`Chargé : la tension vaut celle de la pile et le courant s’est arrêté. Double U : q double, mais l’énergie est multipliée par 4.`:dir<0?'Le condensateur rend ses électrons à travers la lampe : elle brille fort au début, puis s’éteint quand il est vide.':'Le condensateur est vide. Charge-le sur la pile.';
  ch.disabled=s>=.99;de.disabled=s<.05};
 const run=sens=>{stop();dir=sens;if(sens>0)hist=[];const s0=s;stop=joue(el,3,p=>{const e=Math.exp(-5*p);const sn=sens>0?1-(1-s0)*e:s0*e;cur=Math.abs(sn-s)*60;s=sn;d0+=cur*8;hist.push([sens>0?p*5:5+p*5,s]);draw();up()},()=>{cur=0;s=sens>0?1:0;draw();up()})};
 ch.addEventListener('click',()=>run(1));de.addEventListener('click',()=>run(-1));[Ci,Ui].forEach(x=>x.addEventListener('input',()=>{up();draw()}));up();draw()};

W.aop=el=>{const im=nid('m'),ie=nid('e'),ir=nid('r'),US=14;
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${im}">Montage</label><select id="${im}"><option value="inv">inverseur</option><option value="non">non inverseur</option><option value="sui">suiveur</option></select>
 <label for="${ie}">Tension d’entrée u<sub>e</sub> : <b class="ve"></b></label><input type="range" id="${ie}" min="-5" max="5" step="0.1" value="1.5">
 <label for="${ir}" class="lr">R<sub>2</sub> : <b class="vr"></b> (R<sub>1</sub> = 10 kΩ)</label><input type="range" id="${ir}" min="0" max="50" step="1" value="22">
 <p class="wbig" style="font-size:clamp(17px,2vw,21px)"></p><p class="wnote"></p></div>
 <div class="st" style="gap:10px"><svg class="wsvg" viewBox="0 0 340 190" role="img" aria-label="Schéma du montage à amplificateur opérationnel"><g class="sch"></g></svg>
 <svg class="wsvg graph" viewBox="0 0 260 180" role="img" aria-label="Caractéristique de transfert : u s en fonction de u e"><g class="gr"></g></svg></div></div>`;
 const S=q(el,'select'),E=q(el,'#'+ie),Rr=q(el,'#'+ir);
 const res=(x,y,v)=>v?`<rect x="${x-10}" y="${y-22}" width="20" height="44" rx="2" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.5"/>`:`<rect x="${x-22}" y="${y-9}" width="44" height="18" rx="2" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.5"/>`;
 const gnd=(x,y)=>`<path d="M${x} ${y}v10M${x-12} ${y+10}h24M${x-7} ${y+15}h14M${x-3} ${y+20}h6" stroke="var(--ink)" stroke-width="2"/>`;
 const up=()=>{const m=S.value,ue=Math.round(+E.value*10)/10,R2=+Rr.value,A=m=='inv'?-R2/10:m=='non'?1+R2/10:1,th=A*ue,us=Math.max(-US,Math.min(US,th)),sat=Math.abs(th)>US;
  q(el,'.ve').textContent=sg(ue)+' V';q(el,'.vr').textContent=R2+' kΩ';q(el,'.lr').style.display=Rr.style.display=m=='sui'?'none':'';
  const W_='stroke="var(--ink)" stroke-width="2.5" fill="none"';let o=`<path d="M150 50L150 150L230 100Z" fill="#c9d0ff" fill-opacity=".5" stroke="var(--ink)" stroke-width="2.5" stroke-linejoin="round"/>`+tx(158,84,'−','middle','var(--ink)',16)+tx(158,126,'+','middle','var(--ink)',16)+tx(200,105,'▷∞','middle','var(--soft)',11,400);
  o+=`<path d="M230 100H300" ${W_}/><circle cx="300" cy="100" r="4" fill="var(--ink)"/>`+tx(306,96,`u<tspan font-size="9" dy="3">s</tspan>`,'start','#c8203a',14);
  if(m=='inv')o+=`<path d="M24 80H118M118 80H150M128 80V30H250V100M150 120H130V140" ${W_}/>`+res(70,80)+res(190,30)+gnd(130,140)+tx(70,104,'R₁','middle','var(--ink)',12)+tx(190,54,'R₂','middle','var(--ink)',12)+`<circle cx="24" cy="80" r="4" fill="var(--ink)"/>`+tx(14,70,`u<tspan font-size="9" dy="3">e</tspan>`,'start','#2433a8',14);
  else if(m=='non')o+=`<path d="M24 120H150M150 80H40M128 80V30H250V100" ${W_}/>`+res(80,80)+gnd(40,80)+res(190,30)+tx(80,104,'R₁','middle','var(--ink)',12)+tx(190,54,'R₂','middle','var(--ink)',12)+`<circle cx="24" cy="120" r="4" fill="var(--ink)"/>`+tx(14,110,`u<tspan font-size="9" dy="3">e</tspan>`,'start','#2433a8',14);
  else o+=`<path d="M24 120H150M150 80H128V30H250V100" ${W_}/><circle cx="24" cy="120" r="4" fill="var(--ink)"/>`+tx(14,110,`u<tspan font-size="9" dy="3">e</tspan>`,'start','#2433a8',14);
  o+=tx(170,182,`alimentation ±15 V · U_sat = ${US} V`,'middle','var(--soft)',10,400);q(el,'.sch').innerHTML=o;
  const gx=v=>130+v*22,gy=v=>90-v*5.2;let g=`<path d="M10 90H250M130 10V172" stroke="var(--ink)" stroke-width="1.2"/><path d="M10 ${gy(US)}H250M10 ${gy(-US)}H250" stroke="#c8203a" stroke-dasharray="4 4"/>`+tx(248,gy(US)-4,'+U_sat','end','#c8203a',9,400)+tx(248,gy(-US)+12,'−U_sat','end','#c8203a',9,400)+tx(250,104,'u_e','end','var(--soft)',10,400)+tx(136,18,'u_s','start','var(--soft)',10,400);
  g+=`<path d="${[...Array(101)].map((_,i)=>{const v=-5+i/10,y=Math.max(-US,Math.min(US,A*v));return(i?'L':'M')+gx(v).toFixed(1)+' '+gy(y).toFixed(1)}).join('')}" fill="none" stroke="#2433a8" stroke-width="2.5"/><circle cx="${gx(ue)}" cy="${gy(us)}" r="5.5" fill="#c8203a" stroke="var(--paper)" stroke-width="2"/>`;
  q(el,'.gr').innerHTML=g;
  const f=m=='inv'?`u<sub>s</sub> = −${frac('R₂','R₁')} u<sub>e</sub> = ${sg(A)} × ${par(ue)}`:m=='non'?`u<sub>s</sub> = (1 + ${frac('R₂','R₁')}) u<sub>e</sub> = ${nfr(A,2)} × ${par(ue)}`:`u<sub>s</sub> = u<sub>e</sub>`;
  q(el,'.wbig').innerHTML=`${f}<br>u<sub>s</sub> = <b>${sg(Math.round(us*100)/100)} V</b>${sat?' (saturé)':''}`;
  q(el,'.wnote').textContent=sat?`Le calcul donne ${nfr(th,1)} V, mais la sortie ne peut pas dépasser ${US} V en valeur absolue : l’AOP est saturé, la formule ne s’applique plus.`:m=='inv'?'V⁺ = 0, donc V⁻ = 0 : le courant u_e/R₁ traverse R₂. La sortie est de signe opposé à l’entrée, amplifiée R₂/R₁ fois.':m=='non'?'L’entrée arrive sur E⁺. La sortie est de même signe, amplifiée 1 + R₂/R₁ fois : jamais moins que 1.':'La sortie recopie l’entrée, mais sans prendre de courant à la source : utile pour ne pas la perturber.'};
 S.addEventListener('change',up);[E,Rr].forEach(x=>x.addEventListener('input',up));up()};

W.lentille=el=>{const ia=nid('a'),iF=nid('f'),X0=170,Y0=130,kx=3.2,ky=12,H=3;
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${ia}">Distance de l’objet à la lentille : <b class="va"></b></label><input type="range" id="${ia}" min="2" max="45" step="0.5" value="30">
 <label for="${iF}">Distance focale f′ : <b class="vf"></b></label><input type="range" id="${iF}" min="5" max="20" step="1" value="10">
 <p class="wbig" style="font-size:clamp(16px,1.9vw,19px)"></p><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 380 250" role="img" aria-label="Construction de l’image d’un objet par une lentille convergente avec trois rayons"><defs><clipPath id="${ia}c"><rect x="0" y="0" width="380" height="250"/></clipPath></defs><g class="sc" clip-path="url(#${ia}c)"></g></svg></div>`;
 const A_=q(el,'#'+ia),F_=q(el,'#'+iF);
 const X=x=>X0+x*kx,Y=y=>Y0-y*ky,L=(x1,y1,x2,y2,c,d)=>`<path d="M${X(x1).toFixed(1)} ${Y(y1).toFixed(1)}L${X(x2).toFixed(1)} ${Y(y2).toFixed(1)}" stroke="${c}" stroke-width="${d?1.5:2}"${d?' stroke-dasharray="5 4"':''}/>`;
 const fl=(x,h,c,d)=>{const y2=Y(h),s=h>0?1:-1;return`<path d="M${X(x)} ${Y0}V${y2+s*2}" stroke="${c}" stroke-width="3"${d?' stroke-dasharray="5 3"':''}/><path d="M${X(x)-6} ${y2+s*9}L${X(x)} ${y2}L${X(x)+6} ${y2+s*9}" fill="none" stroke="${c}" stroke-width="3"/>`};
 const up=()=>{const oa=-(+A_.value),f=+F_.value,inv=1/f+1/oa,oai=Math.abs(inv)<1e-9?Infinity:1/inv,g=oai/oa,hi=g*H,xr=(380-X0)/kx,xl=-X0/kx;
  q(el,'.va').textContent=nfr(-oa)+' cm';q(el,'.vf').textContent=f+' cm';
  let o=`<path d="M0 ${Y0}H380" stroke="var(--ink)" stroke-width="1.2"/><path d="M${X0} 22V238" stroke="#2433a8" stroke-width="3"/><path d="M${X0-8} 32L${X0} 22L${X0+8} 32M${X0-8} 228L${X0} 238L${X0+8} 228" fill="none" stroke="#2433a8" stroke-width="3"/>`;
  [[-f,'F'],[f,'F′']].forEach(([x,n])=>o+=`<path d="M${X(x)} ${Y0-5}v10" stroke="var(--ink)" stroke-width="2"/>`+tx(X(x),Y0+20,n,'middle','var(--ink)',12));o+=tx(X0+6,Y0+18,'O','start','var(--ink)',12);
  const C1='#d97a00',C2='#c8203a',C3='var(--vert)';
  o+=L(oa,H,xr,H*xr/oa,C1);
  o+=L(oa,H,0,H,C2)+L(0,H,xr,H-H*xr/f,C2);
  const yJ=H*f/(f+oa);if(isFinite(yJ)&&Math.abs(yJ)<9){o+=L(oa,H,0,yJ,C3)+L(0,yJ,xr,yJ,C3);if(oa>-f)o+=L(-f,0,oa,H,C3,1)}
  if(isFinite(oai)&&oai<0){o+=L(oa,H,oai,hi,C1,1)+L(0,H,oai,hi,C2,1)+(Math.abs(yJ)<9?L(0,yJ,oai,yJ,C3,1):'')}
  o+=fl(oa,H,'var(--ink)')+tx(X(oa),Y0+18,'A','middle','var(--ink)',12)+tx(X(oa)-8,Y(H)-4,'B','end','var(--ink)',12);
  if(isFinite(oai)&&Math.abs(hi)<9.5&&oai<xr&&oai>xl)o+=fl(oai,hi,'#2433a8',oai<0)+tx(X(oai)+8,Y(hi)+(hi>0?-4:12),'B′','start','#2433a8',12);
  q(el,'.sc').innerHTML=o;
  const fm=v=>nfr(v,1);
  q(el,'.wbig').innerHTML=!isFinite(oai)?'Objet au foyer : <b>image à l’infini</b>':`OA′ = ${frac('1',`${frac('1',f)} + ${frac('1',sg(oa))}`)} ≈ <b>${sg(Math.round(oai*10)/10)} cm</b><br>γ = ${frac('OA′','OA')} ≈ <b>${sg(Math.round(g*100)/100)}</b>`;
  q(el,'.wnote').textContent=!isFinite(oai)?'Les rayons ressortent tous parallèles : ils ne se croisent jamais. On ne peut pas former d’image nette.':oai<0?`L’objet est entre F et la lentille : les rayons divergent en sortant. Leurs prolongements, en pointillés, se croisent du côté de l’objet : l’image est virtuelle, droite et ${Math.abs(g)>1?'agrandie':'réduite'}. C’est une loupe.`:`Image réelle, renversée (γ < 0), ${Math.abs(g)>1.02?'agrandie':Math.abs(g)<.98?'réduite':'de même taille'}${Math.abs(hi)>=9.5||oai>=xr?', et trop loin pour être dessinée ici':''}. On pourrait la recueillir sur un écran placé à ${fm(oai)} cm.`};
 [A_,F_].forEach(x=>x.addEventListener('input',up));up()};

W.pile=el=>{const i1=nid('a'),i2=nid('b');let stop=()=>{},p=0,d0=0;
 const MT={Zn:['zinc',-.76,'#9aa5ad','#eef3f7','Zn²⁺'],Fe:['fer',-.44,'#6f747b','#d6ecd0','Fe²⁺'],Pb:['plomb',-.13,'#5c6470','#eef1f4','Pb²⁺'],Cu:['cuivre',.34,'#c86a3a','#7fb2ec','Cu²⁺'],Ag:['argent',.8,'#cfd5dc','#f1f4f6','Ag⁺']};
 const K=Object.keys(MT);
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${i1}">Demi-pile de gauche</label><select id="${i1}">${K.map(k=>`<option value="${k}">${MT[k][0]} dans ${MT[k][4]}</option>`).join('')}</select>
 <label for="${i2}">Demi-pile de droite</label><select id="${i2}">${K.map(k=>`<option value="${k}">${MT[k][0]} dans ${MT[k][4]}</option>`).join('')}</select>
 ${btns(['go','Faire fonctionner une heure'])}<p class="wbig" style="font-size:clamp(16px,1.9vw,19px)"></p><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 340 250" role="img" aria-label="Pile : deux demi-piles reliées par un pont salin et un fil avec un voltmètre"><g class="sc"></g><g class="ee"></g></svg></div>`;
 const S1=q(el,'#'+i1),S2=q(el,'#'+i2),go=q(el,'.go');S1.value='Zn';S2.value='Cu';
 const WP=[[80,128],[80,40],[260,40],[260,128]];
 const draw=()=>{const a=S1.value,b=S2.value,ok=a!=b,neg=ok?(MT[a][1]<MT[b][1]?0:1):-1,ma=[MT[a],MT[b]];let o='';
  [[30,a],[210,b]].forEach(([x,m],i)=>{const an=i==neg,ca=i!=neg&&ok,[,,mc,sc]=MT[m];let col=sc;if(m=='Cu'&&ca)col=melc(sc,'#eef3f7',p*.6);if(an&&m=='Cu')col=melc(sc,'#3f86d8',p*.5);
   o+=`<path d="M${x} 120V220H${x+100}V120" fill="none" stroke="var(--ink)" stroke-width="2.5"/><rect x="${x+2}" y="140" width="96" height="78" fill="${col}" fill-opacity=".8"/>`;
   const w=an?lerp(16,9,p):16,dep=ca?p*5:0;o+=`<rect x="${x+50-w/2}" y="90" width="${w}" height="118" fill="${mc}" stroke="#333" stroke-width="1.2"/>`;
   if(dep)o+=`<rect x="${x+50-w/2-dep}" y="140" width="${w+2*dep}" height="68" fill="${MT[m][2]}" stroke="#333" stroke-width="1" opacity=".9"/>`;
   o+=tx(x+50,238,`${MT[m][0]} · E° = ${sg(MT[m][1])} V`,'middle','var(--soft)',10,400);if(ok)o+=tx(x+50+(i?28:-28),112,an?'pôle −':'pôle +','middle',an?'#2433a8':'#c8203a',12)});
  o+=`<path d="M112 150V100H228V150" fill="none" stroke="#e0d6b8" stroke-width="16" stroke-linejoin="round"/><path d="M112 150V100H228V150" fill="none" stroke="var(--ink)" stroke-width="1" stroke-dasharray="2 3"/>`+tx(170,84,'pont salin','middle','var(--soft)',10,400);
  o+=`<path d="M80 90V40H150M190 40H260V90" fill="none" stroke="var(--ink)" stroke-width="3"/><circle cx="170" cy="40" r="20" fill="var(--paper)" stroke="var(--ink)" stroke-width="3"/>`+tx(170,45,ok?nfr(Math.abs(MT[b][1]-MT[a][1]),2)+' V':'0 V','middle','var(--ink)',12);
  q(el,'.sc').innerHTML=o};
 const up=()=>{stop();p=0;go.disabled=false;const a=S1.value,b=S2.value;draw();
  if(a==b){q(el,'.wbig').innerHTML='Deux demi-piles identiques : <b>E = 0 V</b>';q(el,'.wnote').textContent='Il faut deux couples différents : c’est leur écart de potentiel qui pousse les électrons.';go.disabled=true;return}
  const[n,pl]=MT[a][1]<MT[b][1]?[a,b]:[b,a],E=MT[pl][1]-MT[n][1],cn=MT[n][4],cp=MT[pl][4],zn=cn.includes('²')?2:1,zp=cp.includes('²')?2:1,g=pgcd(zn,zp),kn=zp/g,kp=zn/g,co_=k=>k>1?k+' ':'';
  q(el,'.wbig').innerHTML=`E = E°(${pl}) − E°(${n}) = ${sg(MT[pl][1])} − ${par(MT[n][1])} = <b>${nfr(E,2)} V</b><br><span style="font-size:.85em">${co_(kn)}${n} + ${co_(kp)}${cp} → ${co_(kn)}${cn} + ${co_(kp)}${pl}</span>`;
  q(el,'.wnote').textContent=`Le ${MT[n][0]} a le plus petit E° : c’est le pôle −, il s’oxyde (${n} → ${cn} + ${zn} e⁻). Les électrons, en jaune, partent dans le fil vers le ${MT[pl][0]}, où les ions ${cp} sont réduits. Dans le pont salin, les ions ferment le circuit.`};
 go.addEventListener('click',()=>{stop();go.disabled=true;stop=joue(el,3,x=>{p=x;draw()},()=>{q(el,'.wnote').textContent+=' Au bout d’une heure : la lame du pôle − s’est amincie, celle du pôle + s’est épaissie.'})});
 [S1,S2].forEach(x=>x.addEventListener('change',up));up();
 const ee=q(el,'.ee');anime(el,dt=>{const a=S1.value,b=S2.value;if(a==b){ee.innerHTML='';return}const fwd=MT[a][1]<MT[b][1];d0+=dt*60;const L=280;
  ee.innerHTML=[...Array(6)].map((_,k)=>{let d=(d0+k*L/6)%L;if(!fwd)d=L-d;const P=d<50?[80,90-d]:d<230?[80+(d-50),40]:[260,40+(d-230)];if(P[0]>148&&P[0]<192)return'';return`<circle cx="${P[0].toFixed(1)}" cy="${P[1].toFixed(1)}" r="4" fill="#ffd84d" stroke="#8a6a00"/>`}).join('')+[...Array(3)].map((_,k)=>{const u=((d0/180+k/3)%1);const x=fwd?lerp(116,224,u):lerp(224,116,u);return`<circle cx="${x.toFixed(1)}" cy="100" r="3" fill="#c8203a"/>`}).join('')})};

W.electrolyse=el=>{const ii=nid('i');let stop=()=>{},p=0;const R=hasard(77),IO=[...Array(18)].map((_,k)=>({c:k%2,x:122+R()*96,y:150+R()*70,ph:R()})),BU=[...Array(10)].map(()=>({x:R()*10-5,t:R(),r:2+R()*2.5}));
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${ii}">Intensité : <b class="vi"></b></label><input type="range" id="${ii}" min="0.5" max="3" step="0.5" value="2">
 ${btns(['go','Faire passer le courant 30 min'])}<p class="wbig" style="font-size:clamp(16px,1.9vw,19px)"></p><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 340 250" role="img" aria-label="Électrolyse d’une solution de chlorure de cuivre : cuivre déposé à la cathode, dichlore à l’anode"><g class="sc"></g></svg></div>`;
 const Ii=q(el,'input'),go=q(el,'.go');
 const draw=()=>{const I=+Ii.value,t=1800*p,m=63.5*I*t/(2*96500),dep=m/1.78*7;
  let o=`<path d="M50 120V232H290V120" fill="none" stroke="var(--ink)" stroke-width="2.5"/><rect x="52" y="140" width="236" height="90" fill="${melc('#5aa0e6','#cfe3f6',p*I/4)}" fill-opacity=".8"/>`;
  o+=`<rect x="${100-dep}" y="80" width="${12+dep}" height="135" fill="#3d3d3d"/>${dep?`<rect x="${100-dep}" y="140" width="${dep}" height="75" fill="#c86a3a"/><rect x="112" y="140" width="${dep*.4}" height="75" fill="#c86a3a"/>`:''}<rect x="228" y="80" width="12" height="135" fill="#3d3d3d"/>`;
  o+=`<path d="M106 80V40H150M190 40H234V80" fill="none" stroke="var(--ink)" stroke-width="3"/><rect x="150" y="24" width="40" height="32" rx="4" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.5"/>`+tx(158,45,'−','middle','#2433a8',16)+tx(183,45,'+','middle','#c8203a',16);
  o+=tx(98,76,'cathode (−)','end','#2433a8',11)+tx(242,76,'anode (+)','start','#c8203a',11)+tx(170,246,'solution de chlorure de cuivre (Cu²⁺ + 2 Cl⁻)','middle','var(--soft)',10,400);
  IO.forEach(a=>{const tg=a.c?222:118,k=(p>0&&p<1)?((p*3+a.ph)%1):0,x=lerp(a.x,tg,k*.9);o+=a.c?`<circle cx="${x.toFixed(1)}" cy="${a.y.toFixed(1)}" r="4" fill="#38a845"/>`+tx(x+6,a.y-4,'−','start','#1f6b2a',9):`<circle cx="${x.toFixed(1)}" cy="${a.y.toFixed(1)}" r="5" fill="#2f6fd0"/>`+tx(x+6,a.y-5,'2+','start','#1d4a8f',8)});
  if(p>0&&p<1)BU.forEach(b=>{const u=(p*4+b.t)%1;o+=`<circle cx="${(234+b.x+3*Math.sin(u*9)).toFixed(1)}" cy="${(212-u*80).toFixed(1)}" r="${b.r.toFixed(1)}" fill="#e8f5a0" stroke="#8a9a20" stroke-width="1"/>`});
  if(p>0&&p<1)[0,1,2,3,4,5].forEach(k=>{const d=((p*6+k/6)%1)*168,pt=d<40?[234,80-d]:d<84?[234-(d-40),40]:d<128?[150-(d-84),40]:[106,40+(d-128)];o+=`<circle cx="${pt[0].toFixed(1)}" cy="${pt[1].toFixed(1)}" r="4" fill="#ffd84d" stroke="#8a6a00"/>`});
  q(el,'.sc').innerHTML=o;
  q(el,'.wbig').innerHTML=`t = ${nfr(t/60,0)} min · Q = I t = <b>${nfr(I*t,0)} C</b><br>n(e⁻) = ${frac('Q','F')} = ${nfr(I*t/96500,4)} mol · m(Cu) = <b>${nfr(m,3)} g</b>`;
  q(el,'.wnote').textContent=p==0?'Les ions sont répartis au hasard. Lance le courant.':p<1?'Les ions Cu²⁺ (bleus) vont vers la cathode, où ils captent 2 électrons et deviennent du cuivre. Les ions Cl⁻ (verts) vont vers l’anode, où ils cèdent leurs électrons et forment des bulles de dichlore.':`En 30 min sous ${nfr(I)} A : ${nfr(m,2)} g de cuivre déposé. Double l’intensité : la masse double. La solution pâlit, car les ions Cu²⁺ disparaissent.`};
 const reset=()=>{stop();p=0;go.disabled=false;q(el,'.vi').textContent=nfr(+Ii.value)+' A';draw()};
 go.addEventListener('click',()=>{stop();p=0;go.disabled=true;stop=joue(el,5,x=>{p=x;draw()},()=>{go.disabled=false})});Ii.addEventListener('input',reset);reset()};

ILL.fourneau=`<svg viewBox="0 0 380 320" role="img" aria-label="Haut fourneau : le minerai et le coke entrent en haut, l’air chaud en bas ; la fonte et le laitier sortent en bas">
 <defs><linearGradient id="hfg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe2b3"/><stop offset=".6" stop-color="#ff9a4d"/><stop offset="1" stop-color="#d9341c"/></linearGradient></defs>
 <path d="M110 30H170L190 150L180 250H100L90 150Z" fill="url(#hfg)" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/>
 <path d="M100 250V280H180V250" fill="#7a7a7a" stroke="var(--ink)" stroke-width="2.5"/><rect x="102" y="262" width="76" height="16" fill="#ff7a1c"/><rect x="102" y="252" width="76" height="10" fill="#b8b0a0"/>
 ${fleche(140,4,140,26,'var(--ink)',2.5)}<text x="148" y="16" font-size="11" font-weight="700" fill="var(--ink)">minerai + coke</text>
 ${fleche(176,58,220,50,'var(--soft)',2)}<text x="224" y="52" font-size="10" fill="var(--soft)">gaz : CO₂, CO</text>
 ${fleche(54,226,94,226,'#2433a8',2.5)}${fleche(226,226,186,226,'#2433a8',2.5)}<text x="20" y="218" font-size="10" fill="#2433a8">air chaud</text>
 ${fleche(100,270,60,290,'#d9341c',2.5)}<text x="20" y="304" font-size="11" font-weight="700" fill="#d9341c">fonte liquide</text>
 ${fleche(180,257,220,275,'#7a7a7a',2)}<text x="224" y="282" font-size="10" fill="var(--soft)">laitier</text>
 <g font-size="10" fill="var(--ink)"><text x="200" y="94">~ 400 à 800 °C</text><text x="200" y="108" font-weight="700">Fe₂O₃ + 3 CO → 2 Fe + 3 CO₂</text>
 <text x="200" y="168">~ 1500 °C</text><text x="200" y="182" font-weight="700">C + O₂ → CO₂</text><text x="200" y="196" font-weight="700">CO₂ + C → 2 CO</text></g></svg>`;

W.thermite=el=>{let stop=()=>{},p=0;const R=hasard(91),SP=[...Array(26)].map(()=>({a:-Math.PI*(.1+.8*R()),v:30+R()*60,t:R()})),GR=[...Array(40)].map(()=>({x:R()*60-30,y:R()*26,al:R()<.4}));
 const A0=[{e:'Fe',x:212,y:78},{e:'Fe',x:236,y:78},{e:'O',x:204,y:98},{e:'O',x:224,y:100},{e:'O',x:244,y:98},{e:'Al',x:296,y:76},{e:'Al',x:296,y:104}];
 const B0=[{e:'Fe',x:212,y:150},{e:'Fe',x:236,y:150},{e:'O',x:284,y:158},{e:'O',x:304,y:160},{e:'O',x:324,y:158},{e:'Al',x:292,y:138},{e:'Al',x:316,y:138}];
 el.innerHTML=`<div class="wg"><div class="wctl">${btns(['go','Allumer le mélange'])}<p class="wbig" style="font-size:clamp(16px,1.9vw,19px)"></p><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 350 250" role="img" aria-label="Aluminothermie : le mélange d’oxyde de fer et d’aluminium brûle et donne du fer liquide ; les atomes d’oxygène passent du fer à l’aluminium"><g class="sc"></g></svg></div>`;
 const go=q(el,'.go');
 const draw=()=>{const fire=seg(p,.12,.75),hot=fire>0&&fire<1?1:0,drip=seg(p,.55,1);let o='';
  o+=`<path d="M40 70H140L122 150H58Z" fill="${melc('#7a5a4a',p>=.75?'#9a9a94':'#fff6c0',hot?.9:p>=.75?1:0)}" stroke="var(--ink)" stroke-width="2.5" stroke-linejoin="round"/>`;
  if(!fire)GR.forEach(g=>o+=`<circle cx="${(90+g.x).toFixed(1)}" cy="${(110+g.y).toFixed(1)}" r="2.2" fill="${g.al?'#cfd6de':'#8b2e1c'}"/>`);
  if(hot){o+=`<ellipse cx="90" cy="70" rx="${60+10*Math.sin(p*80)}" ry="26" fill="#fff3a0" opacity=".75"/><ellipse cx="90" cy="66" rx="34" ry="16" fill="#ffffff" opacity=".9"/>`;
   SP.forEach(s=>{const u=(fire*5+s.t)%1,x=90+Math.cos(s.a)*s.v*u,y=66+Math.sin(s.a)*s.v*u+40*u*u;o+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="1.8" fill="#ffd84d"/>`})}
  if(p==0)o+=`<path d="M90 70V48" stroke="#555" stroke-width="2"/>`+tx(90,42,'mèche','middle','var(--soft)',10,400);
  if(p>0&&p<.14)o+=`<circle cx="90" cy="${lerp(46,70,p/.14)}" r="4" fill="#ffd84d"/>`;
  o+=`<path d="M50 205V232H130V205" fill="none" stroke="var(--ink)" stroke-width="2.5"/>`;
  if(drip>0){const h=24*drip;o+=`<rect x="52" y="${230-h}" width="76" height="${h}" fill="${melc('#ff7a1c','#6f747b',seg(p,.9,1))}"/>`;if(drip<1)o+=`<path d="M86 150L94 150L92 ${230-h}L88 ${230-h}Z" fill="#ff8a2c"/>`}
  o+=tx(90,246,p>=1?'fer solidifié':'moule','middle','var(--soft)',10,400);
  const P=seg(p,.2,.7),At=vole(A0,B0,P,18);o+=At.map(a=>bille(a.e,a.x,a.y,1.3)).join('');
  const lab=(x,y,s,c)=>tx(x,y,s,'middle',c,10);
  o+=P<1?lab(224,124,'Fe₂O₃','var(--ink)')+lab(296,126,'2 Al','var(--ink)')+lab(224,62,'Fe : +III','#c8203a')+lab(300,60,'Al : 0','#2433a8'):lab(224,178,'2 Fe','var(--ink)')+lab(306,182,'Al₂O₃','var(--ink)')+lab(224,124,'Fe : 0','#c8203a')+lab(304,122,'Al : +III','#2433a8');
  o+=tx(270,30,'Fe₂O₃ + 2 Al → 2 Fe + Al₂O₃','middle','var(--ink)',12)+legende(['Fe','O','Al'],210,214);
  q(el,'.sc').innerHTML=o;
  q(el,'.wbig').innerHTML=p==0?'Un mélange de poudres : oxyde de fer (rouge) et aluminium (gris)':p<.75?'La réaction démarre : <b>plus de 2000 °C</b>':'<b>Du fer liquide</b> coule dans le moule';
  q(el,'.wnote').textContent=p==0?'À froid, rien ne se passe : il faut une mèche pour amorcer la réaction.':p<1?'Les atomes d’oxygène quittent le fer pour l’aluminium, plus avide d’oxygène. Le fer passe de +III à 0 : il est réduit. L’aluminium passe de 0 à +III : il est oxydé.':'Il reste de l’alumine Al₂O₃ dans le creuset, et du fer pur dans le moule. Les cheminots versent ce fer liquide entre deux rails pour les souder.'};
 go.addEventListener('click',()=>{stop();p=0;go.disabled=true;stop=joue(el,6,x=>{p=x;draw()},()=>{go.disabled=false;go.textContent='Recommencer'})});draw()};

}
