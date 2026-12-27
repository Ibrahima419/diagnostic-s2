/* Expériences et illustrations de terminale S2. */
{
let uid=0;const nid=p=>'t'+p+'-'+(++uid);
const nfr=(x,d=2)=>(+x).toLocaleString('fr-FR',{maximumFractionDigits:d});
const sci=x=>{if(!x)return'0';const e=Math.floor(Math.log10(x)),m=x/10**e;return`${nfr(m,2)} × 10<sup>${e}</sup>`};
const calme=matchMedia('(prefers-reduced-motion: reduce)').matches;
const q=(el,s)=>el.querySelector(s);
const sg=v=>v<0?'−'+nfr(-v):nfr(v);
const frac=(a,b)=>`<span class="f"><span>${a}</span><span>${b}</span></span>`;
const pgcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a||1};
const rep=(x0,x1,y0,y1,o={})=>{const W=o.W||300,H=o.H||240,m=o.m||18,sx=o.sx||1,sy=o.sy||1,cl=nid('clip'),X=x=>m+(x-x0)/(x1-x0)*(W-2*m),Y=y=>H-m-(y-y0)/(y1-y0)*(H-2*m);
 let g=`<defs><clipPath id="${cl}"><rect x="${m}" y="${m}" width="${W-2*m}" height="${H-2*m}"/></clipPath></defs>`;
 for(let x=Math.ceil(x0/sx)*sx;x<=x1+1e-9;x+=sx)g+=`<path d="M${X(x)} ${m}V${H-m}" stroke="var(--rule)"/>`;
 for(let y=Math.ceil(y0/sy)*sy;y<=y1+1e-9;y+=sy)g+=`<path d="M${m} ${Y(y)}H${W-m}" stroke="var(--rule)"/>`;
 g+=`<path d="M${m} ${Y(0)}H${W-m}M${X(0)} ${m}V${H-m}" stroke="var(--ink)" stroke-width="1.3"/>${o.u===0?'':`<text x="${X(1)}" y="${Y(0)+13}" font-size="9" text-anchor="middle" fill="var(--soft)">1</text>`}${o.v===0?'':`<text x="${X(0)-4}" y="${Y(sy)+3}" font-size="9" text-anchor="end" fill="var(--soft)">${nfr(sy)}</text>`}`;
 const courbe=(f,n=300)=>{let d='',on=false,py=0;const L=3*(y1-y0);for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=f(x);if(!isFinite(y)){on=false;continue}const yy=Math.max(y0-L,Math.min(y1+L,y));if(on&&Math.abs(yy-py)>(y1-y0))on=false;d+=(on?'L':'M')+X(x).toFixed(1)+' '+Y(yy).toFixed(1);on=true;py=yy}return d};
 return{X,Y,g,courbe,clip:`clip-path="url(#${cl})"`,W,H,m}};
const fleche=(x1,y1,x2,y2,c,w=2.5)=>{const a=Math.atan2(y2-y1,x2-x1),h=9;return`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-width="${w}"/><path d="M${x2} ${y2}L${x2-h*Math.cos(a-.4)} ${y2-h*Math.sin(a-.4)}L${x2-h*Math.cos(a+.4)} ${y2-h*Math.sin(a+.4)}Z" fill="${c}"/>`};
const nomv=(x,y,t,c)=>`<text x="${x}" y="${y}" font-size="14" font-weight="700" fill="${c}" text-anchor="middle">${t}</text><path d="M${x-5} ${y-14}h10m-3 -3l3 3-3 3" fill="none" stroke="${c}" stroke-width="1.3"/>`;
const ressort=(x,y1,y2,n=10,a=9)=>{const h=(y2-y1-12)/n;let d=`M${x} ${y1}V${y1+6}`;for(let i=0;i<n;i++)d+=`L${x+(i%2?-a:a)} ${(y1+6+h*(i+.5)).toFixed(1)}`;return d+`L${x} ${y2-6}V${y2}`};
const anime=(el,f)=>{if(calme)return;let t0=0;const g=t=>{if(!el.isConnected)return;f(t0?(t-t0)/1000:0);t0=t;requestAnimationFrame(g)};requestAnimationFrame(g)};
const lampe=(x,y,c='g')=>`<circle cx="${x}" cy="${y}" r="15" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.5"/><circle class="${c}" cx="${x}" cy="${y}" r="12" fill="#ffb400" fill-opacity="0"/><path d="M${x-10} ${y-10}l20 20m0 -20l-20 20" stroke="var(--ink)" stroke-width="2"/>`;
const ampm=(x,y,t='A')=>`<circle cx="${x}" cy="${y}" r="13" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.5"/><text x="${x}" y="${y+5}" font-size="13" font-weight="700" text-anchor="middle" fill="var(--ink)">${t}</text>`;
const joue=(el,dur,f,fin)=>{let fini=0;if(calme){f(1);fin&&fin();return()=>{}}let t0=0;const g=t=>{if(fini||!el.isConnected)return;if(!t0)t0=t;const p=Math.min(1,(t-t0)/1000/dur);f(p);if(p<1)requestAnimationFrame(g);else{fini=1;fin&&fin()}};requestAnimationFrame(g);return()=>{fini=1}};
const doux=p=>p<.5?2*p*p:1-2*(1-p)**2;
const lerp=(a,b,p)=>a+(b-a)*p;
const seg=(p,a,b)=>Math.max(0,Math.min(1,(p-a)/(b-a)));
const ATC={H:['#f4f4f4',6],C:['#3b3b3b',9],O:['#d8262f',8.5],N:['#3456d6',8.5],Cl:['#38a845',9.5],Fe:['#c0692a',10],S:['#e3c11c',9.5],Al:['#aab4c0',10]};
const bille=(e,x,y,s=1,o=1)=>{const[c,r]=ATC[e]||['#999',8];return`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(r*s).toFixed(1)}" fill="${c}" stroke="#222" stroke-width="1.1"${o<1?` opacity="${Math.max(0,o).toFixed(2)}"`:''}/>`};
const btns=(...L)=>`<div class="wbtns">${L.map(([c,t])=>`<button type="button" class="${c}">${t}</button>`).join('')}</div>`;
const tx=(x,y,s,a='start',c='var(--ink)',f=12,w=700)=>`<text x="${x}" y="${y}" font-size="${f}" font-weight="${w}" text-anchor="${a}" fill="${c}">${s}</text>`;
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
/* fin des outils */
/* lot M4a */
/* outils communs aux lots de terminale */
const SVG=(vb,lab,body,cl='')=>`<svg${cl?` class="${cl}"`:''} viewBox="${vb}" role="img" aria-label="${lab}">${body}</svg>`;
const dot=(x,y,c='#c8203a',r=4.5)=>`<circle cx="${(+x).toFixed(1)}" cy="${(+y).toFixed(1)}" r="${r}" fill="${c}" stroke="var(--paper)" stroke-width="1.8"/>`;
const odot=(x,y,c='#c8203a',r=3.6)=>`<circle cx="${(+x).toFixed(1)}" cy="${(+y).toFixed(1)}" r="${r}" fill="var(--paper)" stroke="${c}" stroke-width="2"/>`;
const ln_=(x1,y1,x2,y2,c='var(--ink)',w=2,da='')=>`<path d="M${(+x1).toFixed(1)} ${(+y1).toFixed(1)}L${(+x2).toFixed(1)} ${(+y2).toFixed(1)}" stroke="${c}" stroke-width="${w}"${da?` stroke-dasharray="${da}"`:''} fill="none"/>`;
const cb_=(R,f,c='#2433a8',w=2.6,n=300)=>`<path d="${R.courbe(f,n)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${R.clip}/>`;
const droiteR=(R,a,b,c,w=1.8,da='')=>{const x0=-1e3,x1=1e3;return`<path d="M${R.X(x0).toFixed(1)} ${R.Y(a*x0+b).toFixed(1)}L${R.X(x1).toFixed(1)} ${R.Y(a*x1+b).toFixed(1)}" stroke="${c}" stroke-width="${w}"${da?` stroke-dasharray="${da}"`:''} ${R.clip}/>`};
const zero=(f,a,b)=>{let fa=f(a);for(let i=0;i<60;i++){const m=(a+b)/2,fm=f(m);if(fa*fm<=0)b=m;else{a=m;fa=fm}}return(a+b)/2};
const zeros=(f,a,b,n=400)=>{const Z=[];let px=a,py=f(a);if(Math.abs(py)<1e-12)Z.push(a);for(let i=1;i<=n;i++){const x=a+(b-a)*i/n,y=f(x);if(Math.abs(y)<1e-12)Z.push(x);else if(py*y<0&&Math.abs(py)>1e-12)Z.push(zero(f,px,x));px=x;py=y}return Z.filter((z,i)=>!i||Math.abs(z-Z[i-1])>1e-6)};
const pan=(R,x,y,body)=>`<g transform="translate(${x} ${y})">${R.g}${body}</g>`;
const n3=x=>nfr(x,3);
const melc=(c1,c2,t)=>{const h=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),A=h(c1),B=h(c2);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*Math.max(0,Math.min(1,t))).toString(16).padStart(2,'0')).join('')};

/* ctr : limites, continuité, réciproque */
ILL.saut=(()=>{const a=rep(-1,3,-1,3,{W:150,H:150,m:12}),b=rep(-1,3,-1.5,3,{W:150,H:150,m:12});let st='';
 for(let k=-1;k<3;k++)st+=ln_(b.X(k),b.Y(k),b.X(k+1),b.Y(k),'#c8203a',2.5)+dot(b.X(k),b.Y(k),'#c8203a',3.4)+odot(b.X(k+1),b.Y(k));
 return SVG('0 0 330 186','À gauche, une courbe continue tracée d’un seul trait. À droite, la fonction partie entière, en escalier, qui saute à chaque entier',
 pan(a,0,0,cb_(a,x=>.25*x*x+.3*x+.2))+pan(b,175,0,`<g ${b.clip}>${st}</g>`)+tx(75,172,'continue : un seul trait','middle','#2433a8',12)+tx(250,172,'partie entière : des sauts','middle','#c8203a',12))})();

ILL.bij=(()=>{const R=rep(0,4,-1,5,{W:300,H:230}),f=x=>.35*x*x+.2*x-.4,a=.5,b=3.5,k=2,c=zero(x=>f(x)-k,a,b);
 return SVG(`0 0 ${R.W} ${R.H}`,'Une fonction continue et strictement croissante sur [a ; b] : la droite horizontale y = k coupe la courbe en un seul point, d’abscisse c',
 R.g+`<path d="${R.courbe(x=>x<a||x>b?NaN:f(x))}" fill="none" stroke="#2433a8" stroke-width="3" ${R.clip}/>`+droiteR(R,0,k,'#c8203a',1.6,'5 4')
 +ln_(R.X(c),R.Y(k),R.X(c),R.Y(0),'#c8203a',1.4,'3 3')+ln_(R.X(a),R.Y(f(a)),R.X(0),R.Y(f(a)),'var(--soft)',1.2,'3 3')+ln_(R.X(b),R.Y(f(b)),R.X(0),R.Y(f(b)),'var(--soft)',1.2,'3 3')
 +dot(R.X(a),R.Y(f(a)),'#2433a8')+dot(R.X(b),R.Y(f(b)),'#2433a8')+dot(R.X(c),R.Y(k))
 +tx(R.X(a),R.Y(0)+14,'a','middle')+tx(R.X(b),R.Y(0)+14,'b','middle')+tx(R.X(c),R.Y(0)+14,'c','middle','#c8203a')
 +tx(R.X(0)+4,R.Y(f(a))+14,'f(a)','start','var(--soft)',11)+tx(R.X(0)+4,R.Y(f(b))-5,'f(b)','start','var(--soft)',11)+tx(R.X(4)-4,R.Y(k)-6,'y = k','end','#c8203a',12))})();

ILL.gendarmes=(()=>{const R=rep(0,20,-1.1,1.1,{W:320,H:210,sx:5,sy:.5});
 return SVG(`0 0 ${R.W} ${R.H}`,'La courbe de sin(x)/x, coincée entre celles de 1/x et de −1/x, est écrasée vers 0',
 R.g+cb_(R,x=>x<.9?NaN:1/x,'#c8203a',1.8)+cb_(R,x=>x<.9?NaN:-1/x,'#c8203a',1.8)+cb_(R,x=>x<.9?NaN:Math.sin(x)/x,'#2433a8',2.6,600)
 +tx(R.X(1.6),R.Y(1)-2,'y = 1/x','start','#c8203a',11)+tx(R.X(1.6),R.Y(-1)+12,'y = −1/x','start','#c8203a',11)+tx(R.X(11),R.Y(.42),'y = sin(x)/x','middle','#2433a8',12))})();

ILL.branches=(()=>{const o={W:150,H:120,m:10},A=rep(-1,6,-1,4,o),B=rep(-1,6,-1,6,o),C=rep(-1,6,-1,6,o),D=rep(-1,6,-1,4,o);
 const p1=cb_(A,x=>x<.2?NaN:2-1/(x+.3),'#2433a8')+droiteR(A,0,2,'#c8203a',1.4,'4 3');
 const p2=cb_(B,x=>x<.1?NaN:x+.5+1/(x+.4),'#2433a8')+droiteR(B,1,.5,'#c8203a',1.4,'4 3');
 const p3=cb_(C,x=>x*x/3,'#2433a8');const p4=cb_(D,x=>x<0?NaN:1.4*Math.sqrt(x),'#2433a8');
 return SVG('0 0 330 300','Quatre allures en plus l’infini : asymptote horizontale, asymptote oblique, branche parabolique de direction (Oy), branche parabolique de direction (Ox)',
 pan(A,0,0,p1)+pan(B,175,0,p2)+pan(C,0,150,p3)+pan(D,175,150,p4)
 +tx(75,132,'asymptote y = b','middle','var(--ink)',11)+tx(250,132,'asymptote y = ax + b','middle','var(--ink)',11)
 +tx(75,284,'f(x)/x → ∞ : direction (Oy)','middle','var(--ink)',11)+tx(250,284,'f(x)/x → 0 : direction (Ox)','middle','var(--ink)',11))})();

W.tvi2=el=>{const ik=nid('k'),is=nid('f'),R=rep(0,4,-2,8,{H:260,sy:1}),F={mono:['f croissante : f(x) = x²/2 − 1',x=>x*x/2-1],quel:['f quelconque : f(x) = x³ − 6x² + 9x − 1',x=>x**3-6*x*x+9*x-1]};
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${is}">Fonction continue sur [0 ; 4]</label><select id="${is}">${Object.entries(F).map(([k,v])=>`<option value="${k}">${v[0]}</option>`).join('')}</select>
 <label for="${ik}">Valeur cherchée k : <b class="vk"></b></label><input type="range" id="${ik}" min="-2" max="8" step="0.25" value="1"><p class="wbig"></p><p class="wnote"></p></div>
 <svg class="wsvg graph" viewBox="0 0 ${R.W} ${R.H}" role="img" aria-label="Courbe d’une fonction continue sur [0 ; 4], droite horizontale y = k et ses points d’intersection avec la courbe">${R.g}<rect class="bd" x="0" width="${R.W}" fill="#ffd84a" fill-opacity=".22"/><g ${R.clip}><path class="cb" fill="none" stroke="#2433a8" stroke-width="3"/><path class="hk" stroke="#c8203a" stroke-width="1.8" stroke-dasharray="5 4"/></g><g class="sol"></g></svg></div>`;
 const s=q(el,'select'),k=q(el,'input'),up=()=>{const f=F[s.value][1],K=+k.value,fa=f(0),fb=f(4),lo=Math.min(fa,fb),hi=Math.max(fa,fb),Z=zeros(x=>f(x)-K,0,4);
  q(el,'.cb').setAttribute('d',R.courbe(f));q(el,'.hk').setAttribute('d',`M0 ${R.Y(K)}H${R.W}`);const bd=q(el,'.bd');bd.setAttribute('y',R.Y(hi));bd.setAttribute('height',Math.max(0,R.Y(lo)-R.Y(hi)));
  q(el,'.sol').innerHTML=Z.map(z=>ln_(R.X(z),R.Y(K),R.X(z),R.Y(0),'#c8203a',1.3,'3 3')+dot(R.X(z),R.Y(K))).join('');q(el,'.vk').textContent=sg(K);
  const dans=K>=lo&&K<=hi;
  q(el,'.wbig').innerHTML=Z.length?`${Z.length==1?'Une solution':Z.length+' solutions'} : x ≈ ${Z.map(z=>nfr(z,2)).join(' ; ')}`:'Aucune solution dans [0 ; 4]';
  q(el,'.wnote').innerHTML=(dans?`k est entre f(0) = ${sg(fa)} et f(4) = ${sg(fb)} (bande jaune) : le théorème des valeurs intermédiaires garantit <b>au moins</b> une solution.`:`k n’est pas entre f(0) = ${sg(fa)} et f(4) = ${sg(fb)} : le théorème ne promet rien.`)
   +(s.value=='mono'?' Ici f est strictement croissante : la solution est <b>unique</b>.':' Ici f n’est pas monotone : il peut y avoir plusieurs solutions, et même des solutions hors de la bande.')};
 [s,k].forEach(x=>x.addEventListener('input',up));up()};

W.dicho=el=>{const f=x=>x**3+x-1,R=rep(-.1,1.1,-1.2,1.2,{H:230,sx:.25,sy:.5});let a=0,b=1,L=[];
 el.innerHTML=`<div class="wg"><div class="wctl"><p class="wbig">f(x) = x³ + x − 1 sur [0 ; 1]</p>${btns(['go nx','Couper en deux'],['ghost rz','Recommencer'])}<p class="wnote"></p><div class="tscroll"><table class="tsuivi tdi"><thead><tr><th>a</th><th>b</th><th>milieu m</th><th>signe de f(m)</th></tr></thead><tbody></tbody></table></div></div>
 <svg class="wsvg graph" viewBox="0 0 ${R.W} ${R.H}" role="img" aria-label="Courbe de f et intervalle [a ; b] qui contient la solution, coupé en deux à chaque étape">${R.g}<rect class="iv" y="${R.Y(1.2)}" height="${R.Y(-1.2)-R.Y(1.2)}" fill="#ffd84a" fill-opacity=".35"/>${cb_(R,f)}<g class="mk"></g></svg></div>`;
 const up=()=>{const iv=q(el,'.iv');iv.setAttribute('x',R.X(a));iv.setAttribute('width',R.X(b)-R.X(a));
  q(el,'.mk').innerHTML=dot(R.X(a),R.Y(f(a)),'#2433a8',3.5)+dot(R.X(b),R.Y(f(b)),'#2433a8',3.5);
  q(el,'tbody').innerHTML=L.map(r=>`<tr><td>${n3(r[0])}</td><td>${n3(r[1])}</td><td>${n3(r[2])}</td><td>${r[3]}</td></tr>`).join('');
  q(el,'.wnote').innerHTML=`La solution α est dans <b>[${n3(a)} ; ${n3(b)}]</b>, un intervalle de longueur ${nfr(b-a,4)}. ${L.length?'À chaque étape, on garde la moitié où f change de signe.':'f(0) = −1 < 0 et f(1) = 1 > 0 : α est quelque part entre les deux.'}${b-a<.01?' Précision au centième atteinte : α ≈ 0,68.':''}`};
 q(el,'.nx').addEventListener('click',()=>{if(L.length>=10)return;const m=(a+b)/2,fm=f(m);L.push([a,b,m,fm<0?'−':'+']);if(fm<0)a=m;else b=m;up()});
 q(el,'.rz').addEventListener('click',()=>{a=0;b=1;L=[];up()});up()};

W.recip=el=>{const is=nid('f'),ia=nid('a'),R=rep(-3,5,-3,5,{W:280,H:280}),F={
  car:['x ↦ x² sur [0 ; +∞[',x=>x<0?NaN:x*x,y=>y<0?NaN:Math.sqrt(y),'√x',0,2.2],
  cub:['x ↦ x³ sur ℝ',x=>x**3,y=>Math.cbrt(y),'∛x',-1.4,1.6],
  aff:['x ↦ 2x + 1 sur ℝ',x=>2*x+1,y=>(y-1)/2,'(x − 1)/2',-1.8,1.9],
  hom:['x ↦ (2x + 1)/(x − 1) sur ]1 ; +∞[',x=>x<=1?NaN:(2*x+1)/(x-1),y=>y<=2?NaN:(y+1)/(y-2),'(x + 1)/(x − 2)',2,4.5]};
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${is}">Fonction f</label><select id="${is}">${Object.entries(F).map(([k,v])=>`<option value="${k}">${v[0]}</option>`).join('')}</select>
 <label for="${ia}">Point M d’abscisse a : <b class="va"></b></label><input type="range" id="${ia}" min="0" max="1" step="0.01" value="0.6"><p class="wbig"></p><p class="wnote">La courbe rouge est le reflet de la bleue dans le « miroir » y = x. Le segment MM′ est perpendiculaire au miroir, et le miroir le coupe en son milieu.</p></div>
 <svg class="wsvg graph" viewBox="0 0 ${R.W} ${R.H}" role="img" aria-label="Courbe de f en bleu, courbe de sa réciproque en rouge, symétriques par rapport à la droite y = x">${R.g}${droiteR(R,1,0,'var(--soft)',1.4,'6 4')}<g ${R.clip}><path class="cf" fill="none" stroke="#2433a8" stroke-width="3"/><path class="cg" fill="none" stroke="#c8203a" stroke-width="3"/><path class="mm" stroke="var(--ink)" stroke-width="1.3" stroke-dasharray="3 3"/></g><g class="pp"></g>${tx(R.X(4.6),R.Y(4.6)+14,'y = x','end','var(--soft)',11)}</svg></div>`;
 const s=q(el,'select'),A=q(el,'input'),up=()=>{const[,f,g,ng,a0,a1]=F[s.value],a=a0+(a1-a0)*(+A.value),b=f(a);
  q(el,'.cf').setAttribute('d',R.courbe(f,500));q(el,'.cg').setAttribute('d',R.courbe(g,500));q(el,'.mm').setAttribute('d',`M${R.X(a)} ${R.Y(b)}L${R.X(b)} ${R.Y(a)}`);
  q(el,'.pp').innerHTML=dot(R.X(a),R.Y(b),'#2433a8')+dot(R.X(b),R.Y(a))+tx(R.X(a)-8,R.Y(b)-8,'M','end','#2433a8',12)+tx(R.X(b)+8,R.Y(a)+14,'M′','start','#c8203a',12);
  q(el,'.va').textContent=nfr(a,2);q(el,'.wbig').innerHTML=`M(${nfr(a,2)} ; ${nfr(b,2)}) sur la courbe de f, M′(${nfr(b,2)} ; ${nfr(a,2)}) sur celle de f<sup>−1</sup>(x) = ${ng}`};
 [s,A].forEach(x=>x.addEventListener('input',up));up()};

/* der2 : dérivation */
ILL.chaine=SVG('0 0 340 150','x est transformé par f en u = f(x), puis par g en g(u) ; une petite variation est multipliée par f′(x), puis par g′(u)',
 `<g font-weight="700">${[[40,'x','var(--ink)'],[170,'u = f(x)','#2433a8'],[300,'g(u)','#c8203a']].map(([x,t,c])=>`<rect x="${x-38}" y="32" width="76" height="40" rx="10" fill="var(--paper)" stroke="${c}" stroke-width="2.5"/>${tx(x,58,t,'middle',c,14)}`).join('')}</g>`
 +fleche(80,52,128,52,'var(--ink)',2)+fleche(210,52,258,52,'var(--ink)',2)+tx(104,42,'f','middle','#2433a8',13)+tx(234,42,'g','middle','#c8203a',13)
 +tx(40,104,'dx','middle','var(--ink)',13)+tx(170,104,'du = f′(x) dx','middle','#2433a8',13)+tx(300,104,'g′(u) × du','middle','#c8203a',13)
 +tx(170,138,'au bout de la chaîne : (g∘f)′(x) = g′(f(x)) × f′(x)','middle','var(--ink)',13));

ILL.pentes=(()=>{const R=rep(-1,5,-1,5,{W:260,H:260}),f=x=>x*x/4,a=3,m=a/2;
 return SVG(`0 0 ${R.W} ${R.H}`,'La tangente de pente m à la courbe de f, réfléchie dans la droite y = x, devient la tangente de pente 1/m à la courbe de la réciproque',
 R.g+droiteR(R,1,0,'var(--soft)',1.3,'6 4')+cb_(R,x=>x<0?NaN:f(x))+cb_(R,x=>x<0?NaN:2*Math.sqrt(x),'#c8203a')
 +droiteR(R,m,f(a)-m*a,'#2433a8',1.6,'4 3')+droiteR(R,1/m,a-f(a)/m,'#c8203a',1.6,'4 3')+dot(R.X(a),R.Y(f(a)),'#2433a8')+dot(R.X(f(a)),R.Y(a))
 +tx(R.X(3.2),R.Y(1.6),'pente m = 1,5','start','#2433a8',11)+tx(R.X(.1),R.Y(3.6),'pente 1/m ≈ 0,67','start','#c8203a',11)+tx(R.X(4.7),R.Y(4.7)+13,'y = x','end','var(--soft)',11))})();

ILL.courbure=(()=>{const A=rep(-2,2,-1,3,{W:150,H:150,m:10}),B=rep(-2,2,-3,1,{W:150,H:150,m:10});
 const t=(R,f,d,x0)=>droiteR(R,d(x0),f(x0)-d(x0)*x0,'#c8203a',1.3,'4 3')+dot(R.X(x0),R.Y(f(x0)),'#c8203a',3);
 return SVG('0 0 330 186','À gauche, f″ > 0 : la courbe tourne vers le haut et reste au-dessus de ses tangentes. À droite, f″ < 0 : elle tourne vers le bas, sous ses tangentes',
 pan(A,0,0,cb_(A,x=>x*x/2)+t(A,x=>x*x/2,x=>x,-1)+t(A,x=>x*x/2,x=>x,1))+pan(B,175,0,cb_(B,x=>-x*x/2)+t(B,x=>-x*x/2,x=>-x,-1)+t(B,x=>-x*x/2,x=>-x,1))
 +tx(75,172,'f″ > 0 : au-dessus des tangentes','middle','#2433a8',11)+tx(250,172,'f″ < 0 : au-dessous','middle','#2433a8',11))})();

ILL.tgvert=(()=>{const A=rep(-.5,3,-.5,3,{W:150,H:150,m:10}),B=rep(-.5,3,-.5,3,{W:150,H:150,m:10});
 return SVG('0 0 330 186','À gauche, la courbe de racine de x part de l’origine avec une tangente verticale. À droite, celle de x racine de x part avec une tangente horizontale',
 pan(A,0,0,cb_(A,x=>x<0?NaN:Math.sqrt(x)*1.5)+ln_(A.X(0),A.Y(-.4),A.X(0),A.Y(2.8),'#c8203a',1.6,'4 3')+dot(A.X(0),A.Y(0)))
 +pan(B,175,0,cb_(B,x=>x<0?NaN:x*Math.sqrt(x)/1.6)+ln_(B.X(-.4),B.Y(0),B.X(2.9),B.Y(0),'#c8203a',1.6,'4 3')+dot(B.X(0),B.Y(0)))
 +tx(75,172,'√x : f′(x) → +∞, tangente verticale','middle','var(--ink)',10.5)+tx(250,172,'x√x : f′(x) → 0, f′(0) = 0','middle','var(--ink)',10.5))})();

W.derc=el=>{const is=nid('f'),ix=nid('x'),R=rep(-3,3,-3,5,{H:260}),F={
  s3:['f(x) = sin(3x)',x=>Math.sin(3*x),x=>3*Math.cos(3*x),'u = 3x, u′ = 3',x=>`3 cos(${nfr(3*x,2)})`],
  car:['f(x) = (x² − 1)²',x=>(x*x-1)**2,x=>4*x*(x*x-1),'u = x² − 1, u′ = 2x',x=>`2 × ${par(2*x)} × ${par(x*x-1)}`],
  rac:['f(x) = √(x² + 1)',x=>Math.sqrt(x*x+1),x=>x/Math.sqrt(x*x+1),'u = x² + 1, u′ = 2x',x=>`${par(2*x)} / (2√${nfr(x*x+1,2)})`],
  co2:['f(x) = cos²x',x=>Math.cos(x)**2,x=>-2*Math.sin(x)*Math.cos(x),'u = cos x, u′ = −sin x',x=>`2 × ${par(-Math.sin(x))} × ${par(Math.cos(x))}`]};
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${is}">Fonction composée</label><select id="${is}">${Object.entries(F).map(([k,v])=>`<option value="${k}">${v[0]}</option>`).join('')}</select>
 <label for="${ix}">x₀ : <b class="vx"></b></label><input type="range" id="${ix}" min="-2.5" max="2.5" step="0.05" value="0.6"><p class="wbig"></p><p class="wnote"></p></div>
 <svg class="wsvg graph" viewBox="0 0 ${R.W} ${R.H}" role="img" aria-label="Courbe d’une fonction composée et sa tangente au point d’abscisse x₀">${R.g}<g ${R.clip}><path class="cb" fill="none" stroke="#2433a8" stroke-width="3"/><path class="tg" stroke="#c8203a" stroke-width="2"/></g><circle class="pt" r="5" fill="#c8203a" stroke="var(--paper)" stroke-width="2"/></svg></div>`;
 const s=q(el,'select'),X=q(el,'input'),up=()=>{const[,f,d,u,cal]=F[s.value],x=+X.value,y=f(x),m=d(x),h=1e-5,num=(f(x+h)-f(x-h))/(2*h);
  q(el,'.cb').setAttribute('d',R.courbe(f));q(el,'.tg').setAttribute('d',`M${R.X(-4)} ${R.Y(y+m*(-4-x))}L${R.X(4)} ${R.Y(y+m*(4-x))}`);const p=q(el,'.pt');p.setAttribute('cx',R.X(x));p.setAttribute('cy',R.Y(y));
  q(el,'.vx').textContent=sg(x);q(el,'.wbig').innerHTML=`f′(${sg(x)}) = ${cal(x)} ≈ <b>${sg(Math.round(m*100)/100)}</b>`;
  q(el,'.wnote').innerHTML=`${u}. La règle de la chaîne donne la pente de la tangente rouge. Contrôle numérique, avec un tout petit pas : ${sg(Math.round(num*100)/100)}.`};
 [s,X].forEach(x=>x.addEventListener('input',up));up()};

W.inflex=el=>{const ix=nid('x'),f=x=>x**3-3*x*x+1,d=x=>3*x*x-6*x,d2=x=>6*x-6,R=rep(-1.5,3.5,-4.5,2.5,{H:260});
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${ix}">Point de contact x₀ : <b class="vx"></b></label><input type="range" id="${ix}" min="-1" max="3" step="0.05" value="-0.2"><p class="wbig"></p><p class="wnote"></p></div>
 <svg class="wsvg graph" viewBox="0 0 ${R.W} ${R.H}" role="img" aria-label="Courbe de f(x) = x³ − 3x² + 1 et sa tangente au point d’abscisse x₀ ; en x₀ = 1, la courbe traverse sa tangente">${R.g}<g ${R.clip}>${cb_(R,f)}<path class="tg" stroke="#c8203a" stroke-width="2"/></g>${dot(R.X(1),R.Y(-1),'#ffd84a',4)}<circle class="pt" r="5" fill="#c8203a" stroke="var(--paper)" stroke-width="2"/>${tx(R.X(1)+8,R.Y(-1)+16,'I','start','#9a7400',12)}</svg></div>`;
 const X=q(el,'input'),up=()=>{const x=+X.value,y=f(x),m=d(x),k=d2(x);q(el,'.tg').setAttribute('d',`M${R.X(-3)} ${R.Y(y+m*(-3-x))}L${R.X(5)} ${R.Y(y+m*(5-x))}`);
  const p=q(el,'.pt');p.setAttribute('cx',R.X(x));p.setAttribute('cy',R.Y(y));q(el,'.vx').textContent=sg(x);
  q(el,'.wbig').innerHTML=`f″(${sg(x)}) = 6 × ${par(x)} − 6 = <b>${sg(Math.round(k*100)/100)}</b>`;
  q(el,'.wnote').innerHTML=Math.abs(x-1)<.03?'<b>Point d’inflexion I(1 ; −1)</b> : f″ s’annule en changeant de signe, et la courbe <b>traverse</b> sa tangente y = −3x + 2.':k>0?'f″ > 0 : les pentes augmentent, la courbe tourne vers le haut et reste <b>au-dessus</b> de sa tangente.':'f″ < 0 : les pentes diminuent, la courbe tourne vers le bas et reste <b>au-dessous</b> de sa tangente.'};
 X.addEventListener('input',up);up()};

W.iaf=el=>{const ib=nid('b'),f=x=>Math.sqrt(x)*2,R=rep(0,9,0,7,{H:250}),a=1;
 el.innerHTML=`<div class="wg"><div class="wctl"><p class="wbig">f(x) = 2√x, à partir de A(1 ; 2)</p><label for="${ib}">b : <b class="vb"></b></label><input type="range" id="${ib}" min="1.5" max="8.5" step="0.1" value="5"><p class="wnote"></p></div>
 <svg class="wsvg graph" viewBox="0 0 ${R.W} ${R.H}" role="img" aria-label="Courbe de f entre a et b, enfermée entre deux droites issues de A, de pentes m et M">${R.g}<path class="cone" fill="#ffd84a" fill-opacity=".3"/><g ${R.clip}>${cb_(R,f)}<path class="d1" stroke="#c8203a" stroke-width="1.6" stroke-dasharray="5 4"/><path class="d2" stroke="#c8203a" stroke-width="1.6" stroke-dasharray="5 4"/></g>${dot(R.X(a),R.Y(f(a)),'#2433a8')}<circle class="pb" r="5" fill="#2433a8" stroke="var(--paper)" stroke-width="2"/></svg></div>`;
 const B=q(el,'input'),up=()=>{const b=+B.value,M=1/Math.sqrt(a),m=1/Math.sqrt(b),ya=f(a),P=(x,s)=>`${R.X(x)} ${R.Y(ya+s*(x-a))}`;
  q(el,'.d1').setAttribute('d',`M${P(a,M)}L${P(b,M)}`);q(el,'.d2').setAttribute('d',`M${P(a,m)}L${P(b,m)}`);q(el,'.cone').setAttribute('d',`M${P(a,M)}L${P(b,M)}L${P(b,m)}Z`);
  const p=q(el,'.pb');p.setAttribute('cx',R.X(b));p.setAttribute('cy',R.Y(f(b)));q(el,'.vb').textContent=nfr(b,1);
  q(el,'.wnote').innerHTML=`Sur [1 ; ${nfr(b,1)}], f′(x) = 1/√x est entre m = ${nfr(m,3)} et M = 1. L’inégalité des accroissements finis : ${nfr(m*(b-a),3)} ≤ f(b) − f(a) ≤ ${nfr(b-a,2)}. Vrai : f(b) − f(a) = <b>${nfr(f(b)-ya,3)}</b>. Le point B reste dans le cône jaune.`};
 B.addEventListener('input',up);up()};
/* fin M4a */
/* lot M4b */
/* prim : primitives */
ILL.primfam=(()=>{const R=rep(-2.5,2.5,-3,3,{W:280,H:240}),F=x=>x**3/3-x;let g='';
 for(let c=-2;c<=2;c++)g+=cb_(R,x=>F(x)+c,c?'#9aa3e0':'#2433a8',c?1.6:3);
 const x0=1.5;for(let c=-2;c<=2;c++){const y=F(x0)+c,m=x0*x0-1;g+=ln_(R.X(x0-.45),R.Y(y-.45*m),R.X(x0+.45),R.Y(y+.45*m),'#c8203a',2)}
 return SVG(`0 0 ${R.W} ${R.H}`,'Cinq primitives de x² − 1, décalées verticalement les unes des autres ; en x = 1,5, leurs tangentes sont toutes parallèles',R.g+g+ln_(R.X(x0),R.Y(-3),R.X(x0),R.Y(3),'var(--soft)',1,'3 3')+tx(R.X(x0)+4,R.Y(-2.7),'x = 1,5','start','var(--soft)',11))})();

W.primc=el=>{const ic=nid('c'),R=rep(-2.5,2.5,-4,4,{H:260}),F=x=>x**3/3-x;
 el.innerHTML=`<div class="wg"><div class="wctl"><p class="wbig">f(x) = x² − 1</p><label for="${ic}">Constante c : <b class="vc"></b></label><input type="range" id="${ic}" min="-3" max="3" step="0.1" value="0"><p class="wnote"></p></div>
 <svg class="wsvg graph" viewBox="0 0 ${R.W} ${R.H}" role="img" aria-label="Courbes des primitives F(x) = x³/3 − x + c ; on cherche celle qui passe par le point A(1 ; 1)">${R.g}<g ${R.clip}>${[-3,-2,-1,1,2,3].map(c=>cb_(R,x=>F(x)+c,'#cfd4f3',1.4)).join('')}<path class="cb" fill="none" stroke="#2433a8" stroke-width="3"/></g>${dot(R.X(1),R.Y(1),'#ffd84a',5.5)}${tx(R.X(1)+8,R.Y(1)-8,'A(1 ; 1)','start','#9a7400',12)}</svg></div>`;
 const C=q(el,'input'),up=()=>{const c=+C.value,v=F(1)+c;q(el,'.cb').setAttribute('d',R.courbe(x=>F(x)+c));q(el,'.vc').textContent=sg(c);
  q(el,'.wnote').innerHTML=`F(x) = x³/3 − x ${c<0?'−':'+'} ${nfr(Math.abs(c),2)}. Quelle que soit c, F′(x) = x² − 1 : toutes ces courbes sont des primitives. `+(Math.abs(v-1)<.051?`<b>Gagné : F(1) = 1.</b> La condition F(1) = 1 impose c = 5/3 ≈ 1,7 : une seule primitive convient.`:`F(1) = ${nfr(v,2)}. Règle c pour que la courbe passe par A, c’est-à-dire F(1) = 1.`)};
 C.addEventListener('input',up);up()};

W.lance=el=>{const it=nid('t'),R=rep(0,4.4,0,24,{W:250,H:250,sy:4,sx:1}),z=t=>-5*t*t+20*t+1.5,v=t=>-10*t+20;
 el.innerHTML=`<div class="wg"><div class="wctl"><p class="wbig">a = −10, v(t) = −10t + 20, z(t) = −5t² + 20t + 1,5</p><label for="${it}">Instant t : <b class="vt"></b> s</label><input type="range" id="${it}" min="0" max="4.07" step="0.01" value="0.8"><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 340 250" role="img" aria-label="À gauche, une balle lancée vers le haut et sa flèche vitesse ; à droite, la courbe de l’altitude en fonction du temps">
 <path d="M10 ${R.Y(0)}H70" stroke="var(--ink)" stroke-width="2"/>${[0,5,10,15,20].map(h=>tx(4,R.Y(h)+4,h,'start','var(--soft)',9,400)).join('')}<path d="M40 ${R.Y(0)}V${R.Y(24)}" stroke="var(--rule)"/>
 <g class="bl"></g><g transform="translate(90 0)">${R.g}${cb_(R,z)}<circle class="pt" r="5" fill="#c8203a" stroke="var(--paper)" stroke-width="2"/>${tx(R.X(4.3),R.Y(0)-5,'t','end','var(--soft)',11)}${tx(R.X(0)+4,R.Y(23),'z (m)','start','var(--soft)',11)}</g></svg></div>`;
 const T=q(el,'input'),up=()=>{const t=+T.value,h=z(t),w=v(t),y=R.Y(h),L=w*2.2;
  q(el,'.bl').innerHTML=`<circle cx="40" cy="${y}" r="8" fill="#ff8a2c" stroke="#8a3d00" stroke-width="1.5"/>`+(Math.abs(w)>.3?fleche(52,y,52,y-L,'#2433a8',2.2):'');
  const p=q(el,'.pt');p.setAttribute('cx',R.X(t)+0);p.setAttribute('cy',R.Y(h));q(el,'.vt').textContent=nfr(t,2);
  q(el,'.wnote').innerHTML=`v = ${sg(Math.round(w*10)/10)} m/s et z = ${nfr(h,2)} m. `+(Math.abs(t-2)<.03?'<b>Sommet : v = 0, la balle s’arrête à 21,5 m.</b>':w>0?'La vitesse est positive : la balle monte, de moins en moins vite.':'La vitesse est négative : la balle redescend.')};
 T.addEventListener('input',up);up()};

/* ln : logarithme népérien */
ILL.lnaire=(()=>{const R=rep(0,4.5,0,2.2,{W:300,H:200,sy:.5}),f=x=>1/x,b=3;let d=`M${R.X(1)} ${R.Y(0)}`;for(let i=0;i<=60;i++){const x=1+(b-1)*i/60;d+=`L${R.X(x).toFixed(1)} ${R.Y(f(x)).toFixed(1)}`}d+=`L${R.X(b)} ${R.Y(0)}Z`;
 return SVG(`0 0 ${R.W} ${R.H}`,'L’aire sous l’hyperbole y = 1/x, entre 1 et 3, vaut ln 3, environ 1,1',R.g+`<path d="${d}" fill="#ffd84a" fill-opacity=".55" stroke="#9a7400" stroke-width="1.2"/>`+cb_(R,x=>x<.42?NaN:f(x))+tx(R.X(1.95),R.Y(.22),'aire = ln 3','middle','#7a5c00',12)+tx(R.X(3),R.Y(0)+14,'3','middle')+tx(R.X(3.5),R.Y(.62),'y = 1/x','start','#2433a8',12))})();

ILL.lncourbe=(()=>{const R=rep(-.5,8,-3,2.6,{W:320,H:240}),e=Math.E;
 return SVG(`0 0 ${R.W} ${R.H}`,'Courbe de ln : asymptote verticale x = 0, passage par (1 ; 0) avec la tangente y = x − 1, passage par (e ; 1) avec une tangente qui passe par l’origine',
 R.g+cb_(R,x=>x<=0?NaN:Math.log(x),'#2433a8',3,600)+droiteR(R,1,-1,'#c8203a',1.5,'5 4')+droiteR(R,1/e,0,'#2d8a4e',1.5,'5 4')+dot(R.X(1),R.Y(0))+dot(R.X(e),R.Y(1),'#2d8a4e')
 +ln_(R.X(e),R.Y(1),R.X(e),R.Y(0),'var(--soft)',1,'3 3')+tx(R.X(e),R.Y(0)+14,'e','middle','#2d8a4e')+tx(R.X(3.3),R.Y(2.35),'y = x − 1','start','#c8203a',11)+tx(R.X(5.6),R.Y(2.25),'y = x/e','start','#2d8a4e',11)+tx(R.X(6.2),R.Y(1.45)+16,'y = ln x','middle','#2433a8',12))})();

W.regle=el=>{const ia=nid('a'),ib=nid('b'),L=280,X=v=>20+L*Math.log10(v),G=[1,1.5,2,3,4,5,6,7,8,9,10];
 const ech=(y,cl,up)=>G.map(v=>`<path d="M${X(v)} ${y}v${up?-10:10}" stroke="var(--ink)" stroke-width="1.3"/><text x="${X(v)}" y="${up?y-14:y+22}" font-size="10" text-anchor="middle" fill="var(--ink)">${nfr(v)}</text>`).join('');
 el.innerHTML=`<div class="wg col"><div class="wctl row2"><div><label for="${ia}">a : <b class="va"></b></label><input type="range" id="${ia}" min="1" max="10" step="0.1" value="2"></div><div><label for="${ib}">b : <b class="vb"></b></label><input type="range" id="${ib}" min="1" max="10" step="0.1" value="3"></div></div>
 <svg class="wsvg wide" viewBox="0 0 340 140" role="img" aria-label="Règle à calcul : deux échelles logarithmiques ; on décale l’échelle du haut de ln a, et on lit le produit a × b sur l’échelle du bas">
 <rect x="14" y="76" width="${L+12}" height="34" rx="4" fill="var(--band)"/><g class="hau"></g>${ech(76,'',false)}<g class="mk"></g></svg>
 <p class="wbig"></p><p class="wnote">Sur une échelle logarithmique, le nombre v est placé à la distance log v du 1. Mettre deux longueurs bout à bout, c’est additionner les logarithmes, donc multiplier les nombres. Les élèves et les ingénieurs ont calculé ainsi jusqu’aux années 1970.</p></div>`;
 const A=q(el,'#'+ia),B=q(el,'#'+ib),up=()=>{const a=+A.value,b=+B.value,p=a*b,d=X(a)-X(1);
  q(el,'.hau').innerHTML=`<g transform="translate(${d} 0)"><rect x="14" y="40" width="${L+12}" height="34" rx="4" fill="#ffe58a" stroke="#b58900"/>${ech(74,'',true)}</g>`;
  q(el,'.mk').innerHTML=(p<=10?ln_(X(p),36,X(p),112,'#c8203a',2):'')+ln_(X(a),36,X(a),112,'#2433a8',1.5,'3 3');
  q(el,'.va').textContent=nfr(a,1);q(el,'.vb').textContent=nfr(b,1);
  q(el,'.wbig').innerHTML=p<=10?`log ${nfr(a,1)} + log ${nfr(b,1)} = log ${nfr(p,2)} : on lit <b>${nfr(a,1)} × ${nfr(b,1)} = ${nfr(p,2)}</b> sur le trait rouge.`:`${nfr(a,1)} × ${nfr(b,1)} = ${nfr(p,2)} dépasse 10 : la règle déborde. On calculerait ${nfr(a,1)} × ${nfr(b/10,2)} puis on multiplierait par 10.`};
 [A,B].forEach(x=>x.addEventListener('input',up));up()};

W.croisln=el=>{const ik=nid('k');
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${ik}">x = 10<sup class="vk"></sup></label><input type="range" id="${ik}" min="0" max="12" step="1" value="3"><p class="wbig"></p><p class="wnote"></p></div><div class="tb"></div></div>`;
 const K=q(el,'input'),up=()=>{const k=+K.value,x=10**k,l=Math.log(x),r=Math.sqrt(x),fm=v=>v>=1e6?sci(v):nfr(v,v<10?3:1);
  q(el,'.vk').textContent=k;
  q(el,'.tb').innerHTML=`<table class="tsuivi"><tbody><tr><td>ln x</td><td><b>${nfr(l,2)}</b></td></tr><tr><td>√x</td><td>${fm(r)}</td></tr><tr><td>x</td><td>${fm(x)}</td></tr><tr><td>ln x / √x</td><td>${nfr(l/r,4)}</td></tr><tr><td>ln x / x</td><td>${k>4?sci(l/x):nfr(l/x,5)}</td></tr></tbody></table>`;
  q(el,'.wbig').innerHTML=`ln(10<sup>${k}</sup>) = ${k} ln 10 ≈ ${nfr(l,2)}`;
  q(el,'.wnote').innerHTML=k<2?'Pour de petits x, les écarts sont modestes.':'Quand x est multiplié par 10, ln x n’augmente que de ln 10 ≈ 2,3 : c’est une tortue. √x et x s’envolent, et les quotients ln x / √x et ln x / x s’effondrent vers 0.'};
 K.addEventListener('input',up);up()};

ILL.derprim=SVG('0 0 340 200','Dériver fait passer de F à f ; primitiver fait le chemin inverse, de f à F + c. Exemples : x³/3 et x², sin x et cos x, 2√x et 1/√x',
 `<rect x="20" y="20" width="110" height="46" rx="10" fill="#e8ebff" stroke="#2433a8" stroke-width="2"/><rect x="210" y="20" width="110" height="46" rx="10" fill="#fde7ea" stroke="#c8203a" stroke-width="2"/>`
 +tx(75,49,'F + c','middle','#2433a8',17)+tx(265,49,'f','middle','#c8203a',17)
 +`<path d="M138 34Q170 10 202 34" fill="none" stroke="var(--ink)" stroke-width="2"/><path d="M202 34l-9 -2 4 8z" fill="var(--ink)"/><path d="M202 54Q170 78 138 54" fill="none" stroke="var(--ink)" stroke-width="2"/><path d="M138 54l9 2 -4 -8z" fill="var(--ink)"/>`
 +tx(170,14,'dériver','middle','var(--ink)',12)+tx(170,84,'primitiver','middle','var(--ink)',12)
 +[['x³/3','x²'],['sin x','cos x'],['−cos x','sin x'],['2√x','1/√x'],['−1/x','1/x²']].map(([a,b],i)=>tx(75,112+i*19,a,'middle','#2433a8',13,600)+tx(170,112+i*19,'⟷','middle','var(--soft)',13,400)+tx(265,112+i*19,b,'middle','#c8203a',13,600)).join(''));

ILL.trigsin=(()=>{const R=rep(-.3,6.6,-1.3,1.3,{W:320,H:190,sx:Math.PI/2,sy:.5});
 return SVG(`0 0 ${R.W} ${R.H}`,'Courbes de cos x et de sin x : là où cos x s’annule, sin x a une tangente horizontale ; là où cos x est positif, sin x monte',
 R.g+cb_(R,Math.cos,'#c8203a',2.4)+cb_(R,Math.sin,'#2433a8',2.8)+[Math.PI/2,3*Math.PI/2].map(x=>ln_(R.X(x),R.Y(-1.25),R.X(x),R.Y(1.25),'var(--soft)',1,'3 3')+ln_(R.X(x-.5),R.Y(Math.sin(x)),R.X(x+.5),R.Y(Math.sin(x)),'#2433a8',1.6)).join('')
 +tx(R.X(Math.PI/2),R.Y(-1.25)+12,'π/2','middle','var(--soft)',10)+tx(R.X(3*Math.PI/2),R.Y(-1.25)+12,'3π/2','middle','var(--soft)',10)
 +tx(R.X(.25),R.Y(1.15),'cos x = f','start','#c8203a',11)+tx(R.X(2.1),R.Y(.62),'sin x = F','start','#2433a8',11))})();

ILL.lnlent=(()=>{const k=[1,2,3,4,5,6],H=150,b=v=>v*9;
 return SVG('0 0 330 200','Diagramme en barres de ln(10ⁿ) pour n de 1 à 6 : 2,3 ; 4,6 ; 6,9 ; 9,2 ; 11,5 ; 13,8. Multiplier x par 10 n’ajoute que 2,3',
 k.map((n,i)=>{const v=n*Math.log(10),x=34+i*48;return`<rect x="${x}" y="${H-b(v)}" width="30" height="${b(v)}" rx="3" fill="#2433a8" fill-opacity="${.35+.1*i}"/>`+tx(x+15,H-b(v)-5,nfr(v,1),'middle','#2433a8',11)+`<text x="${x+15}" y="${H+17}" font-size="11" text-anchor="middle" fill="var(--ink)">10<tspan dy="-5" font-size="8">${n}</tspan></text>`}).join('')
 +ln_(20,H,320,H,'var(--ink)',1.3)+tx(170,H+38,'x = 10ⁿ : à chaque fois, ln x n’augmente que de ln 10 ≈ 2,3','middle','var(--soft)',11,400))})();

ILL.phech=(()=>{const X=p=>20+p*21,ex=[[2,'citron'],[3.5,'bissap'],[7,'eau pure'],[8.3,'eau de mer'],[12,'eau de Javel']];
 let g='';for(let p=0;p<=14;p++)g+=`<rect x="${X(p)}" y="70" width="21" height="26" fill="${melc('#e2304b','#2d6be0',p/14)}" opacity=".85"/>`+tx(X(p)+10.5,112,p,'middle','var(--ink)',10,400);
 g+=ex.map(([p,t],i)=>ln_(X(p)+10.5,66,X(p)+10.5,i%2?40:52,'var(--ink)',1.2)+tx(X(p)+10.5,i%2?34:46,t,'middle','var(--ink)',10.5,600)).join('');
 return SVG('0 0 340 160','Échelle des pH de 0 à 14 : citron vers 2, bissap vers 3,5, eau pure à 7, eau de mer vers 8,3, eau de Javel vers 12. Un cran de pH correspond à une concentration en ions H3O+ divisée par 10',
 g+tx(X(0),140,'acide','start','#c8203a',12)+tx(X(15),140,'basique','end','#2d6be0',12)+tx(170,152,'pH + 1 : [H₃O⁺] divisée par 10','middle','var(--soft)',10.5,400))})();
/* fin M4b */
/* lot M4c */
/* expo : exponentielle et puissances */
ILL.expsym=(()=>{const R=rep(-3,4.2,-3,4.2,{W:280,H:280}),e=Math.E;
 return SVG(`0 0 ${R.W} ${R.H}`,'Les courbes de exp et de ln sont symétriques par rapport à la droite y = x. Le point (0 ; 1) de exp correspond au point (1 ; 0) de ln, et (1 ; e) correspond à (e ; 1)',
 R.g+droiteR(R,1,0,'var(--soft)',1.3,'5 4')+cb_(R,Math.exp,'#2433a8',3)+cb_(R,x=>x<=0?NaN:Math.log(x),'#c8203a',3,600)
 +ln_(R.X(1),R.Y(e),R.X(e),R.Y(1),'#9a7400',1.2,'3 3')+ln_(R.X(0),R.Y(1),R.X(1),R.Y(0),'#9a7400',1.2,'3 3')
 +dot(R.X(0),R.Y(1),'#2433a8')+dot(R.X(1),R.Y(e),'#2433a8')+dot(R.X(1),R.Y(0))+dot(R.X(e),R.Y(1))
 +tx(R.X(1)-7,R.Y(e)-6,'(1 ; e)','end','#2433a8',11)+tx(R.X(e)+5,R.Y(1)+16,'(e ; 1)','start','#c8203a',11)
 +tx(R.X(-2.9),R.Y(.5),'y = eˣ','start','#2433a8',12)+tx(R.X(4),R.Y(1.75),'y = ln x','end','#c8203a',12)+tx(R.X(3.7),R.Y(4),'y = x','end','var(--soft)',11))})();

ILL.exptan=(()=>{const R=rep(-3,2.2,-1.5,6.5,{W:300,H:240,sy:2}),e=Math.E;
 return SVG(`0 0 ${R.W} ${R.H}`,'La courbe de exp est au-dessus de ses tangentes : la tangente y = x + 1 au point (0 ; 1) et la tangente y = ex au point (1 ; e), qui passe par l’origine',
 R.g+droiteR(R,1,1,'#c8203a',1.6,'5 4')+droiteR(R,e,0,'#2d8a4e',1.6,'5 4')+cb_(R,Math.exp,'#2433a8',3)+dot(R.X(0),R.Y(1))+dot(R.X(1),R.Y(e),'#2d8a4e')
 +tx(R.X(-2.9),R.Y(-.7),'y = x + 1','start','#c8203a',11)+tx(R.X(2.15),R.Y(3.7),'y = ex','end','#2d8a4e',11)+tx(R.X(.9),R.Y(3.5),'y = eˣ','end','#2433a8',12))})();

ILL.expvite=(()=>{const R=rep(-5,3.3,-2,22,{W:300,H:230,sy:5});
 return SVG(`0 0 ${R.W} ${R.H}`,'Courbe de exp : en moins l’infini, elle se rapproche de l’axe des abscisses, qui est asymptote ; en plus l’infini, elle s’envole, e³ vaut déjà environ 20',
 R.g+cb_(R,Math.exp,'#2433a8',3)+dot(R.X(3),R.Y(Math.exp(3)))+dot(R.X(-3),R.Y(Math.exp(-3)),'#2d8a4e')
 +tx(R.X(3)-9,R.Y(Math.exp(3))+4,'e³ ≈ 20,1','end','#c8203a',11)+tx(R.X(-3),R.Y(0)-24,'e⁻³ ≈ 0,05','middle','#2d8a4e',11)+ln_(R.X(-3),R.Y(0)-20,R.X(-3),R.Y(0)-7,'#2d8a4e',1)
 +tx(R.X(-4.9),R.Y(0)+14,'asymptote y = 0 en −∞','start','var(--soft)',10.5,400))})();

ILL.expbase=(()=>{const R=rep(-3,3,-.6,8,{W:300,H:240,sy:2}),L=[[2,'#2d8a4e'],[Math.E,'#2433a8'],[10,'#c8203a'],[.5,'#9a7400']];
 return SVG(`0 0 ${R.W} ${R.H}`,'Les courbes de 2ˣ, eˣ, 10ˣ et (1/2)ˣ passent toutes par le point (0 ; 1). Plus la base est grande, plus la courbe monte vite ; avec une base entre 0 et 1, elle descend',
 R.g+L.map(([a,c])=>cb_(R,x=>a**x,c,2.6)).join('')+dot(R.X(0),R.Y(1),'var(--ink)',4)
 +tx(R.X(.92)+5,R.Y(7.6),'10ˣ','start','#c8203a',12)+tx(R.X(2.06)+5,R.Y(7.6),'eˣ','start','#2433a8',12)+tx(R.X(2.45),R.Y(4.2),'2ˣ','start','#2d8a4e',12)+tx(R.X(-2.85)+6,R.Y(7.5),'(½)ˣ','start','#9a7400',12)
 +tx(R.X(0)+7,R.Y(1)+15,'(0 ; 1)','start','var(--ink)',10.5,400))})();

W.expder=el=>{const ia=nid('a'),R=rep(-3.5,2.3,-1.2,9,{W:300,H:250,sy:2});
 el.innerHTML=`<div class="wg"><div class="wctl"><p class="wbig">f(x) = eˣ</p><label for="${ia}">Abscisse a du point : <b class="va"></b></label><input type="range" id="${ia}" min="-2.5" max="2" step="0.05" value="0.5"><p class="wnote"></p></div>
 <svg class="wsvg graph" viewBox="0 0 ${R.W} ${R.H}" role="img" aria-label="Courbe de exp et sa tangente au point d’abscisse a ; la tangente coupe l’axe des abscisses en a − 1">${R.g}${cb_(R,Math.exp,'#2433a8',3)}<g class="tg"></g></svg></div>`;
 const A=q(el,'input'),up=()=>{const a=+A.value,y=Math.exp(a);
  q(el,'.tg').innerHTML=droiteR(R,y,y*(1-a),'#c8203a',1.8)+ln_(R.X(a),R.Y(y),R.X(a),R.Y(0),'var(--soft)',1.2,'3 3')+`<path d="M${R.X(a-1)} ${R.Y(0)}H${R.X(a)}" stroke="#ff8a2c" stroke-width="4"/>`+tx((R.X(a-1)+R.X(a))/2,R.Y(0)-6,'1','middle','#b35c00',12)+dot(R.X(a),R.Y(y))+dot(R.X(a-1),R.Y(0),'#ff8a2c',4);
  q(el,'.va').textContent=sg(Math.round(a*100)/100);
  q(el,'.wnote').innerHTML=`Hauteur du point : e<sup>a</sup> ≈ ${nfr(y,2)}. Pente de la tangente : f′(a) = e<sup>a</sup> ≈ ${nfr(y,2)}, <b>la même valeur</b>. La tangente coupe l’axe des abscisses en a − 1 = ${sg(Math.round((a-1)*100)/100)}, toujours une unité avant a.`};
 A.addEventListener('input',up);up()};

W.croisexp=el=>{const iN=nid('n');
 el.innerHTML=`<div class="wg"><div class="wctl"><p class="wbig">eˣ contre x<sup>n</sup></p><label for="${iN}">Exposant n : <b class="vn"></b></label><input type="range" id="${iN}" min="1" max="10" step="1" value="3"><p class="wnote"></p></div>
 <svg class="wsvg graph" viewBox="0 0 300 250" role="img" aria-label="On compare les logarithmes : la droite y = x, logarithme de eˣ, et la courbe y = n ln x, logarithme de xⁿ ; la droite finit toujours au-dessus"></svg></div>`;
 const N=q(el,'input'),up=()=>{const n=+N.value,g=x=>x-n*Math.log(x),c=n>2?zero(g,n,400):0,L=Math.max(10,Math.ceil(c*1.3/5)*5),st=L<=10?1:L<=25?5:10,R=rep(0,L,-L*.13,L,{W:300,H:250,sx:st,sy:st});
  q(el,'svg').innerHTML=R.g+cb_(R,x=>x,'#2433a8',3)+cb_(R,x=>x<=.02?NaN:n*Math.log(x),'#c8203a',2.6)+(c?ln_(R.X(c),R.Y(c),R.X(c),R.Y(0),'#c8203a',1.2,'3 3')+dot(R.X(c),R.Y(c))+tx(R.X(c),R.Y(0)+13,nfr(c,1),'middle','#c8203a',10):'')
   +tx(R.X(L*.03),R.Y(L*.94),'— ln(eˣ) = x','start','#2433a8',11)+tx(R.X(L*.03),R.Y(L*.82),'— ln(xⁿ) = n ln x','start','#c8203a',11);
  q(el,'.vn').textContent=n;
  q(el,'.wnote').innerHTML=(n<3?`Ici, eˣ > x<sup>${n}</sup> pour tout x > 0 : la droite reste au-dessus de la courbe.`:`<b>eˣ dépasse x<sup>${n}</sup> pour de bon à partir de x ≈ ${nfr(c,1)}.</b>`)+` Comparer les logarithmes, x et n ln x, suffit, car ln est croissante. Quel que soit n, le quotient eˣ/x<sup>n</sup> finit par tendre vers +∞.`};
 N.addEventListener('input',up);up()};

W.demivie=el=>{const it=nid('t'),T=8,lam=Math.log(2)/T,R=rep(0,40,0,1.08,{W:300,H:220,sx:8,sy:.25,m:30,u:0}),f=t=>Math.exp(-lam*t);
 const ord=[...Array(100).keys()].map(i=>[i,(Math.sin(i*12.9898)*43758.5453)%1]).sort((a,b)=>a[1]-b[1]).map(x=>x[0]);
 el.innerHTML=`<div class="wg col"><div class="wctl"><p class="wbig">Iode 131 : N(t) = N₀e<sup>−λt</sup>, demi-vie 8 jours</p><label for="${it}">Temps t : <b class="vt"></b> jours</label><input type="range" id="${it}" min="0" max="40" step="0.5" value="8"></div>
 <svg class="wsvg wide" viewBox="0 0 470 220" role="img" aria-label="À gauche, la courbe de N/N₀ = e^(−λt) : à chaque demi-vie de 8 jours, la quantité restante est divisée par 2. À droite, cent noyaux : ceux qui restent sont colorés">${R.g}${[1,2,3,4].map(k=>ln_(R.X(8*k),R.Y(0),R.X(8*k),R.Y(f(8*k)),'var(--soft)',1,'3 3')+ln_(R.X(0),R.Y(f(8*k)),R.X(8*k),R.Y(f(8*k)),'var(--soft)',1,'3 3')+tx(R.X(8*k),R.Y(0)+13,8*k,'middle','var(--soft)',9,400)).join('')}${cb_(R,f,'#2433a8',3)}<circle class="pt" r="5.5" fill="#c8203a" stroke="var(--paper)" stroke-width="2"/><g class="at" transform="translate(312 30)"></g></svg><p class="wnote"></p></div>`;
 const S=q(el,'input'),up=()=>{const t=+S.value,v=f(t),k=Math.round(100*v),p=q(el,'.pt'),vi=new Set(ord.slice(0,k));p.setAttribute('cx',R.X(t));p.setAttribute('cy',R.Y(v));
  q(el,'.at').innerHTML=[...Array(100).keys()].map(i=>`<circle cx="${8+(i%10)*15}" cy="${8+Math.floor(i/10)*15}" r="5.5" fill="${vi.has(i)?'#ff8a2c':'var(--band)'}" stroke="${vi.has(i)?'#8a3d00':'var(--rule)'}"/>`).join('');
  q(el,'.vt').textContent=nfr(t,1);const nd=t/T,ent=nd>0&&Math.abs(nd-Math.round(nd))<1e-9;
  q(el,'.wnote').innerHTML=`Il reste ${nfr(100*v,1)} % des noyaux : N/N₀ = e<sup>−λt</sup> avec λ = ln 2/8 ≈ 0,087 par jour. `+(ent?`<b>${nfr(nd)} demi-vie${nd>1?'s':''} : il reste 1/${2**nd} des noyaux.</b>`:'Après chaque demi-vie, la quantité restante est divisée par 2.')};
 S.addEventListener('input',up);up()};

/* cplx : nombres complexes */
ILL.plancx=(()=>{const R=rep(-1.5,4.6,-1.3,3.3,{W:300,H:230}),a=3,b=2;
 return SVG(`0 0 ${R.W} ${R.H}`,'Plan complexe : le point M de coordonnées (3 ; 2) a pour affixe z = 3 + 2i. L’axe horizontal porte les réels, l’axe vertical les imaginaires purs',
 R.g+ln_(R.X(a),R.Y(b),R.X(a),R.Y(0),'var(--soft)',1.2,'3 3')+ln_(R.X(a),R.Y(b),R.X(0),R.Y(b),'var(--soft)',1.2,'3 3')
 +fleche(R.X(0),R.Y(0),R.X(a)-4,R.Y(b)+3,'#2433a8',2.2)+fleche(R.X(0),R.Y(0),R.X(1),R.Y(0),'#c8203a',2.6)+fleche(R.X(0),R.Y(0),R.X(0),R.Y(1),'#c8203a',2.6)
 +dot(R.X(a),R.Y(b))+tx(R.X(a)-8,R.Y(b)-9,'M, d’affixe z = 3 + 2i','end','#c8203a',11.5)
 +tx(R.X(a),R.Y(0)+15,'Re(z) = 3','middle','var(--ink)',11)+tx(R.X(0)-5,R.Y(b)+4,'Im(z) = 2','end','var(--ink)',11)
 +tx(R.X(.5),R.Y(0)-6,'u⃗','middle','#c8203a',12)+tx(R.X(0)-6,R.Y(.55),'v⃗','end','#c8203a',12)
 +tx(R.X(4.5),R.Y(0)-6,'axe réel','end','var(--soft)',10,400)+tx(R.X(0)+6,R.Y(3.1),'axe imaginaire','start','var(--soft)',10,400))})();

ILL.conjsym=(()=>{const R=rep(-3.6,3.6,-2.4,2.4,{W:300,H:210}),P=[[2.5,1.5,'#c8203a','z = a + ib'],[2.5,-1.5,'#2433a8','z̄ = a − ib'],[-2.5,-1.5,'#2d8a4e','−z']];
 return SVG(`0 0 ${R.W} ${R.H}`,'Le point d’affixe z̄ est le symétrique du point d’affixe z par rapport à l’axe réel ; celui d’affixe −z est son symétrique par rapport à l’origine',
 R.g+ln_(R.X(2.5),R.Y(1.5),R.X(2.5),R.Y(-1.5),'var(--soft)',1.2,'4 3')+ln_(R.X(2.5),R.Y(1.5),R.X(-2.5),R.Y(-1.5),'var(--soft)',1.2,'4 3')
 +P.map(([x,y,c,t])=>dot(R.X(x),R.Y(y),c)+tx(R.X(x)-9,R.Y(y)+4,t,'end',c,11.5)).join('')
 +tx(R.X(-3.5),R.Y(0)-5,'axe réel','start','var(--soft)',10,400))})();

W.cxmod=el=>{const ia=nid('a'),ib=nid('b'),R=rep(-4.4,4.4,-4.4,4.4,{W:270,H:270}),PI=Math.PI;
 el.innerHTML=`<div class="wg"><div class="wctl"><label for="${ia}">Partie réelle a : <b class="va"></b></label><input type="range" id="${ia}" min="-4" max="4" step="0.5" value="2"><label for="${ib}">Partie imaginaire b : <b class="vb"></b></label><input type="range" id="${ib}" min="-4" max="4" step="0.5" value="2"><p class="wbig"></p><p class="wnote"></p></div>
 <svg class="wsvg graph" viewBox="0 0 ${R.W} ${R.H}" role="img" aria-label="Plan complexe : le point M d’affixe z = a + ib, la longueur OM, qui est le module, et l’angle orienté, qui est un argument">${R.g}<g class="mk"></g></svg></div>`;
 const A=q(el,'#'+ia),B=q(el,'#'+ib),u=R.X(1)-R.X(0);
 const ex=t=>{const k=Math.round(t/(PI/4));return Math.abs(t-k*PI/4)<1e-9?['−π','−3π/4','−π/2','−π/4','0','π/4','π/2','3π/4','π'][k+4]:null};
 const fz=(a,b)=>{if(!b)return sg(a);const c=Math.abs(b)==1?'':nfr(Math.abs(b));return(a?sg(a)+(b<0?' − ':' + '):(b<0?'−':''))+c+'i'};
 const up=()=>{const a=+A.value,b=+B.value,r=Math.hypot(a,b),t=Math.atan2(b,a),s=a*a+b*b,X=R.X(a),Y=R.Y(b);
  q(el,'.va').textContent=sg(a);q(el,'.vb').textContent=sg(b);let g='';
  if(r){const rr=Math.min(1,r*.45)*u;g+=`<path d="M${R.X(0)+rr} ${R.Y(0)}A${rr} ${rr} 0 0 ${t>0?0:1} ${R.X(0)+rr*Math.cos(t)} ${R.Y(0)-rr*Math.sin(t)}" fill="none" stroke="#2d8a4e" stroke-width="2.4"/>`
   +ln_(X,Y,X,R.Y(0),'var(--soft)',1.2,'3 3')+ln_(X,Y,R.X(0),Y,'var(--soft)',1.2,'3 3')+ln_(R.X(0),R.Y(0),X,Y,'#2433a8',2.8)+dot(X,Y)+tx(X+(a<0?-8:8),Y+(b<0?16:-7),'M',a<0?'end':'start','#c8203a',12)
   +tx(R.X(a/2)+(b*a>=0?-6:6)*(a||1)/Math.abs(a||1),R.Y(b/2)+(a*b>=0?-6:14),'|z|',a*b>=0?'end':'start','#2433a8',11)}
  q(el,'.mk').innerHTML=g;
  q(el,'.wbig').innerHTML='z = '+fz(a,b);
  if(!r){q(el,'.wnote').innerHTML='z = 0 : le module vaut 0, et il n’y a pas d’argument.';return}
  const sr=Math.sqrt(s),rt=Number.isInteger(sr)?nfr(sr):`√${nfr(s)} ≈ ${nfr(sr,2)}`,e=ex(t);
  q(el,'.wnote').innerHTML=`|z| = √(a² + b²) = ${rt} : c’est la longueur OM.<br>Un argument : θ ${e?'= '+e:'≈ '+nfr(t,2)} rad, soit ${nfr(t*180/PI,1)}°.<br>cos θ = a/|z| ≈ ${nfr(a/r,3)} et sin θ = b/|z| ≈ ${nfr(b/r,3)}.`};
 [A,B].forEach(x=>x.addEventListener('input',up));up()};

W.cxrot=el=>{const ir=nid('r'),ip=nid('p'),R=rep(-5,5,-5,5,{W:280,H:280}),PI=Math.PI,z=[2,1],cl=x=>Math.abs(x)<1e-9?0:x;
 el.innerHTML=`<div class="wg"><div class="wctl"><p class="wbig">z = 2 + i et w = ρe<sup>iφ</sup></p><label for="${ir}">Module ρ de w : <b class="vr"></b></label><input type="range" id="${ir}" min="0.5" max="2" step="0.1" value="1"><label for="${ip}">Argument φ de w : <b class="vp"></b>°</label><input type="range" id="${ip}" min="-180" max="180" step="15" value="90">${btns(['bi','× i'],['bm','× (−1)'],['b2','× 2'])}<p class="wnote"></p></div>
 <svg class="wsvg graph" viewBox="0 0 ${R.W} ${R.H}" role="img" aria-label="Les points d’affixes z, w et zw : multiplier z par w fait tourner le point de l’argument de w, et multiplie sa distance à O par le module de w"><g>${R.g}</g><circle cx="${R.X(0)}" cy="${R.Y(0)}" r="${R.X(1)-R.X(0)}" fill="none" stroke="var(--soft)" stroke-dasharray="3 3"/><g class="mk"></g></svg></div>`;
 const Rr=q(el,'#'+ir),P=q(el,'#'+ip),up=()=>{const f=+P.value,p=f*PI/180,r=+Rr.value,w=[cl(r*Math.cos(p)),cl(r*Math.sin(p))],m=[cl(z[0]*w[0]-z[1]*w[1]),cl(z[0]*w[1]+z[1]*w[0])];
  const pt=(v,c,t)=>ln_(R.X(0),R.Y(0),R.X(v[0]),R.Y(v[1]),c,2.4)+dot(R.X(v[0]),R.Y(v[1]),c)+tx(R.X(v[0])+(v[0]<0?-7:7),R.Y(v[1])+(v[1]<0?15:-7),t,v[0]<0?'end':'start',c,12);
  q(el,'.mk').innerHTML=pt(w,'#2d8a4e','w')+pt(z,'#2433a8','z')+pt(m,'#c8203a','zw');
  q(el,'.vr').textContent=nfr(r,1);q(el,'.vp').textContent=sg(f);
  q(el,'.wnote').innerHTML=`|zw| = |z| × |w| ≈ 2,24 × ${nfr(r,1)} ≈ ${nfr(Math.hypot(...m),2)}.<br>arg(zw) = arg z + arg w ≈ 26,6° ${f<0?'−':'+'} ${Math.abs(f)}°.<br>zw ≈ ${sg(Math.round(m[0]*100)/100)} ${m[1]<0?'−':'+'} ${nfr(Math.abs(m[1]),2)}i.`+(r==1&&f==90?' <b>Multiplier par i, c’est tourner d’un quart de tour.</b>':r==1&&Math.abs(f)==180?' <b>Multiplier par −1, c’est tourner d’un demi-tour.</b>':f==0?' <b>Multiplier par un réel positif ne fait pas tourner.</b>':'')};
 [Rr,P].forEach(x=>x.addEventListener('input',up));
 q(el,'.bi').onclick=()=>{Rr.value=1;P.value=90;up()};q(el,'.bm').onclick=()=>{Rr.value=1;P.value=180;up()};q(el,'.b2').onclick=()=>{Rr.value=2;P.value=0;up()};up()};

W.cxpow=el=>{const ir=nid('r'),it=nid('t'),iN=nid('n'),R=rep(-4,4,-4,4,{W:280,H:280}),PI=Math.PI;
 el.innerHTML=`<div class="wg"><div class="wctl"><p class="wbig">z = re<sup>iθ</sup>, donc z<sup>n</sup> = r<sup>n</sup>e<sup>inθ</sup></p><label for="${ir}">Module r : <b class="vr"></b></label><input type="range" id="${ir}" min="0.85" max="1.12" step="0.01" value="1"><label for="${it}">Argument θ : <b class="vt"></b>°</label><input type="range" id="${it}" min="0" max="180" step="5" value="30"><label for="${iN}">Puissance n : <b class="vn"></b></label><input type="range" id="${iN}" min="1" max="12" step="1" value="12"><p class="wnote"></p></div>
 <svg class="wsvg graph" viewBox="0 0 ${R.W} ${R.H}" role="img" aria-label="Les points d’affixes 1, z, z², …, zⁿ : chaque multiplication par z tourne de θ et multiplie la distance à O par r">${R.g}<circle cx="${R.X(0)}" cy="${R.Y(0)}" r="${R.X(1)-R.X(0)}" fill="none" stroke="var(--soft)" stroke-dasharray="3 3"/><g class="mk"></g></svg></div>`;
 const Rr=q(el,'#'+ir),T=q(el,'#'+it),N=q(el,'#'+iN),up=()=>{const r=+Rr.value,d=+T.value,t=d*PI/180,n=+N.value,P=[];
  for(let k=0;k<=n;k++)P.push([r**k*Math.cos(k*t),r**k*Math.sin(k*t)]);
  q(el,'.mk').innerHTML=`<path d="${P.map((p,k)=>(k?'L':'M')+R.X(p[0]).toFixed(1)+' '+R.Y(p[1]).toFixed(1)).join('')}" fill="none" stroke="#2433a8" stroke-width="1.4" stroke-opacity=".6"/>`
   +P.map((p,k)=>dot(R.X(p[0]),R.Y(p[1]),k==n?'#c8203a':k==1?'#2d8a4e':'#2433a8',k==n||k==1?5:3.6)).join('')+tx(R.X(P[1][0])+7,R.Y(P[1][1])-6,'z','start','#2d8a4e',12)+tx(R.X(P[n][0])+7,R.Y(P[n][1])+15,'z'+(n>1?'ⁿ':''),'start','#c8203a',12);
  q(el,'.vr').textContent=nfr(r,2);q(el,'.vt').textContent=d;q(el,'.vn').textContent=n;
  const tour=(n*d)%360==0,ang=n*d;
  q(el,'.wnote').innerHTML=`|z<sup>n</sup>| = r<sup>n</sup> ≈ ${nfr(r**n,3)} et arg(z<sup>n</sup>) = nθ = ${ang}°.<br>`+(r==1?(tour&&d?`<b>z<sup>n</sup> = 1 : ${ang/360} tour${ang>360?'s':''} complet${ang>360?'s':''}.</b>`:'r = 1 : tous les points restent sur le cercle de rayon 1.'):r>1?'r > 1 : la spirale s’éloigne de O.':'r < 1 : la spirale se rapproche de O.')};
 [Rr,T,N].forEach(x=>x.addEventListener('input',up));up()};

ILL.racconj=(()=>{const R=rep(-2.2,2.8,-2.6,2.6,{W:270,H:280}),s3=Math.sqrt(3)/2,u=R.X(1)-R.X(0);
 return SVG(`0 0 ${R.W} ${R.H}`,'Les solutions de z² − 2z + 5 = 0, 1 + 2i et 1 − 2i, sont symétriques par rapport à l’axe réel. Celles de z² + z + 1 = 0 sont sur le cercle de rayon 1, symétriques elles aussi',
 R.g+`<circle cx="${R.X(0)}" cy="${R.Y(0)}" r="${u}" fill="none" stroke="#c8203a" stroke-opacity=".5" stroke-dasharray="4 3"/>`
 +ln_(R.X(1),R.Y(2),R.X(1),R.Y(-2),'#2433a8',1.2,'4 3')+ln_(R.X(-.5),R.Y(s3),R.X(-.5),R.Y(-s3),'#c8203a',1.2,'4 3')
 +dot(R.X(1),R.Y(2),'#2433a8')+dot(R.X(1),R.Y(-2),'#2433a8')+dot(R.X(-.5),R.Y(s3))+dot(R.X(-.5),R.Y(-s3))
 +tx(R.X(1)+8,R.Y(2)+4,'1 + 2i','start','#2433a8',11.5)+tx(R.X(1)+8,R.Y(-2)+4,'1 − 2i','start','#2433a8',11.5)
 +tx(R.X(-.5)-8,R.Y(s3)-5,'(−1 + i√3)/2','end','#c8203a',11)+tx(R.X(-.5)-8,R.Y(-s3)+14,'(−1 − i√3)/2','end','#c8203a',11)
 +tx(R.X(2.7),R.Y(2.4),'z² − 2z + 5 = 0','end','#2433a8',11)+tx(R.X(2.7),R.Y(-2.5),'z² + z + 1 = 0','end','#c8203a',11))})();

ILL.cxgeo=(()=>{const R=rep(-.8,3.8,-.4,3.7,{W:280,H:250}),P=p=>[R.X(p[0]),R.Y(p[1])],A=[1,1],B=[3,2],C=[0,3],s5=Math.sqrt(5),u=[2/s5,1/s5],v=[-1/s5,2/s5],s=.28;
 const [ax,ay]=P(A),[bx,by]=P(B),[cx,cy]=P(C),M=(p,d,k)=>P([p[0]+k*d[0],p[1]+k*d[1]]);
 const q1=M(A,u,s),q3=M(A,v,s),q2=P([A[0]+s*(u[0]+v[0]),A[1]+s*(u[1]+v[1])]);
 const tick=(m,d)=>{const a=M(m,d,-.12),b=M(m,d,.12);return ln_(a[0],a[1],b[0],b[1],'var(--ink)',1.8)};
 return SVG(`0 0 ${R.W} ${R.H}`,'Triangle ABC avec A(1 + i), B(3 + 2i) et C(3i) : le vecteur AC s’obtient en faisant tourner le vecteur AB d’un quart de tour, donc le triangle est rectangle isocèle en A',
 R.g+`<path d="M${ax} ${ay}L${bx} ${by}L${cx} ${cy}Z" fill="#e8ebff" fill-opacity=".6" stroke="var(--ink)" stroke-width="1.2"/>`
 +fleche(ax,ay,bx,by,'#2433a8',2.4)+fleche(ax,ay,cx,cy,'#c8203a',2.4)+`<path d="M${q1[0]} ${q1[1]}L${q2[0]} ${q2[1]}L${q3[0]} ${q3[1]}" fill="none" stroke="var(--ink)" stroke-width="1.3"/>`
 +tick([2,1.5],v)+tick([.5,2],u)+dot(ax,ay,'var(--ink)')
 +tx(ax+2,ay+17,'A','middle','var(--ink)',13)+tx(bx+9,by+5,'B','start','#2433a8',13)+tx(cx-9,cy+5,'C','end','#c8203a',13)
 +tx(R.X(3.7),R.Y(.62),'A(1 + i), B(3 + 2i), C(3i)','end','var(--ink)',11,600)+tx(R.X(3.7),R.Y(.22),'z_C − z_A = i(z_B − z_A)'.replace(/_([A-C])([^_]*)/g,'<tspan font-size="8" dy="3">$1</tspan><tspan dy="-3">$2</tspan>'),'end','#c8203a',11,600))})();
/* fin M4c */
/* lot M5a */
/* cgeo : complexes, géométrie, similitudes */
const z0=x=>Math.abs(x)<5e-4?0:x,polyg=(R,P,c='#2433a8',f='#e8ebff')=>`<path d="${P.map((p,k)=>(k?'L':'M')+R.X(p[0]).toFixed(1)+' '+R.Y(p[1]).toFixed(1)).join('')}Z" fill="${f}" fill-opacity=".6" stroke="${c}" stroke-width="1.8"/>`;
const cercle=(R,r,c='var(--soft)',da='3 3')=>`<circle cx="${R.X(0)}" cy="${R.Y(0)}" r="${(r*(R.X(1)-R.X(0))).toFixed(1)}" fill="none" stroke="${c}"${da?` stroke-dasharray="${da}"`:''}/>`;

ILL.racunit=(()=>{const P=[3,4,6].map((n,j)=>{const R=rep(-1.35,1.35,-1.35,1.35,{W:110,H:110,m:6,u:0}),pts=[...Array(n).keys()].map(k=>[Math.cos(2*k*Math.PI/n),Math.sin(2*k*Math.PI/n)]);
  return pan(R,j*118,0,cercle(R,1)+polyg(R,pts)+pts.map((p,k)=>dot(R.X(p[0]),R.Y(p[1]),k?'#2433a8':'#c8203a',4)).join(''))+tx(j*118+55,128,'n = '+n,'middle','var(--ink)',12)});
 return SVG('0 0 346 136','Les racines n-ièmes de l’unité pour n = 3, 4 et 6 : sur le cercle de rayon 1, elles forment un triangle équilatéral, un carré et un hexagone réguliers, qui ont tous le sommet 1',P.join(''))})();

W.moivre=el=>{const it=nid('t'),R=rep(-1.35,1.35,-1.35,1.35,{W:250,H:250,u:0}),PI=Math.PI;
 el.innerHTML=`<div class="wg"><div class="wctl"><p class="wbig">(e<sup>iθ</sup>)³ = e<sup>3iθ</sup></p><label for="${it}">Angle θ : <b class="vt"></b>°</label><input type="range" id="${it}" min="0" max="180" step="5" value="40"><p class="wnote"></p></div>
 <svg class="wsvg graph" viewBox="0 0 ${R.W} ${R.H}" role="img" aria-label="Sur le cercle de rayon 1, le point d’angle θ et le point d’angle 3θ ; leurs abscisses sont cos θ et cos 3θ">${R.g}${cercle(R,1,'var(--ink)','')}<g class="mk"></g></svg></div>`;
 const T=q(el,'input'),spi=(a,r0,c)=>{let d='';for(let i=0;i<=80;i++){const s=a*i/80,r=r0+.035*s;d+=(i?'L':'M')+R.X(r*Math.cos(s)).toFixed(1)+' '+R.Y(r*Math.sin(s)).toFixed(1)}return`<path d="${d}" fill="none" stroke="${c}" stroke-width="2"/>`};
 const up=()=>{const d=+T.value,t=d*PI/180,c=Math.cos(t),c3=Math.cos(3*t),P=[c,Math.sin(t)],P3=[c3,Math.sin(3*t)];
  q(el,'.mk').innerHTML=spi(t,.22,'#2433a8')+spi(3*t,.34,'#c8203a')+ln_(R.X(0),R.Y(0),R.X(P[0]),R.Y(P[1]),'#2433a8',2)+ln_(R.X(0),R.Y(0),R.X(P3[0]),R.Y(P3[1]),'#c8203a',2)
   +ln_(R.X(P[0]),R.Y(P[1]),R.X(P[0]),R.Y(0),'#2433a8',1,'3 3')+ln_(R.X(P3[0]),R.Y(P3[1]),R.X(P3[0]),R.Y(0),'#c8203a',1,'3 3')+dot(R.X(P[0]),R.Y(P[1]),'#2433a8')+dot(R.X(P3[0]),R.Y(P3[1]))
   +tx(R.X(P[0]*1.12),R.Y(P[1]*1.12)+4,'θ',P[0]<0?'end':'start','#2433a8',12)+tx(R.X(P3[0]*1.12),R.Y(P3[1]*1.12)+4,'3θ',P3[0]<0?'end':'start','#c8203a',12);
  q(el,'.vt').textContent=d;
  q(el,'.wnote').innerHTML=`cos θ ≈ ${n3(z0(c))}. On lit cos 3θ ≈ ${n3(z0(c3))}, et le calcul donne 4cos³θ − 3cos θ ≈ ${n3(z0(4*c**3-3*c))} : <b>c’est le même nombre</b>. L’angle a été multiplié par 3, le point reste sur le cercle.`};
 T.addEventListener('input',up);up()};

W.racn=el=>{const iN=nid('n'),ia=nid('a'),iR=nid('r'),R=rep(-3.2,3.2,-3.2,3.2,{W:270,H:270}),PI=Math.PI;
 el.innerHTML=`<div class="wg"><div class="wctl"><p class="wbig">z<sup>n</sup> = Z, avec Z = ρe<sup>iα</sup></p><label for="${iN}">n : <b class="vn"></b></label><input type="range" id="${iN}" min="2" max="8" step="1" value="3"><label for="${iR}">Module ρ de Z : <b class="vr"></b></label><input type="range" id="${iR}" min="1" max="8" step="1" value="8"><label for="${ia}">Argument α de Z : <b class="va"></b>°</label><input type="range" id="${ia}" min="0" max="360" step="15" value="90"><p class="wnote"></p></div>
 <svg class="wsvg graph" viewBox="0 0 ${R.W} ${R.H}" role="img" aria-label="Les n racines n-ièmes de Z : sur un cercle dont le rayon est la racine n-ième du module de Z, elles forment un polygone régulier ; la flèche verte indique la direction de Z">${R.g}<g class="mk"></g></svg></div>`;
 const N=q(el,'#'+iN),A=q(el,'#'+ia),M=q(el,'#'+iR),up=()=>{const n=+N.value,a=+A.value,rho=+M.value,r=rho**(1/n),ta=a*PI/180,P=[...Array(n).keys()].map(k=>{const t=(ta+2*k*PI)/n;return[r*Math.cos(t),r*Math.sin(t)]});
  q(el,'.mk').innerHTML=cercle(R,r)+fleche(R.X(0),R.Y(0),R.X(3*Math.cos(ta)),R.Y(3*Math.sin(ta)),'#2d8a4e',1.6)+(n>2?polyg(R,P):ln_(R.X(P[0][0]),R.Y(P[0][1]),R.X(P[1][0]),R.Y(P[1][1]),'#2433a8',1.8))+P.map((p,k)=>dot(R.X(p[0]),R.Y(p[1]),k?'#2433a8':'#c8203a',4.5)).join('')+tx(R.X(P[0][0])+7,R.Y(P[0][1])-6,'z₀','start','#c8203a',12);
  q(el,'.vn').textContent=n;q(el,'.vr').textContent=rho;q(el,'.va').textContent=a;
  q(el,'.wnote').innerHTML=`Rayon : ρ<sup>1/n</sup> ≈ ${n3(r)}. z₀ a pour argument α/n ≈ ${nfr(a/n,1)}°, puis on tourne de 360°/n ≈ ${nfr(360/n,1)}° d’une racine à la suivante. `+(n==3&&rho==8&&a==90?'<b>z³ = 8i : les racines sont √3 + i, −√3 + i et −2i.</b>':rho==1&&(a==0||a==360)?'<b>Ce sont les racines n-ièmes de l’unité.</b>':`Il y a exactement ${n} racines.`)};
 [N,A,M].forEach(x=>x.addEventListener('input',up));up()};

ILL.transf=(()=>{const X=x=>12+32*x,Y=y=>104-32*y,tri=(P,c,f)=>`<path d="${P.map((p,k)=>(k?'L':'M')+X(p[0]).toFixed(1)+' '+Y(p[1]).toFixed(1)).join('')}Z" fill="${f}" fill-opacity=".7" stroke="${c}" stroke-width="1.8"/>`,img=(P,f)=>P.map(f);
 const T1=[[.2,.3],[1.2,.3],[.5,1.2]],v=[1.5,1.3],T1b=img(T1,p=>[p[0]+v[0],p[1]+v[1]]);
 const O2=[.2,.2],T2=[[.6,.4],[1.3,.5],[.8,1.1]],T2b=img(T2,p=>[O2[0]+2*(p[0]-O2[0]),O2[1]+2*(p[1]-O2[1])]);
 const O3=[1.4,.6],T3=[[1.9,.6],[2.7,.7],[2.2,1.3]],T3b=img(T3,p=>[O3[0]-(p[1]-O3[1]),O3[1]+(p[0]-O3[0])]);
 const g1=tri(T1,'#2433a8','#e8ebff')+tri(T1b,'#c8203a','#fde7ea')+fleche(X(.5),Y(1.2),X(.5+v[0]),Y(1.2+v[1]),'#2d8a4e',1.8);
 const g2=T2.map((p,k)=>ln_(X(O2[0]),Y(O2[1]),X(T2b[k][0]),Y(T2b[k][1]),'var(--soft)',1,'3 3')).join('')+tri(T2,'#2433a8','#e8ebff')+tri(T2b,'#c8203a','#fde7ea')+dot(X(O2[0]),Y(O2[1]),'var(--ink)',3.5)+tx(X(O2[0])-4,Y(O2[1])+14,'Ω','middle','var(--ink)',11);
 const g3=ln_(X(O3[0]),Y(O3[1]),X(T3[0][0]),Y(T3[0][1]),'var(--soft)',1,'3 3')+ln_(X(O3[0]),Y(O3[1]),X(T3b[0][0]),Y(T3b[0][1]),'var(--soft)',1,'3 3')+tri(T3,'#2433a8','#e8ebff')+tri(T3b,'#c8203a','#fde7ea')+`<path d="M${X(O3[0]+.35)} ${Y(O3[1])}A${.35*32} ${.35*32} 0 0 0 ${X(O3[0])} ${Y(O3[1]+.35)}" fill="none" stroke="#2d8a4e" stroke-width="1.8"/>`+dot(X(O3[0]),Y(O3[1]),'var(--ink)',3.5)+tx(X(O3[0]),Y(O3[1])+15,'Ω','middle','var(--ink)',11);
 const L=(x,a,b)=>tx(x,124,a,'middle','var(--ink)',11)+tx(x,139,b,'middle','#2433a8',10,600);
 return SVG('0 0 372 146','Trois transformations : une translation fait glisser le triangle selon un vecteur ; une homothétie de centre Ω et de rapport 2 l’agrandit depuis Ω ; une rotation de centre Ω d’un quart de tour le fait tourner autour de Ω',
 `<g>${g1}</g><g transform="translate(124 0)">${g2}</g><g transform="translate(248 0)">${g3}</g>`+L(62,'translation','z′ = z + b')+L(186,'homothétie','z′ − ω = k(z − ω)')+L(310,'rotation','')+tx(310,139,'z′ − ω = e<tspan dy="-4" font-size="8">iθ</tspan><tspan dy="4">(z − ω)</tspan>','middle','#2433a8',10,600))})();

W.simil=el=>{const ik=nid('k'),it=nid('t'),R=rep(-4,5.6,-4.8,4.8,{W:300,H:300}),PI=Math.PI,O=[1,0],T=[[1.8,.6],[2.8,.8],[2,1.8]];
 el.innerHTML=`<div class="wg"><div class="wctl"><p class="wbig">z′ − ω = ke<sup>iθ</sup>(z − ω), avec ω = 1</p><label for="${ik}">Rapport k : <b class="vk"></b></label><input type="range" id="${ik}" min="0.5" max="2" step="0.1" value="1.5"><label for="${it}">Angle θ : <b class="vt"></b>°</label><input type="range" id="${it}" min="-180" max="180" step="15" value="60"><p class="wnote"></p></div>
 <svg class="wsvg graph" viewBox="0 0 ${R.W} ${R.H}" role="img" aria-label="Un triangle ABC et son image A′B′C′ par la similitude de centre Ω, de rapport k et d’angle θ : le triangle tourne autour de Ω et change de taille sans se déformer">${R.g}${polyg(R,T)}${['A','B','C'].map((n,i)=>tx(R.X(T[i][0])+[-6,6,0][i],R.Y(T[i][1])+[14,4,-7][i],n,['end','start','middle'][i],'#2433a8',11)).join('')}<g class="mk"></g>${dot(R.X(O[0]),R.Y(O[1]),'var(--ink)',4)}${tx(R.X(O[0])-6,R.Y(O[1])+15,'Ω','end','var(--ink)',12)}</svg></div>`;
 const K=q(el,'#'+ik),A=q(el,'#'+it),up=()=>{const k=+K.value,d=+A.value,t=d*PI/180,a=[k*Math.cos(t),k*Math.sin(t)],f=p=>{const x=p[0]-O[0],y=p[1]-O[1];return[O[0]+a[0]*x-a[1]*y,O[1]+a[0]*y+a[1]*x]},Tb=T.map(f);
  q(el,'.mk').innerHTML=ln_(R.X(O[0]),R.Y(O[1]),R.X(T[0][0]),R.Y(T[0][1]),'var(--soft)',1.2,'3 3')+ln_(R.X(O[0]),R.Y(O[1]),R.X(Tb[0][0]),R.Y(Tb[0][1]),'var(--soft)',1.2,'3 3')+polyg(R,Tb,'#c8203a','#fde7ea')+['A′','B′','C′'].map((n,i)=>tx(R.X(Tb[i][0])+6,R.Y(Tb[i][1])-5,n,'start','#c8203a',11)).join('');
  const b=[z0(O[0]*(1-a[0])),z0(-O[0]*a[1])];q(el,'.vk').textContent=nfr(k,1);q(el,'.vt').textContent=sg(d);
  q(el,'.wnote').innerHTML=`a = ke<sup>iθ</sup> ≈ ${sg(Math.round(z0(a[0])*100)/100)} ${a[1]<0?'−':'+'} ${nfr(Math.abs(z0(a[1])),2)}i, et z′ = az + b avec b = ω(1 − a) ≈ ${sg(Math.round(b[0]*100)/100)} ${b[1]<0?'−':'+'} ${nfr(Math.abs(b[1]),2)}i.<br>Les longueurs sont multipliées par ${nfr(k,1)}, les aires par ${nfr(k*k,2)}. Les angles du triangle ne changent pas.`+(k==1?' <b>k = 1 : c’est une rotation.</b>':d==0?' <b>θ = 0 : c’est une homothétie de rapport positif.</b>':Math.abs(d)==180?' <b>θ = π : c’est une homothétie de rapport négatif.</b>':'')};
 [K,A].forEach(x=>x.addEventListener('input',up));up()};

ILL.simtri=(()=>{const R=rep(-2.6,2.8,-.6,3.6,{W:300,H:230,u:0}),PI=Math.PI,a=[1.5*Math.cos(PI/3),1.5*Math.sin(PI/3)],f=p=>[a[0]*p[0]-a[1]*p[1],a[0]*p[1]+a[1]*p[0]],T=[[1,.2],[2.4,.5],[1.4,1.3]],Tb=T.map(f);
 const arc=(P,c)=>{const [A,B,C]=P,u=Math.atan2(B[1]-A[1],B[0]-A[0]),v=Math.atan2(C[1]-A[1],C[0]-A[0]),r=.32*(R.X(1)-R.X(0));return`<path d="M${R.X(A[0])+r*Math.cos(u)} ${R.Y(A[1])-r*Math.sin(u)}A${r} ${r} 0 0 0 ${R.X(A[0])+r*Math.cos(v)} ${R.Y(A[1])-r*Math.sin(v)}" fill="none" stroke="${c}" stroke-width="2.4"/>`};
 return SVG(`0 0 ${R.W} ${R.H}`,'Le triangle ABC et son image A′B′C′ par une similitude de centre O, de rapport 1,5 et d’angle π/3 : les angles sont les mêmes, et chaque côté est multiplié par 1,5',
 R.g+polyg(R,T)+polyg(R,Tb,'#c8203a','#fde7ea')+arc(T,'#2d8a4e')+arc(Tb,'#2d8a4e')+ln_(R.X(0),R.Y(0),R.X(T[0][0]),R.Y(T[0][1]),'var(--soft)',1,'3 3')+ln_(R.X(0),R.Y(0),R.X(Tb[0][0]),R.Y(Tb[0][1]),'var(--soft)',1,'3 3')
 +tx(R.X(T[0][0])+2,R.Y(T[0][1])+15,'A','middle','#2433a8',11)+tx(R.X(T[1][0])+6,R.Y(T[1][1])+4,'B','start','#2433a8',11)+tx(R.X(T[2][0])+5,R.Y(T[2][1])-5,'C','start','#2433a8',11)
 +tx(R.X(Tb[0][0])+7,R.Y(Tb[0][1])+4,'A′','start','#c8203a',11)+tx(R.X(Tb[1][0])+6,R.Y(Tb[1][1])-4,'B′','start','#c8203a',11)+tx(R.X(Tb[2][0])-7,R.Y(Tb[2][1])+4,'C′','end','#c8203a',11)
 +tx(R.X(0)-5,R.Y(0)+14,'O','end','var(--ink)',11)+tx(R.X(-2.5),R.Y(-.35),'A′B′ = 1,5 × AB','start','var(--ink)',11,600))})();

ILL.spirsim=(()=>{const R=rep(-3.3,3.3,-3.3,3.3,{W:270,H:270,u:0}),PI=Math.PI,k=.88,t=PI/6,P=[...Array(25).keys()].map(n=>[3*k**n*Math.cos(n*t),3*k**n*Math.sin(n*t)]);
 return SVG(`0 0 ${R.W} ${R.H}`,'Les points M₀, M₁, M₂… obtenus en appliquant sans cesse une similitude de centre O, de rapport 0,88 et d’angle π/6 : ils dessinent une spirale qui s’enroule vers O',
 R.g+`<path d="${P.map((p,n)=>(n?'L':'M')+R.X(p[0]).toFixed(1)+' '+R.Y(p[1]).toFixed(1)).join('')}" fill="none" stroke="#2433a8" stroke-width="1.6"/>`+P.map((p,n)=>ln_(R.X(0),R.Y(0),R.X(p[0]),R.Y(p[1]),'#2433a8',.5)).join('')+P.map((p,n)=>dot(R.X(p[0]),R.Y(p[1]),n?'#2433a8':'#c8203a',Math.max(2,4.5*k**n))).join('')
 +tx(R.X(3)-4,R.Y(0)+15,'M₀','middle','#c8203a',11)+tx(R.X(P[1][0])+6,R.Y(P[1][1]),'M₁','start','#2433a8',11)+tx(R.X(P[2][0])+5,R.Y(P[2][1])-4,'M₂','start','#2433a8',11)+tx(R.X(0)-5,R.Y(0)+14,'O','end','var(--ink)',11))})();

/* suit2 : suites, récurrence, convergence */
ILL.domino=(()=>{let g='';const ang=[58,44,30,16,0,0,0,0,0],lab=['P(0)','P(1)','P(2)','P(3)','…','P(n)','P(n+1)','','…'];
 ang.forEach((a,i)=>{const x=22+i*36,y=128;g+=`<g transform="rotate(${a} ${x+10} ${y})"><rect x="${x}" y="${y-58}" width="10" height="58" rx="2" fill="${i?'#2433a8':'#c8203a'}" fill-opacity="${i>4?.55:.9}"/></g>`+(lab[i]?tx(x+5,y+17,lab[i],'middle','var(--ink)',10.5,600):'')});
 return SVG('0 0 340 156','Une rangée de dominos : le premier tombe, c’est l’initialisation ; chaque domino qui tombe fait tomber le suivant, c’est l’hérédité. Alors tous tombent',
 tx(170,22,'Initialisation : le premier domino tombe.','middle','#c8203a',11.5)+tx(170,40,'Hérédité : chaque domino fait tomber le suivant.','middle','#2433a8',11.5)+ln_(10,128,330,128,'var(--ink)',1.6)+g)})();

W.epsn=el=>{const ie=nid('e'),R=rep(0,40,.8,2.5,{W:300,H:230,sx:5,sy:.5,m:24,u:0}),u=n=>(2*n+1)/(n+1);
 el.innerHTML=`<div class="wg"><div class="wctl"><p class="wbig">u<sub>n</sub> = (2n + 1)/(n + 1), qui tend vers 2</p><label for="${ie}">Demi-largeur ε de la bande : <b class="ve"></b></label><input type="range" id="${ie}" min="0.03" max="0.5" step="0.01" value="0.2"><p class="wnote"></p></div>
 <svg class="wsvg graph" viewBox="0 0 ${R.W} ${R.H}" role="img" aria-label="Les termes de la suite et une bande horizontale autour de 2 : à partir d’un certain rang N, tous les termes sont dans la bande">${R.g}${[1,1.5,2].map(v=>tx(R.X(0)-4,R.Y(v)+3,nfr(v),'end','var(--soft)',9,400)).join('')}${[10,20,30,40].map(v=>tx(R.X(v),R.H-8,v,'middle','var(--soft)',9,400)).join('')}<g class="mk"></g></svg></div>`;
 const E=q(el,'input'),up=()=>{const e=+E.value;let N=0;while(Math.abs(u(N)-2)>=e)N++;
  q(el,'.mk').innerHTML=`<rect x="${R.X(0)}" y="${R.Y(2+e)}" width="${R.X(40)-R.X(0)}" height="${R.Y(2-e)-R.Y(2+e)}" fill="#2d8a4e" fill-opacity=".13" stroke="#2d8a4e" stroke-dasharray="4 3"/>`+ln_(R.X(0),R.Y(2),R.X(40),R.Y(2),'#2d8a4e',1.2)
   +(N<=40?ln_(R.X(N),R.Y(.8),R.X(N),R.Y(2.5),'#c8203a',1.2,'3 3')+tx(R.X(N)+4,R.Y(2.42),'N = '+N,'start','#c8203a',11):'')
   +[...Array(41).keys()].map(n=>dot(R.X(n),R.Y(u(n)),n>=N?'#2d8a4e':'#c8203a',2.8)).join('');
  q(el,'.ve').textContent=nfr(e,2);
  q(el,'.wnote').innerHTML=`|u<sub>n</sub> − 2| = 1/(n + 1) < ${nfr(e,2)} dès que n ≥ <b>${N}</b>. Tous les termes suivants restent dans la bande. Plus ε est petit, plus ce rang est grand, mais il existe toujours : c’est ce que veut dire « u<sub>n</sub> tend vers 2 ».`};
 E.addEventListener('input',up);up()};

W.geoq=el=>{const iq=nid('q'),R=rep(0,20,-3,3,{W:300,H:230,sx:5,sy:1,u:0});
 el.innerHTML=`<div class="wg"><div class="wctl"><p class="wbig">u<sub>n</sub> = q<sup>n</sup></p><label for="${iq}">Raison q : <b class="vq"></b></label><input type="range" id="${iq}" min="-1.5" max="1.5" step="0.05" value="0.8"><p class="wnote"></p></div>
 <svg class="wsvg graph" viewBox="0 0 ${R.W} ${R.H}" role="img" aria-label="Les termes q puissance n pour n de 0 à 20, selon la valeur de q">${R.g}${[5,10,15,20].map(v=>tx(R.X(v),R.Y(0)+13,v,'middle','var(--soft)',9,400)).join('')}<g class="mk"></g></svg></div>`;
 const Qq=q(el,'input'),up=()=>{const r=+Qq.value;let g='';
  for(let n=0;n<=20;n++){const v=r**n,y=Math.max(-3.1,Math.min(3.1,v)),c=Math.abs(v)>3?'#c8203a':'#2433a8';g+=ln_(R.X(n),R.Y(0),R.X(n),R.Y(y),c,1.4)+(Math.abs(v)>3?`<path d="M${R.X(n)-4} ${R.Y(y)+(v>0?4:-4)}L${R.X(n)+4} ${R.Y(y)+(v>0?4:-4)}L${R.X(n)} ${R.Y(y)+(v>0?-3:3)}Z" fill="${c}"/>`:dot(R.X(n),R.Y(v),c,3.2))}
  q(el,'.mk').innerHTML=g;q(el,'.vq').textContent=sg(r);
  q(el,'.wnote').innerHTML=r>1?'<b>q > 1 : qⁿ tend vers +∞.</b> Les triangles rouges indiquent les termes qui sortent du dessin.':r==1?'<b>q = 1 : la suite est constante, égale à 1.</b>':r>-1?'<b>−1 < q < 1 : qⁿ tend vers 0.</b>'+(r<0?' Les termes changent de signe, mais se rapprochent de 0.':''):r==-1?'<b>q = −1 : la suite vaut 1, −1, 1, −1… Elle n’a pas de limite.</b>':'<b>q < −1 : les termes changent de signe et s’éloignent de 0. Pas de limite.</b>'};
 Qq.addEventListener('input',up);up()};

ILL.monoborn=(()=>{const R=rep(0,16,0,4.2,{W:300,H:210,sx:2,sy:1,u:0}),u=n=>3-2.2*.78**n;
 return SVG(`0 0 ${R.W} ${R.H}`,'Une suite croissante, majorée par M = 3,6 : ses termes montent sans pouvoir dépasser M, et s’accumulent vers une limite ℓ = 3, inférieure ou égale à M',
 R.g+droiteR(R,0,3.6,'#c8203a',1.6,'6 4')+droiteR(R,0,3,'#2d8a4e',1.6,'3 3')+[...Array(17).keys()].map(n=>dot(R.X(n),R.Y(u(n)),'#2433a8',3.6)).join('')
 +tx(R.X(15.8),R.Y(3.6)-6,'majorant M','end','#c8203a',11)+tx(R.X(15.8),R.Y(3)-6,'limite ℓ ≤ M','end','#2d8a4e',11)+tx(R.X(.4),R.Y(u(0))+4,'u₀','start','#2433a8',11))})();

W.cobweb=el=>{const iu=nid('u'),R=rep(0,4,0,4,{W:280,H:280,u:0}),F=[['√(x + 2)',x=>Math.sqrt(x+2),2,'f est croissante : on obtient un escalier, qui monte ou descend vers le point fixe 2.'],['1 + 1/x',x=>1+1/x,(1+Math.sqrt(5))/2,'f est décroissante : on obtient un escargot, qui tourne autour du point fixe (1 + √5)/2 ≈ 1,618 et s’en rapproche.'],['1,5x − 0,5',x=>1.5*x-.5,1,'Le point fixe 1 repousse les termes : sauf si u₀ = 1, la suite s’en éloigne. Un point fixe n’est pas forcément une limite.']];
 let k=0;
 el.innerHTML=`<div class="wg"><div class="wctl">${btns(...F.map((f,i)=>['f'+i,'f(x) = '+f[0]]))}<label for="${iu}">Premier terme u₀ : <b class="vu"></b></label><input type="range" id="${iu}" min="0.2" max="3.8" step="0.05" value="0.3"><p class="wnote"></p></div>
 <svg class="wsvg graph" viewBox="0 0 ${R.W} ${R.H}" role="img" aria-label="Construction des termes d’une suite u(n + 1) = f(u(n)) avec la courbe de f et la droite y = x : on va verticalement jusqu’à la courbe, puis horizontalement jusqu’à la droite">${R.g}${droiteR(R,1,0,'var(--soft)',1.4)}<g class="mk"></g></svg></div>`;
 const U=q(el,'input'),up=()=>{const [nom,f,l,txt]=F[k];let x=+U.value,d=`M${R.X(x)} ${R.Y(0)}`,T=[x];
  for(let i=0;i<14;i++){const y=f(x);if(!isFinite(y))break;d+=`L${R.X(x).toFixed(1)} ${R.Y(Math.max(-1,Math.min(5,y))).toFixed(1)}L${R.X(Math.max(-1,Math.min(5,y))).toFixed(1)} ${R.Y(Math.max(-1,Math.min(5,y))).toFixed(1)}`;x=y;T.push(y);if(Math.abs(y)>50)break}
  q(el,'.mk').innerHTML=cb_(R,x=>k==1&&x<.15?NaN:f(x),'#2433a8',2.6)+`<path d="${d}" fill="none" stroke="#c8203a" stroke-width="1.5" ${R.clip}/>`+dot(R.X(l),R.Y(l),'#2d8a4e',4.5)+dot(R.X(+U.value),R.Y(0),'#c8203a',4)+tx(R.X(+U.value),R.Y(0)-7,'u₀','middle','#c8203a',11)+tx(R.X(3.9),R.Y(3.9)+14,'y = x','end','var(--soft)',11);
  F.forEach((_,i)=>q(el,'.f'+i).setAttribute('aria-pressed',i==k));q(el,'.vu').textContent=nfr(+U.value,2);
  q(el,'.wnote').innerHTML=`u₁ ≈ ${nfr(T[1],3)}, u₂ ≈ ${nfr(T[2],3)}, u₃ ≈ ${nfr(T[3],3)}… ${txt}`};
 F.forEach((_,i)=>q(el,'.f'+i).onclick=()=>{k=i;up()});U.addEventListener('input',up);up()};

ILL.adjac=(()=>{const R=rep(0,6.4,.9,2.1,{W:300,H:220,sx:1,sy:.5,m:26,u:0});let a=1,b=2;const A=[a],B=[b];
 for(let n=0;n<6;n++){const m=(a+b)/2;if(m*m<2)a=m;else b=m;A.push(a);B.push(b)}
 return SVG(`0 0 ${R.W} ${R.H}`,'Encadrement de √2 par dichotomie : la suite aₙ, en bleu, monte, la suite bₙ, en rouge, descend, et l’écart bₙ − aₙ est divisé par 2 à chaque étape. Elles convergent toutes les deux vers √2 ≈ 1,414',
 R.g+droiteR(R,0,Math.SQRT2,'#2d8a4e',1.4,'5 4')+A.map((v,n)=>ln_(R.X(n),R.Y(v),R.X(n),R.Y(B[n]),'var(--soft)',1)+dot(R.X(n),R.Y(v),'#2433a8',3.8)+dot(R.X(n),R.Y(B[n]),'#c8203a',3.8)+tx(R.X(n),R.H-8,n,'middle','var(--soft)',9,400)).join('')
 +[1,1.5,2].map(v=>tx(R.X(0)-5,R.Y(v)+3,nfr(v),'end','var(--soft)',9,400)).join('')+tx(R.X(6.3),R.Y(Math.SQRT2)-6,'√2','end','#2d8a4e',12)+tx(R.X(1.2),R.Y(1.92),'bₙ décroissante','start','#c8203a',11)+tx(R.X(1.2),R.Y(1.08),'aₙ croissante','start','#2433a8',11))})();

ILL.interet=(()=>{const Y=[0,5,10,15,20],s=n=>100+5*n,c=n=>100*1.05**n,H=170,k=.58;
 return SVG('0 0 340 228','Diagramme en barres : 100 000 francs placés à 5 % par an. En intérêts simples, en bleu, le capital vaut 125, 150, 175 et 200 milliers de francs après 5, 10, 15 et 20 ans. En intérêts composés, en rouge, il vaut environ 128, 163, 208 et 265 milliers',
 Y.map((n,i)=>{const x=30+i*62;return`<rect x="${x}" y="${H-s(n)*k}" width="22" height="${s(n)*k}" rx="2" fill="#2433a8" fill-opacity=".75"/><rect x="${x+24}" y="${H-c(n)*k}" width="22" height="${c(n)*k}" rx="2" fill="#c8203a" fill-opacity=".8"/>`+tx(x+11,H-s(n)*k-4,Math.round(s(n)),'middle','#2433a8',9.5)+tx(x+35,H-c(n)*k-(i?4:15),Math.round(c(n)),'middle','#c8203a',9.5)+tx(x+23,H+15,n+' ans','middle','var(--ink)',10.5,600)}).join('')
 +ln_(20,H,330,H,'var(--ink)',1.3)+ln_(20,H-200*k,330,H-200*k,'var(--soft)',1,'4 3')+tx(22,H-200*k-4,'capital doublé','start','var(--soft)',10,400)
 +tx(20,206,'■ intérêts simples : uₙ = 100 + 5n','start','#2433a8',10.5)+tx(20,219,'■ intérêts composés : vₙ = 100 × 1,05ⁿ (en milliers de F)','start','#c8203a',10.5),'')})();
/* fin M5a */
/* lot M5b */
/* intg : calcul intégral */
const aireSous=(R,f,u,v,n=60)=>{let d=`M${R.X(u).toFixed(1)} ${R.Y(0).toFixed(1)}`;for(let i=0;i<=n;i++){const t=u+(v-u)*i/n;d+=`L${R.X(t).toFixed(1)} ${R.Y(f(t)).toFixed(1)}`}return d+`L${R.X(v).toFixed(1)} ${R.Y(0).toFixed(1)}Z`};
const aireEntre=(R,f,g,u,v,n=60)=>{let d='';for(let i=0;i<=n;i++){const t=u+(v-u)*i/n;d+=(i?'L':'M')+R.X(t).toFixed(1)+' '+R.Y(f(t)).toFixed(1)}for(let i=n;i>=0;i--){const t=u+(v-u)*i/n;d+=`L${R.X(t).toFixed(1)} ${R.Y(g(t)).toFixed(1)}`}return d+'Z'};
const intS=(lo,hi,s=' f')=>`∫<tspan font-size="8" dy="4">${lo}</tspan><tspan font-size="8" dy="-11">${hi}</tspan><tspan dy="7">${s}</tspan>`;
const ptsPath=(R,P)=>P.map((p,i)=>(i?'L':'M')+R.X(p[0]).toFixed(1)+' '+R.Y(p[1]).toFixed(1)).join('');

W.riemann=el=>{const iN=nid('n'),R=rep(-.08,1.12,-.08,1.12,{W:280,H:260,sy:.5}),f=x=>x*x;
 el.innerHTML=`<div class="wg"><div class="wctl"><p class="wbig">Aire sous y = x², entre 0 et 1</p><label for="${iN}">Nombre de rectangles n : <b class="vn"></b></label><input type="range" id="${iN}" min="1" max="50" step="1" value="5"><p class="wnote"></p></div>
 <svg class="wsvg graph" viewBox="0 0 ${R.W} ${R.H}" role="img" aria-label="Sous la parabole y = x², des rectangles par défaut, en bleu, et par excès, bordés de rouge ; plus ils sont nombreux, plus leurs aires se rapprochent de 1/3">${R.g}<g class="mk"></g>${cb_(R,x=>x<0||x>1.1?NaN:f(x),'#2433a8',2.6)}</svg></div>`;
 const N=q(el,'input'),up=()=>{const n=+N.value,w=1/n;let g='',s=0,S=0;
  for(let k=0;k<n;k++){const x=k/n,lo=f(x),hi=f(x+w);s+=lo*w;S+=hi*w;
   g+=`<rect x="${R.X(x).toFixed(1)}" y="${R.Y(hi).toFixed(1)}" width="${(R.X(x+w)-R.X(x)).toFixed(2)}" height="${(R.Y(0)-R.Y(hi)).toFixed(1)}" fill="#fde7ea" stroke="#c8203a" stroke-width="${n>25?.4:1}"/><rect x="${R.X(x).toFixed(1)}" y="${R.Y(lo).toFixed(1)}" width="${(R.X(x+w)-R.X(x)).toFixed(2)}" height="${(R.Y(0)-R.Y(lo)).toFixed(1)}" fill="#2433a8" fill-opacity=".35" stroke="#2433a8" stroke-width="${n>25?.3:.8}"/>`}
  q(el,'.mk').innerHTML=g;q(el,'.vn').textContent=n;
  q(el,'.wnote').innerHTML=`Rectangles bleus, par défaut : s<sub>n</sub> ≈ ${n3(s)}.<br>Rectangles rouges, par excès : S<sub>n</sub> ≈ ${n3(S)}.<br>L’écart S<sub>n</sub> − s<sub>n</sub> vaut 1/n ≈ ${n3(1/n)}. Les deux sommes tendent vers <b>1/3 ≈ 0,333</b> : c’est l’aire cherchée.`};
 N.addEventListener('input',up);up()};

ILL.aireF=(()=>{const R=rep(-.3,5,-.4,3,{W:300,H:210,u:0}),f=x=>1.1+.45*Math.sin(1.1*x-.6)+.2*x,a=.8,x=2.9,h=.4;
 return SVG(`0 0 ${R.W} ${R.H}`,'Sous la courbe de f, l’aire A(x) entre a et x, en jaune ; la fine bande rouge entre x et x + h a une aire proche de h × f(x). Donc A′(x) = f(x) : A est une primitive de f',
 R.g+`<path d="${aireSous(R,f,a,x)}" fill="#ffd84a" fill-opacity=".6"/><path d="${aireSous(R,f,x,x+h)}" fill="#c8203a" fill-opacity=".45"/>`+cb_(R,f)
 +tx(R.X(a),R.Y(0)+14,'a','middle','var(--ink)',12)+tx(R.X(x)-2,R.Y(0)+14,'x','end','var(--ink)',12)+tx(R.X(x+h)+2,R.Y(0)+14,'x + h','start','#c8203a',11)
 +tx(R.X((a+x)/2),R.Y(.55),'A(x)','middle','#7a5c00',14)+tx(R.X(x+h)+6,R.Y(f(x+h))-10,'aire ≈ h × f(x)','start','#c8203a',11)+tx(R.X(4.9),R.Y(2.75),'y = f(x)','end','#2433a8',12))})();

ILL.chasint=(()=>{const R=rep(-.3,5.2,-.5,3,{W:300,H:200,u:0}),f=x=>1.3+.6*Math.sin(.9*x)+.12*x,a=.5,b=2.6,c=4.6;
 return SVG(`0 0 ${R.W} ${R.H}`,'Relation de Chasles : l’aire de a à c est la somme de l’aire de a à b, en bleu, et de l’aire de b à c, en rouge',
 R.g+`<path d="${aireSous(R,f,a,b)}" fill="#2433a8" fill-opacity=".3"/><path d="${aireSous(R,f,b,c)}" fill="#c8203a" fill-opacity=".3"/>`+cb_(R,f)+ln_(R.X(b),R.Y(0),R.X(b),R.Y(f(b)),'var(--ink)',1.2,'4 3')
 +['a','b','c'].map((t,i)=>tx(R.X([a,b,c][i]),R.Y(0)+15,t,'middle','var(--ink)',12)).join('')
 +tx(R.X((a+b)/2),R.Y(.7),intS('a','b'),'middle','#2433a8',13)+tx(R.X((b+c)/2),R.Y(.7),intS('b','c'),'middle','#c8203a',13)
 +tx(150,22,intS('a','b')+' + '+intS('b','c')+' = '+intS('a','c'),'middle','var(--ink)',12))})();

ILL.airesig=(()=>{const R=rep(-.4,2.5,-1.5,3.3,{W:280,H:230,u:0}),f=x=>x*x-1;
 return SVG(`0 0 ${R.W} ${R.H}`,'Courbe de f(x) = x² − 1 sur [0 ; 2] : entre 0 et 1, la courbe est sous l’axe, l’aire bleue vaut 2/3 et compte négativement dans l’intégrale ; entre 1 et 2, l’aire rouge vaut 4/3. L’intégrale vaut 2/3, mais l’aire totale vaut 2',
 R.g+`<path d="${aireSous(R,f,0,1)}" fill="#2433a8" fill-opacity=".3"/><path d="${aireSous(R,f,1,2)}" fill="#c8203a" fill-opacity=".3"/>`+cb_(R,f)
 +tx(R.X(0)+5,R.Y(-1.3),'aire 2/3, comptée −2/3','start','#2433a8',10.5)+tx(R.X(1.75),R.Y(.55),'4/3','middle','#c8203a',12)
 +tx(R.X(1),R.Y(0)-5,'1','middle','var(--ink)',10)+tx(R.X(2),R.Y(0)+14,'2','middle','var(--ink)',10)
 +tx(R.X(0)+6,R.Y(3.05),'intégrale = 2/3','start','var(--ink)',10.5)+tx(R.X(0)+6,R.Y(2.65),'aire = 2/3 + 4/3 = 2','start','var(--ink)',10.5,600))})();

W.aire2=el=>{const ip=nid('p'),R=rep(-.06,1.1,-.06,1.1,{W:260,H:260,sx:.5,sy:.5});
 el.innerHTML=`<div class="wg"><div class="wctl"><p class="wbig">Entre y = x<sup>1/p</sup> et y = x<sup>p</sup></p><label for="${ip}">Exposant p : <b class="vp"></b></label><input type="range" id="${ip}" min="1" max="6" step="0.5" value="2"><p class="wnote"></p></div>
 <svg class="wsvg graph" viewBox="0 0 ${R.W} ${R.H}" role="img" aria-label="Le domaine compris entre les courbes de x puissance 1/p et de x puissance p, entre 0 et 1 ; son aire vaut (p − 1)/(p + 1)">${R.g}<g class="mk"></g></svg></div>`;
 const P=q(el,'input'),up=()=>{const p=+P.value,f=x=>x<0?NaN:x**(1/p),g=x=>x<0?NaN:x**p,A=(p-1)/(p+1);
  q(el,'.mk').innerHTML=`<path d="${aireEntre(R,f,g,0,1,120)}" fill="#2d8a4e" fill-opacity=".28"/>`+cb_(R,f,'#c8203a',2.6,400)+cb_(R,g,'#2433a8',2.6,400)+dot(R.X(1),R.Y(1),'var(--ink)',3.5)+tx(R.X(.12),R.Y(.92),'y = x^(1/p)'.replace('^(1/p)','<tspan dy="-4" font-size="8">1/p</tspan>'),'start','#c8203a',11)+tx(R.X(.62),R.Y(.12),'y = x<tspan dy="-4" font-size="8">p</tspan>','start','#2433a8',11);
  q(el,'.vp').textContent=nfr(p,1);
  q(el,'.wnote').innerHTML=`Sur [0 ; 1], x<sup>1/p</sup> ≥ x<sup>p</sup>. Aire = ∫(x<sup>1/p</sup> − x<sup>p</sup>) dx = p/(p + 1) − 1/(p + 1) = <b>${p==1?'0':nfr(A,3)}</b>`+(p==2?' = 1/3, entre √x et x².':p==1?' : les deux courbes sont confondues.':'.')};
 P.addEventListener('input',up);up()};

ILL.sections=(()=>{const S=[150,18],C=[[62,178],[208,178],[252,146],[106,146]],t=.58,sec=C.map(p=>[S[0]+t*(p[0]-S[0]),S[1]+t*(p[1]-S[1])]),O=[157,162],Os=[S[0]+t*(O[0]-S[0]),S[1]+t*(O[1]-S[1])];
 const poly=(P,f,c)=>`<path d="M${P.map(p=>p.join(' ')).join('L')}Z" fill="${f}" stroke="${c}" stroke-width="1.6"/>`;
 return SVG('0 0 330 200','Une pyramide de hauteur h. À la distance z du sommet, la section horizontale est un carré réduit, d’aire S(z). Le volume s’obtient en ajoutant ces sections : V = intégrale de S(z) entre 0 et h',
 poly(C,'#e8ebff','#2433a8')+`<path d="M${S.join(' ')}L${C[0].join(' ')}M${S.join(' ')}L${C[1].join(' ')}M${S.join(' ')}L${C[2].join(' ')}" stroke="#2433a8" stroke-width="1.6" fill="none"/><path d="M${S.join(' ')}L${C[3].join(' ')}" stroke="#2433a8" stroke-width="1.2" stroke-dasharray="4 3" fill="none"/>`
 +poly(sec,'#ffd84a','#9a7400').replace('fill="#ffd84a"','fill="#ffd84a" fill-opacity=".75"')+ln_(S[0],S[1],O[0],O[1],'#c8203a',1.4,'3 3')+dot(Os[0],Os[1],'#c8203a',3)
 +tx(S[0]+8,S[1]+4,'sommet','start','var(--ink)',10.5,400)+tx(sec[2][0]+8,sec[2][1]+4,'section d’aire S(z)','start','#7a5c00',11)+tx((S[0]+Os[0])/2-6,(S[1]+Os[1])/2+4,'z','end','#c8203a',12)+tx(O[0]+6,O[1]+2,'h : hauteur','start','#c8203a',10.5,400)
 +tx(12,194,'V = ','start','var(--ink)',12)+tx(38,194,intS('0','h',' S(z) dz'),'start','var(--ink)',12))})();

W.revol=el=>{const ix=nid('x'),R=rep(-.3,4.6,-2.4,2.4,{W:320,H:230}),PI=Math.PI,F=[['f(x) = x/2 sur [0 ; 4], un cône',x=>x/2,4,16*PI/3,'16π/3'],['f(x) = √x sur [0 ; 4]',x=>Math.sqrt(Math.max(0,x)),4,8*PI,'8π'],['f(x) = sin x sur [0 ; π]',x=>Math.sin(x),PI,PI*PI/2,'π²/2']];let k=0;
 el.innerHTML=`<div class="wg col"><div class="wctl">${btns(['f0','cône'],['f1','√x'],['f2','sin x'])}<label for="${ix}">Position x de la tranche : <b class="vx"></b></label><input type="range" id="${ix}" min="0" max="1" step="0.01" value="0.6"></div>
 <svg class="wsvg wide" viewBox="0 0 ${R.W} ${R.H}" role="img" aria-label="La courbe de f et sa symétrique tournent autour de l’axe des abscisses ; chaque tranche verticale est un disque de rayon f(x)">${R.g}<g class="mk"></g></svg><p class="wnote"></p></div>`;
 const X=q(el,'input'),up=()=>{const [nom,f,b,V,Vt]=F[k],x=+X.value*b,r=f(x),kx=R.X(1)-R.X(0),ky=R.Y(0)-R.Y(1);let g=`<path d="${aireEntre(R,f,t=>-f(t),0,b,120)}" fill="#e8ebff" fill-opacity=".8"/>`;
  for(let i=1;i<10;i++){const t=b*i/10,rr=f(t);g+=`<ellipse cx="${R.X(t).toFixed(1)}" cy="${R.Y(0)}" rx="${(.18*rr*ky).toFixed(1)}" ry="${(rr*ky).toFixed(1)}" fill="none" stroke="#2433a8" stroke-opacity=".35"/>`}
  g+=cb_(R,t=>t<0||t>b?NaN:f(t),'#2433a8',2.6,300)+cb_(R,t=>t<0||t>b?NaN:-f(t),'#2433a8',1.6,300)+`<ellipse cx="${R.X(x).toFixed(1)}" cy="${R.Y(0)}" rx="${Math.max(1,.18*r*ky).toFixed(1)}" ry="${Math.max(1,r*ky).toFixed(1)}" fill="#c8203a" fill-opacity=".35" stroke="#c8203a" stroke-width="2"/>`+ln_(R.X(x),R.Y(0),R.X(x),R.Y(r),'#c8203a',2)+tx(R.X(x)+5,R.Y(r/2),'f(x)','start','#c8203a',11);
  q(el,'.mk').innerHTML=g;F.forEach((_,i)=>q(el,'.f'+i).setAttribute('aria-pressed',i==k));q(el,'.vx').textContent=nfr(x,2);
  q(el,'.wnote').innerHTML=`${nom}. La tranche en x est un disque de rayon f(x) ≈ ${nfr(r,2)}, d’aire πf(x)² ≈ ${nfr(PI*r*r,2)}.<br>Volume : V = ∫ πf(x)² dx = <b>${Vt} ≈ ${nfr(V,2)}</b> unités de volume.`};
 F.forEach((_,i)=>q(el,'.f'+i).onclick=()=>{k=i;up()});X.addEventListener('input',up);up()};

ILL.gplaque=(()=>{const R=rep(-.12,1.25,-.12,1.12,{W:250,H:220,sx:.5,sy:.5}),x=.55,w=.06;
 return SVG(`0 0 ${R.W} ${R.H}`,'Plaque triangulaire homogène sous la droite y = x, entre 0 et 1. Une bande verticale fine, en x, a une masse proportionnelle à f(x) dx. Le centre d’inertie G a pour coordonnées 2/3 et 1/3',
 R.g+`<path d="M${R.X(0)} ${R.Y(0)}L${R.X(1)} ${R.Y(0)}L${R.X(1)} ${R.Y(1)}Z" fill="#e8ebff" stroke="#2433a8" stroke-width="1.8"/><rect x="${R.X(x)}" y="${R.Y(x+w)}" width="${R.X(x+w)-R.X(x)}" height="${R.Y(0)-R.Y(x+w)}" fill="#ffd84a" fill-opacity=".8" stroke="#9a7400"/>`
 +dot(R.X(x+w/2),R.Y((x+w/2)/2),'#9a7400',3)+dot(R.X(2/3),R.Y(1/3),'#c8203a',5)+tx(R.X(2/3)+8,R.Y(1/3)+4,'G(2/3 ; 1/3)','start','#c8203a',11)+tx(R.X(x)-4,R.Y(x+w)-6,'bande en x','end','#7a5c00',10.5)+tx(R.X(.3)-6,R.Y(.3)-6,'y = x','end','#2433a8',11))})();

/* edo : équations différentielles */
const rk4=(lam,w0,T=8,dt=.01,y0=1,v0=0)=>{let y=y0,v=v0;const P=[[0,y0]],a=(y,v)=>-2*lam*v-w0*w0*y;for(let t=0;t<T-1e-9;t+=dt){const k1y=v,k1v=a(y,v),k2y=v+dt/2*k1v,k2v=a(y+dt/2*k1y,v+dt/2*k1v),k3y=v+dt/2*k2v,k3v=a(y+dt/2*k2y,v+dt/2*k2v),k4y=v+dt*k3v,k4v=a(y+dt*k3y,v+dt*k3v);y+=dt/6*(k1y+2*k2y+2*k3y+k4y);v+=dt/6*(k1v+2*k2v+2*k3v+k4v);P.push([t+dt,y])}return P};

ILL.champdir=(()=>{const R=rep(-2.2,2.2,-3.2,3.2,{W:280,H:240}),a=.7,kx=R.X(1)-R.X(0),ky=R.Y(0)-R.Y(1);let g='';
 for(let x=-2;x<=2.01;x+=.4)for(let y=-3;y<=3.01;y+=.5){const s=a*y,dx=kx,dy=-s*ky,L=Math.hypot(dx,dy),ux=dx/L*7,uy=dy/L*7;g+=`<path d="M${(R.X(x)-ux).toFixed(1)} ${(R.Y(y)-uy).toFixed(1)}L${(R.X(x)+ux).toFixed(1)} ${(R.Y(y)+uy).toFixed(1)}" stroke="var(--soft)" stroke-width="1.3"/>`}
 return SVG(`0 0 ${R.W} ${R.H}`,'Champ de directions de l’équation y′ = 0,7y : en chaque point, un petit trait de pente 0,7y. Les courbes des solutions y = Ce^(0,7x) suivent ces traits ; une seule passe par chaque point',
 R.g+g+[-1.5,-.5,.4,1,2].map(C=>cb_(R,x=>C*Math.exp(a*x),C==1?'#c8203a':'#2433a8',C==1?3:2)).join('')+dot(R.X(0),R.Y(1))+tx(R.X(0)+7,R.Y(1)+14,'y(0) = 1','start','#c8203a',11))})();

W.edo1=el=>{const ia=nid('a'),iy=nid('y'),R=rep(-3,3,-4,4,{W:280,H:240});
 el.innerHTML=`<div class="wg"><div class="wctl"><p class="wbig">y′ = ay et y(0) = y₀</p><label for="${ia}">Coefficient a : <b class="va"></b></label><input type="range" id="${ia}" min="-1.5" max="1.5" step="0.1" value="-0.5"><label for="${iy}">Condition initiale y₀ : <b class="vy"></b></label><input type="range" id="${iy}" min="-3" max="3" step="0.5" value="2"><p class="wnote"></p></div>
 <svg class="wsvg graph" viewBox="0 0 ${R.W} ${R.H}" role="img" aria-label="La solution de y′ = ay qui vaut y₀ en 0 : la courbe de y₀e^(ax)">${R.g}<g class="mk"></g></svg></div>`;
 const A=q(el,'#'+ia),Y=q(el,'#'+iy),up=()=>{const a=+A.value,y0=+Y.value,f=x=>y0*Math.exp(a*x);
  q(el,'.mk').innerHTML=[-2,-1,1,2].map(C=>cb_(R,x=>C*Math.exp(a*x),'#cfd4f3',1.2)).join('')+cb_(R,f,'#c8203a',3)+dot(R.X(0),R.Y(y0),'#c8203a',5);
  q(el,'.va').textContent=sg(a);q(el,'.vy').textContent=sg(y0);
  q(el,'.wnote').innerHTML=`Solution : <b>y = ${y0==0?'0':sg(y0)+'e<sup>'+(a==0?'0':(a==1?'':a==-1?'−':sg(a))+'x')+'</sup>'}</b>. `+(y0==0?'La fonction nulle est solution : elle ne bouge jamais.':a>0?'a > 0 : croissance exponentielle, comme une population sans limite.':a<0?'a < 0 : décroissance exponentielle, comme une désintégration ou une décharge.':'a = 0 : y′ = 0, la solution est constante.')+' Les courbes grises sont d’autres solutions, avec d’autres valeurs de y₀.'};
 [A,Y].forEach(x=>x.addEventListener('input',up));up()};

ILL.decharge=(()=>{const R=rep(0,5.4,0,1.15,{W:300,H:210,sx:1,sy:.5,m:36,u:0}),e=Math.exp(-1);
 return SVG(`0 0 ${R.W} ${R.H}`,'Décharge d’un condensateur : u = E e^(−t/τ). La tangente à l’origine coupe l’axe des temps en τ. À t = τ, il reste 37 % de la tension ; à 5τ, moins de 1 %',
 R.g+droiteR(R,-1,1,'#c8203a',1.5,'5 4')+cb_(R,t=>Math.exp(-t),'#2433a8',3)+ln_(R.X(1),R.Y(0),R.X(1),R.Y(e),'var(--soft)',1.2,'3 3')+ln_(R.X(0),R.Y(e),R.X(1),R.Y(e),'var(--soft)',1.2,'3 3')+dot(R.X(1),R.Y(e))
 +['τ','2τ','3τ','4τ','5τ'].map((s,i)=>tx(R.X(i+1),R.Y(0)+14,s,'middle','var(--ink)',10.5)).join('')+tx(R.X(0)-4,R.Y(1)+4,'E','end','var(--ink)',11)+tx(R.X(0)-4,R.Y(e)+4,'0,37E','end','var(--ink)',9.5,400)
 +tx(R.X(1)+8,R.Y(e)-8,'37 % de E','start','#c8203a',11)+tx(R.X(5),R.Y(.12),'moins de 1 %','end','#2433a8',11)+tx(R.X(.35),R.Y(1.08),'tangente','start','#c8203a',10.5,400))})();

W.vlim=el=>{const ik=nid('k'),g0=9.8;
 el.innerHTML=`<div class="wg"><div class="wctl"><p class="wbig">v′ = g − (k/m)v et v(0) = 0</p><label for="${ik}">Frottement k/m : <b class="vk"></b> s⁻¹</label><input type="range" id="${ik}" min="0.2" max="2" step="0.1" value="0.5"><p class="wnote"></p></div>
 <svg class="wsvg graph" viewBox="0 0 300 230" role="img" aria-label="Vitesse d’une bille qui tombe avec frottement : elle augmente puis se stabilise vers la vitesse limite"></svg></div>`;
 const K=q(el,'input'),up=()=>{const k=+K.value,vl=g0/k,ym=Math.ceil(vl*1.25/5)*5,st=ym<=10?2:ym<=25?5:10,R=rep(0,10.5,0,ym,{W:300,H:230,sx:2,sy:st,m:26,u:0}),v=t=>vl*(1-Math.exp(-k*t));
  q(el,'svg').innerHTML=R.g+[2,4,6,8,10].map(t=>tx(R.X(t),R.Y(0)+13,t+' s','middle','var(--soft)',9,400)).join('')+droiteR(R,0,vl,'#c8203a',1.5,'5 4')+droiteR(R,g0,0,'var(--soft)',1.2,'3 3')+cb_(R,v,'#2433a8',3)+tx(R.X(10.3),R.Y(vl)-6,'vitesse limite '+nfr(vl,1)+' m/s','end','#c8203a',11)+tx(R.X(.5),R.Y(ym*.93),'sans frottement : v = gt','start','var(--soft)',10,400);
  q(el,'.vk').textContent=nfr(k,1);
  q(el,'.wnote').innerHTML=`Solution : v(t) = (g/(k/m))(1 − e<sup>−(k/m)t</sup>) ≈ ${nfr(vl,2)}(1 − e<sup>−${nfr(k,1)}t</sup>). La solution particulière constante est la <b>vitesse limite</b> mg/k ≈ ${nfr(vl,1)} m/s. Plus le frottement est fort, plus elle est petite et vite atteinte.`};
 K.addEventListener('input',up);up()};

W.osc=el=>{const il=nid('l'),iw=nid('w');
 el.innerHTML=`<div class="wg"><div class="wctl"><p class="wbig">y″ + 2λy′ + ω₀²y = 0, y(0) = 1, y′(0) = 0</p><label for="${il}">Amortissement λ : <b class="vl"></b></label><input type="range" id="${il}" min="0" max="4" step="0.1" value="0.3"><label for="${iw}">Pulsation propre ω₀ : <b class="vw"></b></label><input type="range" id="${iw}" min="1" max="3" step="0.5" value="2"><p class="wnote"></p></div>
 <svg class="wsvg graph" viewBox="0 0 300 220" role="img" aria-label="La solution de l’équation de l’oscillateur amorti, selon l’amortissement : oscillations amorties, régime critique ou retour lent sans oscillation"></svg></div>`;
 const L=q(el,'#'+il),Wd=q(el,'#'+iw),up=()=>{const l=+L.value,w=+Wd.value,R=rep(0,8,-1.1,1.1,{W:300,H:220,sx:1,sy:.5}),P=rk4(l,w,8,.01),d=l*l-w*w;
  q(el,'svg').innerHTML=R.g+(l>0&&l<w?cb_(R,t=>Math.exp(-l*t),'#cfd4f3',1.4)+cb_(R,t=>-Math.exp(-l*t),'#cfd4f3',1.4):'')+`<path d="${ptsPath(R,P)}" fill="none" stroke="#2433a8" stroke-width="2.8"/>`+tx(R.X(7.9),R.Y(0)+13,'t','end','var(--soft)',10);
  q(el,'.vl').textContent=nfr(l,1);q(el,'.vw').textContent=nfr(w,1);
  q(el,'.wnote').innerHTML=`Équation caractéristique : r² + ${nfr(2*l,1)}r + ${nfr(w*w,2)} = 0, Δ = 4(λ² − ω₀²) ${Math.abs(d)<1e-9?'= 0':d<0?'< 0':'> 0'}.<br>`+(l==0?'<b>λ = 0 : oscillations sans fin, y = cos ω₀t.</b>':Math.abs(d)<1e-9?`<b>Régime critique</b> : racine double −λ, y = (1 + λt)e<sup>−λt</sup>. Retour le plus rapide sans oscillation.`:d<0?`<b>Régime pseudo-périodique</b> : racines −λ ± i√(ω₀² − λ²). Pseudo-période ≈ ${nfr(2*Math.PI/Math.sqrt(-d),2)}.`:`<b>Régime apériodique</b> : deux racines réelles négatives, retour lent sans oscillation.`)};
 [L,Wd].forEach(x=>x.addEventListener('input',up));up()};

ILL.harmo=(()=>{const R=rep(0,4.4,-1.35,1.35,{W:240,H:160,sx:.5,sy:1,u:0});let z='M40 12';for(let i=0;i<10;i++)z+=`L${i%2?30:50} ${20+i*7}`;z+='L40 96V102';
 return SVG('0 0 330 168','À gauche, une masse suspendue à un ressort oscille. À droite, sa position x(t) = A cos(ωt) : une sinusoïde d’amplitude A et de période T = 2π/ω',
 `<path d="M18 10H62" stroke="var(--ink)" stroke-width="3"/><path d="${z}" fill="none" stroke="#2433a8" stroke-width="2"/><rect x="26" y="102" width="28" height="24" rx="3" fill="#ff8a2c" stroke="#8a3d00"/>${tx(40,146,'k, m','middle','var(--ink)',11)}`
 +`<g transform="translate(80 4)">${R.g}${cb_(R,t=>Math.cos(Math.PI*t),'#c8203a',2.8)}${ln_(R.X(0),R.Y(1.2),R.X(2),R.Y(1.2),'var(--ink)',1.2)}${tx(R.X(1),R.Y(1.2)-4,'T = 2π/ω','middle','var(--ink)',10.5)}${ln_(R.X(2),R.Y(1),R.X(2),R.Y(1.25),'var(--ink)',1)}${ln_(R.X(0),R.Y(0),R.X(0),R.Y(1),'#2433a8',2.4)}${tx(R.X(0)+5,R.Y(.5),'A','start','#2433a8',12)}${tx(R.X(4.3),R.Y(0)+13,'t','end','var(--soft)',10)}</g>`)})();

ILL.regimes=(()=>{const R=rep(0,8,-.8,1.1,{W:300,H:200,sx:1,sy:.5,u:0}),L=[[.4,'#2433a8','pseudo-périodique'],[2,'#2d8a4e','critique'],[5,'#c8203a','apériodique']];
 return SVG(`0 0 ${R.W} ${R.H}`,'Trois solutions de y″ + 2λy′ + 4y = 0 avec y(0) = 1 et y′(0) = 0 : pour λ = 0,4, oscillations amorties ; pour λ = 2, régime critique, retour le plus rapide sans oscillation ; pour λ = 5, retour lent',
 R.g+L.map(([l,c])=>`<path d="${ptsPath(R,rk4(l,2,8,.02))}" fill="none" stroke="${c}" stroke-width="2.6"/>`).join('')+L.map(([l,c,t],i)=>tx(R.X(7.9),R.Y(1)-i*15,t+' (λ = '+nfr(l,1)+')','end',c,11)).join(''))})();
/* fin M5b */
/* lot M5c */
/* stat2 : statistiques à deux variables */
const moy=a=>a.reduce((s,x)=>s+x,0)/a.length,vr=a=>moy(a.map(x=>x*x))-moy(a)**2,cv=(a,b)=>moy(a.map((x,i)=>x*b[i]))-moy(a)*moy(b),rr=(a,b)=>cv(a,b)/Math.sqrt(vr(a)*vr(b));
const HX=[1,2,3,4,5],HY=[8,9,11,12,15];
const bruit=i=>Math.sin(i*12.9898+4.1)*43758.5453%1;

ILL.nuage=(()=>{const R=rep(0,6,0,18,{W:280,H:230,sx:1,sy:2,m:28,u:0,v:0}),gx=moy(HX),gy=moy(HY);
 return SVG(`0 0 ${R.W} ${R.H}`,'Nuage de points : en abscisse, les heures de révision de 1 à 5 ; en ordonnée, les notes 8, 9, 11, 12 et 15. Le point moyen G a pour coordonnées 3 et 11. Le nuage a une forme allongée qui monte',
 R.g+[1,2,3,4,5].map(x=>tx(R.X(x),R.Y(0)+13,x,'middle','var(--soft)',9,400)).join('')+[4,8,12,16].map(y=>tx(R.X(0)-4,R.Y(y)+3,y,'end','var(--soft)',9,400)).join('')
 +ln_(R.X(gx),R.Y(0),R.X(gx),R.Y(gy),'#c8203a',1,'3 3')+ln_(R.X(0),R.Y(gy),R.X(gx),R.Y(gy),'#c8203a',1,'3 3')+HX.map((x,i)=>dot(R.X(x),R.Y(HY[i]),'#2433a8',5)).join('')+`<path d="M${R.X(gx)-6} ${R.Y(gy)-6}l12 12m0 -12l-12 12" stroke="#c8203a" stroke-width="2.6"/>`
 +tx(R.X(gx)+9,R.Y(gy)+4,'G(3 ; 11)','start','#c8203a',11.5)+tx(R.X(5.9),R.Y(0)-6,'heures x','end','var(--soft)',10,400)+tx(R.X(0)+6,R.Y(17.4),'note y','start','var(--soft)',10,400))})();

W.covar=el=>{const iy=nid('y'),R=rep(0,6,0,20,{W:280,H:240,sx:1,sy:2.5,m:28,u:0,v:0});
 el.innerHTML=`<div class="wg"><div class="wctl"><p class="wbig">Signe de cov(x, y)</p><label for="${iy}">Note du dernier élève, pour x = 5 : <b class="vy"></b></label><input type="range" id="${iy}" min="2" max="20" step="1" value="15"><p class="wnote"></p></div>
 <svg class="wsvg graph" viewBox="0 0 ${R.W} ${R.H}" role="img" aria-label="Le nuage, le point moyen G et les quatre quarts du plan autour de G : un point en haut à droite ou en bas à gauche de G fait monter la covariance, un point dans les deux autres quarts la fait baisser"><g class="mk"></g></svg></div>`;
 const Y=q(el,'input'),up=()=>{const ys=[...HY.slice(0,4),+Y.value],gx=moy(HX),gy=moy(ys),c=cv(HX,ys),r=rr(HX,ys),X0=R.X(gx),Y0=R.Y(gy);
  q(el,'.mk').innerHTML=R.g+`<rect x="${X0}" y="${R.m}" width="${R.W-R.m-X0}" height="${Y0-R.m}" fill="#2d8a4e" fill-opacity=".1"/><rect x="${R.m}" y="${Y0}" width="${X0-R.m}" height="${R.Y(0)-Y0}" fill="#2d8a4e" fill-opacity=".1"/><rect x="${R.m}" y="${R.m}" width="${X0-R.m}" height="${Y0-R.m}" fill="#c8203a" fill-opacity=".08"/><rect x="${X0}" y="${Y0}" width="${R.W-R.m-X0}" height="${R.Y(0)-Y0}" fill="#c8203a" fill-opacity=".08"/>`
   +ln_(X0,R.m,X0,R.Y(0),'var(--ink)',1,'4 3')+ln_(R.m,Y0,R.W-R.m,Y0,'var(--ink)',1,'4 3')+HX.map((x,i)=>{const s=(x-gx)*(ys[i]-gy);return dot(R.X(x),R.Y(ys[i]),s>0?'#2d8a4e':s<0?'#c8203a':'var(--soft)',5.5)}).join('')+tx(X0+5,Y0-6,'G','start','var(--ink)',12)
   +[1,2,3,4,5].map(x=>tx(R.X(x),R.Y(0)+13,x,'middle','var(--soft)',9,400)).join('')+[5,10,15,20].map(y=>tx(R.X(0)-4,R.Y(y)+3,y,'end','var(--soft)',9,400)).join('');
  q(el,'.vy').textContent=Y.value;
  q(el,'.wnote').innerHTML=`G(3 ; ${nfr(gy,1)}). cov(x, y) = moyenne des produits (x<sub>i</sub> − x̄)(y<sub>i</sub> − ȳ) ≈ <b>${sg(Math.round(c*100)/100)}</b>, et r ≈ ${sg(Math.round(r*1000)/1000)}.<br>Points verts : en haut à droite ou en bas à gauche de G, ils augmentent la covariance. Points rouges : ils la diminuent.`};
 Y.addEventListener('input',up);up()};

W.moindres=el=>{const ia=nid('a'),ib=nid('b'),R=rep(0,6,0,18,{W:280,H:240,sx:1,sy:2,m:28,u:0,v:0}),n=HX.length,Smin=n*(vr(HY)-cv(HX,HY)**2/vr(HX));
 el.innerHTML=`<div class="wg"><div class="wctl"><p class="wbig">Droite y = ax + b</p><label for="${ia}">Pente a : <b class="va"></b></label><input type="range" id="${ia}" min="0" max="3" step="0.05" value="1"><label for="${ib}">Ordonnée à l’origine b : <b class="vb"></b></label><input type="range" id="${ib}" min="2" max="10" step="0.1" value="8">${btns(['bm','Droite des moindres carrés'])}<p class="wnote"></p></div>
 <svg class="wsvg graph" viewBox="0 0 ${R.W} ${R.H}" role="img" aria-label="Le nuage de points, une droite et les écarts verticaux entre chaque point et la droite, avec leurs carrés ; on cherche la droite qui rend la somme des carrés la plus petite">${R.g}${[1,2,3,4,5].map(x=>tx(R.X(x),R.Y(0)+13,x,'middle','var(--soft)',9,400)).join('')}${[4,8,12,16].map(y=>tx(R.X(0)-4,R.Y(y)+3,y,'end','var(--soft)',9,400)).join('')}<g class="mk"></g></svg></div>`;
 const A=q(el,'#'+ia),B=q(el,'#'+ib),up=()=>{const a=+A.value,b=+B.value,ky=R.Y(0)-R.Y(1),kx=R.X(1)-R.X(0);let S=0,g=droiteR(R,a,b,'#c8203a',2.2);
  HX.forEach((x,i)=>{const y=HY[i],f=a*x+b,e=y-f;S+=e*e;const h=Math.abs(e)*ky,w=Math.min(h,kx*.9);g+=`<rect x="${R.X(x)}" y="${Math.min(R.Y(y),R.Y(f))}" width="${w}" height="${h}" fill="#ffd84a" fill-opacity=".45" stroke="#9a7400" stroke-width=".8"/>`+ln_(R.X(x),R.Y(y),R.X(x),R.Y(f),'#9a7400',1.6)});
  g+=HX.map((x,i)=>dot(R.X(x),R.Y(HY[i]),'#2433a8',5)).join('');q(el,'.mk').innerHTML=g;q(el,'.va').textContent=nfr(a,2);q(el,'.vb').textContent=nfr(b,1);
  q(el,'.wnote').innerHTML=`Somme des carrés des écarts : S ≈ <b>${nfr(S,2)}</b>. Le minimum possible est ${nfr(Smin,2)}, pour a = 1,7 et b = 5,9.`+(S-Smin<.05?' <b>C’est la droite des moindres carrés.</b>':'')};
 [A,B].forEach(x=>x.addEventListener('input',up));q(el,'.bm').onclick=()=>{A.value=1.7;B.value=5.9;up()};up()};

ILL.correl=(()=>{const xs=[...Array(14).keys()].map(i=>.35+i*.35),E=[.8,-.9,.3,-.5,1,-.2,-1,.6,-.1,.9,-.7,.2,-1.1,.5],F=[.9,.2,-.8,1.1,-.3,-1,.5,.7,-1.2,0,1,-.6,.3,-.9],ort=e=>{const m=moy(e),b=cv(xs,e)/vr(xs);return e.map((v,i)=>v-m-b*(xs[i]-moy(xs)))};
 const P=[[x=>.6+.95*x,E,.35,'forte, positive'],[x=>1.6+.5*x,E,1.25,'moyenne'],[x=>3,ort(F),1.5,'nulle'],[x=>5.4-.95*x,E,.35,'forte, négative']].map(([f,e,k,lab],j)=>{const ys=xs.map((x,i)=>f(x)+k*e[i]),r=rr(xs,ys),R=rep(0,5.3,0,6,{W:150,H:120,m:8,sx:1,sy:1,u:0,v:0}),ox=(j%2)*162,oy=Math.floor(j/2)*140;
  return pan(R,ox,oy,xs.map((x,i)=>dot(R.X(x),R.Y(ys[i]),'#2433a8',3)).join(''))+tx(ox+75,oy+134,'r ≈ '+sg(Math.round(r*100)/100)+' : '+lab,'middle','var(--ink)',10.5)});
 return SVG('0 0 312 278','Quatre nuages de points et leur coefficient de corrélation : un nuage très allongé qui monte, r proche de 1 ; un nuage plus diffus ; un nuage sans direction, r proche de 0 ; un nuage allongé qui descend, r proche de −1',P.join(''))})();

ILL.nuagepar=(()=>{const R=rep(-.3,6.3,-1,10.5,{W:260,H:200,sx:1,sy:2,u:0,v:0}),xs=[...Array(13).keys()].map(i=>i*.5),ys=xs.map((x,i)=>(x-3)**2+.8*(bruit(i+3)-.5)),r=rr(xs,ys);
 return SVG(`0 0 ${R.W} ${R.H}`,'Un nuage en forme de parabole : la relation entre x et y est très forte, mais elle n’est pas affine, et le coefficient de corrélation linéaire est presque nul',
 R.g+cb_(R,x=>(x-3)**2,'#cfd4f3',2)+xs.map((x,i)=>dot(R.X(x),R.Y(ys[i]),'#2433a8',4)).join('')+tx(R.X(3),R.Y(6.4),'r ≈ '+sg(Math.round(r*100)/100),'middle','#c8203a',11.5)+tx(R.X(3),R.Y(5.3),'et pourtant y dépend de x','middle','#c8203a',11))})();

W.prev=el=>{const ix=nid('x'),R=rep(0,12.5,0,28,{W:300,H:230,sx:1,sy:4,m:28,u:0,v:0}),f=x=>1.7*x+5.9;
 el.innerHTML=`<div class="wg"><div class="wctl"><p class="wbig">y = 1,7x + 5,9</p><label for="${ix}">Heures de révision x : <b class="vx"></b></label><input type="range" id="${ix}" min="0" max="12" step="0.5" value="7"><p class="wnote"></p></div>
 <svg class="wsvg graph" viewBox="0 0 ${R.W} ${R.H}" role="img" aria-label="La droite de régression et les données : dans la zone des données, en vert, on interpole ; au-delà, on extrapole, et la note prévue peut dépasser 20">${R.g}<rect x="${R.X(1)}" y="${R.m}" width="${R.X(5)-R.X(1)}" height="${R.Y(0)-R.m}" fill="#2d8a4e" fill-opacity=".1"/>${droiteR(R,0,20,'#c8203a',1.3,'5 4')}${tx(R.X(.3),R.Y(20)-5,'note maximale 20','start','#c8203a',10)}${droiteR(R,1.7,5.9,'#2433a8',2.2)}${HX.map((x,i)=>dot(R.X(x),R.Y(HY[i]),'#2433a8',4)).join('')}${[2,4,6,8,10,12].map(x=>tx(R.X(x),R.Y(0)+13,x,'middle','var(--soft)',9,400)).join('')}${[4,8,12,16,20,24].map(y=>tx(R.X(0)-4,R.Y(y)+3,y,'end','var(--soft)',9,400)).join('')}<g class="mk"></g></svg></div>`;
 const Xs=q(el,'input'),up=()=>{const x=+Xs.value,y=f(x),c=x>=1&&x<=5?'#2d8a4e':'#ff8a2c';
  q(el,'.mk').innerHTML=ln_(R.X(x),R.Y(0),R.X(x),R.Y(y),c,1.4,'3 3')+ln_(R.X(0),R.Y(y),R.X(x),R.Y(y),c,1.4,'3 3')+dot(R.X(x),R.Y(y),c,6);
  q(el,'.vx').textContent=nfr(x,1);
  q(el,'.wnote').innerHTML=`Note prévue : y ≈ ${nfr(y,1)}. `+(x>=1&&x<=5?'<b>Interpolation</b> : x est dans la plage des données, la prévision est raisonnable.':y>20?'<b>Extrapolation absurde</b> : une note ne peut pas dépasser 20. Le modèle ne vaut que près des données.':'<b>Extrapolation</b> : on sort de la plage des données, la prévision est fragile.')};
 Xs.addEventListener('input',up);up()};

ILL.chvar=(()=>{const T=[0,1,2,3,4],N=[100,200,410,790,1600],Z=N.map(Math.log),a=cv(T,Z)/vr(T),b=moy(Z)-a*moy(T),A=rep(-.3,4.5,0,1800,{W:150,H:150,m:14,sx:1,sy:400,u:0,v:0}),B=rep(-.3,4.5,4,8,{W:150,H:150,m:14,sx:1,sy:1,u:0,v:0});
 return SVG('0 0 330 178','À gauche, le nombre de bactéries N en fonction du temps : les points dessinent une courbe exponentielle. À droite, ln N en fonction du temps : les points sont presque alignés, sur une droite de pente environ 0,69',
 pan(A,0,0,cb_(A,t=>100*2**t,'#cfd4f3',2)+T.map((t,i)=>dot(A.X(t),A.Y(N[i]),'#2433a8',4)).join(''))+pan(B,175,0,droiteR(B,a,b,'#c8203a',1.8)+T.map((t,i)=>dot(B.X(t),B.Y(Z[i]),'#2433a8',4)).join(''))
 +tx(75,166,'N en fonction de t','middle','var(--ink)',11)+tx(250,166,'ln N en fonction de t','middle','var(--ink)',11)+tx(322,128,'pente ≈ '+nfr(a,2),'end','#c8203a',10.5))})();

/* prob : probabilités */
const Cnk=(n,k)=>{let r=1;for(let i=1;i<=k;i++)r=r*(n-k+i)/i;return Math.round(r)};

W.freq=el=>{let C=[0,0,0,0,0,0],n=0;
 el.innerHTML=`<div class="wg col"><div class="wctl">${btns(['b1','Lancer 1 fois'],['b10','10 fois'],['b100','100 fois'],['b1000','1 000 fois'],['b0','Recommencer'])}</div>
 <svg class="wsvg wide" viewBox="0 0 320 190" role="img" aria-label="Diagramme des fréquences des faces d’un dé après de nombreux lancers ; la ligne pointillée marque 1/6"></svg><p class="wnote"></p></div>`;
 const up=()=>{const H=140,k=600;let g=`<path d="M20 ${H}H310" stroke="var(--ink)" stroke-width="1.3"/><path d="M20 ${H-k/6}H310" stroke="#c8203a" stroke-dasharray="5 4"/>`+tx(312,H-k/6-5,'1/6','end','#c8203a',11);
  C.forEach((c,i)=>{const f=n?c/n:0,x=34+i*46;g+=`<rect x="${x}" y="${H-f*k}" width="30" height="${f*k}" rx="3" fill="${i==5?'#c8203a':'#2433a8'}" fill-opacity=".75"/>`+tx(x+15,H+16,i+1,'middle','var(--ink)',12)+(n?tx(x+15,H-f*k-5,nfr(f,2),'middle','var(--ink)',10):'')});
  q(el,'svg').innerHTML=g;
  q(el,'.wnote').innerHTML=n?`${nfr(n)} lancers. Fréquence du 6 : ${nfr(C[5]/n,3)}. Plus on lance, plus les fréquences se rapprochent de 1/6 ≈ 0,167 : c’est la <b>loi des grands nombres</b>.`:'Lance le dé : au début, les fréquences sont très irrégulières.'};
 const go=m=>{for(let i=0;i<m;i++){C[Math.floor(Math.random()*6)]++;n++}up()};
 q(el,'.b1').onclick=()=>go(1);q(el,'.b10').onclick=()=>go(10);q(el,'.b100').onclick=()=>go(100);q(el,'.b1000').onclick=()=>go(1000);q(el,'.b0').onclick=()=>{C=[0,0,0,0,0,0];n=0;up()};up()};

ILL.venn=SVG('0 0 320 190','Diagramme de Venn : dans l’univers Ω, deux événements A et B qui se chevauchent. Leur partie commune est A ∩ B. P(A ∪ B) = P(A) + P(B) − P(A ∩ B), car la partie commune serait comptée deux fois',
 `<rect x="8" y="8" width="304" height="150" rx="10" style="fill:var(--field)" stroke="var(--line)"/><circle cx="125" cy="83" r="58" fill="#2433a8" fill-opacity=".22" stroke="#2433a8" stroke-width="2"/><circle cx="195" cy="83" r="58" fill="#c8203a" fill-opacity=".22" stroke="#c8203a" stroke-width="2"/>`
 +tx(22,28,'Ω','start','var(--ink)',14)+tx(92,88,'A','middle','#2433a8',15)+tx(228,88,'B','middle','#c8203a',15)+tx(160,88,'A ∩ B','middle','var(--ink)',11)
 +tx(160,180,'P(A ∪ B) = P(A) + P(B) − P(A ∩ B)','middle','var(--ink)',12));

ILL.arbrepond=(()=>{const N=(x,y,t,c)=>tx(x,y+4,t,'middle',c,13),B=(x1,y1,x2,y2,p)=>ln_(x1,y1,x2,y2,'var(--soft)',1.4)+tx((x1+x2)/2-(y2<y1?4:4),(y1+y2)/2+(y2<y1?-6:14),p,'middle','#2433a8',11);
 return SVG('0 0 330 200','Arbre pondéré pour deux tirages sans remise dans une urne de 3 boules rouges et 2 blanches. Premier tirage : rouge 3/5, blanche 2/5. Après une rouge : rouge 2/4, blanche 2/4. Après une blanche : rouge 3/4, blanche 1/4',
 B(18,100,110,50,'3/5')+B(18,100,110,150,'2/5')+B(126,50,214,24,'2/4')+B(126,50,214,76,'2/4')+B(126,150,214,124,'3/4')+B(126,150,214,176,'1/4')
 +N(118,50,'R₁','#c8203a')+N(118,150,'B₁','var(--ink)')+N(222,24,'R₂','#c8203a')+N(222,76,'B₂','var(--ink)')+N(222,124,'R₂','#c8203a')+N(222,176,'B₂','var(--ink)')
 +tx(240,28,'3/10','start','#c8203a',11.5,600)+tx(240,80,'3/10','start','var(--ink)',11)+tx(240,128,'3/10','start','#c8203a',11.5,600)+tx(240,180,'1/10','start','var(--ink)',11)+dot(18,100,'var(--ink)',4))})();

W.testmed=el=>{const ip=nid('p'),is=nid('s'),ifp=nid('f');
 el.innerHTML=`<div class="wg"><div class="wctl"><p class="wbig">10 000 personnes testées</p><label for="${ip}">Proportion de malades : <b class="vp"></b> %</label><input type="range" id="${ip}" min="0.1" max="20" step="0.1" value="1"><label for="${is}">Test positif chez les malades : <b class="vs"></b> %</label><input type="range" id="${is}" min="80" max="100" step="1" value="99"><label for="${ifp}">Faux positifs chez les sains : <b class="vf"></b> %</label><input type="range" id="${ifp}" min="0.5" max="10" step="0.5" value="2"><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 300 230" role="img" aria-label="Arbre des effectifs pour 10 000 personnes : malades et sains, puis tests positifs et négatifs ; en bas, la barre des tests positifs, partagée entre vrais malades et faux positifs"></svg></div>`;
 const P=q(el,'#'+ip),S=q(el,'#'+is),F=q(el,'#'+ifp),up=()=>{const p=+P.value/100,s=+S.value/100,f=+F.value/100,N=1e4,m=N*p,sa=N-m,vp=m*s,fp=sa*f,pos=vp+fp,pm=vp/pos,r=x=>nfr(Math.round(x));
  const box=(x,y,t,v,c)=>`<rect x="${x-33}" y="${y-15}" width="66" height="30" rx="6" fill="var(--paper)" stroke="${c}"/>`+tx(x,y-2,t,'middle',c,10)+tx(x,y+11,v,'middle','var(--ink)',11);
  q(el,'svg').innerHTML=ln_(150,30,75,74,'var(--soft)',1.3)+ln_(150,30,225,74,'var(--soft)',1.3)+ln_(75,90,40,134,'var(--soft)',1.3)+ln_(75,90,110,134,'var(--soft)',1.3)+ln_(225,90,190,134,'var(--soft)',1.3)+ln_(225,90,260,134,'var(--soft)',1.3)
   +box(150,20,'testées','10 000','var(--ink)')+box(75,84,'malades',r(m),'#c8203a')+box(225,84,'sains',r(sa),'#2d8a4e')+box(40,148,'positifs',r(vp),'#c8203a')+box(110,148,'négatifs',r(m-vp),'var(--soft)')+box(190,148,'positifs',r(fp),'#ff8a2c')+box(260,148,'négatifs',r(sa-fp),'var(--soft)')
   +`<rect x="10" y="190" width="${280*pm}" height="20" fill="#c8203a" fill-opacity=".8"/><rect x="${10+280*pm}" y="190" width="${280*(1-pm)}" height="20" fill="#ff8a2c" fill-opacity=".6"/>`+tx(150,226,'tous les tests positifs : malades en rouge, sains en orange','middle','var(--soft)',10,400);
  q(el,'.vp').textContent=nfr(p*100,1);q(el,'.vs').textContent=nfr(s*100);q(el,'.vf').textContent=nfr(f*100,1);
  q(el,'.wnote').innerHTML=`Sur ${r(pos)} tests positifs, ${r(vp)} viennent de malades. <b>P(malade sachant positif) ≈ ${nfr(pm,3)}</b>, alors que P(positif sachant malade) = ${nfr(s,2)}. Ces deux probabilités n’ont rien à voir quand la maladie est rare.`};
 [P,S,F].forEach(x=>x.addEventListener('input',up));up()};

ILL.repart=(()=>{const R=rep(-5,11,-.12,1.15,{W:300,H:190,sx:1,sy:1/6,m:24,u:0,v:0}),V=[[-3,.5],[0,1/3],[9,1/6]];let F=0,g='';const X=[-5,...V.map(v=>v[0]),11];
 for(let i=0;i<X.length-1;i++){if(i)F+=V[i-1][1];g+=ln_(R.X(X[i]),R.Y(F),R.X(X[i+1]),R.Y(F),'#2433a8',2.6)+(i?dot(R.X(X[i]),R.Y(F),'#2433a8',4):'')+(i<X.length-2?odot(R.X(X[i+1]),R.Y(F),'#2433a8',3.6):'')}
 return SVG(`0 0 ${R.W} ${R.H}`,'Fonction de répartition du gain X : elle vaut 0 avant −3, 1/2 entre −3 et 0, 5/6 entre 0 et 9, et 1 après 9. C’est une fonction en escalier croissante, qui saute de P(X = x) en chaque valeur x',
 R.g+g+[-3,0,9].map(x=>tx(R.X(x),R.Y(0)+14,sg(x),'middle','var(--ink)',10.5)).join('')+[[.5,'1/2'],[5/6,'5/6'],[1,'1']].map(([y,t])=>tx(R.X(-5)+2,R.Y(y)-4,t,'start','var(--soft)',10)).join('')+tx(R.X(10.8),R.Y(.2),'F(x) = P(X ≤ x)','end','#2433a8',11))})();

ILL.bernarb=(()=>{let g='';const Y=(d,i)=>[100,[50,150],[25,75,125,175],[12,37,62,87,112,137,162,187]][d][i]??100,X=d=>20+d*92;
 const rec=(d,i,k,path)=>{if(d==3){g+=tx(X(3)+8,Y(3,i)+4,path+' : '+k,'start',k==2?'#c8203a':'var(--ink)',10.5,k==2?700:400);return}
  [[1,'S'],[0,'E']].forEach(([s,l],j)=>{const ni=i*2+j;g+=ln_(X(d),Y(d,i),X(d+1),Y(d+1,ni),'var(--soft)',1.3)+(d<2?tx((X(d)+X(d+1))/2,(Y(d,i)+Y(d+1,ni))/2+(j?12:-4),j?'1 − p':'p','middle',j?'var(--soft)':'#2433a8',9.5):'')+tx(X(d+1),Y(d+1,ni)-5,l,'middle',l=='S'?'#2433a8':'var(--soft)',9.5);rec(d+1,ni,k+s,path+l)})};
 rec(0,0,0,'');
 return SVG('0 0 340 200','Arbre de trois épreuves de Bernoulli, succès S de probabilité p et échec E de probabilité 1 − p. Les huit chemins sont notés avec leur nombre de succès ; trois chemins ont exactement 2 succès, d’où le coefficient 3',g+dot(X(0),100,'var(--ink)',4))})();

W.binom=el=>{const iN=nid('n'),ip=nid('p');
 el.innerHTML=`<div class="wg col"><div class="wctl row2"><div><label for="${iN}">n : <b class="vn"></b></label><input type="range" id="${iN}" min="1" max="20" step="1" value="10"></div><div><label for="${ip}">p : <b class="vp"></b></label><input type="range" id="${ip}" min="0.05" max="0.95" step="0.05" value="0.25"></div></div>
 <svg class="wsvg wide" viewBox="0 0 330 200" role="img" aria-label="Diagramme en bâtons de la loi binomiale B(n ; p) : la hauteur de chaque bâton est P(X = k) ; le trait vertical rouge marque l’espérance np"></svg><p class="wnote"></p></div>`;
 const N=q(el,'#'+iN),Pp=q(el,'#'+ip),up=()=>{const n=+N.value,p=+Pp.value,P=[...Array(n+1).keys()].map(k=>Cnk(n,k)*p**k*(1-p)**(n-k)),M=Math.max(...P),H=160,w=300/(n+1),sc=(H-20)/Math.max(.2,M);
  let g=`<path d="M15 ${H}H318" stroke="var(--ink)" stroke-width="1.3"/>`+P.map((v,k)=>{const x=18+k*w;return`<rect x="${(x+w*.15).toFixed(1)}" y="${(H-v*sc).toFixed(1)}" width="${(w*.7).toFixed(1)}" height="${(v*sc).toFixed(1)}" rx="2" fill="#2433a8" fill-opacity=".75"/>`+(n<=12||k%2==0?tx(x+w/2,H+14,k,'middle','var(--ink)',10):'')}).join('');
  const xe=18+(n*p+.5)*w;g+=ln_(xe,18,xe,H,'#c8203a',1.6,'4 3')+tx(xe+4,26,'E(X) = np = '+nfr(n*p,2),xe>230?'end':'start','#c8203a',10.5);
  q(el,'svg').innerHTML=g;q(el,'.vn').textContent=n;q(el,'.vp').textContent=nfr(p,2);
  const km=P.indexOf(M);q(el,'.wnote').innerHTML=`P(X = k) = C<sub>${n}</sub><sup>k</sup> × ${nfr(p,2)}<sup>k</sup> × ${nfr(1-p,2)}<sup>${n}−k</sup>. La valeur la plus probable est k = ${km}, avec P ≈ ${nfr(M,3)}. E(X) = ${nfr(n*p,2)} et V(X) = np(1 − p) ≈ ${nfr(n*p*(1-p),3)}.`+(n==10&&Math.abs(p-.25)<1e-9?' <b>C’est un QCM de 10 questions à 4 choix, rempli au hasard.</b>':'')};
 [N,Pp].forEach(x=>x.addEventListener('input',up));up()};
/* fin M5c */
/* lot P4a */
/* cine : cinématique du point */
const fl2=(x1,y1,x2,y2,c,w=2.2)=>Math.hypot(x2-x1,y2-y1)<3?'':fleche(x1,y1,x2,y2,c,w);
const B2=(P,C,Q,t)=>[(1-t)**2*P[0]+2*(1-t)*t*C[0]+t*t*Q[0],(1-t)**2*P[1]+2*(1-t)*t*C[1]+t*t*Q[1]];

ILL.relmvt=SVG('0 0 330 196','À gauche, dans le train, une balle lâchée tombe à la verticale. À droite, vue depuis le quai, la même balle avance avec le train pendant sa chute : sa trajectoire est une parabole. La trajectoire dépend du référentiel',
 `<rect x="12" y="34" width="140" height="112" rx="8" fill="none" stroke="var(--soft)" stroke-width="2"/>`+[0,1,2,3,4,5].map(k=>dot(82,48+3.4*k*k,'#c8203a',4.5)).join('')+ln_(82,48,82,133,'#c8203a',1,'3 3')
 +tx(82,166,'dans le train','middle','var(--ink)',12)+tx(82,182,'chute verticale','middle','var(--soft)',11,400)
 +`<rect x="178" y="34" width="140" height="112" rx="8" fill="none" stroke="var(--soft)" stroke-width="1.2" stroke-dasharray="4 3"/>`+[0,1,2,3,4,5].map(k=>dot(190+24*k,48+3.4*k*k,'#c8203a',4.5)).join('')
 +`<path d="M190 48Q250 48 310 133" fill="none" stroke="#c8203a" stroke-dasharray="3 3"/>`+fleche(200,22,280,22,'#2433a8',2)+tx(240,16,'le train avance','middle','#2433a8',10.5,400)
 +tx(248,166,'depuis le quai','middle','var(--ink)',12)+tx(248,182,'parabole','middle','var(--soft)',11,400));

ILL.coordpol=(()=>{const P=[150,196],C=[290,150],Q=[226,24],M=B2(P,C,Q,.5),Om=B2(P,C,Q,.15),pts=(a,b)=>[...Array(41).keys()].map(i=>B2(P,C,Q,a+(b-a)*i/40).map(v=>v.toFixed(1)).join(' ')).join('L'),O=[40,200],r=Math.hypot(M[0]-O[0],M[1]-O[1]),th=Math.atan2(O[1]-M[1],M[0]-O[0]);
 return SVG('0 0 310 222','Un point M sur sa trajectoire, repéré de trois façons : ses coordonnées cartésiennes x et y ; ses coordonnées polaires, la distance r = OM et l’angle θ ; son abscisse curviligne s, longueur de l’arc mesurée depuis une origine Ω choisie sur la trajectoire',
 fleche(O[0],O[1],300,O[1],'var(--ink)',1.4)+fleche(O[0],O[1],O[0],12,'var(--ink)',1.4)+tx(300,O[1]-6,'x','end','var(--ink)',12)+tx(O[0]+6,18,'y','start','var(--ink)',12)+tx(O[0]-6,O[1]+4,'O','end','var(--ink)',12)
 +`<path d="M${pts(0,1)}" fill="none" stroke="var(--soft)" stroke-width="2"/><path d="M${pts(.15,.5)}" fill="none" stroke="#c8203a" stroke-width="4"/>`
 +ln_(M[0],M[1],M[0],O[1],'var(--soft)',1,'4 3')+ln_(M[0],M[1],O[0],M[1],'var(--soft)',1,'4 3')+tx(M[0],O[1]+15,'x','middle','#2433a8',12)+tx(O[0]-6,M[1]+4,'y','end','#2433a8',12)
 +fleche(O[0],O[1],M[0]-3,M[1]+2,'#2433a8',2.2)+tx((O[0]+M[0])/2-4,(O[1]+M[1])/2-8,'r','end','#2433a8',13)
 +`<path d="M${O[0]+40} ${O[1]}A40 40 0 0 0 ${(O[0]+40*Math.cos(th)).toFixed(1)} ${(O[1]-40*Math.sin(th)).toFixed(1)}" fill="none" stroke="#2d8a4e" stroke-width="2"/>`+tx(O[0]+48,O[1]-10,'θ','start','#2d8a4e',13)
 +dot(Om[0],Om[1],'var(--ink)',4)+tx(Om[0]-6,Om[1]+16,'Ω','middle','var(--ink)',12)+tx(B2(P,C,Q,.32)[0]+12,B2(P,C,Q,.32)[1]+10,'s','start','#c8203a',14)+dot(M[0],M[1],'#2433a8',5)+tx(M[0]+9,M[1]-6,'M','start','var(--ink)',13))})();

W.vitinst=el=>{const it=nid('t'),id=nid('d'),R=rep(-.5,9,-.6,5.4,{W:300,H:220,sx:1,sy:1,m:18,u:0,v:0}),M=t=>[2*t,4*t-t*t],k=.45;
 el.innerHTML=`<div class="wg"><div class="wctl"><p class="wbig">x = 2t ; y = 4t − t²</p><label for="${it}">Date t : <b class="vt"></b> s</label><input type="range" id="${it}" min="0" max="2.5" step="0.1" value="1"><label for="${id}">Durée Δt : <b class="vd"></b> s</label><input type="range" id="${id}" min="0.05" max="1.5" step="0.05" value="1.2"><p class="wnote"></p></div>
 <svg class="wsvg graph" viewBox="0 0 ${R.W} ${R.H}" role="img" aria-label="La trajectoire, le point M à la date t et le point M′ à la date t + Δt. Le vecteur vitesse moyenne, en orange, est porté par la corde MM′ ; quand Δt devient petit, il se confond avec le vecteur vitesse instantanée, en bleu, tangent à la trajectoire">${R.g}${cb_(R,x=>2*x-x*x/4,'var(--soft)',2)}${tx(R.X(8.9),R.Y(0)-5,'x (m)','end','var(--soft)',10,400)}${tx(R.X(0)+5,R.Y(5.1),'y (m)','start','var(--soft)',10,400)}<g class="mk"></g></svg></div>`;
 const T=q(el,'#'+it),D=q(el,'#'+id),up=()=>{const t=+T.value,d=+D.value,A=M(t),B=M(t+d),vm=[(B[0]-A[0])/d,(B[1]-A[1])/d],v=[2,4-2*t];
  q(el,'.mk').innerHTML=ln_(R.X(A[0]),R.Y(A[1]),R.X(B[0]),R.Y(B[1]),'#ff8a2c',1.2,'4 3')+fl2(R.X(A[0]),R.Y(A[1]),R.X(A[0]+k*vm[0]),R.Y(A[1]+k*vm[1]),'#ff8a2c',2.6)+fl2(R.X(A[0]),R.Y(A[1]),R.X(A[0]+k*v[0]),R.Y(A[1]+k*v[1]),'#2433a8',2.2)
   +dot(R.X(B[0]),R.Y(B[1]),'#ff8a2c',5)+tx(R.X(B[0])+7,R.Y(B[1])-7,'M′','start','#ff8a2c',12)+dot(R.X(A[0]),R.Y(A[1]),'#2433a8',5.5)+tx(R.X(A[0])-7,R.Y(A[1])-7,'M','end','#2433a8',12);
  q(el,'.vt').textContent=nfr(t,1);q(el,'.vd').textContent=nfr(d,2);
  q(el,'.wnote').innerHTML=`Vitesse moyenne entre t et t + Δt : <b style="color:#c25a00">${nfr(Math.hypot(...vm),2)} m/s</b>.<br>Vitesse instantanée à la date t : <b style="color:#2433a8">${nfr(Math.hypot(...v),2)} m/s</b>, avec v<sub>x</sub> = 2 et v<sub>y</sub> = ${sg(Math.round((4-2*t)*10)/10)}.<br>Fais tendre Δt vers 0 : les deux vecteurs se confondent.`};
 [T,D].forEach(x=>x.addEventListener('input',up));up()};

ILL.frenet=(()=>{const f=x=>60+.008*(x-150)**2,fp=x=>.016*(x-150),x0=104,M=[x0,f(x0)],s=Math.hypot(1,fp(x0)),u=[1/s,fp(x0)/s],n=[-u[1],u[0]],rho=s**3/.016,Cc=[M[0]+rho*n[0],M[1]+rho*n[1]],at=44,an=66,A=[M[0]+at*u[0]+an*n[0],M[1]+at*u[1]+an*n[1]],Ft=[M[0]+at*u[0],M[1]+at*u[1]],Fn=[M[0]+an*n[0],M[1]+an*n[1]];
 let d='';for(let x=20;x<=285;x+=5)d+=(x==20?'M':'L')+x+' '+f(x).toFixed(1);
 return SVG('0 0 310 230','Le repère de Frenet en un point M de la trajectoire : le vecteur unitaire τ est tangent, dans le sens du mouvement ; le vecteur unitaire n est normal, tourné vers l’intérieur de la courbe. L’accélération se décompose en une accélération tangentielle, selon τ, et une accélération normale, selon n, dirigée vers le centre de courbure',
 `<circle cx="${Cc[0].toFixed(1)}" cy="${Cc[1].toFixed(1)}" r="${rho.toFixed(1)}" fill="none" stroke="var(--rule)" stroke-width="1.4" stroke-dasharray="5 4"/><path d="${d}" fill="none" stroke="var(--soft)" stroke-width="2.4"/>`+ln_(Fn[0],Fn[1],Cc[0],Cc[1],'var(--soft)',1,'2 3')+dot(Cc[0],Cc[1],'var(--soft)',3)+tx(Cc[0]+6,Cc[1]+4,'C, centre de courbure','start','var(--soft)',10.5,400)
 +ln_(M[0]-30*u[0],M[1]-30*u[1],M[0]+80*u[0],M[1]+80*u[1],'#2d8a4e',.8,'2 3')+ln_(Ft[0],Ft[1],A[0],A[1],'#c8203a',1,'3 3')+ln_(Fn[0],Fn[1],A[0],A[1],'#c8203a',1,'3 3')
 +fleche(M[0],M[1],M[0]+24*u[0],M[1]+24*u[1],'#2d8a4e',2.2)+fleche(M[0],M[1],M[0]+24*n[0],M[1]+24*n[1],'#2d8a4e',2.2)+tx(M[0]+24*u[0]-2,M[1]+24*u[1]-9,'τ','middle','#2d8a4e',13)+tx(M[0]+24*n[0]-9,M[1]+24*n[1]+4,'n','end','#2d8a4e',13)
 +fleche(M[0],M[1],A[0],A[1],'#c8203a',2.8)+dot(Ft[0],Ft[1],'#c25a00',3.5)+dot(Fn[0],Fn[1],'#c25a00',3.5)+tx(A[0]+7,A[1]+4,'a','start','#c8203a',14)+tx(Ft[0]+6,Ft[1]-6,'aₜ','start','#c25a00',12)+tx(Fn[0]-7,Fn[1]+5,'aₙ','end','#c25a00',12)
 +dot(M[0],M[1],'var(--ink)',4.5)+tx(M[0]-8,M[1]-8,'M','end','var(--ink)',13)+tx(305,222,'aₜ = dv/dt  ;  aₙ = v²/ρ','end','var(--ink)',12))})();

ILL.mcirc=(()=>{const c=[105,108],R=72;let g=`<circle cx="${c[0]}" cy="${c[1]}" r="${R}" fill="none" stroke="var(--soft)" stroke-width="2"/>`+dot(c[0],c[1],'var(--ink)',3.5)+tx(c[0]-6,c[1]+16,'O','end','var(--ink)',12);
 [30,120,210,300].forEach(dg=>{const a=dg*Math.PI/180,P=[c[0]+R*Math.cos(a),c[1]-R*Math.sin(a)],t=[-Math.sin(a),-Math.cos(a)],n=[-Math.cos(a),Math.sin(a)];
  g+=fleche(P[0],P[1],P[0]+44*t[0],P[1]+44*t[1],'#2433a8',2.2)+fleche(P[0],P[1],P[0]+34*n[0],P[1]+34*n[1],'#c8203a',2.2)+dot(P[0],P[1],'var(--ink)',4)});
 return SVG('0 0 330 216','Mouvement circulaire uniforme : en quatre positions, le vecteur vitesse, en bleu, est tangent au cercle et garde la même longueur ; le vecteur accélération, en rouge, est dirigé vers le centre. La vitesse change de direction, donc l’accélération n’est pas nulle',
  g+`<path d="M${c[0]+R+14} ${c[1]-30}A${R+14} ${R+14} 0 0 0 ${c[0]+30} ${c[1]-R-10}" fill="none" stroke="var(--soft)" stroke-width="1.4"/>`+tx(214,48,'v','start','#2433a8',14)+tx(232,48,': tangente, v = Rω','start','var(--ink)',11.5,400)
  +tx(214,74,'a','start','#c8203a',14)+tx(232,74,': vers le centre','start','var(--ink)',11.5,400)+tx(232,92,'a = v²/R = Rω²','start','var(--ink)',11.5,400)+tx(214,124,'T = 2π/ω','start','var(--ink)',12))})();

ILL.enreg=(()=>{const X=[0,.6,1.6,3,4.8,7],x=c=>22+40*c;let g=ln_(14,72,312,72,'var(--ink)',1.4);
 for(let c=0;c<=7;c+=.5)g+=ln_(x(c),72,x(c),c%1?77:81,'var(--ink)',1)+(c%1?'':tx(x(c),94,nfr(c),'middle','var(--soft)',10,400));
 X.forEach((c,i)=>{g+=dot(x(c),52,'#2433a8',5)+tx(x(c),36,'M'+'₀₁₂₃₄₅'[i],'middle','var(--ink)',11.5);if(i)g+=tx((x(c)+x(X[i-1]))/2,22,(c-X[i-1]).toFixed(1).replace('.',','),'middle','#c8203a',10.5)});
 return SVG('0 0 330 132','Chronophotographie d’une chute : les positions M₀ à M₅ sont prises toutes les 20 ms, sur une règle graduée en centimètres. Les distances entre deux positions successives valent 0,6 ; 1,0 ; 1,4 ; 1,8 et 2,2 cm : elles augmentent chaque fois de 0,4 cm',
  g+tx(165,120,'τ = 20 ms ; chaque écart augmente de 0,4 cm','middle','var(--ink)',11.5)+tx(316,94,'cm','end','var(--soft)',10,400))})();

W.chrono2=el=>{const iv=nid('v'),ia=nid('a'),tau=.2,N=11,X=x=>15+(x+4.5)/13*290,TX=t=>40+t/2*270,VY=v=>178-(v+4)/10*100;let stop=()=>{};
 el.innerHTML=`<div class="wg col"><div class="wctl row2"><div><label for="${iv}">Vitesse initiale v₀ : <b class="vv"></b> m/s</label><input type="range" id="${iv}" min="0" max="2" step="0.1" value="0.5"></div><div><label for="${ia}">Accélération a : <b class="va"></b> m/s²</label><input type="range" id="${ia}" min="-2" max="2" step="0.1" value="1"></div></div>${btns(['go','Lancer'])}
 <svg class="wsvg wide" viewBox="0 0 320 196" role="img" aria-label="En haut, les positions du mobile toutes les 0,2 seconde sur un axe gradué en mètres ; en bas, le graphique de la vitesse v en fonction du temps, une droite de pente a"></svg><p class="wnote"></p></div>`;
 const V=q(el,'#'+iv),A=q(el,'#'+ia),S=q(el,'svg'),draw=p=>{const v0=+V.value,a=+A.value,n=Math.round(p*(N-1));let g=ln_(X(-4.5),48,X(8.5),48,'var(--ink)',1.3);
  for(let x=-4;x<=8;x++)g+=ln_(X(x),45,X(x),51,'var(--ink)',1)+tx(X(x),64,x,'middle','var(--soft)',9,400);
  g+=tx(X(8.5),76,'x (m)','end','var(--soft)',9,400);
  for(let i=0;i<=n;i++){const t=i*tau,x=v0*t+a*t*t/2,v=v0+a*t;g+=dot(X(x),v<0?36:28,i==n?'#c8203a':'#2433a8',i==n?5.5:4)}
  g+=ln_(TX(0),VY(-4),TX(0),VY(6),'var(--ink)',1.2)+ln_(TX(0),VY(0),TX(2.1),VY(0),'var(--ink)',1.2)+[-4,-2,2,4,6].map(v=>tx(TX(0)-4,VY(v)+3,v,'end','var(--soft)',9,400)).join('')+[.5,1,1.5,2].map(t=>tx(TX(t),VY(0)+12,nfr(t,1),'middle','var(--soft)',9,400)).join('')
   +tx(TX(0)+4,VY(6)+4,'v (m/s)','start','var(--soft)',9,400)+tx(TX(2.1),VY(0)-4,'t (s)','end','var(--soft)',9,400);
  const tn=n*tau;g+=ln_(TX(0),VY(v0),TX(tn),VY(v0+a*tn),'#2433a8',2.4)+dot(TX(tn),VY(v0+a*tn),'#c8203a',4.5);S.innerHTML=g;
  q(el,'.vv').textContent=nfr(v0,1);q(el,'.va').textContent=nfr(a,1);
  const tz=a?-v0/a:-1,nat=a==0?'<b>uniforme</b> : les positions sont régulièrement espacées.':a>0?'<b>uniformément accéléré</b> : les écarts augmentent, a et v sont de même signe.':v0==0?'<b>uniformément accéléré</b> dans le sens négatif : a et v sont de même signe.':`<b>uniformément retardé</b> tant que v > 0 ; le mobile s’arrête à t = ${nfr(tz,2)} s, puis repart en sens inverse (points décalés).`;
  q(el,'.wnote').innerHTML=`x = ${nfr(v0,1)}t + ${nfr(a/2,2)}t² et v = ${nfr(v0,1)} + ${par(a)}t. Mouvement ${nat}<br>Écart entre deux positions successives : il varie chaque fois de aτ² = ${sg(Math.round(a*40)/10)} cm.`};
 const go=()=>{stop();stop=joue(el,2.2,draw)};q(el,'.go').onclick=go;[V,A].forEach(x=>x.addEventListener('input',()=>{stop();draw(1)}));draw(1)};

W.oscpt=el=>{const iT=nid('T'),Am=4;let t=0,pause=false,phi=0;
 el.innerHTML=`<div class="wg col"><div class="wctl row2"><div><label for="${iT}">Période T : <b class="vT"></b> s</label><input type="range" id="${iT}" min="1" max="4" step="0.5" value="2"></div><div>${btns(['p0','φ = 0'],['p1','φ = π/3'],['p2','φ = π/2'],['p3','φ = π'],['pp','Pause'])}</div></div>
 <svg class="wsvg wide" viewBox="0 0 330 200" role="img" aria-label="Un point P tourne sur un cercle à vitesse constante ; sa projection M sur l’axe vertical oscille : c’est un mouvement rectiligne sinusoïdal. Sur M, le vecteur vitesse en bleu et le vecteur accélération en rouge, toujours dirigé vers O. À droite, la courbe x en fonction du temps"></svg><p class="wnote"></p></div>`;
 const TT=q(el,'#'+iT),S=q(el,'svg'),bs=['p0','p1','p2','p3'].map(c=>q(el,'.'+c)),PH=[0,Math.PI/3,Math.PI/2,Math.PI],draw=()=>{const T=+TT.value,w=2*Math.PI/T,th=w*t+phi,c=[62,100],R=60,P=[c[0]+R*Math.sin(th),c[1]-R*Math.cos(th)],My=c[1]-R*Math.cos(th),ax=150,gx=t0=>182+(t0%(2*T))/(2*T)*140;
  let g=`<circle cx="${c[0]}" cy="${c[1]}" r="${R}" fill="none" stroke="var(--rule)" stroke-width="2"/>`+ln_(ax,28,ax,172,'var(--ink)',1.3)+ln_(ax-5,c[1],ax+5,c[1],'var(--ink)',1.3)+tx(ax-8,c[1]+4,'O','end','var(--ink)',11)+tx(ax+4,24,'x','start','var(--ink)',11)
   +ln_(P[0],P[1],ax,My,'var(--soft)',1,'3 3')+ln_(c[0],c[1],P[0],P[1],'var(--soft)',1.2)+dot(P[0],P[1],'var(--soft)',4)+tx(P[0]+(P[0]<c[0]?-8:8),P[1]-6,'P',P[0]<c[0]?'end':'start','var(--soft)',11)
   +fl2(ax-9,My,ax-9,My+40*Math.sin(th),'#2433a8',2.4)+fl2(ax+9,My,ax+9,My+40*Math.cos(th),'#c8203a',2.4)+dot(ax,My,'var(--ink)',5.5)+tx(ax-14,My-8,'M','end','var(--ink)',12);
  let d='';for(let i=0;i<=140;i++){const s=i/140*2*T;d+=(i?'L':'M')+(182+i).toFixed(1)+' '+(c[1]-R*Math.cos(w*s+phi)).toFixed(1)}
  g+=ln_(182,c[1],326,c[1],'var(--ink)',1.1)+ln_(182,28,182,172,'var(--ink)',1.1)+`<path d="${d}" fill="none" stroke="#2433a8" stroke-width="2"/>`+dot(gx(t),My,'#c8203a',4.5)+tx(326,c[1]+14,'t','end','var(--soft)',10,400)+tx(186,34,'x(t)','start','var(--soft)',10,400);
  S.innerHTML=g;q(el,'.vT').textContent=nfr(T,1);
  q(el,'.wnote').innerHTML=`x = ${Am} cos(${nfr(w,2)}t + φ), en cm. Vitesse : en bleu, maximale au passage en O, v<sub>max</sub> = X<sub>m</sub>ω ≈ ${nfr(Am*w,1)} cm/s. Accélération : en rouge, a = −ω²x, toujours vers O, maximale aux extrémités : ${nfr(Am*w*w,1)} cm/s².`};
 bs.forEach((b,i)=>b.onclick=()=>{phi=PH[i];t=0;bs.forEach((x,j)=>x.setAttribute('aria-pressed',i==j));draw()});bs[0].setAttribute('aria-pressed',true);
 q(el,'.pp').onclick=e=>{pause=!pause;e.target.textContent=pause?'Reprendre':'Pause'};TT.addEventListener('input',()=>{t=0;draw()});
 draw();anime(el,dt=>{if(!pause){t+=Math.min(dt,.05);draw()}})};

/* dyn : bases de la dynamique */
ILL.refs3=SVG('0 0 330 214','Trois référentiels : le référentiel héliocentrique a pour origine le centre du Soleil et des axes dirigés vers trois étoiles lointaines ; le référentiel géocentrique a pour origine le centre de la Terre et des axes parallèles aux précédents ; le référentiel terrestre est lié au sol, il tourne avec la Terre',
 `<ellipse cx="150" cy="104" rx="118" ry="62" fill="none" stroke="var(--rule)" stroke-width="1.6" stroke-dasharray="5 4"/><circle cx="150" cy="104" r="26" fill="#ffd84a" stroke="#c29200" stroke-width="2"/>`
 +fleche(150,104,198,104,'#c25a00',1.8)+fleche(150,104,150,58,'#c25a00',1.8)+tx(150,150,'Soleil','middle','#9a7400',11)
 +`<circle cx="268" cy="104" r="22" fill="#2433a8" fill-opacity=".3" stroke="#2433a8" stroke-width="2"/>`+fleche(268,104,312,104,'#2433a8',1.8)+fleche(268,104,268,60,'#2433a8',1.8)
 +`<g transform="rotate(-40 268 104)">`+ln_(268,82,268,72,'#2d8a4e',3)+fleche(268,72,290,72,'#2d8a4e',1.6)+fleche(268,72,268,52,'#2d8a4e',1.6)+`</g>`
 +tx(8,22,'héliocentrique : centre du Soleil, axes vers les étoiles','start','#9a7400',10.5,600)+tx(8,190,'géocentrique : centre de la Terre, mêmes directions d’axes','start','#2433a8',10.5,600)+tx(8,204,'terrestre : lié au sol, il tourne avec la Terre','start','#2d8a4e',10.5,600));

ILL.baryc=SVG('0 0 330 150','Le système Terre-Lune : son centre d’inertie G est sur la droite qui joint les centres, à environ 4 700 km du centre de la Terre. Le rayon de la Terre étant 6 370 km, G se trouve à l’intérieur de la Terre',
 `<circle cx="70" cy="66" r="44" fill="#2433a8" fill-opacity=".22" stroke="#2433a8" stroke-width="2"/><circle cx="292" cy="66" r="12" fill="#aab4c0" stroke="var(--soft)" stroke-width="1.6"/>`+ln_(70,66,280,66,'var(--soft)',1,'4 3')
 +`<path d="M196 58l6 16M204 58l6 16" stroke="var(--soft)" stroke-width="1.6"/>`+dot(70,66,'var(--ink)',3)+tx(66,82,'T','end','var(--ink)',12)+`<path d="M${70+32.5} 58v16M${70+32.5-6} 66h12" stroke="#c8203a" stroke-width="2.6"/>`+tx(70+32.5,50,'G','middle','#c8203a',13)
 +tx(292,96,'Lune','middle','var(--soft)',11)+tx(70,128,'Terre','middle','#2433a8',11)+tx(190,46,'384 000 km','middle','var(--soft)',10.5,400)
 +tx(318,128,'M_T · TG = M_L · LG','end','var(--ink)',11.5).replace('M_T','M<tspan dy="3" font-size="8">T</tspan><tspan dy="-3">').replace(' · TG',' · TG</tspan>').replace('M_L','M<tspan dy="3" font-size="8">L</tspan><tspan dy="-3">').replace(' · LG',' · LG</tspan>')
 +tx(318,144,'TG ≈ 4 700 km &lt; R_T = 6 370 km','end','#c8203a',11).replace('R_T','R<tspan dy="3" font-size="8">T</tspan><tspan dy="-3">').replace('6 370 km','6 370 km</tspan>'));

W.cinert=el=>{const ir=nid('r'),L=60,Tt=6,vG=30,w=1.7;let stop=()=>{};
 el.innerHTML=`<div class="wg col"><div class="wctl row2"><div><label for="${ir}">Rapport des masses m<sub>A</sub>/m<sub>B</sub> : <b class="vr"></b></label><input type="range" id="${ir}" min="1" max="4" step="0.5" value="2"></div><div>${btns(['go','Lancer l’haltère'])}</div></div>
 <svg class="wsvg wide" viewBox="0 0 330 200" role="img" aria-label="Un haltère, formé de deux masses A et B reliées par une tige, glisse en tournant sur une table à coussin d’air. Les points A et B décrivent des courbes compliquées, mais le centre d’inertie G avance en ligne droite, à vitesse constante"></svg><p class="wnote"></p></div>`;
 const Rr=q(el,'#'+ir),S=q(el,'svg'),draw=p=>{const r=+Rr.value,dA=L/(1+r),dB=L*r/(1+r),t=p*Tt,P=s=>{const G=[75+vG*s,100],a=w*s;return[G,[G[0]+dA*Math.cos(a),G[1]-dA*Math.sin(a)],[G[0]-dB*Math.cos(a),G[1]+dB*Math.sin(a)]]};
  let pa='',pb='',pg='';for(let s=0;s<=t+1e-9;s+=.02){const[G,A,B]=P(s),c=s?'L':'M';pa+=c+A[0].toFixed(1)+' '+A[1].toFixed(1);pb+=c+B[0].toFixed(1)+' '+B[1].toFixed(1);pg+=c+G[0].toFixed(1)+' '+G[1].toFixed(1)}
  let g=`<rect x="4" y="16" width="322" height="170" rx="8" style="fill:var(--field)" stroke="var(--line)"/><path d="${pa}" fill="none" stroke="#2433a8" stroke-width="1.4"/><path d="${pb}" fill="none" stroke="#c8203a" stroke-width="1.4"/><path d="${pg}" fill="none" stroke="var(--ink)" stroke-width="1.6"/>`;
  for(let s=0;s<=t+1e-9;s+=.5){const[G]=P(s);g+=dot(G[0],G[1],'var(--ink)',3)}
  const[G,A,B]=P(t),rA=6+2*Math.cbrt(r),rB=6+2;g+=ln_(A[0],A[1],B[0],B[1],'var(--soft)',3)+`<circle cx="${A[0].toFixed(1)}" cy="${A[1].toFixed(1)}" r="${rA.toFixed(1)}" fill="#2433a8"/><circle cx="${B[0].toFixed(1)}" cy="${B[1].toFixed(1)}" r="${rB}" fill="#c8203a"/>`+dot(G[0],G[1],'#ffd84a',4)
   +tx(12,30,'A','start','#2433a8',12)+tx(26,30,'B','start','#c8203a',12)+tx(40,30,'G','start','var(--ink)',12);
  S.innerHTML=g;q(el,'.vr').textContent=nfr(r,1);
  q(el,'.wnote').innerHTML=`G est situé sur [AB], avec GA/GB = m<sub>B</sub>/m<sub>A</sub> : il est plus près de la masse la plus lourde. Les points noirs, toutes les 0,5 s, sont régulièrement espacés et alignés : G a un <b>mouvement rectiligne uniforme</b>, alors que A et B ont des mouvements compliqués.`};
 q(el,'.go').onclick=()=>{stop();stop=joue(el,Tt,draw)};Rr.addEventListener('input',()=>{stop();draw(1)});draw(1)};

ILL.jsolides=(()=>{const C=(x,body,nom,J)=>`<g transform="translate(${x} 0)">${body}${tx(38,132,nom,'middle','var(--ink)',11.5)}${tx(38,150,J,'middle','#c8203a',12.5)}</g>`,ax=ln_(38,16,38,104,'var(--ink)',1.4,'5 3');
 return SVG('0 0 330 160','Moments d’inertie par rapport à un axe passant par le centre : anneau de rayon R, J = mR² ; disque ou cylindre plein, J = mR²/2 ; sphère pleine, J = 2mR²/5 ; tige de longueur L, axe perpendiculaire en son milieu, J = mL²/12',
  C(0,`<ellipse cx="38" cy="60" rx="32" ry="12" fill="none" stroke="#2433a8" stroke-width="4"/>`+ax,'anneau','J = mR²')
  +C(82,`<ellipse cx="38" cy="60" rx="32" ry="12" fill="#2433a8" fill-opacity=".35" stroke="#2433a8" stroke-width="2"/>`+ax,'disque','J = mR²/2')
  +C(164,`<circle cx="38" cy="60" r="30" fill="#2433a8" fill-opacity=".3" stroke="#2433a8" stroke-width="2"/><ellipse cx="38" cy="60" rx="30" ry="9" fill="none" stroke="#2433a8" stroke-opacity=".5"/>`+ax,'sphère','J = 2mR²/5')
  +C(246,`<rect x="2" y="55" width="72" height="10" rx="3" fill="#2433a8" fill-opacity=".45" stroke="#2433a8" stroke-width="1.6"/>`+ax,'tige','J = mL²/12'))})();

ILL.huyg=SVG('0 0 392 178','Théorème de Huygens : le moment d’inertie par rapport à un axe Δ est égal au moment d’inertie par rapport à l’axe parallèle passant par le centre d’inertie G, plus m d², où d est la distance entre les deux axes',
 `<path d="M70 70C80 30 170 28 196 60C222 92 200 140 150 142C96 144 60 112 70 70Z" fill="#2433a8" fill-opacity=".2" stroke="#2433a8" stroke-width="2"/>`+ln_(138,14,138,164,'var(--ink)',1.6,'6 4')+ln_(52,14,52,164,'#c8203a',1.6,'6 4')+dot(138,88,'var(--ink)',4)+tx(146,92,'G','start','var(--ink)',13)
 +fleche(95,110,56,110,'var(--soft)',1.4)+fleche(95,110,134,110,'var(--soft)',1.4)+tx(95,104,'d','middle','var(--ink)',13)+tx(138,12,'Δ_G','middle','var(--ink)',12).replace('Δ_G','Δ<tspan dy="3" font-size="9">G</tspan>')+tx(52,12,'Δ','middle','#c8203a',13)
 +tx(238,70,'J_Δ = J_G + m d²','start','var(--ink)',14).replace('J_Δ','J<tspan dy="3" font-size="9">Δ</tspan><tspan dy="-3">').replace(' = J_G',' = J</tspan><tspan dy="3" font-size="9">G</tspan><tspan dy="-3">').replace(' + m d²',' + m d²</tspan>')
 +tx(238,104,'tige, axe à une extrémité :','start','var(--soft)',11,400)+tx(238,122,'mL²/12 + m(L/2)² = mL²/3','start','var(--ink)',11));

W.tci=el=>{const ia=nid('a'),iF=nid('f'),m=2,g0=10,k=3,B=[296,196],Lp=250;let stop=()=>{};
 el.innerHTML=`<div class="wg"><div class="wctl"><p class="wbig">Solide de 2 kg, lâché sans vitesse</p><label for="${ia}">Inclinaison α : <b class="va"></b>°</label><input type="range" id="${ia}" min="10" max="40" step="1" value="30"><label for="${iF}">Frottement f : <b class="vf"></b> N</label><input type="range" id="${iF}" min="0" max="12" step="0.5" value="2">${btns(['go','Lâcher'])}<p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 310 214" role="img" aria-label="Un solide sur un plan incliné et les forces qui s’exercent sur lui : le poids, vertical ; la réaction normale du plan, perpendiculaire au plan ; la force de frottement, opposée au mouvement. Le théorème du centre d’inertie donne l’accélération"></svg></div>`;
 const Aa=q(el,'#'+ia),F=q(el,'#'+iF),S=q(el,'svg'),calc=()=>{const al=+Aa.value*Math.PI/180,f=+F.value,mo=m*g0*Math.sin(al);return{al,f,acc:mo>f?g0*Math.sin(al)-f/m:0,mo}},
 draw=p=>{const{al,f,acc}=calc(),u=[Math.cos(al),Math.sin(al)],n=[Math.sin(al),-Math.cos(al)],A=[B[0]-Lp*u[0],B[1]-Lp*u[1]],dist=2.1,tf=acc>0?Math.sqrt(2*dist/acc):0,s=acc>0?.5*acc*(p*tf)**2:0,sp=20+s*100,C=[A[0]+sp*u[0]+14*n[0],A[1]+sp*u[1]+14*n[1]],fr=f>0?(acc>0?f:m*g0*Math.sin(al)):0;
  let g=`<path d="M${A[0].toFixed(1)} ${A[1].toFixed(1)}L${B[0]} ${B[1]}L${A[0].toFixed(1)} ${B[1]}Z" style="fill:var(--field)" stroke="var(--line)" stroke-width="1.5"/><path d="M${B[0]-44} ${B[1]}A44 44 0 0 0 ${(B[0]-44*u[0]).toFixed(1)} ${(B[1]-44*u[1]).toFixed(1)}" fill="none" stroke="var(--ink)"/>`+tx(B[0]-52,B[1]-6,'α','end','var(--ink)',12);
  g+=`<g transform="rotate(${(al*180/Math.PI).toFixed(2)} ${C[0].toFixed(1)} ${C[1].toFixed(1)})"><rect x="${(C[0]-14).toFixed(1)}" y="${(C[1]-14).toFixed(1)}" width="28" height="28" rx="3" fill="#ffd84a" stroke="#9a7400" stroke-width="1.5"/></g>`;
  const P=m*g0*k,Rn=m*g0*Math.cos(al)*k;g+=fl2(C[0],C[1],C[0],C[1]+P,'#2433a8',2.4)+tx(C[0]+5,C[1]+P,'P','start','#2433a8',13)+fl2(C[0],C[1],C[0]+Rn*n[0],C[1]+Rn*n[1],'#2d8a4e',2.4)+tx(C[0]+Rn*n[0]+5,C[1]+Rn*n[1],'R','start','#2d8a4e',13);
  if(fr)g+=fl2(C[0]-14*n[0],C[1]-14*n[1],C[0]-14*n[0]-fr*k*u[0],C[1]-14*n[1]-fr*k*u[1],'#c8203a',2.4)+tx(C[0]-14*n[0]-fr*k*u[0]-4,C[1]-14*n[1]-fr*k*u[1]+12,'f','end','#c8203a',13);
  S.innerHTML=g;return tf};
 const up=()=>{const{al,f,acc,mo}=calc(),tf=draw(0);q(el,'.va').textContent=Math.round(al*180/Math.PI);q(el,'.vf').textContent=nfr(f,1);
  q(el,'.wnote').innerHTML=`Projection du théorème du centre d’inertie sur la ligne de plus grande pente : m a = mg sin α − f.<br>`+(acc>0?`a = g sin α − f/m = <b>${nfr(acc,2)} m/s²</b>. Le solide parcourt 2,1 m en ${nfr(tf,2)} s. R = mg cos α = ${nfr(m*g0*Math.cos(al),1)} N.`:`mg sin α = ${nfr(mo,1)} N ne dépasse pas le frottement possible : <b>le solide reste immobile</b>, le frottement compense exactement mg sin α.`)};
 q(el,'.go').onclick=()=>{stop();const tf=draw(0);if(tf)stop=joue(el,Math.min(3,tf),draw)};[Aa,F].forEach(x=>x.addEventListener('input',()=>{stop();up()}));up()};

W.choc=el=>{const i1=nid('m1'),i2=nid('m2'),v1=1,k=70;let mou=false,stop=()=>{};
 el.innerHTML=`<div class="wg col"><div class="wctl row2"><div><label for="${i1}">Masse m₁ : <b class="v1"></b> kg</label><input type="range" id="${i1}" min="0.5" max="3" step="0.5" value="1"></div><div><label for="${i2}">Masse m₂ : <b class="v2"></b> kg</label><input type="range" id="${i2}" min="0.5" max="3" step="0.5" value="1"></div></div>${btns(['el','Choc élastique'],['mo','Choc mou'],['go','Lancer'])}
 <svg class="wsvg wide" viewBox="0 0 330 120" role="img" aria-label="Deux mobiles sur un banc à coussin d’air : le mobile 1 arrive à 1 m/s sur le mobile 2 immobile. Après le choc, on compare les vitesses, la quantité de mouvement totale et l’énergie cinétique totale"></svg><p class="wnote"></p></div>`;
 const M1=q(el,'#'+i1),M2=q(el,'#'+i2),S=q(el,'svg'),bE=q(el,'.el'),bM=q(el,'.mo'),res=()=>{const m1=+M1.value,m2=+M2.value;if(mou){const v=m1*v1/(m1+m2);return[m1,m2,v,v]}return[m1,m2,(m1-m2)*v1/(m1+m2),2*m1*v1/(m1+m2)]},
 draw=p=>{const[m1,m2,a,b]=res(),w1=24+8*m1,w2=24+8*m2,x2=190,x1=20,tc=(x2-x1-w1)/(v1*k),T=tc+2.2,t=p*T,X1=t<tc?x1+v1*k*t:x1+v1*k*tc+a*k*(t-tc),X2=t<tc?x2:x2+b*k*(t-tc);
  let g=`<path d="M4 92H326" stroke="var(--ink)" stroke-width="2"/><path d="M4 96H326" stroke="var(--line)" stroke-width="6"/>`;
  const cart=(x,w,c,l)=>x>-w&&x<330?`<rect x="${x.toFixed(1)}" y="${92-30}" width="${w}" height="30" rx="4" fill="${c}" fill-opacity=".8"/>`+tx(x+w/2,82,l,'middle','#fff',12):'';
  g+=cart(X1,w1,'#2433a8','1')+cart(X2,w2,'#c8203a','2');
  const va=t<tc?v1:a,vb=t<tc?0:b;g+=tx(10,24,`v₁ = ${sg(Math.round(va*100)/100)} m/s`,'start','#2433a8',11.5)+tx(320,24,`v₂ = ${sg(Math.round(vb*100)/100)} m/s`,'end','#c8203a',11.5)+(t>=tc&&mou?tx(165,44,'les mobiles restent accrochés','middle','var(--soft)',10.5,400):'');
  S.innerHTML=g};
 const up=()=>{const[m1,m2,a,b]=res(),p0=m1*v1,p1=m1*a+m2*b,e0=m1*v1*v1/2,e1=m1*a*a/2+m2*b*b/2;q(el,'.v1').textContent=nfr(m1,1);q(el,'.v2').textContent=nfr(m2,1);bE.setAttribute('aria-pressed',!mou);bM.setAttribute('aria-pressed',mou);
  q(el,'.wnote').innerHTML=`Après le choc : v₁′ = ${sg(Math.round(a*100)/100)} m/s et v₂′ = ${sg(Math.round(b*100)/100)} m/s.<br>Quantité de mouvement : ${nfr(p0,2)} avant, ${nfr(p1,2)} kg·m/s après : <b>elle se conserve</b>.<br>Énergie cinétique : ${nfr(e0,3)} J avant, ${nfr(e1,3)} J après`+(mou?` : ${nfr(e0-e1,3)} J perdus en déformation et en chaleur.`:' : elle se conserve aussi, le choc est élastique.');draw(0)};
 bE.onclick=()=>{mou=false;stop();up()};bM.onclick=()=>{mou=true;stop();up()};q(el,'.go').onclick=()=>{stop();stop=joue(el,3.6,draw)};[M1,M2].forEach(x=>x.addEventListener('input',()=>{stop();up()}));up()};
/* fin P4a */
/* lot P4b */
/* appl : applications des bases de la dynamique */
const fl3=(x1,y1,x2,y2,c,w=2.2)=>Math.hypot(x2-x1,y2-y1)<3?'':fleche(x1,y1,x2,y2,c,w);

W.tir=el=>{const iv=nid('v'),ia=nid('a'),g0=10,R=rep(0,94,0,48,{W:330,H:200,sx:10,sy:10,m:22,u:0,v:0});let stop=()=>{};
 el.innerHTML=`<div class="wg col"><div class="wctl row2"><div><label for="${iv}">Vitesse initiale v₀ : <b class="vv"></b> m/s</label><input type="range" id="${iv}" min="5" max="30" step="1" value="20"></div><div><label for="${ia}">Angle de tir α : <b class="va"></b>°</label><input type="range" id="${ia}" min="5" max="85" step="1" value="45"></div></div>${btns(['go','Tirer'])}
 <svg class="wsvg wide" viewBox="0 0 ${R.W} ${R.H}" role="img" aria-label="Trajectoire parabolique d’un projectile lancé avec la vitesse v₀ sous l’angle α : la flèche est la hauteur maximale, la portée la distance horizontale atteinte. En pointillé clair, la trajectoire de l’angle complémentaire, qui a la même portée"></svg><p class="wnote"></p></div>`;
 const V=q(el,'#'+iv),A=q(el,'#'+ia),S=q(el,'svg'),draw=p=>{const v0=+V.value,a=+A.value*Math.PI/180,vx=v0*Math.cos(a),vz=v0*Math.sin(a),tf=2*vz/g0,P=v0*v0*Math.sin(2*a)/g0,H=vz*vz/(2*g0),b=Math.PI/2-a;
  let g=R.g+[10,20,30,40,50,60,70,80,90].map(x=>tx(R.X(x),R.Y(0)+13,x,'middle','var(--soft)',9,400)).join('')+[10,20,30,40].map(z=>tx(R.X(0)-4,R.Y(z)+3,z,'end','var(--soft)',9,400)).join('')+tx(R.X(93),R.Y(0)-5,'x (m)','end','var(--soft)',9,400)+tx(R.X(0)+5,R.Y(46),'z (m)','start','var(--soft)',9,400);
  if(Math.abs(b-a)>.01)g+=cb_(R,x=>x*Math.tan(b)-g0*x*x/(2*(v0*Math.cos(b))**2),'#cfd4f3',1.6);
  g+=cb_(R,x=>x<=P+1e-9?x*Math.tan(a)-g0*x*x/(2*vx*vx):NaN,'#2433a8',2.4)+ln_(R.X(P/2),R.Y(0),R.X(P/2),R.Y(H),'#c8203a',1.2,'4 3')+tx(R.X(P/2),R.Y(H)-7,'flèche '+nfr(H,1)+' m','middle','#c8203a',10.5)+tx(R.X(P)+(P>60?-8:8),R.Y(0)-8,'portée '+nfr(P,1)+' m',P>60?'end':'start','#2d8a4e',10.5);
  const t=p*tf,x=vx*t,z=vz*t-g0*t*t/2;g+=fl3(R.X(x),R.Y(z),R.X(x)+vx*1.6,R.Y(z)-(vz-g0*t)*1.6,'#ff8a2c',2)+dot(R.X(x),R.Y(z),'#c8203a',5.5);
  S.innerHTML=g;q(el,'.vv').textContent=v0;q(el,'.va').textContent=Math.round(a*180/Math.PI);
  q(el,'.wnote').innerHTML=`x = ${nfr(vx,2)}t et z = −5t² + ${nfr(vz,2)}t. Durée du vol : ${nfr(tf,2)} s.<br>Portée v₀² sin 2α / g = <b>${nfr(P,1)} m</b> ; flèche v₀² sin²α / 2g = <b>${nfr(H,1)} m</b>.`+(Math.abs(b-a)>.01?` L’angle ${Math.round(b*180/Math.PI)}°, en clair, donne la même portée.`:' C’est l’angle de portée maximale.')};
 q(el,'.go').onclick=()=>{stop();stop=joue(el,1.8,draw)};[V,A].forEach(x=>x.addEventListener('input',()=>{stop();draw(1)}));draw(1)};

ILL.portee=(()=>{const R=rep(0,44,0,22,{W:320,H:180,sx:5,sy:5,m:20,u:0,v:0}),v0=20,g0=10,C=['#9aa3e0','#6a76d6','#c8203a','#2433a8','#1d2273'];
 return SVG(`0 0 ${R.W} ${R.H}`,'Trajectoires d’un projectile lancé à 20 m/s sous les angles 15°, 30°, 45°, 60° et 75°. La portée est maximale à 45°, et deux angles complémentaires, 30° et 60° ou 15° et 75°, donnent la même portée',
  R.g+[15,30,45,60,75].map((d,i)=>{const a=d*Math.PI/180,P=v0*v0*Math.sin(2*a)/g0,vx=v0*Math.cos(a);return cb_(R,x=>x<=P+1e-9?x*Math.tan(a)-g0*x*x/(2*vx*vx):NaN,C[i],d==45?2.8:1.8)+tx(R.X(d<45?P*.32:P*.42)+(d<45?6:-4),R.Y(P*.4*Math.tan(a)-g0*(P*.4)**2/(2*vx*vx))-4,d+'°',d<45?'start':'end',C[i],10.5)}).join('')
  +[10,20,30,40].map(x=>tx(R.X(x),R.Y(0)+13,x,'middle','var(--soft)',9,400)).join('')+tx(R.X(43.5),R.Y(0)-5,'x (m)','end','var(--soft)',9,400)+tx(R.X(40),R.Y(18),'portée maximale à 45°','end','#c8203a',11))})();

W.chutefl=el=>{const m=80,g0=10,K=[.25,30];let mode=0;
 el.innerHTML=`<div class="wg col"><div class="wctl">${btns(['b0','Sans parachute'],['b1','Parachute ouvert'],['b2','Ouverture à t = 12 s'])}</div>
 <svg class="wsvg wide" viewBox="0 0 330 210" role="img" aria-label="Vitesse d’un parachutiste de 80 kg en fonction du temps. Sans frottement, la vitesse augmenterait sans limite, en pointillé. Avec la résistance de l’air, elle tend vers une vitesse limite : environ 57 m/s sans parachute, environ 5 m/s parachute ouvert"></svg><p class="wnote"></p></div>`;
 const S=q(el,'svg'),bs=['b0','b1','b2'].map(c=>q(el,'.'+c)),R=rep(0,30,0,70,{W:330,H:210,sx:5,sy:10,m:26,u:0,v:0}),sim=(k0,k1,ts)=>{const P=[[0,0]];let v=0,t=0;const dt=.02;while(t<30){const k=t<ts?k0:k1;v+=(g0-k*v*v/m)*dt;t+=dt;P.push([t,v])}return P},
 draw=()=>{const P=mode==0?sim(K[0],K[0],99):mode==1?sim(K[1],K[1],99):sim(K[0],K[1],12),vl=Math.sqrt(m*g0/(mode==0?K[0]:K[1]));
  let g=R.g+[5,10,15,20,25,30].map(t=>tx(R.X(t),R.Y(0)+13,t,'middle','var(--soft)',9,400)).join('')+[10,20,30,40,50,60].map(v=>tx(R.X(0)-4,R.Y(v)+3,v,'end','var(--soft)',9,400)).join('')+tx(R.X(29.6),R.Y(0)-5,'t (s)','end','var(--soft)',9,400)+tx(R.X(0)+5,R.Y(67),'v (m/s)','start','var(--soft)',9,400);
  g+=cb_(R,t=>g0*t,'var(--soft)',1.4).replace('stroke-linecap','stroke-dasharray="5 4" stroke-linecap')+droiteR(R,0,vl,'#c8203a',1.2,'4 3')+tx(R.X(29.6),R.Y(vl)-5,'v limite ≈ '+nfr(vl,1)+' m/s','end','#c8203a',10.5);
  g+=`<path d="M${P.map(([t,v])=>R.X(t).toFixed(1)+' '+R.Y(v).toFixed(1)).join('L')}" fill="none" stroke="#2433a8" stroke-width="2.6" ${R.clip}/>`;
  S.innerHTML=g;bs.forEach((b,i)=>b.setAttribute('aria-pressed',i==mode));
  q(el,'.wnote').innerHTML=(mode==2?'Avant l’ouverture, la vitesse approche 57 m/s. Le parachute multiplie la force de frottement : elle dépasse le poids, la vitesse diminue jusqu’à environ 5 m/s. ':'')+`Frottement f = kv², ici k = ${nfr(mode==1?K[1]:K[0],2)} kg/m. À la vitesse limite, f = P : kv² = mg, donc v<sub>lim</sub> = √(mg/k). Le mouvement devient rectiligne uniforme.`};
 bs.forEach((b,i)=>b.onclick=()=>{mode=i;draw()});draw()};

ILL.pconique=SVG('0 0 300 220','Pendule conique : une bille, au bout d’un fil de longueur L, tourne sur un cercle horizontal de rayon r = L sin θ. Elle subit son poids, vertical, et la tension du fil. La résultante est horizontale, dirigée vers le centre du cercle : c’est la force centripète',
 `<ellipse cx="110" cy="160" rx="78" ry="20" fill="none" stroke="var(--soft)" stroke-width="1.6" stroke-dasharray="5 4"/>`+ln_(110,30,110,178,'var(--soft)',1.2,'4 3')+ln_(60,30,160,30,'var(--ink)',3)+ln_(110,30,188,160,'var(--ink)',1.8)+dot(110,160,'var(--soft)',3)
 +`<path d="M110 66A36 36 0 0 0 128.5 61" fill="none" stroke="#2d8a4e" stroke-width="2"/>`+tx(122,80,'θ','middle','#2d8a4e',13)+tx(144,90,'L','start','var(--ink)',13)+tx(148,174,'r','middle','var(--soft)',12)
 +`<circle cx="188" cy="160" r="9" fill="#ffd84a" stroke="#9a7400" stroke-width="1.5"/>`+fleche(188,160,188,214,'#2433a8',2.4)+tx(194,212,'P','start','#2433a8',13)+fleche(188,160,156,107,'#2d8a4e',2.4)+tx(150,104,'T','end','#2d8a4e',13)+fleche(188,160,156,160,'#c8203a',2.6)+tx(152,150,'F','end','#c8203a',13)
 +tx(296,40,'T sin θ = mω²r','end','var(--ink)',12)+tx(296,60,'T cos θ = mg','end','var(--ink)',12)+tx(296,86,'cos θ = g / (ω²L)','end','#c8203a',12));

ILL.virage=SVG('0 0 300 190','Coupe d’un virage relevé d’un angle α. La voiture subit son poids, vertical, et la réaction de la route, perpendiculaire à la chaussée. Sans frottement, leur somme est horizontale et dirigée vers le centre du virage : tan α = v²/(Rg)',
 `<path d="M20 160L280 70L280 172L20 172Z" style="fill:var(--field)" stroke="var(--line)" stroke-width="1.5"/>`+ln_(20,160,120,160,'var(--soft)',1,'4 3')+`<path d="M80 160A60 60 0 0 0 76.7 140.4" fill="none" stroke="var(--ink)"/>`+tx(70,152,'α','end','var(--ink)',12)
 +`<g transform="rotate(-19.1 160 104)"><rect x="132" y="88" width="56" height="20" rx="5" fill="#2433a8" fill-opacity=".8"/><circle cx="144" cy="110" r="6" fill="var(--ink)"/><circle cx="176" cy="110" r="6" fill="var(--ink)"/></g>`
 +fleche(160,104,160,160.7,'#2433a8',2.4)+tx(166,160,'P','start','#2433a8',13)+fleche(160,104,140.4,47.3,'#2d8a4e',2.4)+tx(134,46,'R','end','#2d8a4e',13)+fleche(160,104,140.4,104,'#c8203a',2.6)+tx(136,100,'F','end','#c8203a',13)+tx(24,30,'← vers le centre du virage','start','var(--soft)',10.5,400)
 +tx(292,186,'tan α = v² / (R g)','end','var(--ink)',12));

ILL.calotte=(()=>{const c=[150,200],R=130,th=Math.acos(2/3),M=[c[0]+R*Math.sin(th),c[1]-R*Math.cos(th)];let d='';for(let i=0;i<=30;i++){const dx=i*2.2,y=M[1]+Math.tan(th)*dx+.006*dx*dx;if(y>c[1])break;d+=(i?'L':'M')+(M[0]+dx).toFixed(1)+' '+y.toFixed(1)}
 return SVG('0 0 340 210','Un solide glisse sans frottement depuis le sommet d’une demi-sphère de rayon R. Il quitte la surface quand la réaction s’annule, pour cos θ = 2/3, soit θ ≈ 48°, puis suit une trajectoire parabolique',
  `<path d="M${c[0]-R} ${c[1]}A${R} ${R} 0 0 1 ${c[0]+R} ${c[1]}Z" style="fill:var(--field)" stroke="var(--line)" stroke-width="1.6"/>`+ln_(c[0],c[1],c[0],c[1]-R,'var(--soft)',1,'4 3')+ln_(c[0],c[1],M[0],M[1],'var(--soft)',1,'4 3')
  +`<path d="M${c[0]} ${c[1]-40}A40 40 0 0 1 ${(c[0]+40*Math.sin(th)).toFixed(1)} ${(c[1]-40*Math.cos(th)).toFixed(1)}" fill="none" stroke="#2d8a4e" stroke-width="2"/>`+tx(c[0]+12,c[1]-46,'θ','start','#2d8a4e',13)+tx(c[0]-8,c[1]-60,'R','end','var(--soft)',12)
  +`<path d="M${c[0]} ${c[1]-R}A${R} ${R} 0 0 1 ${M[0].toFixed(1)} ${M[1].toFixed(1)}" fill="none" stroke="#c8203a" stroke-width="3"/><path d="${d}" fill="none" stroke="#c8203a" stroke-width="2" stroke-dasharray="5 4"/>`
  +dot(c[0],c[1]-R,'var(--ink)',4)+tx(c[0],c[1]-R-8,'départ','middle','var(--ink)',11)+dot(M[0],M[1],'#c8203a',5.5)+tx(M[0]+8,M[1]-6,'cos θ = 2/3','start','#c8203a',11.5)+dot(c[0],c[1],'var(--ink)',3))})();

W.deflex=el=>{const iU=nid('U'),iv=nid('v'),em=1.758e11,l=.05,d=.02,D=.2,kx=1000,ky=1600,y0=86,xp=60;
 el.innerHTML=`<div class="wg col"><div class="wctl row2"><div><label for="${iU}">Tension entre les plaques U : <b class="vU"></b> V</label><input type="range" id="${iU}" min="-200" max="200" step="10" value="100"></div><div><label for="${iv}">Vitesse d’entrée v₀ : <b class="vv"></b> × 10⁷ m/s</label><input type="range" id="${iv}" min="1.5" max="3" step="0.1" value="2"></div></div>
 <svg class="wsvg wide" viewBox="0 0 330 172" role="img" aria-label="Un faisceau d’électrons entre horizontalement entre deux plaques chargées. Il y décrit un arc de parabole, puis une droite jusqu’à l’écran, où le spot est dévié d’une distance proportionnelle à la tension U"></svg><p class="wnote"></p></div>`;
 const U=q(el,'#'+iU),Vv=q(el,'#'+iv),S=q(el,'svg'),up=()=>{const u=+U.value,v0=+Vv.value*1e7,k=em*u/(2*d*v0*v0),ye=k*l*l,X=x=>xp+x*kx,Y=y=>y0-y*ky,hit=Math.abs(ye)>=d/2;
  let g=`<rect x="8" y="${y0-12}" width="34" height="24" rx="4" fill="var(--soft)" fill-opacity=".35" stroke="var(--soft)"/>`+tx(25,y0+28,'canon','middle','var(--soft)',9.5,400)
   +`<rect x="${X(0)}" y="${Y(d/2)-6}" width="${l*kx}" height="6" fill="${u>=0?'#c8203a':'#2433a8'}"/><rect x="${X(0)}" y="${Y(-d/2)}" width="${l*kx}" height="6" fill="${u>=0?'#2433a8':'#c8203a'}"/>`+tx(X(l/2),Y(d/2)-10,u>=0?'+':'−','middle',u>=0?'#c8203a':'#2433a8',14)+tx(X(l/2),Y(-d/2)+20,u>=0?'−':'+','middle',u>=0?'#2433a8':'#c8203a',14)
   +`<rect x="${X(l/2+D)}" y="14" width="6" height="146" rx="2" fill="#2d8a4e" fill-opacity=".35"/>`+tx(X(l/2+D)+3,170,'écran','middle','#2d8a4e',10,400)+ln_(42,y0,X(l/2+D),y0,'var(--rule)',1,'3 3');
  let pts=[[42,y0],[X(0),y0]],xs=hit?Math.sqrt(d/2/Math.abs(k)):l;for(let i=1;i<=30;i++){const x=xs*i/30;pts.push([X(x),Y(k*x*x)])}
  let Ys=null;if(!hit){Ys=em*u*l*D/(d*v0*v0);pts.push([X(l/2+D),Y(Ys)])}
  g+=`<path d="M${pts.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L')}" fill="none" stroke="#ff8a2c" stroke-width="2.2"/>`+(hit?dot(pts[pts.length-1][0],pts[pts.length-1][1],'#c8203a',4):dot(X(l/2+D)+3,Y(Ys),'#ffd84a',6));
  S.innerHTML=g;q(el,'.vU').textContent=sg(u);q(el,'.vv').textContent=nfr(+Vv.value,1);
  q(el,'.wnote').innerHTML=hit?'<b>Les électrons heurtent une plaque</b> : la déviation à la sortie dépasserait d/2. Diminue U ou augmente v₀.':`Entre les plaques : y = eUx²/(2mdv₀²), un arc de parabole. À la sortie, y = ${nfr(ye*1000,2)} mm.<br>Déviation du spot : Y = eUℓD/(mdv₀²) = <b>${nfr(Ys*100,2)} cm</b>, proportionnelle à U.`};
 [U,Vv].forEach(x=>x.addEventListener('input',up));up()};

ILL.oscillo=SVG('0 0 330 150','Tube d’un oscilloscope : un canon émet un faisceau d’électrons, accéléré par une tension ; deux paires de plaques le dévient verticalement et horizontalement ; il frappe l’écran fluorescent et y laisse un spot lumineux',
 `<path d="M10 58H90L150 40H286Q312 75 286 110H150L90 92H10Z" fill="none" stroke="var(--soft)" stroke-width="1.8"/><rect x="16" y="66" width="30" height="18" rx="3" fill="var(--soft)" fill-opacity=".4"/>`+tx(31,104,'canon','middle','var(--ink)',10)
 +`<rect x="62" y="65" width="4" height="20" fill="var(--ink)"/>`+tx(64,52,'anode','middle','var(--soft)',9.5,400)
 +`<rect x="112" y="58" width="34" height="4" fill="#c8203a"/><rect x="112" y="88" width="34" height="4" fill="#2433a8"/>`+tx(129,124,'plaques Y','middle','var(--ink)',10)
 +`<rect x="170" y="56" width="4" height="38" fill="#2d8a4e" fill-opacity=".8"/><rect x="200" y="56" width="4" height="38" fill="#2d8a4e" fill-opacity=".8"/>`+tx(187,124,'plaques X','middle','var(--ink)',10)
 +`<path d="M46 75H112Q132 75 146 69L295 47" fill="none" stroke="#ff8a2c" stroke-width="2"/>`+dot(295,47,'#ffd84a',5)+tx(300,136,'écran','end','#2d8a4e',10)+tx(160,146,'la déviation du spot est proportionnelle à la tension appliquée','middle','var(--soft)',9.5,400));

/* grav : gravitation universelle */
const GM=3.986e14,RT=6.37e6;

ILL.gravlaw=SVG('0 0 330 130','Deux corps ponctuels A et B, de masses m_A et m_B, séparés par la distance d, s’attirent avec des forces opposées de même valeur F = G m_A m_B / d²',
 `<circle cx="60" cy="60" r="22" fill="#2433a8" fill-opacity=".3" stroke="#2433a8" stroke-width="2"/><circle cx="270" cy="60" r="14" fill="#c8203a" fill-opacity=".3" stroke="#c8203a" stroke-width="2"/>`+tx(60,65,'A','middle','#2433a8',14)+tx(270,65,'B','middle','#c8203a',13)
 +fleche(84,60,134,60,'#c8203a',2.6)+fleche(254,60,204,60,'#2433a8',2.6)+tx(110,50,'F B/A','middle','#c8203a',11)+tx(228,50,'F A/B','middle','#2433a8',11)
 +ln_(60,96,270,96,'var(--soft)',1)+ln_(60,90,60,102,'var(--soft)',1)+ln_(270,90,270,102,'var(--soft)',1)+tx(165,92,'d','middle','var(--ink)',12)+tx(165,122,'F = G m_A m_B / d²   avec G = 6,67 × 10⁻¹¹ SI','middle','var(--ink)',12).replace('m_A','m<tspan dy="3" font-size="8">A</tspan><tspan dy="-3">').replace(' m_B',' m</tspan><tspan dy="3" font-size="8">B</tspan><tspan dy="-3">').replace(' / d²',' / d²</tspan>'));

ILL.champgrav=(()=>{const c=[150,110],R=40;let g=`<circle cx="${c[0]}" cy="${c[1]}" r="${R}" fill="#2433a8" fill-opacity=".25" stroke="#2433a8" stroke-width="2"/>`+tx(c[0],c[1]+5,'Terre','middle','#2433a8',12);
 const fa=(x1,y1,x2,y2,c)=>{const an=Math.atan2(y2-y1,x2-x1),h=Math.min(8,Math.hypot(x2-x1,y2-y1)*.5);return`<path d="M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="${c}" stroke-width="1.8"/><path d="M${x2.toFixed(1)} ${y2.toFixed(1)}L${(x2-h*Math.cos(an-.45)).toFixed(1)} ${(y2-h*Math.sin(an-.45)).toFixed(1)}L${(x2-h*Math.cos(an+.45)).toFixed(1)} ${(y2-h*Math.sin(an+.45)).toFixed(1)}Z" fill="${c}"/>`};
 [0,45,90,135,180,225,270,315].forEach(dg=>{const a=dg*Math.PI/180;[1.3,1.95,2.6].forEach(k=>{const r=k*R,L=44/(k*k);const P=[c[0]+r*Math.cos(a),c[1]-r*Math.sin(a)];if(P[1]<8||P[1]>212)return;g+=fa(P[0],P[1],P[0]-L*Math.cos(a),P[1]+L*Math.sin(a),'#c8203a')})});
 return SVG('0 0 300 220','Champ de gravitation créé par la Terre : en tout point, il est dirigé vers le centre de la Terre ; sa valeur diminue comme l’inverse du carré de la distance au centre',g+tx(296,212,'g = G M / r²','end','var(--ink)',12))})();

W.galt=el=>{const ih=nid('h'),R=rep(0,40,0,10.5,{W:330,H:200,sx:5,sy:2,m:26,u:0,v:0}),gh=h=>9.8*(6370/(6370+h*1000))**2;
 el.innerHTML=`<div class="wg col"><div class="wctl"><p class="wbig">g = g₀ R² / (R + h)²</p><label for="${ih}">Altitude h : <b class="vh"></b> km</label><input type="range" id="${ih}" min="0" max="40000" step="100" value="400"></div>
 <svg class="wsvg wide" viewBox="0 0 ${R.W} ${R.H}" role="img" aria-label="Intensité de la pesanteur g en fonction de l’altitude, de 0 à 40 000 km : elle vaut 9,8 au sol, 8,7 à l’altitude de la station spatiale, et seulement 0,22 à celle des satellites géostationnaires">${R.g}${cb_(R,x=>gh(x),'#2433a8',2.4)}${[5,10,15,20,25,30,35,40].map(x=>tx(R.X(x),R.Y(0)+13,x,'middle','var(--soft)',9,400)).join('')}${[2,4,6,8,10].map(y=>tx(R.X(0)-4,R.Y(y)+3,y,'end','var(--soft)',9,400)).join('')}${tx(R.X(39.8),R.Y(0)-5,'h (milliers de km)','end','var(--soft)',9,400)}${tx(R.X(0)+5,R.Y(10.2),'g (m/s²)','start','var(--soft)',9,400)}<g class="mk"></g></svg><p class="wnote"></p></div>`;
 const H=q(el,'input'),up=()=>{const h=+H.value,x=h/1000,v=gh(x);q(el,'.mk').innerHTML=ln_(R.X(x),R.Y(0),R.X(x),R.Y(v),'#c8203a',1.2,'3 3')+dot(R.X(x),R.Y(v),'#c8203a',5.5);q(el,'.vh').textContent=nfr(h);
  const lieu=h<50?'près du sol':Math.abs(h-400)<60?'station spatiale internationale':Math.abs(h-20200)<400?'satellites GPS':Math.abs(h-35800)<400?'satellites géostationnaires':'';
  q(el,'.wnote').innerHTML=`g ≈ <b>${nfr(v,v<1?3:2)} m/s²</b>${lieu?' ('+lieu+')':''}, soit ${nfr(v/9.8*100,1)} % de la valeur au sol.<br>À 400 km, g vaut encore 8,7 m/s² : les astronautes ne flottent pas parce que la pesanteur disparaît, mais parce qu’ils tombent avec leur station.`};
 H.addEventListener('input',up);up()};

W.canon=el=>{const iv=nid('v'),r0=RT+1e5,c=[165,100],k=40/RT;let stop=()=>{};
 el.innerHTML=`<div class="wg col"><div class="wctl row2"><div><label for="${iv}">Vitesse de lancement horizontale : <b class="vv"></b> km/s</label><input type="range" id="${iv}" min="2" max="12" step="0.1" value="9"></div><div>${btns(['go','Lancer'])}</div></div>
 <svg class="wsvg wide" viewBox="0 0 330 236" role="img" aria-label="Le canon de Newton : un projectile est lancé horizontalement depuis 100 km d’altitude. Lent, il retombe ; vers 7,9 km/s il tourne autour de la Terre sur un cercle ; plus vite, sur une ellipse ; au-delà de 11,1 km/s, il s’échappe"></svg><p class="wnote"></p></div>`;
 const V=q(el,'#'+iv),S=q(el,'svg'),path=v=>{let x=0,y=r0,vx=v,vy=0;const P=[[x,y]],dt=8;let ax,ay,r=r0,fin='';const acc=()=>{r=Math.hypot(x,y);const f=-GM/r**3;ax=f*x;ay=f*y};acc();
  for(let i=0;i<5400;i++){vx+=ax*dt/2;vy+=ay*dt/2;x+=vx*dt;y+=vy*dt;acc();vx+=ax*dt/2;vy+=ay*dt/2;if(i%3==0)P.push([x,y]);if(r<RT){fin='sol';P.push([x,y]);break}if(r>9*RT){fin='loin';break}if(i>40&&Math.hypot(x,y-r0)<v*dt*1.2&&x>-1e5&&x<v*dt){fin='tour';P.push([0,r0]);break}}return[P,fin]},
 draw=p=>{const v=+V.value*1000,[P,fin]=path(v),n=Math.max(2,Math.round(P.length*p)),T=P.slice(0,n);
  let g=`<circle cx="${c[0]}" cy="${c[1]}" r="40" fill="#2433a8" fill-opacity=".25" stroke="#2433a8" stroke-width="2"/>`+`<path d="M${c[0]-5} ${c[1]-40}L${c[0]} ${c[1]-47}L${c[0]+5} ${c[1]-40}Z" fill="var(--soft)"/>`
   +`<path d="M${T.map(([x,y])=>(c[0]+x*k).toFixed(1)+' '+(c[1]-y*k).toFixed(1)).join('L')}" fill="none" stroke="#c8203a" stroke-width="2.2"/>`;
  const L=T[T.length-1];g+=dot(c[0]+L[0]*k,c[1]-L[1]*k,'#ff8a2c',4.5);S.innerHTML=g;q(el,'.vv').textContent=nfr(v/1000,1);
  const vc=Math.sqrt(GM/r0),vl=Math.sqrt(2*GM/r0),nat=v<vc-60?'Il <b>retombe sur la Terre</b> : sa vitesse est insuffisante.':v<vc+60?'Orbite <b>circulaire</b> : la Terre se dérobe sous lui aussi vite qu’il tombe.':v<vl?'Orbite <b>elliptique</b> : il revient à son point de départ.':'Il <b>s’échappe</b> : sa vitesse dépasse la vitesse de libération.';
  q(el,'.wnote').innerHTML=nat+`<br>À 100 km d’altitude, vitesse circulaire ≈ ${nfr(vc/1000,2)} km/s et vitesse de libération ≈ ${nfr(vl/1000,2)} km/s.`};
 q(el,'.go').onclick=()=>{stop();stop=joue(el,2.5,draw)};V.addEventListener('input',()=>{stop();draw(1)});draw(1)};

W.kepler=el=>{const ir=nid('r');let a=0;
 el.innerHTML=`<div class="wg col"><div class="wctl"><label for="${ir}">Rayon de l’orbite : <b class="vr"></b> rayons terrestres</label><input type="range" id="${ir}" min="1.06" max="7" step="0.02" value="1.06"></div>
 <svg class="wsvg wide" viewBox="0 0 330 200" role="img" aria-label="À gauche, un satellite sur une orbite circulaire autour de la Terre ; plus l’orbite est grande, plus il est lent. À droite, le carré de la période en fonction du cube du rayon : les points sont alignés, c’est la troisième loi de Kepler"></svg><p class="wnote"></p></div>`;
 const Rr=q(el,'input'),S=q(el,'svg'),c=[90,100],k=12.5,G2=rep(0,330,0,660,{W:150,H:160,m:14,sx:50,sy:100,u:0,v:0}),T2=n=>(2*Math.PI*Math.sqrt((n*RT)**3/GM)/3600)**2,draw=()=>{const n=+Rr.value,r=n*RT,v=Math.sqrt(GM/r),T=2*Math.PI*r/v,rp=n*k;
  let g=`<circle cx="${c[0]}" cy="${c[1]}" r="${k}" fill="#2433a8" fill-opacity=".4" stroke="#2433a8" stroke-width="1.6"/><circle cx="${c[0]}" cy="${c[1]}" r="${rp.toFixed(1)}" fill="none" stroke="var(--soft)" stroke-width="1.2" stroke-dasharray="4 3"/>`+dot(c[0]+rp*Math.cos(a),c[1]-rp*Math.sin(a),'#c8203a',5);
  const pts=[[1.06,'ISS'],[4.17,'GPS'],[6.62,'géo.']];
  g+=pan(G2,176,8,droiteR(G2,T2(1),0,'#2433a8',1.6)+pts.map(([m,l])=>dot(G2.X(m**3),G2.Y(T2(m)),'var(--soft)',3.5)+tx(G2.X(m**3)-5,G2.Y(T2(m))-6,l,'end','var(--soft)',9,400)).join('')+dot(G2.X(n**3),G2.Y(T2(n)),'#c8203a',5)+tx(G2.X(325),G2.Y(0)-5,'r³','end','var(--soft)',10,400)+tx(G2.X(0)+5,G2.Y(630),'T²','start','var(--soft)',10,400));
  S.innerHTML=g;q(el,'.vr').textContent=nfr(n,2);
  q(el,'.wnote').innerHTML=`Altitude ≈ ${nfr((r-RT)/1000,0)} km. v = √(GM/r) ≈ <b>${nfr(v/1000,2)} km/s</b> ; période T = 2πr/v ≈ <b>${T<36000?nfr(T/60,0)+' min':nfr(T/3600,1)+' h'}</b>.<br>T²/r³ = 4π²/(GM) ≈ 9,9 × 10⁻¹⁴ s²/m³ pour tous les satellites de la Terre : les points sont alignés, c’est la troisième loi de Kepler.`+(Math.abs(n-6.62)<.03?' <b>Orbite géostationnaire.</b>':'')};
 Rr.addEventListener('input',draw);draw();anime(el,dt=>{const n=+Rr.value;a+=dt*1.6/Math.pow(n/1.06,1.5);draw()})};

ILL.geostat=SVG('0 0 320 200','Le satellite géostationnaire tourne dans le plan de l’équateur, dans le même sens que la Terre et avec la même période, 23 h 56 min. Il reste donc à la verticale d’un même point, à 35 800 km d’altitude',
 `<circle cx="150" cy="100" r="86" fill="none" stroke="var(--soft)" stroke-width="1.6" stroke-dasharray="5 4"/><circle cx="150" cy="100" r="18" fill="#2433a8" fill-opacity=".35" stroke="#2433a8" stroke-width="2"/>`+ln_(150,100,150,14,'var(--soft)',1,'3 3')
 +`<rect x="143" y="8" width="14" height="10" rx="2" fill="#c8203a"/>`+ln_(132,13,143,13,'#c8203a',2)+ln_(157,13,168,13,'#c8203a',2)+dot(150,82,'#ffd84a',4)+tx(158,52,'35 800 km','start','var(--ink)',11)
 +`<path d="M238 100A88 88 0 0 1 220 152" fill="none" stroke="var(--ink)" stroke-width="1.4"/>`+fleche(226,146,220,153,'var(--ink)',1.4)+`<path d="M172 100A22 22 0 0 1 166 114" fill="none" stroke="#2433a8" stroke-width="1.4"/>`
 +tx(316,40,'plan de l’équateur','end','var(--soft)',10.5,400)+tx(316,180,'T = 23 h 56 min,','end','var(--ink)',11.5)+tx(316,196,'même sens que la Terre','end','var(--ink)',11.5));

ILL.emsat=(()=>{const R=rep(0,7,-1.15,.65,{W:310,H:200,sx:1,sy:.25,m:24,u:0,v:0});
 return SVG(`0 0 ${R.W} ${R.H}`,'Énergies d’un satellite en orbite circulaire en fonction du rayon r, en rayons terrestres : l’énergie potentielle est négative et vaut −GMm/r ; l’énergie cinétique vaut GMm/2r ; l’énergie mécanique vaut −GMm/2r, négative : le satellite est lié à la Terre',
  R.g+cb_(R,r=>r>=1?-1/r:NaN,'#2433a8',2.4)+cb_(R,r=>r>=1?.5/r:NaN,'#c8203a',2.4)+cb_(R,r=>r>=1?-.5/r:NaN,'#2d8a4e',2.6)+ln_(R.X(1),R.Y(-1.1),R.X(1),R.Y(.6),'var(--soft)',1,'4 3')+tx(R.X(1)+4,R.Y(.58),'r = R','start','var(--soft)',10,400)
  +tx(R.X(2.2),R.Y(.5/2.2)-6,'Ec = GMm/2r','start','#c8203a',11)+tx(R.X(1.5),R.Y(-1/1.5)+16,'Ep = −GMm/r','start','#2433a8',11)+tx(R.X(2),R.Y(-.25)+13,'Em = −GMm/2r','start','#2d8a4e',11)+tx(R.X(6.9),R.Y(0)-5,'r','end','var(--soft)',11,400)+tx(R.X(0)+5,R.Y(0)-5,'0','start','var(--soft)',10,400))})();
/* fin P4b */
/* lot P4c */
/* magn : champs magnétiques */
const mu0=4*Math.PI*1e-7;
const dipf=Q=>(x,y)=>{let bx=0,by=0;Q.forEach(([qx,qy,s])=>{const dx=x-qx,dy=y-qy,r3=Math.pow(dx*dx+dy*dy,1.5)+1e-9;bx+=s*dx/r3;by+=s*dy/r3});return[bx,by]};
const flig=(f,x,y,box,Q,st=2,n=900,am=55)=>{let d='M'+x.toFixed(1)+' '+y.toFixed(1),mid=null,fin=false;for(let i=0;i<n;i++){const[bx,by]=f(x,y),b=Math.hypot(bx,by);if(!b)break;x+=st*bx/b;y+=st*by/b;d+='L'+x.toFixed(1)+' '+y.toFixed(1);if(i==am)mid=[x,y,bx/b,by/b];if(x<box[0]||x>box[2]||y<box[1]||y>box[3])break;if(Q.some(([qx,qy,s])=>s<0&&Math.hypot(x-qx,y-qy)<5)){fin=true;break}}return{d,mid,fin}};
const pointe=(m,c,h=7)=>m?`<path d="M${(m[0]+h*m[2]).toFixed(1)} ${(m[1]+h*m[3]).toFixed(1)}L${(m[0]-h*.6*m[2]+h*.55*m[3]).toFixed(1)} ${(m[1]-h*.6*m[3]-h*.55*m[2]).toFixed(1)}L${(m[0]-h*.6*m[2]-h*.55*m[3]).toFixed(1)} ${(m[1]-h*.6*m[3]+h*.55*m[2]).toFixed(1)}Z" fill="${c}"/>`:'';
const barreau=(cx,cy,w=100,h=22)=>`<rect x="${cx-w/2}" y="${cy-h/2}" width="${w/2}" height="${h}" fill="#2433a8"/><rect x="${cx}" y="${cy-h/2}" width="${w/2}" height="${h}" fill="#c8203a"/>`+tx(cx-w/4,cy+5,'S','middle','#fff',13)+tx(cx+w/4,cy+5,'N','middle','#fff',13);
const lignesBar=(cx,cy,box,col='#8a93d8')=>{const Q=[[cx+42,cy,1],[cx-42,cy,-1]],f=dipf(Q),Qr=[[cx+42,cy,-1],[cx-42,cy,1]],fr=dipf(Qr),tr=d=>`<path d="${d}" fill="none" stroke="${col}" stroke-width="1.3"/>`;let g='';
 [-150,-125,-100,-75,-50,-25,0,25,50,75,100,125,150].forEach(dg=>{const a=dg*Math.PI/180,L=flig(f,cx+42+6*Math.cos(a),cy-6*Math.sin(a),box,Q,2,900,dg?40:20);g+=tr(L.d)+pointe(L.mid,col);
  if(!L.fin){const M=flig(fr,cx-42-6*Math.cos(a),cy-6*Math.sin(a),box,Qr,2,900,dg?40:20);g+=tr(M.d)+(M.mid?pointe([M.mid[0],M.mid[1],-M.mid[2],-M.mid[3]],col):'')}});return g};

ILL.spectre=SVG('0 0 330 224','Spectre magnétique d’un aimant droit : les lignes de champ sortent par le pôle nord, contournent l’aimant et rentrent par le pôle sud. Elles sont serrées près des pôles, où le champ est intense',
 lignesBar(165,102,[0,0,330,204])+barreau(165,102)+tx(165,219,'à l’extérieur, les lignes vont du nord vers le sud','middle','var(--soft)',10,400));

W.aiguille=el=>{const cx=165,cy=110,Q=[[cx+42,cy,1],[cx-42,cy,-1]],f=dipf(Q);let P=[250,60];
 el.innerHTML=`<div class="wg col"><svg class="wsvg wide" viewBox="0 0 330 220" tabindex="0" style="touch-action:none;cursor:grab" role="img" aria-label="Un aimant droit et une boussole que l’on déplace avec le doigt, la souris ou les flèches du clavier : l’aiguille s’oriente toujours selon la ligne de champ, son pôle nord, en rouge, dans le sens du champ"><g class="fd">${lignesBar(cx,cy,[0,0,330,220],'var(--rule)')}${barreau(cx,cy)}</g><g class="bs"></g></svg><p class="wnote"></p></div>`;
 const S=q(el,'svg'),up=()=>{const[bx,by]=f(P[0],P[1]),b=Math.hypot(bx,by),ux=bx/b,uy=by/b,r=14;
  q(el,'.bs').innerHTML=`<circle cx="${P[0]}" cy="${P[1]}" r="${r+3}" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.6"/><path d="M${P[0]+r*ux} ${P[1]+r*uy}L${P[0]-4*uy} ${P[1]+4*ux}L${P[0]+4*uy} ${P[1]-4*ux}Z" fill="#c8203a"/><path d="M${P[0]-r*ux} ${P[1]-r*uy}L${P[0]-4*uy} ${P[1]+4*ux}L${P[0]+4*uy} ${P[1]-4*ux}Z" fill="#2433a8"/>`+dot(P[0],P[1],'var(--ink)',2);
  const rel=b/((f(cx+42+40,cy))[0]);q(el,'.wnote').innerHTML=`Le pôle nord de l’aiguille, en rouge, indique le sens du champ [[B]]. Valeur du champ, comparée à celle à 4 cm du pôle nord : × ${nfr(Math.max(rel,.01),2)}. Déplace la boussole : près des pôles, le champ est bien plus intense.`.replace('[[B]]','<span class="v">B</span>')};
 const pos=e=>{const m=S.getScreenCTM();if(!m)return;const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse());P=[Math.max(18,Math.min(312,p.x)),Math.max(18,Math.min(202,p.y))];if(Math.abs(P[1]-cy)<28&&Math.abs(P[0]-cx)<70)P[1]=cy+(P[1]<cy?-28:28);up()};let drag=false;
 S.addEventListener('pointerdown',e=>{drag=true;S.setPointerCapture(e.pointerId);pos(e)});S.addEventListener('pointermove',e=>{if(drag)pos(e)});S.addEventListener('pointerup',()=>drag=false);
 S.addEventListener('keydown',e=>{const k={ArrowLeft:[-8,0],ArrowRight:[8,0],ArrowUp:[0,-8],ArrowDown:[0,8]}[e.key];if(!k)return;e.preventDefault();P=[Math.max(18,Math.min(312,P[0]+k[0])),Math.max(18,Math.min(202,P[1]+k[1]))];if(Math.abs(P[1]-cy)<28&&Math.abs(P[0]-cx)<70)P[1]=cy+(P[1]<cy?-28:28);up()});up()};

ILL.filB=SVG('0 0 330 200','À gauche, un fil vertical parcouru par un courant I vers le haut : les lignes de champ sont des cercles horizontaux centrés sur le fil. À droite, vu de dessus avec le courant sortant, noté par un point cerclé : les lignes tournent dans le sens inverse des aiguilles d’une montre, et le champ diminue quand on s’éloigne du fil',
 [26,46,66].map((r,i)=>`<ellipse cx="80" cy="110" rx="${r}" ry="${r*.32}" fill="none" stroke="#8a93d8" stroke-width="1.4"/>`+pointe([80,110+r*.32,1,0],'#2433a8',6)).join('')+ln_(80,186,80,20,'#c8203a',3)+fleche(80,60,80,24,'#c8203a',3)+tx(88,34,'I','start','#c8203a',14)
 +[22,44,66].map(r=>`<circle cx="250" cy="100" r="${r}" fill="none" stroke="#8a93d8" stroke-width="1.4"/>`+pointe([250+r,100,0,-1],'#2433a8',6)+pointe([250-r,100,0,1],'#2433a8',6)).join('')
 +`<circle cx="250" cy="100" r="8" fill="var(--paper)" stroke="#c8203a" stroke-width="2"/>`+dot(250,100,'#c8203a',2.4)+fleche(250+44,100,250+44,100-26,'#2d8a4e',2.4)+tx(300,80,'B','start','#2d8a4e',13)
 +tx(250,186,'B = 2 × 10⁻⁷ I / d','middle','var(--ink)',12)+tx(80,200,'vue en perspective','middle','var(--soft)',10,400)+tx(250,200,'vue de dessus, I sortant','middle','var(--soft)',10,400));

ILL.faces=(()=>{const sp=(cx,sens,lab,col)=>{let g=`<circle cx="${cx}" cy="86" r="48" fill="none" stroke="var(--ink)" stroke-width="3"/>`;[0,90,180,270].forEach(dg=>{const a=dg*Math.PI/180,x=cx+48*Math.cos(a),y=86-48*Math.sin(a),t=sens>0?[-Math.sin(a),-Math.cos(a)]:[Math.sin(a),Math.cos(a)];g+=pointe([x,y,t[0],t[1]],'#c8203a',11)});
  return g+tx(cx,96,lab[0],'middle',col,30)+tx(cx,160,lab[1],'middle',col,12)+tx(cx,176,sens>0?'courant : sens inverse des aiguilles':'courant : sens des aiguilles','middle','var(--soft)',10,400)};
 return SVG('0 0 330 186','Les deux faces d’une spire parcourue par un courant. Vue de la face nord, le courant tourne dans le sens inverse des aiguilles d’une montre, et le champ sort vers l’observateur. Vue de la face sud, il tourne dans le sens des aiguilles, et le champ rentre',
  sp(85,1,['N','face nord : B sort'],'#c8203a')+sp(245,-1,['S','face sud : B rentre'],'#2433a8'))})();

W.solen=el=>{const iI=nid('I'),iN=nid('N'),iL=nid('L');let sens=1;
 el.innerHTML=`<div class="wg col"><div class="wctl row2"><div><label for="${iI}">Intensité I : <b class="vI"></b> A</label><input type="range" id="${iI}" min="0" max="5" step="0.1" value="2"><label for="${iN}">Nombre de spires N : <b class="vN"></b></label><input type="range" id="${iN}" min="100" max="1000" step="50" value="500"></div><div><label for="${iL}">Longueur L : <b class="vL"></b> cm</label><input type="range" id="${iL}" min="20" max="100" step="5" value="50">${btns(['inv','Inverser le courant'])}</div></div>
 <svg class="wsvg wide" viewBox="0 0 330 190" role="img" aria-label="Un solénoïde parcouru par un courant : à l’intérieur, les lignes de champ sont parallèles à l’axe, le champ est uniforme. Le champ sort par la face nord et rentre par la face sud ; inverser le courant inverse le champ et échange les faces"></svg><p class="wnote"></p></div>`;
 const I=q(el,'#'+iI),N=q(el,'#'+iN),L=q(el,'#'+iL),S=q(el,'svg'),up=()=>{const i=+I.value,n=+N.value,l=+L.value/100,B=mu0*n*i/l,x0=70,x1=260,ns=Math.round(8+n/60);
  let g='';for(let k=0;k<ns;k++){const x=x0+(x1-x0)*k/(ns-1);g+=`<ellipse cx="${x.toFixed(1)}" cy="85" rx="7" ry="38" fill="none" stroke="#c29200" stroke-width="2"/>`}
  if(i>0){const w=Math.min(2.6,.8+i*.4);[-22,-8,8,22].forEach(y=>{g+=ln_(x0-30,85+y,x1+30,85+y,'#2433a8',w)+pointe([sens>0?x1+30:x0-30,85+y,sens,0],'#2433a8',7)+pointe([(x0+x1)/2,85+y,sens,0],'#2433a8',7)});
   [-1,1].forEach(s=>{g+=`<path d="M${sens>0?x1+30:x0-30} ${85+s*30}C${sens>0?330:0} ${85+s*90} ${sens>0?0:330} ${85+s*90} ${sens>0?x0-30:x1+30} ${85+s*30}" fill="none" stroke="#8a93d8" stroke-width="1.2" stroke-dasharray="4 3"/>`});
   g+=tx(sens>0?x1+44:x0-44,40,'N','middle','#c8203a',18)+tx(sens>0?x0-44:x1+44,40,'S','middle','#2433a8',18);
   const xm=x0+(x1-x0)/(ns-1)*Math.floor(ns/2);g+=pointe([xm+7,85,0,sens>0?1:-1],'#c8203a',8)+tx(xm+12,62,'I','start','#c8203a',12)}
  S.innerHTML=g+tx(165,184,'I '+(sens>0?'descend devant, monte derrière':'monte devant, descend derrière'),'middle','var(--soft)',10,400);
  q(el,'.vI').textContent=nfr(i,1);q(el,'.vN').textContent=n;q(el,'.vL').textContent=Math.round(l*100);
  q(el,'.wnote').innerHTML=`n = N/L = ${nfr(n/l,0)} spires par mètre. À l’intérieur, B = μ₀NI/L = <b>${sci(B).replace(' × ',' × ')} T</b>, soit ${nfr(B*1000,2)} mT. Doubler I ou N double B ; doubler L le divise par 2.`};
 [I,N,L].forEach(x=>x.addEventListener('input',up));q(el,'.inv').onclick=()=>{sens=-sens;up()};up()};

W.compo2=el=>{const iI=nid('I'),BH=2e-5,n=500;
 el.innerHTML=`<div class="wg"><div class="wctl"><p class="wbig">Boussole au centre d’un solénoïde</p><label for="${iI}">Intensité I : <b class="vI"></b> mA</label><input type="range" id="${iI}" min="0" max="60" step="1" value="30"><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 300 240" role="img" aria-label="Vue de dessus : le solénoïde a son axe est-ouest, perpendiculaire au méridien magnétique. La boussole s’oriente selon la somme du champ terrestre horizontal, vers le nord, et du champ du solénoïde, vers l’est : elle tourne d’un angle α tel que tan α = B_S / B_H"></svg></div>`;
 const I=q(el,'input'),S=q(el,'svg'),up=()=>{const i=+I.value/1000,Bs=mu0*n*i,a=Math.atan2(Bs,BH),c=[70,170],k=95/2e-5,r=15,xs=c[0]+Bs*k,yh=c[1]-BH*k;
  let g=`<rect x="14" y="146" width="276" height="48" rx="6" fill="#c29200" fill-opacity=".1" stroke="#c29200" stroke-dasharray="3 3"/>`+tx(286,212,'solénoïde, axe ouest-est','end','#9a7400',10,400)
   +fleche(20,58,20,22,'var(--ink)',1.4)+tx(20,16,'N','middle','var(--ink)',12)+fleche(254,226,286,226,'var(--ink)',1.4)+tx(246,230,'E','end','var(--ink)',12);
  g+=fleche(c[0],c[1],c[0],yh,'#2433a8',2.6)+tx(c[0]-7,yh+12,'B_H','end','#2433a8',13);
  if(Bs>1e-7)g+=fleche(c[0],c[1],xs,c[1],'#c8203a',2.6)+tx(xs-4,c[1]+18,'B_S','end','#c8203a',13)+ln_(xs,c[1],xs,yh,'var(--soft)',1,'3 3')+ln_(c[0],yh,xs,yh,'var(--soft)',1,'3 3')+fleche(c[0],c[1],xs,yh,'#2d8a4e',2.8)+tx((c[0]+xs)/2+8,(c[1]+yh)/2-4,'B','start','#2d8a4e',13)
   +`<path d="M${c[0]} ${c[1]-r-14}A${r+14} ${r+14} 0 0 1 ${(c[0]+(r+14)*Math.sin(a)).toFixed(1)} ${(c[1]-(r+14)*Math.cos(a)).toFixed(1)}" fill="none" stroke="#2d8a4e" stroke-width="1.6"/>`+tx(c[0]+(r+24)*Math.sin(a/2),c[1]-(r+24)*Math.cos(a/2)+4,'α','middle','#2d8a4e',13);
  g+=`<circle cx="${c[0]}" cy="${c[1]}" r="${r+3}" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.2"/><path d="M${c[0]+r*Math.sin(a)} ${c[1]-r*Math.cos(a)}L${c[0]-3.5*Math.cos(a)} ${c[1]-3.5*Math.sin(a)}L${c[0]+3.5*Math.cos(a)} ${c[1]+3.5*Math.sin(a)}Z" fill="#c8203a"/><path d="M${c[0]-r*Math.sin(a)} ${c[1]+r*Math.cos(a)}L${c[0]-3.5*Math.cos(a)} ${c[1]-3.5*Math.sin(a)}L${c[0]+3.5*Math.cos(a)} ${c[1]+3.5*Math.sin(a)}Z" fill="#2433a8"/>`;
  S.innerHTML=g.replace(/B_H/g,'B<tspan dy="3" font-size="9">H</tspan>').replace(/B_S/g,'B<tspan dy="3" font-size="9">S</tspan>');q(el,'.vI').textContent=Math.round(i*1000);
  q(el,'.wnote').innerHTML=`n = 500 spires/m. B<sub>S</sub> = μ₀nI ≈ ${nfr(Bs*1e5,2)} × 10⁻⁵ T et B<sub>H</sub> = 2 × 10⁻⁵ T.<br>L’aiguille s’oriente selon <span class="v">B</span> = <span class="v">B</span><sub>H</sub> + <span class="v">B</span><sub>S</sub> : tan α = B<sub>S</sub>/B<sub>H</sub> = ${nfr(Bs/BH,2)}, soit <b>α ≈ ${nfr(a*180/Math.PI,1)}°</b>.`};
 I.addEventListener('input',up);up()};

ILL.terreB=(()=>{const c=[92,112],R=54,t=11*Math.PI/180,ax=[Math.sin(t),-Math.cos(t)],pp=[Math.cos(t),Math.sin(t)],sb=h=>`<tspan dy="3" font-size="8">${h}</tspan><tspan dy="-3"> </tspan>`;let g='';
 [1.45,2.1,3.1].forEach(L=>[-1,1].forEach(sd=>{const t0=Math.asin(Math.sqrt(1/L));let d='';for(let i=0;i<=60;i++){const th=t0+(Math.PI-2*t0)*i/60,r=L*R*Math.pow(Math.sin(th),2),x=c[0]+r*(-Math.cos(th)*ax[0]+sd*Math.sin(th)*pp[0]),y=c[1]+r*(-Math.cos(th)*ax[1]+sd*Math.sin(th)*pp[1]);d+=(i?'L':'M')+x.toFixed(1)+' '+y.toFixed(1)}
  g+=`<path d="${d}" fill="none" stroke="#8a93d8" stroke-width="1.3"/>`+pointe([c[0]+sd*L*R*pp[0],c[1]+sd*L*R*pp[1],ax[0],ax[1]],'#8a93d8',7)}));
 g=`<clipPath id="clT"><rect x="0" y="0" width="186" height="224"/></clipPath><g clip-path="url(#clT)">${g}</g>`;
 g+=`<circle cx="${c[0]}" cy="${c[1]}" r="${R}" fill="#2d8a4e" fill-opacity=".16" stroke="#2d8a4e" stroke-width="2"/>`+ln_(c[0],c[1]-R-14,c[0],c[1]+R+14,'var(--ink)',1,'5 3')+tx(c[0],c[1]-R-18,'N géographique','middle','var(--ink)',10)+tx(c[0],c[1]+R+26,'S géographique','middle','var(--ink)',10);
 const m=[c[0],c[1]],h=24;g+=`<g transform="rotate(${(t*180/Math.PI).toFixed(1)} ${m[0]} ${m[1]})"><rect x="${m[0]-6}" y="${m[1]-h}" width="12" height="${h}" fill="#2433a8"/><rect x="${m[0]-6}" y="${m[1]}" width="12" height="${h}" fill="#c8203a"/></g>`+tx(m[0]+14,m[1]-10,'S','start','#2433a8',11)+tx(m[0]+14,m[1]+18,'N','start','#c8203a',11);
 const O=[214,70],L=118,I=60*Math.PI/180,xh=O[0]+L*Math.cos(I),yv=O[1]+L*Math.sin(I);
 g+=ln_(196,O[1],330,O[1],'var(--ink)',1.2,'5 3')+tx(326,O[1]-8,'nord →','end','var(--ink)',10.5)+tx(326,O[1]+14,'horizontale','end','var(--soft)',10,400)+tx(200,O[1]-30,'en un lieu','start','var(--soft)',10,400)
  +ln_(xh,O[1],xh,yv,'var(--soft)',1,'3 3')+ln_(O[0],yv,xh,yv,'var(--soft)',1,'3 3')
  +fleche(O[0],O[1],xh,O[1],'#2433a8',2.4)+fleche(O[0],O[1],O[0],yv,'#2433a8',2.4)+fleche(O[0],O[1],xh,yv,'#c8203a',2.8)
  +`<path d="M${O[0]+34} ${O[1]}A34 34 0 0 1 ${(O[0]+34*Math.cos(I)).toFixed(1)} ${(O[1]+34*Math.sin(I)).toFixed(1)}" fill="none" stroke="var(--ink)" stroke-width="1.2"/>`+tx(O[0]+40,O[1]+26,'I','start','var(--ink)',12)
  +tx(O[0]+L*Math.cos(I)/2,O[1]-8,'B'+sb('H'),'middle','#2433a8',12)+tx(O[0]-6,(O[1]+yv)/2,'B'+sb('V'),'end','#2433a8',12)+tx(xh+6,yv+4,'B','start','#c8203a',13)
  +tx(326,200,'B'+sb('H')+'= B cos I','end','var(--ink)',11)+tx(326,216,'B'+sb('V')+'= B sin I','end','var(--ink)',11);
 return SVG('0 0 330 226','À gauche, la Terre se comporte comme un gros aimant, légèrement incliné, dont le pôle sud magnétique est proche du pôle nord géographique ; les lignes de champ sortent dans l’hémisphère sud et rentrent dans l’hémisphère nord. À droite, en un lieu de l’hémisphère nord, le champ plonge vers le sol avec l’inclinaison I : sa composante horizontale B_H est dirigée vers le nord, sa composante verticale B_V vers le bas',g)})();

/* part : particule chargée dans un champ magnétique */
const QE=1.6e-19,ME=9.1e-31,UMA=1.66e-27;
const pointsB=(x0,y0,x1,y1,s=26,cl='var(--soft)')=>{let g='';for(let x=x0;x<=x1;x+=s)for(let y=y0;y<=y1;y+=s)g+=`<circle cx="${x}" cy="${y}" r="3.6" fill="none" stroke="${cl}" stroke-width="1.1"/><circle cx="${x}" cy="${y}" r="1.1" fill="${cl}"/>`;return g};
const croixB=(x0,y0,x1,y1,s=26,cl='var(--soft)')=>{let g='';for(let x=x0;x<=x1;x+=s)for(let y=y0;y<=y1;y+=s)g+=`<path d="M${x-3.5} ${y-3.5}l7 7m0 -7l-7 7" stroke="${cl}" stroke-width="1.2"/>`;return g};

ILL.lorentz=SVG('0 0 330 190','Force de Lorentz dans un champ magnétique entrant, noté par des croix. À gauche, un proton qui va vers la droite subit une force vers le haut. À droite, un électron qui va vers la droite subit une force vers le bas. La force est perpendiculaire à la vitesse et au champ',
 croixB(20,30,150,150)+croixB(190,30,320,150)+`<circle cx="85" cy="100" r="9" fill="#c8203a"/>`+tx(85,104,'+','middle','#fff',13)+fleche(97,100,145,100,'#2433a8',2.6)+tx(140,92,'v','end','#2433a8',13)+fleche(85,88,85,40,'#2d8a4e',2.8)+tx(92,46,'F','start','#2d8a4e',13)
 +`<circle cx="255" cy="80" r="9" fill="#2433a8"/>`+tx(255,84,'−','middle','#fff',13)+fleche(267,80,315,80,'#2433a8',2.6)+tx(310,72,'v','end','#2433a8',13)+fleche(255,92,255,140,'#2d8a4e',2.8)+tx(262,138,'F','start','#2d8a4e',13)
 +tx(85,176,'proton : q > 0','middle','#c8203a',11.5)+tx(255,176,'électron : q < 0','middle','#2433a8',11.5)+tx(165,16,'B entrant ⊗ ; F = q v ∧ B','middle','var(--ink)',11.5));

ILL.rotq=SVG('0 0 330 190','Dans un même champ magnétique entrant, un proton et un électron décrivent des cercles en sens inverses : le proton dans le sens inverse des aiguilles d’une montre, l’électron dans le sens des aiguilles. La force de Lorentz, dirigée vers le centre, joue le rôle de force centripète',
 croixB(14,30,316,160)+`<circle cx="92" cy="92" r="56" fill="none" stroke="#c8203a" stroke-width="2.4"/>`+pointe([92,148,1,0],'#c8203a',9)+pointe([92,36,-1,0],'#c8203a',9)+`<circle cx="92" cy="148" r="7" fill="#c8203a"/>`+fleche(92,141,92,110,'#2d8a4e',2.2)+tx(98,118,'F','start','#2d8a4e',12)
 +`<circle cx="240" cy="92" r="56" fill="none" stroke="#2433a8" stroke-width="2.4"/>`+pointe([240,148,-1,0],'#2433a8',9)+pointe([240,36,1,0],'#2433a8',9)+`<circle cx="240" cy="148" r="7" fill="#2433a8"/>`+fleche(240,141,240,110,'#2d8a4e',2.2)+tx(246,118,'F','start','#2d8a4e',12)
 +tx(92,182,'proton','middle','#c8203a',11.5)+tx(240,182,'électron','middle','#2433a8',11.5)+tx(165,14,'R = mv / |q|B','middle','var(--ink)',11.5));

W.helmholtz=el=>{const iU=nid('U'),iB=nid('B'),c=[150,108],Rb=82,k=800;
 el.innerHTML=`<div class="wg col"><div class="wctl row2"><div><label for="${iU}">Tension d’accélération U : <b class="vU"></b> V</label><input type="range" id="${iU}" min="100" max="300" step="10" value="200"></div><div><label for="${iB}">Champ B : <b class="vB"></b> mT</label><input type="range" id="${iB}" min="0.6" max="2" step="0.05" value="1"></div></div>
 <svg class="wsvg wide" viewBox="0 0 330 216" role="img" aria-label="Ampoule entre deux bobines de Helmholtz : le faisceau d’électrons, émis vers la droite, est courbé par le champ magnétique uniforme et décrit un cercle. Le rayon augmente avec la tension d’accélération et diminue quand le champ augmente"></svg><p class="wnote"></p></div>`;
 const U=q(el,'#'+iU),B=q(el,'#'+iB),S=q(el,'svg'),up=()=>{const u=+U.value,b=+B.value*1e-3,v=Math.sqrt(2*QE*u/ME),R=ME*v/(QE*b),T=2*Math.PI*ME/(QE*b),rp=R*k,st=[c[0]-30,c[1]-62];
  let g=`<circle cx="${c[0]}" cy="${c[1]}" r="${Rb}" fill="var(--field)" stroke="var(--line)" stroke-width="2"/>`+croixB(c[0]-70,c[1]-70,c[0]+70,c[1]+70,28,'var(--rule)')+`<rect x="${st[0]-26}" y="${st[1]-6}" width="22" height="12" rx="2" fill="var(--soft)"/>`;
  let d=`M${st[0]-4} ${st[1]}`,hit=false;for(let i=1;i<=240;i++){const ph=i/240*2*Math.PI,x=st[0]+rp*Math.sin(ph),y=st[1]+rp*(1-Math.cos(ph));if(Math.hypot(x-c[0],y-c[1])>Rb-3){hit=true;d+='L'+x.toFixed(1)+' '+y.toFixed(1);break}d+='L'+x.toFixed(1)+' '+y.toFixed(1)}
  g+=`<path d="${d}" fill="none" stroke="#2fb7ff" stroke-width="3" stroke-opacity=".85"/>`+ln_(st[0],st[1],st[0],st[1]+rp,'var(--soft)',1,'3 3')+tx(st[0]+5,st[1]+rp/2,'R','start','var(--ink)',12)+dot(st[0],st[1]+rp,'var(--ink)',2.5)+tx(c[0]+Rb+6,30,'B entrant','start','var(--soft)',10,400);
  S.innerHTML=g;q(el,'.vU').textContent=u;q(el,'.vB').textContent=nfr(+B.value,2);
  q(el,'.wnote').innerHTML=`v = √(2eU/m) ≈ ${nfr(v/1e6,2)} × 10⁶ m/s. Rayon R = mv/(eB) ≈ <b>${nfr(R*100,1)} cm</b>`+(hit?' : le faisceau touche la paroi de l’ampoule.':'.')+` Période T = 2πm/(eB) ≈ ${nfr(T*1e9,1)} ns : elle ne dépend pas de la vitesse.`};
 [U,B].forEach(x=>x.addEventListener('input',up));up()};

W.deflexB=el=>{const iB=nid('B'),v=1.875e7,l=.04,D=.2,kx=1000,ky=1000,y0=100,x0=40;
 el.innerHTML=`<div class="wg col"><div class="wctl"><label for="${iB}">Champ B dans la zone grisée : <b class="vB"></b> mT</label><input type="range" id="${iB}" min="0" max="1" step="0.05" value="0.5"></div>
 <svg class="wsvg wide" viewBox="0 0 330 200" role="img" aria-label="Déflexion magnétique : des électrons entrent horizontalement dans une zone de largeur ℓ où règne un champ magnétique ; ils y décrivent un arc de cercle, puis vont en ligne droite jusqu’à l’écran, où le spot est dévié"></svg><p class="wnote"></p></div>`;
 const Bs=q(el,'input'),S=q(el,'svg'),up=()=>{const b=+Bs.value*1e-3,X=x=>x0+x*kx,Y=y=>y0-y*ky;let g=`<rect x="${X(0)}" y="20" width="${l*kx}" height="160" fill="var(--soft)" fill-opacity=".12"/>`+croixB(X(0)+8,32,X(l)-6,172,22)+`<rect x="${X(l/2+D)}" y="14" width="6" height="172" rx="2" fill="#2d8a4e" fill-opacity=".35"/>`+ln_(8,y0,X(l/2+D),y0,'var(--rule)',1,'3 3');
  let pts=[[8,y0],[X(0),y0]],Ys=0,al=0;if(b>0){const R=ME*v/(QE*b);al=Math.asin(Math.min(1,l/R));for(let i=1;i<=24;i++){const ph=al*i/24;pts.push([X(R*Math.sin(ph)),Y(-R*(1-Math.cos(ph)))])}const ye=R*(1-Math.cos(al));Ys=ye+(D-l/2)*Math.tan(al);pts.push([X(l/2+D),Y(-Ys)])}else pts.push([X(l/2+D),y0]);
  g+=`<path d="M${pts.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L')}" fill="none" stroke="#2fb7ff" stroke-width="2.4"/>`+dot(X(l/2+D)+3,Y(-Ys),'#ffd84a',6)+tx(X(l/2),196,'ℓ = 4 cm','middle','var(--soft)',10,400)+tx(X(l/2+D)+3,196,'écran','middle','#2d8a4e',10,400);
  S.innerHTML=g;q(el,'.vB').textContent=nfr(+Bs.value,2);
  q(el,'.wnote').innerHTML=b>0?`v = 1,88 × 10⁷ m/s. R = mv/(eB) ≈ ${nfr(ME*v/(QE*b)*100,1)} cm ; angle de déviation α ≈ ${nfr(al*180/Math.PI,1)}°.<br>Déviation du spot : Y ≈ <b>${nfr(Ys*100,1)} cm</b>. Pour de petits angles, Y ≈ eBℓD/(mv) : proportionnelle à B.`:'Sans champ, les électrons vont tout droit.'};
 Bs.addEventListener('input',up);up()};

W.spectro=el=>{const iU=nid('U'),iB=nid('B'),k=400,S0=[40,186];
 el.innerHTML=`<div class="wg col"><div class="wctl row2"><div><label for="${iU}">Tension d’accélération U : <b class="vU"></b> V</label><input type="range" id="${iU}" min="500" max="2000" step="50" value="1000"></div><div><label for="${iB}">Champ B : <b class="vB"></b> T</label><input type="range" id="${iB}" min="0.08" max="0.2" step="0.01" value="0.1"></div></div>
 <svg class="wsvg wide" viewBox="0 0 330 200" role="img" aria-label="Spectrographe de masse : des ions néon 20 et néon 22, de même charge, accélérés sous la même tension, entrent dans un champ magnétique sortant et décrivent des demi-cercles de rayons différents dans le champ magnétique. Ils frappent le détecteur en deux points distincts : on sépare ainsi les isotopes"></svg><p class="wnote"></p></div>`;
 const U=q(el,'#'+iU),B=q(el,'#'+iB),S=q(el,'svg'),up=()=>{const u=+U.value,b=+B.value,R=m=>Math.sqrt(2*m*UMA*u/QE)/b,R1=R(20),R2=R(22);
  let g=`<rect x="20" y="6" width="306" height="${S0[1]-10}" fill="var(--soft)" fill-opacity=".08"/>`+pointsB(36,22,316,170,26,'var(--rule)')+ln_(20,S0[1],326,S0[1],'var(--ink)',2)+`<rect x="${S0[0]-3}" y="${S0[1]}" width="6" height="12" fill="var(--soft)"/>`;
  [[R1,'#2433a8','²⁰Ne⁺'],[R2,'#c8203a','²²Ne⁺']].forEach(([r,c,l],i)=>{const rp=r*k;g+=`<path d="M${S0[0]} ${S0[1]}A${rp.toFixed(1)} ${rp.toFixed(1)} 0 0 1 ${(S0[0]+2*rp).toFixed(1)} ${S0[1]}" fill="none" stroke="${c}" stroke-width="2.2" ${2*rp>290?'stroke-dasharray="5 3"':''}/>`+(2*rp<=290?dot(S0[0]+2*rp,S0[1],c,5)+tx(S0[0]+2*rp+(i?4:-4),S0[1]-8,l,i?'start':'end',c,11):'')});
  S.innerHTML=g+tx(48,198,'fente','start','var(--soft)',9.5,400)+tx(320,198,'détecteur','end','var(--soft)',9.5,400)+tx(320,20,'B sortant ⊙','end','var(--soft)',10,400);q(el,'.vU').textContent=u;q(el,'.vB').textContent=nfr(b,2);
  q(el,'.wnote').innerHTML=`R = (1/B)√(2mU/e). Rayons : ${nfr(R1*100,1)} cm pour ²⁰Ne⁺, ${nfr(R2*100,1)} cm pour ²²Ne⁺. Les impacts sont séparés de 2(R₂ − R₁) ≈ <b>${nfr(2*(R2-R1)*100,2)} cm</b>.`+(2*R2*k>290?' Le second demi-cercle sort du cadre.':'')};
 [U,B].forEach(x=>x.addEventListener('input',up));up()};

ILL.cyclo=(()=>{let sp='M165 106',y=106,sg2=1;for(let i=0;i<8;i++){const rr=6+i*9.5,ny=y+sg2*2*rr;sp+=`A${rr} ${rr} 0 0 0 165 ${ny.toFixed(1)}`;y=ny;sg2=-sg2}sp+='H316';
 return SVG('0 0 330 214','Cyclotron vu de dessus : deux demi-boîtes en forme de D, les dees, placées dans un champ magnétique. Entre elles, une tension alternative accélère la particule à chaque passage. À chaque demi-tour, la vitesse et le rayon augmentent : la trajectoire est une spirale. La durée d’un demi-tour ne dépend pas de la vitesse',
  `<path d="M160 20A86 86 0 0 0 160 192Z" fill="#2433a8" fill-opacity=".14" stroke="#2433a8" stroke-width="2"/><path d="M170 20A86 86 0 0 1 170 192Z" fill="#c8203a" fill-opacity=".12" stroke="#c8203a" stroke-width="2"/><path d="${sp}" fill="none" stroke="#ff8a2c" stroke-width="1.8"/>`
  +dot(165,106,'var(--ink)',3)+tx(165,208,'tension alternative de fréquence f = |q|B / 2πm','middle','var(--ink)',10.5)+tx(60,110,'D₁','middle','#2433a8',14)+tx(270,110,'D₂','middle','#c8203a',14)+tx(8,16,'B entrant ⊗, proton','start','var(--soft)',10,400)+tx(316,46,'sortie','end','#c25a00',10,400))})();

ILL.wien=SVG('0 0 330 190','Filtre de vitesse : entre deux plaques, un champ électrique et un champ magnétique croisés. La force électrique et la force magnétique sont opposées. Seules les particules de vitesse v = E/B passent sans être déviées ; les plus rapides et les plus lentes sont déviées en sens opposés',
 `<rect x="70" y="30" width="190" height="8" fill="#c8203a"/><rect x="70" y="150" width="190" height="8" fill="#2433a8"/>`+tx(60,40,'+','end','#c8203a',16)+tx(60,160,'−','end','#2433a8',16)+croixB(84,58,250,134,24)
 +ln_(10,94,320,94,'#2d8a4e',2.4)+pointe([300,94,1,0],'#2d8a4e',8)+`<path d="M10 94H70Q170 94 262 64L320 46" fill="none" stroke="#ff8a2c" stroke-width="1.8"/><path d="M10 94H70Q170 94 262 124L320 142" fill="none" stroke="#2fb7ff" stroke-width="1.8"/>`
 +tx(322,40,'v > E/B','end','#c25a00',10.5)+tx(322,160,'v < E/B','end','#1a8fd0',10.5)+tx(322,88,'v = E/B','end','#2d8a4e',11)+tx(165,182,'q E = q v B : la particule passe tout droit','middle','var(--ink)',11.5)+tx(165,18,'particules positives, B entrant ⊗','middle','var(--soft)',10,400));
/* fin P4c */
/* lot P4d */
/* lapl : loi de Laplace */
const flc=(x,y,s)=>s>0?`<circle cx="${x}" cy="${y}" r="7" fill="var(--paper)" stroke="#c8203a" stroke-width="1.8"/>`+dot(x,y,'#c8203a',2.2):`<circle cx="${x}" cy="${y}" r="7" fill="var(--paper)" stroke="#c8203a" stroke-width="1.8"/><path d="M${x-4} ${y-4}l8 8m0 -8l-8 8" stroke="#c8203a" stroke-width="1.6"/>`;
const railsDessin=(xr,sI,sB,F,k)=>{let g=`<rect x="60" y="34" width="250" height="132" rx="6" fill="var(--field)" stroke="var(--line)"/>`+(sB>0?croixB(76,48,300,156,28):pointsB(76,48,300,156,28));
 g+=`<path d="M40 60H312M40 140H312" stroke="#8b8f99" stroke-width="5" stroke-linecap="round"/><path d="M40 60V86M40 114V140" stroke="var(--ink)" stroke-width="1.6"/><circle cx="40" cy="100" r="14" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.8"/>`
  +tx(40,93,sI>0?'+':'−','middle','var(--ink)',12)+tx(40,113,sI>0?'−':'+','middle','var(--ink)',12)
  +`<path d="M${xr} 50V150" stroke="#c27a2c" stroke-width="7" stroke-linecap="round"/>`
  +pointe([110,60,sI,0],'#c8203a',8)+pointe([110,140,-sI,0],'#c8203a',8)+pointe([xr,100+12*sI,0,sI],'#c8203a',9)+tx(xr-10,82,'I','end','#c8203a',13);
 if(F>0)g+=fleche(xr,100,xr+sI*sB*Math.max(14,F*k),100,'#2d8a4e',3)+tx(xr+sI*sB*Math.max(14,F*k)+(sI*sB>0?6:-6),96,'F',sI*sB>0?'start':'end','#2d8a4e',14);
 return g+tx(306,186,sB>0?'B vertical, vers le bas ⊗':'B vertical, vers le haut ⊙','end','var(--soft)',10.5,400)+tx(64,186,'vue de dessus','start','var(--soft)',10.5,400)};

ILL.rails=SVG('0 0 330 196','Rails de Laplace vus de dessus : deux rails horizontaux reliés à un générateur, une tige mobile posée en travers, le tout dans le champ vertical d’un aimant en U. Le courant traverse la tige et une force horizontale, perpendiculaire à la tige, la fait rouler le long des rails',
 railsDessin(190,1,1,1,50));

W.railsL=el=>{const iI=nid('I'),iB=nid('B'),l=.1,m=.02,X0=190;let sI=1,sB=1,xr=X0,stop=()=>{};
 el.innerHTML=`<div class="wg col"><div class="wctl row2"><div><label for="${iI}">Intensité I : <b class="vI"></b> A</label><input type="range" id="${iI}" min="0" max="10" step="0.5" value="5"><label for="${iB}">Champ B : <b class="vB"></b> T</label><input type="range" id="${iB}" min="0" max="0.3" step="0.01" value="0.1"></div><div>${btns(['ii','Inverser le courant'],['ib','Inverser le champ'],['go','Fermer l’interrupteur'])}</div></div>
 <svg class="wsvg wide" viewBox="0 0 330 196" role="img" aria-label="Rails de Laplace vus de dessus, avec réglage de l’intensité et du champ : à la fermeture de l’interrupteur, la tige roule dans le sens de la force de Laplace, perpendiculaire à la tige et au champ. Inverser le courant ou le champ inverse le sens du mouvement"></svg><p class="wnote"></p></div>`;
 const I=q(el,'#'+iI),B=q(el,'#'+iB),S=q(el,'svg'),val=()=>{const i=+I.value,b=+B.value;return{i,b,F:i*l*b}},
 dr=()=>{const{i,b,F}=val();S.innerHTML=railsDessin(xr,sI,sB,i&&b?F:0,200);q(el,'.vI').textContent=nfr(i,1);q(el,'.vB').textContent=nfr(b,2);
  const a=F/m,d=.1,t=a?Math.sqrt(2*d/a):0;
  q(el,'.wnote').innerHTML=F?`F = IℓB = ${nfr(i,1)} × 0,1 × ${nfr(b,2)} = <b>${nfr(F,3)} N</b>, vers la ${sI*sB>0?'droite':'gauche'}. Tige de 20 g : a = F/m = ${nfr(a,2)} m/s² ; elle parcourt 10 cm en ${nfr(t,2)} s (animation ralentie).`:'Sans courant ou sans champ, pas de force : la tige reste immobile.'},
 rz=()=>{stop();xr=X0;dr()};
 [I,B].forEach(x=>x.addEventListener('input',rz));q(el,'.ii').onclick=()=>{sI=-sI;rz()};q(el,'.ib').onclick=()=>{sB=-sB;rz()};
 q(el,'.go').onclick=()=>{rz();const{F}=val();if(!F)return;const s=sI*sB;stop=joue(el,1.6,p=>{xr=X0+s*80*p*p;dr()})};dr()};

ILL.cotton=(()=>{const O=[120,40],ya=80,h=176,x1=175,x2=225,ri=Math.hypot(x1-O[0],h-O[1]),ro=Math.hypot(x2-O[0],h-O[1]),xi=O[0]+Math.sqrt(ri*ri-(ya-O[1])**2),xo=O[0]+Math.sqrt(ro*ro-(ya-O[1])**2);
 let g=`<rect x="160" y="160" width="80" height="34" rx="4" fill="var(--field)" stroke="var(--line)"/>`+pointsB(170,168,232,190,20)
  +`<path d="M28 ${O[1]}H${xo+4}" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/><path d="M${O[0]-9} ${O[1]+14}L${O[0]} ${O[1]}L${O[0]+9} ${O[1]+14}Z" fill="var(--soft)"/>`+dot(O[0],O[1],'var(--paper)',2.4)+tx(O[0],O[1]+28,'axe','middle','var(--soft)',10,400)
  +`<path d="M40 ${O[1]}V118M22 118Q40 128 58 118" fill="none" stroke="var(--ink)" stroke-width="1.6"/><rect x="33" y="106" width="14" height="10" fill="#9a7400"/>`+fleche(40,124,40,166,'#2433a8',2.4)+tx(46,162,'m g','start','#2433a8',12)
  +`<path d="M${xi.toFixed(1)} ${O[1]}V${ya}A${ri.toFixed(1)} ${ri.toFixed(1)} 0 0 1 ${x1} ${h}H${x2}A${ro.toFixed(1)} ${ro.toFixed(1)} 0 0 0 ${xo.toFixed(1)} ${ya}V${O[1]}" fill="none" stroke="#c27a2c" stroke-width="3"/>`
  +pointe([x1+12,h,1,0],'#c8203a',9)+fleche(200,h,200,h+34,'#2d8a4e',3)+tx(207,h+32,'F','start','#2d8a4e',13)+tx(200,h-8,'ℓ','middle','#c27a2c',13)
  +tx(150,O[1]-12,'d','middle','var(--soft)',11,400)+tx(80,O[1]-12,'d','middle','var(--soft)',11,400)+`<path d="M40 ${O[1]-6}H${O[0]-4}M${O[0]+4} ${O[1]-6}H200" stroke="var(--soft)" stroke-width="1" stroke-dasharray="3 3"/>`
  +tx(326,14,'forces sur les arcs : moment nul','end','var(--soft)',10,400)+tx(248,190,'B ⊙','start','var(--soft)',11,400);
 return SVG('0 0 330 214','Balance de Cotton : un fléau mobile autour d’un axe porte d’un côté un plateau, de l’autre un circuit formé de deux arcs de cercle centrés sur l’axe et d’un segment horizontal de longueur ℓ placé dans un champ magnétique. Seule la force sur le segment a un moment ; on l’équilibre avec des masses : m g = I ℓ B',g)})();

ILL.barlow=(()=>{const c=[110,92],R=66;let g=`<rect x="56" y="${c[1]+28}" width="108" height="56" rx="5" fill="var(--field)" stroke="var(--line)"/>`+croixB(66,c[1]+38,90,c[1]+78,20)+croixB(134,c[1]+38,158,c[1]+78,20);
 g+=`<circle cx="${c[0]}" cy="${c[1]}" r="${R}" fill="#c27a2c" fill-opacity=".22" stroke="#c27a2c" stroke-width="2.4"/><rect x="${c[0]-30}" y="${c[1]+R-6}" width="60" height="14" rx="3" fill="#aab4c0"/>`+tx(c[0]+36,c[1]+R+8,'mercure','start','var(--soft)',10,400)
  +ln_(c[0],c[1],c[0],c[1]+R,'#c8203a',3)+pointe([c[0],c[1]+R*.35,0,1],'#c8203a',9)+tx(c[0]-8,c[1]+R*.4,'I','end','#c8203a',13)+dot(c[0],c[1],'var(--ink)',4)
  +fleche(c[0],c[1]+R*.55,c[0]+46,c[1]+R*.55,'#2d8a4e',3)+tx(c[0]+50,c[1]+R*.55+4,'F','start','#2d8a4e',14)
  +`<path d="M${c[0]+20} ${c[1]-R-7}A${R+10} ${R+10} 0 0 0 ${c[0]-R-10} ${c[1]+12}" fill="none" stroke="#2d8a4e" stroke-width="1.8" stroke-dasharray="5 3"/>`+pointe([c[0]-R-9,c[1]+16,.12,1],'#2d8a4e',9)
  +`<path d="M${c[0]} ${c[1]}H220V${c[1]+R+40}H${c[0]}V${c[1]+R+8}" fill="none" stroke="var(--ink)" stroke-width="1.5"/><circle cx="220" cy="${c[1]+R/2+20}" r="13" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.8"/>`+tx(220,c[1]+R/2+16,'+','middle','var(--ink)',11)+tx(220,c[1]+R/2+31,'−','middle','var(--ink)',11)
  +tx(165,208,'F = I r B, appliquée au milieu du rayon : la roue tourne','middle','var(--ink)',10.5)+tx(168,c[1]+80,'B ⊗','start','var(--soft)',11,400);
 return SVG('0 0 330 214','Roue de Barlow : un disque de cuivre mobile autour de son axe plonge par le bas dans du mercure. Le courant va de l’axe au mercure par le rayon inférieur, placé dans le champ d’un aimant. La force de Laplace sur ce rayon, horizontale, fait tourner la roue',g)})();

ILL.deuxfils=(()=>{const pan=(x1,x2,s2,lab)=>{let g=ln_(x1,30,x1,170,'#c27a2c',4)+ln_(x2,30,x2,170,'#c27a2c',4)+pointe([x1,52,0,-1],'#c8203a',9)+pointe([x2,s2>0?52:148,0,s2>0?-1:1],'#c8203a',9)+tx(x1-8,48,'I₁','end','#c8203a',12)+tx(x2+8,s2>0?48:152,'I₂','start','#c8203a',12);
  const d=s2>0?-1:1;g+=fleche(x1,100,x1-d*34,100,'#2d8a4e',2.8)+fleche(x2,100,x2+d*34,100,'#2d8a4e',2.8)+`<circle cx="${x2+14}" cy="128" r="6" fill="none" stroke="#2433a8" stroke-width="1.4"/><path d="M${x2+10} 124l8 8m0 -8l-8 8" stroke="#2433a8" stroke-width="1.3"/>`+tx(x2+24,132,'B₁','start','#2433a8',11)
   +tx((x1+x2)/2,188,lab,'middle',s2>0?'#2d8a4e':'#c8203a',11.5);return g};
 return SVG('0 0 330 196','Deux fils parallèles parcourus par des courants. À gauche, courants de même sens : les fils s’attirent. À droite, courants de sens contraires : ils se repoussent. Chaque fil est placé dans le champ créé par l’autre et subit une force de Laplace',
  pan(70,120,1,'même sens : attraction')+pan(220,270,-1,'sens contraires : répulsion')+tx(165,18,'F / ℓ = 2 × 10⁻⁷ I₁ I₂ / d','middle','var(--ink)',11.5))})();

ILL.hp=(()=>{let g=`<rect x="26" y="36" width="16" height="128" fill="#2433a8"/><rect x="42" y="36" width="88" height="18" fill="#2433a8"/><rect x="42" y="146" width="88" height="18" fill="#2433a8"/><rect x="42" y="76" width="98" height="48" fill="#c8203a"/>`
  +tx(90,104,'N','middle','#fff',13)+tx(72,50,'S','middle','#fff',11)+tx(72,160,'S','middle','#fff',11)
  +fleche(96,74,96,57,'#8a93d8',1.6)+fleche(96,126,96,143,'#8a93d8',1.6)
  +`<path d="M110 59H150M110 141H150" stroke="#9a7400" stroke-width="2.4"/>`;
 [[114,65,-1],[124,65,-1],[114,135,1],[124,135,1]].forEach(([x,y,s])=>g+=`<circle cx="${x}" cy="${y}" r="4.4" fill="var(--paper)" stroke="#c27a2c" stroke-width="1.4"/>`+(s>0?dot(x,y,'#c27a2c',1.6):`<path d="M${x-2.6} ${y-2.6}l5.2 5.2m0 -5.2l-5.2 5.2" stroke="#c27a2c" stroke-width="1.2"/>`));
 g+=`<path d="M150 59L270 18M150 141L270 182" stroke="var(--ink)" stroke-width="2"/><path d="M270 18Q282 100 270 182" fill="none" stroke="var(--soft)" stroke-width="1.4" stroke-dasharray="4 3"/>`
  +fleche(150,100,206,100,'#2d8a4e',3.2)+tx(210,104,'F','start','#2d8a4e',14)
  +tx(156,84,'bobine mobile','start','#9a7400',10,400)+tx(290,104,'membrane','middle','var(--soft)',10,400)+tx(26,28,'aimant','start','var(--ink)',10,400)+tx(20,186,'champ radial dans l’entrefer','start','#6670c8',10,400)+tx(326,206,'courant alternatif : la membrane vibre','end','var(--ink)',10.5);
 return SVG('0 0 330 214','Haut-parleur en coupe : un aimant crée un champ radial dans un entrefer étroit, où se trouve une bobine fixée à la membrane. Parcourue par un courant, la bobine subit une force de Laplace dirigée selon l’axe ; avec un courant alternatif, elle vibre et entraîne la membrane, qui émet un son',g)})();

W.balanc=el=>{const iI=nid('I'),m=.01,l=.05,B=.2,g0=9.8,O=[150,26],L=124,k=58/(m*g0);let sI=1,th=0,om=0;
 el.innerHTML=`<div class="wg"><div class="wctl"><p class="wbig">Tige suspendue</p><label for="${iI}">Intensité I : <b class="vI"></b> A</label><input type="range" id="${iI}" min="0" max="8" step="0.2" value="4">${btns(['ii','Inverser le courant'])}<p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 300 236" role="img" aria-label="Tige horizontale vue en bout, suspendue par deux fils dans un champ vertical. Le courant crée une force de Laplace horizontale : la tige s’écarte de la verticale d’un angle θ tel que tan θ = IℓB / mg"></svg></div>`;
 const I=q(el,'input'),S=q(el,'svg'),eq=()=>Math.atan2(sI*(+I.value)*l*B,m*g0),
 dr=()=>{const i=+I.value,F=sI*i*l*B,M=[O[0]+L*Math.sin(th),O[1]+L*Math.cos(th)];
  let g=`<path d="M90 ${O[1]}H210" stroke="var(--ink)" stroke-width="4"/>`+ln_(O[0],O[1],O[0],O[1]+L+20,'var(--rule)',1,'4 3')+[26,52,248,274].map(x=>fleche(x,44,x,96,'#8a93d8',1.6)).join('')+tx(39,112,'B','middle','#6670c8',12)+tx(261,112,'B','middle','#6670c8',12)
   +ln_(O[0],O[1],M[0],M[1],'var(--ink)',1.6)+fleche(M[0],M[1],M[0],M[1]+m*g0*k,'#2433a8',2.4)+tx(M[0]+6,M[1]+m*g0*k,'P','start','#2433a8',12);
  if(Math.abs(F)>1e-6)g+=fleche(M[0],M[1],M[0]+F*k,M[1],'#2d8a4e',2.6)+tx(M[0]+F*k+(F>0?6:-6),M[1]+4,'F',F>0?'start':'end','#2d8a4e',12);
  const T=Math.hypot(F,m*g0)*k;g+=fleche(M[0],M[1],M[0]-T*Math.sin(th),M[1]-T*Math.cos(th),'#c25a00',2.2)+tx(M[0]-T*Math.sin(th)*.55+(th>0?-8:8),M[1]-T*Math.cos(th)*.55,'T',th>0?'end':'start','#c25a00',12)+flc(M[0],M[1],sI);
  if(Math.abs(th)>.02)g+=`<path d="M${O[0]} ${O[1]+40}A40 40 0 0 ${th>0?0:1} ${(O[0]+40*Math.sin(th)).toFixed(1)} ${(O[1]+40*Math.cos(th)).toFixed(1)}" fill="none" stroke="var(--soft)" stroke-width="1.2"/>`+tx(O[0]+52*Math.sin(th/2),O[1]+52*Math.cos(th/2)+4,'θ','middle','var(--soft)',12);
  S.innerHTML=g+tx(150,230,'vue en bout : tige de 10 g, ℓ = 5 cm, B = 0,2 T','middle','var(--soft)',10,400)},
 note=()=>{const i=+I.value,F=i*l*B,e=Math.atan(F/(m*g0));q(el,'.vI').textContent=nfr(i,1);
  q(el,'.wnote').innerHTML=`F = IℓB = ${nfr(F,3)} N et P = mg = 0,098 N.<br>À l’équilibre, tan θ = F/P = ${nfr(F/(m*g0),3)}, soit <b>θ ≈ ${nfr(e*180/Math.PI,1)}°</b>, du côté de la force.`};
 I.addEventListener('input',()=>{note();if(calme){th=eq();dr()}});q(el,'.ii').onclick=()=>{sI=-sI;if(calme){th=eq();dr()}};
 th=eq();note();dr();anime(el,dt=>{dt=Math.min(dt,.05);const e=eq();if(Math.abs(th-e)<1e-4&&Math.abs(om)<1e-4)return;const F=sI*(+I.value)*l*B,Lr=.2;om+=dt*((F*Math.cos(th)-m*g0*Math.sin(th))/(m*Lr)-3*om);th+=dt*om;dr()})};

W.moteur=el=>{const C=[165,108],r=56,N=100,Ii=1,Sf=2e-3,Bv=.1,G=N*Ii*Sf*Bv;let ph=0,om=0,col=true,run=false;
 el.innerHTML=`<div class="wg col"><div class="wctl">${btns(['go','Démarrer'],['col','Avec collecteur'])}</div>
 <svg class="wsvg wide" viewBox="0 0 330 216" role="img" aria-label="Cadre vu en bout, mobile autour d’un axe, entre les pôles d’un aimant. Les deux côtés du cadre, parcourus par des courants opposés, subissent des forces de Laplace opposées qui forment un couple. Avec le collecteur, le courant s’inverse à chaque demi-tour et le cadre tourne sans arrêt ; sans collecteur, il s’arrête dans la position où son plan est perpendiculaire au champ"></svg><p class="wnote"></p></div>`;
 const S=q(el,'svg'),go=q(el,'.go'),cb=q(el,'.col');cb.setAttribute('aria-pressed','true');
 const sens=()=>col?(Math.cos(ph)>=0?1:-1):1,mom=()=>G*Math.cos(ph)*sens(),
 dr=()=>{const s=sens(),A=[C[0]+r*Math.cos(ph),C[1]-r*Math.sin(ph)],Bp=[C[0]-r*Math.cos(ph),C[1]+r*Math.sin(ph)];
  let g=`<rect x="10" y="40" width="44" height="136" rx="4" fill="#c8203a"/><rect x="276" y="40" width="44" height="136" rx="4" fill="#2433a8"/>`+tx(32,114,'N','middle','#fff',16)+tx(298,114,'S','middle','#fff',16)
   +[56,82,134,160].map(y=>ln_(60,y,270,y,'#8a93d8',1,'4 4')+pointe([250,y,1,0],'#8a93d8',6)).join('')+tx(262,34,'B','middle','#6670c8',12);
  g+=ln_(A[0],A[1],Bp[0],Bp[1],'#c27a2c',4);
  const ri=12,a1=ph+Math.PI/2;g+=`<path d="M${C[0]+ri*Math.cos(a1+.25)} ${C[1]-ri*Math.sin(a1+.25)}A${ri} ${ri} 0 0 0 ${C[0]+ri*Math.cos(a1+Math.PI-.25)} ${C[1]-ri*Math.sin(a1+Math.PI-.25)}" fill="none" stroke="#9a7400" stroke-width="4"/><path d="M${C[0]+ri*Math.cos(a1+Math.PI+.25)} ${C[1]-ri*Math.sin(a1+Math.PI+.25)}A${ri} ${ri} 0 0 0 ${C[0]+ri*Math.cos(a1+2*Math.PI-.25)} ${C[1]-ri*Math.sin(a1+2*Math.PI-.25)}" fill="none" stroke="#9a7400" stroke-width="4"/>`;
  if(col)g+=`<rect x="${C[0]-ri-12}" y="${C[1]-3}" width="9" height="6" fill="var(--ink)"/><rect x="${C[0]+ri+3}" y="${C[1]-3}" width="9" height="6" fill="var(--ink)"/>`;
  const fl=34;g+=fleche(A[0],A[1],A[0],A[1]-s*fl,'#2d8a4e',2.8)+fleche(Bp[0],Bp[1],Bp[0],Bp[1]+s*fl,'#2d8a4e',2.8)+flc(A[0],A[1],s)+flc(Bp[0],Bp[1],-s);
  S.innerHTML=g+tx(165,210,col?'avec collecteur : le courant s’inverse à chaque demi-tour':'sans collecteur : le courant garde le même sens','middle','var(--soft)',10,400);
  const thn=((90-ph*180/Math.PI)%360+540)%360-180;
  q(el,'.wnote').innerHTML=`N = 100 spires, I = 1 A, S = 20 cm², B = 0,1 T : Γ<sub>max</sub> = NISB = 0,02 N·m.<br>Angle entre la normale au cadre et le champ : θ ≈ ${nfr(Math.abs(thn),0)}° ; moment du couple : Γ ≈ <b>${nfr(mom(),4)} N·m</b>.`};
 go.onclick=()=>{run=!run;go.textContent=run?'Arrêter':'Démarrer';if(calme&&run){ph=col?ph+Math.PI/3:Math.PI/2;dr()}};
 cb.onclick=()=>{col=!col;cb.setAttribute('aria-pressed',col);cb.textContent=col?'Avec collecteur':'Sans collecteur';dr()};
 dr();anime(el,dt=>{if(!run)return;dt=Math.min(dt,.05);om+=dt*(1500*mom()-3*om);ph+=dt*om;if(ph>2*Math.PI)ph-=2*Math.PI;if(ph<0)ph+=2*Math.PI;dr()})};
/* fin P4d */
/* lot P5a */
/* ind : induction, dipôle RL */
const bobH=(x0,x1,y,ry=26,n=6,c='#c27a2c')=>{let g='';for(let k=0;k<n;k++){const x=x0+(x1-x0)*k/(n-1);g+=`<ellipse cx="${x.toFixed(1)}" cy="${y}" rx="6" ry="${ry}" fill="none" stroke="${c}" stroke-width="2.2"/>`}return g};
const aimH=(cx,y,s,w=80,h=22)=>{const a=s>0?['#2433a8','#c8203a','S','N']:['#c8203a','#2433a8','N','S'];return`<rect x="${cx-w/2}" y="${y-h/2}" width="${w/2}" height="${h}" fill="${a[0]}"/><rect x="${cx}" y="${y-h/2}" width="${w/2}" height="${h}" fill="${a[1]}"/>`+tx(cx-w/4,y+5,a[2],'middle','#fff',13)+tx(cx+w/4,y+5,a[3],'middle','#fff',13)};
const lamp=(x,y,r=11)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.8"/><path d="M${x-r*.7} ${y-r*.7}L${x+r*.7} ${y+r*.7}M${x+r*.7} ${y-r*.7}L${x-r*.7} ${y+r*.7}" stroke="var(--ink)" stroke-width="1.4"/>`;
const resH=(x,y,w=26)=>`<rect x="${x-w/2}" y="${y-6}" width="${w}" height="12" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.8"/>`;
const selfH=(x,y,n=4,r=6)=>{let d=`M${x-n*r} ${y}`;for(let i=0;i<n;i++)d+=`a${r} ${r} 0 0 1 ${2*r} 0`;return`<path d="${d}" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.8"/>`};
const genV=(x,y)=>`<circle cx="${x}" cy="${y}" r="13" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.8"/>`+tx(x,y-2,'+','middle','var(--ink)',10)+tx(x,y+10,'−','middle','var(--ink)',10);

ILL.fluxS=(()=>{const c=[132,140],th=35*Math.PI/180,u=[Math.sin(th),-Math.cos(th)];let g=`<ellipse cx="${c[0]}" cy="${c[1]}" rx="78" ry="26" fill="#c27a2c" fill-opacity=".1" stroke="#c27a2c" stroke-width="3"/>`+pointe([c[0],c[1]+26,1,0],'#c8203a',10)+tx(c[0]-8,c[1]+46,'sens positif choisi','end','#c8203a',10,400);
 [[208,196],[244,196],[280,196]].forEach(([x,y])=>g+=fleche(x,y,x+u[0]*118,y+u[1]*118,'#8a93d8',1.6));
 g+=fleche(c[0],c[1],c[0],c[1]-80,'#2d8a4e',2.8)+tx(c[0]-8,c[1]-70,'n','end','#2d8a4e',14)+fleche(c[0],c[1],c[0]+u[0]*86,c[1]+u[1]*86,'#2433a8',2.8)+tx(c[0]+u[0]*86+6,c[1]+u[1]*86+2,'B','start','#2433a8',14)
  +`<path d="M${c[0]} ${c[1]-42}A42 42 0 0 1 ${(c[0]+42*u[0]).toFixed(1)} ${(c[1]+42*u[1]).toFixed(1)}" fill="none" stroke="var(--ink)" stroke-width="1.3"/>`+tx(c[0]+15,c[1]-46,'θ','middle','var(--ink)',13)+tx(c[0]-60,c[1]+6,'S','middle','#9a7400',14)
  +tx(8,24,'Φ = N B S cos θ','start','var(--ink)',13)+tx(8,42,'en webers (Wb)','start','var(--soft)',10.5,400);
 return SVG('0 0 330 214','Flux magnétique à travers une bobine plate de surface S : on choisit un sens positif sur le circuit ; la règle de la main droite donne alors le vecteur normal n. Le flux vaut Φ = N B S cos θ, où θ est l’angle entre n et le champ B',g)})();

ILL.lenz=(()=>{const pan=(y,ap)=>{let g=aimH(76,y,1)+fleche(ap?50:102,y-24,ap?100:52,y-24,'var(--ink)',2)+tx(76,y-32,ap?'on approche':'on éloigne','middle','var(--ink)',10.5,400)+bobH(196,256,y)
  +fleche(ap?250:202,y,ap?202:250,y,'#2d8a4e',2.6)+tx(226,y-34,'B induit','middle','#2d8a4e',10.5)+tx(180,y+5,ap?'N':'S','middle',ap?'#c8203a':'#2433a8',16)
  +tx(270,y+5,ap?'répulsion':'attraction','start','var(--ink)',11)+tx(270,y+19,ap?'le flux augmente':'le flux diminue','start','var(--soft)',10,400);return g};
 return SVG('0 0 330 214','Loi de Lenz. En haut, on approche le pôle nord d’un aimant d’une bobine : le flux augmente, le courant induit crée un champ opposé et la bobine présente une face nord à l’aimant, qui est repoussé. En bas, on l’éloigne : le flux diminue, la bobine présente une face sud, qui attire l’aimant. Dans les deux cas, l’induction s’oppose au mouvement',
  pan(62,1)+ln_(10,112,320,112,'var(--line)',1)+pan(168,0))})();

W.induc=el=>{const iV=nid('v'),y=84,xc=204,F0=1;let mx=60,s=1,prev=null,ag=0,e=0,stop=()=>{},drag=false;
 el.innerHTML=`<div class="wg col"><div class="wctl row2"><div>${btns(['ap','Approcher'],['el','Éloigner'],['rt','Retourner l’aimant'])}</div><div><label for="${iV}">Vitesse : <b class="vv"></b></label><input type="range" id="${iV}" min="1" max="3" step="1" value="2"></div></div>
 <svg class="wsvg wide" viewBox="0 0 330 200" style="touch-action:none;cursor:grab" role="img" aria-label="Un aimant que l’on approche ou éloigne d’une bobine reliée à un galvanomètre. L’aiguille ne dévie que pendant le mouvement, d’autant plus que le mouvement est rapide, et dans un sens qui dépend du sens du mouvement et du pôle présenté"></svg><p class="wnote"></p></div>`;
 const S=q(el,'svg'),V=q(el,'#'+iV),flux=()=>{const d=Math.max(2,xc-(mx+40));return s*F0/Math.pow(1+(d/45)**2,1.5)},
 dr=()=>{let g=aimH(mx,y,s)+bobH(206,266,y)+`<path d="M266 ${y+26}V170H258M206 ${y+26}V170H222" fill="none" stroke="var(--ink)" stroke-width="1.4"/><circle cx="240" cy="170" r="20" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.8"/>`+tx(240,196,'galvanomètre','middle','var(--soft)',9.5,400);
  const a=ag*Math.PI/180;g+=ln_(240,178,240+18*Math.sin(a),178-18*Math.cos(a),'#c8203a',2)+dot(240,178,'var(--ink)',2.2);
  if(Math.abs(e)>.03){const fn=e<0;g+=tx(194,y+5,fn?'N':'S','middle',fn?'#c8203a':'#2433a8',16)+fleche(fn?262:210,y,fn?210:262,y,'#2d8a4e',2.6)}
  S.innerHTML=g+tx(20,24,'glisse l’aimant ou utilise les boutons','start','var(--soft)',10,400);
  q(el,'.vv').textContent=['lente','moyenne','rapide'][V.value-1];
  q(el,'.wnote').innerHTML=Math.abs(e)<.03?'Aimant immobile : le flux ne varie pas, aucun courant ne passe.':`${(e<0)==(s>0)?'L’aimant approche : le flux à travers la bobine augmente':'L’aimant s’éloigne : le flux diminue'}. Le courant induit fait apparaître une face <b>${e<0?'nord':'sud'}</b> du côté de l’aimant, qui ${(e<0)==(s>0)?'repousse':'attire'} ce pôle ${s>0?'nord':'sud'}. La loi de Lenz : l’induction s’oppose à sa cause.`},
 va=(x1)=>{stop();const x0=mx,d=1.4/(+V.value);stop=joue(el,d,p=>{mx=lerp(x0,x1,doux(p))})};
 q(el,'.ap').onclick=()=>va(158);q(el,'.el').onclick=()=>va(50);q(el,'.rt').onclick=()=>{stop();s=-s;prev=null;dr()};V.addEventListener('input',dr);
 const pos=ev=>{const m=S.getScreenCTM();if(!m)return;const p=new DOMPoint(ev.clientX,ev.clientY).matrixTransform(m.inverse());mx=Math.max(48,Math.min(158,p.x))};
 S.addEventListener('pointerdown',ev=>{stop();drag=true;S.setPointerCapture(ev.pointerId);pos(ev)});S.addEventListener('pointermove',ev=>{if(drag)pos(ev)});S.addEventListener('pointerup',()=>drag=false);
 dr();anime(el,dt=>{const f=flux();if(prev!=null&&dt>0){const k=-(f-prev)/dt;e+=(k-e)*Math.min(1,dt*14)}else e*=.9;prev=f;const tg=Math.max(-60,Math.min(60,-e*55));ag+=(tg-ag)*Math.min(1,dt*10);if(Math.abs(e)<.002)e=0;dr()})};

W.alter=el=>{const iF=nid('f'),N=100,Sf=2e-3,Bv=.1;let ph=0,run=true;
 el.innerHTML=`<div class="wg col"><div class="wctl row2"><div><label for="${iF}">Fréquence de rotation : <b class="vf"></b> Hz</label><input type="range" id="${iF}" min="10" max="50" step="5" value="25"></div><div>${btns(['pa','Pause'])}</div></div>
 <svg class="wsvg wide" viewBox="0 0 330 200" role="img" aria-label="Une bobine tourne à vitesse constante dans un champ uniforme. Le flux qui la traverse varie comme un cosinus ; la tension induite, égale à moins la dérivée du flux, varie comme un sinus. Plus la rotation est rapide, plus la tension est grande"></svg><p class="wnote"></p></div>`;
 const S=q(el,'svg'),F=q(el,'#'+iF),R=rep(0,1,-1.25,1.25,{W:190,H:180,sx:.25,sy:.5,m:16,u:0,v:0}),
 dr=()=>{const f=+F.value,w=2*Math.PI*f,Em=N*Bv*Sf*w,c=[70,100],r=44,a=ph,
  ex=[c[0]+r*Math.cos(a+Math.PI/2),c[1]-r*Math.sin(a+Math.PI/2)],ey=[c[0]-r*Math.cos(a+Math.PI/2),c[1]+r*Math.sin(a+Math.PI/2)];
  let g=[40,70,100,130,160].map(yy=>ln_(10,yy,128,yy,'#8a93d8',1,'4 4')+pointe([120,yy,1,0],'#8a93d8',6)).join('')+tx(124,30,'B','end','#6670c8',12)
   +ln_(ex[0],ex[1],ey[0],ey[1],'#c27a2c',4)+fleche(c[0],c[1],c[0]+34*Math.cos(a),c[1]-34*Math.sin(a),'#2d8a4e',2.4)+tx(c[0]+44*Math.cos(a),c[1]-44*Math.sin(a)+4,'n','middle','#2d8a4e',12)+dot(c[0],c[1],'var(--ink)',3);
  const x=(ph/(2*Math.PI))%1,sc=Em/(N*Bv*Sf*2*Math.PI*50);
  g+=pan(R,136,10,cb_(R,t=>Math.cos(2*Math.PI*t),'#2433a8',2.4)+cb_(R,t=>sc*Math.sin(2*Math.PI*t),'#c8203a',2.4)+ln_(R.X(x),R.Y(-1.25),R.X(x),R.Y(1.25),'var(--soft)',1,'3 3')+dot(R.X(x),R.Y(Math.cos(2*Math.PI*x)),'#2433a8',3.5)+dot(R.X(x),R.Y(sc*Math.sin(2*Math.PI*x)),'#c8203a',3.5)
   +tx(R.X(1)-2,R.Y(1)-4,'Φ','end','#2433a8',12)+tx(R.X(.25)+4,R.Y(sc)-6,'e','start','#c8203a',12)+tx(R.X(1),R.Y(0)+13,'T','middle','var(--soft)',10,400));
  S.innerHTML=g;q(el,'.vf').textContent=f;
  q(el,'.wnote').innerHTML=`N = 100, S = 20 cm², B = 0,1 T : Φ = NBS cos θ, avec Φ<sub>max</sub> = 0,02 Wb.<br>e = −dΦ/dt = NBSω sin θ : E<sub>max</sub> = NBSω = <b>${nfr(Em,2)} V</b> pour ${f} Hz (animation ralentie).`};
 q(el,'.pa').onclick=()=>{run=!run;q(el,'.pa').textContent=run?'Pause':'Reprendre'};F.addEventListener('input',dr);
 dr();anime(el,dt=>{if(!run)return;ph+=dt*2*Math.PI*(+F.value)/40;if(ph>2*Math.PI)ph-=2*Math.PI;dr()})};

ILL.deuxlampes=(()=>{let g=`<path d="M60 70V130M180 70V130M60 70H180M60 130H180M60 130V176H96M124 176H146M162 176H180V130" fill="none" stroke="var(--ink)" stroke-width="1.6"/>`
  +lamp(96,70)+resH(146,70)+lamp(96,130)+selfH(146,130)+genV(110,176)+`<path d="M146 176L160 166" stroke="var(--ink)" stroke-width="1.8"/>`+dot(146,176,'var(--ink)',2.4)+dot(162,176,'var(--ink)',2.4)
  +tx(96,52,'L₁','middle','var(--ink)',12)+tx(146,54,'R','middle','var(--ink)',12)+tx(96,112,'L₂','middle','var(--ink)',12)+tx(146,114,'(L, r = R)','middle','var(--ink)',10.5)+tx(154,198,'K','middle','var(--ink)',11)+tx(84,182,'E','end','var(--ink)',11);
 const R=rep(0,5,0,1.25,{W:120,H:130,sx:1,sy:.5,m:14,u:0,v:0});
 g+=pan(R,200,30,ln_(R.X(0),R.Y(0),R.X(0),R.Y(1),'#c29200',2.6)+ln_(R.X(0),R.Y(1),R.X(5),R.Y(1),'#c29200',2.6)+cb_(R,t=>1-Math.exp(-1.2*t),'#2433a8',2.6)+tx(R.X(5)-2,R.Y(1)-6,'L₁','end','#9a7400',11)+tx(R.X(2.2),R.Y(.62)+14,'L₂','middle','#2433a8',11)+tx(R.X(5),R.Y(0)+13,'t','end','var(--soft)',10,400)+tx(R.X(0)+4,R.Y(1.22),'éclat','start','var(--soft)',10,400));
 return SVG('0 0 330 206','Deux lampes identiques en parallèle : L₁ en série avec un résistor, L₂ en série avec une bobine de même résistance. À la fermeture de l’interrupteur, L₁ s’allume aussitôt et L₂ avec un retard : la bobine s’oppose à l’établissement du courant',
  g+tx(320,180,'à la fermeture, L₂ s’allume','end','var(--ink)',10.5)+tx(320,194,'avec un retard','end','var(--ink)',10.5))})();

W.etabl=el=>{const iL=nid('L'),iR=nid('R'),E=6;let mode='et';
 el.innerHTML=`<div class="wg col"><div class="wctl row2"><div><label for="${iL}">Inductance L : <b class="vL"></b> H</label><input type="range" id="${iL}" min="0.1" max="1" step="0.05" value="0.2"><label for="${iR}">Résistance totale R : <b class="vR"></b> Ω</label><input type="range" id="${iR}" min="20" max="200" step="5" value="50"></div><div>${btns(['et','Établissement'],['ru','Rupture'])}</div></div>
 <svg class="wsvg wide" viewBox="0 0 330 216" role="img" aria-label="Intensité du courant dans un dipôle RL en fonction du temps : à l’établissement, elle croît vers E/R ; à la rupture, elle décroît vers zéro. La constante de temps τ = L/R se lit avec la tangente à l’origine ou à 63 % de la valeur finale"></svg><p class="wnote"></p></div>`;
 const Ls=q(el,'#'+iL),Rs=q(el,'#'+iR),S=q(el,'svg'),G=rep(0,60,0,.33,{W:330,H:200,sx:10,sy:.05,m:30,u:0,v:0}),B=[q(el,'.et'),q(el,'.ru')],
 dr=()=>{const L=+Ls.value,R=+Rs.value,I0=E/R,ta=L/R*1000,et=mode=='et',f=t=>et?I0*(1-Math.exp(-t/ta)):I0*Math.exp(-t/ta),yt=et?.632*I0:.368*I0;
  let g=G.g+[10,20,30,40,50,60].map(t=>tx(G.X(t),G.Y(0)+14,t,'middle','var(--soft)',9.5,400)).join('')+[.1,.2,.3].map(v=>tx(G.X(0)-4,G.Y(v)+3,nfr(v,1),'end','var(--soft)',9.5,400)).join('')+tx(G.X(60),G.Y(0)-6,'t (ms)','end','var(--soft)',10,400)+tx(G.X(0)+4,G.Y(.33)+10,'i (A)','start','var(--soft)',10,400)
   +ln_(G.X(0),G.Y(I0),G.X(60),G.Y(I0),'var(--soft)',1.2,'5 4')+tx(G.X(60)-2,G.Y(I0)-5,'E/R','end','var(--soft)',10,400)
   +(ta<=60?`<path d="M${G.X(0)} ${G.Y(et?0:I0)}L${G.X(Math.min(60,ta))} ${G.Y(et?I0*Math.min(1,60/ta):I0*Math.max(0,1-60/ta))}" stroke="#c8203a" stroke-width="1.4" stroke-dasharray="5 3" ${G.clip}/>`+ln_(G.X(ta),G.Y(0),G.X(ta),G.Y(yt),'var(--soft)',1,'3 3')+dot(G.X(ta),G.Y(yt),'#c8203a',4)+tx(G.X(ta),G.Y(0)-6,'τ','middle','#c8203a',12):'')
   +cb_(G,f,'#2433a8',3);
  S.innerHTML=g;q(el,'.vL').textContent=nfr(L,2);q(el,'.vR').textContent=R;B.forEach(b=>b.setAttribute('aria-pressed',b.classList.contains(mode)));
  q(el,'.wnote').innerHTML=`τ = L/R = <b>${nfr(ta,1)} ms</b> ; I₀ = E/R = ${nfr(I0,3)} A.<br>`+(et?`i = I₀(1 − e<sup>−t/τ</sup>) : à t = τ, i = 0,63 I₀ = ${nfr(.632*I0,3)} A ; régime permanent atteint vers 5τ = ${nfr(5*ta,0)} ms.`:`i = I₀e<sup>−t/τ</sup> : à t = τ, il reste 0,37 I₀ = ${nfr(.368*I0,3)} A ; le courant est pratiquement nul après 5τ = ${nfr(5*ta,0)} ms.`)};
 [Ls,Rs].forEach(x=>x.addEventListener('input',dr));B.forEach(b=>b.onclick=()=>{mode=b.classList.contains('et')?'et':'ru';dr()});dr()};

ILL.rupture=(()=>{let g=`<path d="M30 60H86M110 60H150M200 60H214V150H30V60" fill="none" stroke="var(--ink)" stroke-width="1.6"/>`+genV(30,105)
  +`<path d="M86 60L104 48" stroke="var(--ink)" stroke-width="1.8"/>`+dot(86,60,'var(--ink)',2.4)+dot(110,60,'var(--ink)',2.4)+`<path d="M96 44l5 -9 -6 2 5 -10" fill="none" stroke="#ffb400" stroke-width="2"/><path d="M106 50l8 -6 -6 -1 8 -6" fill="none" stroke="#ffb400" stroke-width="2"/>`
  +selfH(175,60)+resH(140,150)+tx(98,82,'K','middle','var(--ink)',11)+tx(175,44,'(L, r)','middle','var(--ink)',11)+tx(140,170,'R','middle','var(--ink)',11)+tx(12,108,'E','end','var(--ink)',11)
  +`<path d="M150 60V24H200V60" fill="none" stroke="#2d8a4e" stroke-width="1.4" stroke-dasharray="4 3"/><path d="M180 18L180 30L168 24Z" fill="#2d8a4e"/><path d="M168 17V31" stroke="#2d8a4e" stroke-width="1.8"/>`+tx(206,22,'diode de protection','start','#2d8a4e',10,400)
  +tx(30,192,'à l’ouverture de K, la bobine provoque une étincelle','start','var(--ink)',10.5);
 const R=rep(0,5,0,1.2,{W:100,H:110,sx:1,sy:.5,m:12,u:0,v:0});g+=pan(R,226,62,cb_(R,t=>Math.exp(-1.1*t),'#2433a8',2.4)+tx(R.X(0)+4,R.Y(1.15),'i','start','var(--soft)',10,400)+tx(R.X(5),R.Y(0)+12,'t','end','var(--soft)',10,400));
 return SVG('0 0 330 200','Rupture du courant dans un circuit contenant une bobine. Si l’on ouvre brusquement l’interrupteur, la bobine s’oppose à la disparition du courant et crée une forte surtension : une étincelle jaillit entre les contacts. Une diode placée en parallèle sur la bobine laisse le courant décroître progressivement',g)})();

/* rc : dipôle RC */
ILL.condo=(()=>{let g=`<rect x="56" y="40" width="12" height="110" fill="#c8203a" fill-opacity=".85"/><rect x="104" y="40" width="12" height="110" fill="#2433a8" fill-opacity=".85"/><rect x="68" y="40" width="36" height="110" fill="#c29200" fill-opacity=".14"/>`
  +[52,72,92,112,132].map(y=>tx(62,y+4,'+','middle','#fff',11)+tx(110,y+4,'−','middle','#fff',13)).join('')+ln_(20,95,56,95,'var(--ink)',1.6)+ln_(116,95,150,95,'var(--ink)',1.6)
  +tx(62,30,'A','middle','#c8203a',12)+tx(110,30,'B','middle','#2433a8',12)+tx(86,172,'isolant','middle','#9a7400',10.5,400)+tx(86,186,'(diélectrique)','middle','#9a7400',10,400)+tx(86,204,'armatures en regard','middle','var(--soft)',10,400);
 g+=ln_(186,95,240,95,'var(--ink)',1.6)+`<path d="M240 79V111M248 79V111" stroke="var(--ink)" stroke-width="2.6"/>`+ln_(248,95,300,95,'var(--ink)',1.6)
  +fleche(196,95,222,95,'#c8203a',2.4)+tx(206,86,'i','middle','#c8203a',12)+tx(240,72,'q','end','var(--ink)',12)+tx(250,72,'−q','start','var(--ink)',12)
  +`<path d="M290 126H200" stroke="#2d8a4e" stroke-width="1.8"/><path d="M200 126l9 -4v8z" fill="#2d8a4e"/>`+tx(245,144,'u<tspan dy="3" font-size="9">C</tspan>','middle','#2d8a4e',12)
  +tx(245,170,'q = C u et i = dq/dt','middle','var(--ink)',11.5)+tx(245,186,'convention récepteur','middle','var(--soft)',10,400);
 return SVG('0 0 330 210','Un condensateur : deux armatures conductrices séparées par un isolant. Chargé, il porte la charge q sur une armature et −q sur l’autre. Symbole et conventions : la flèche de i entre dans l’armature qui porte q, la flèche de u_C pointe vers cette armature ; alors q = C u_C et i = dq/dt',g)})();

W.chargeI=el=>{const iI=nid('I'),C=50e-6;let t=0,stop=()=>{};
 el.innerHTML=`<div class="wg col"><div class="wctl row2"><div><label for="${iI}">Intensité constante I : <b class="vI"></b> µA</label><input type="range" id="${iI}" min="5" max="25" step="1" value="10"></div><div>${btns(['go','Lancer la charge'])}</div></div>
 <svg class="wsvg wide" viewBox="0 0 330 210" role="img" aria-label="Charge d’un condensateur par un générateur de courant constant : la tension à ses bornes croît proportionnellement au temps. Comme q = I t, la tension est proportionnelle à la charge : q = C u"></svg><p class="wnote"></p></div>`;
 const Is=q(el,'#'+iI),S=q(el,'svg'),G=rep(0,20,0,10.5,{W:330,H:196,sx:2,sy:1,m:30,u:0,v:0}),
 dr=()=>{const I=+Is.value*1e-6,u=x=>I*x/C;let g=G.g+[4,8,12,16,20].map(x=>tx(G.X(x),G.Y(0)+14,x,'middle','var(--soft)',9.5,400)).join('')+[2,4,6,8,10].map(v=>tx(G.X(0)-4,G.Y(v)+3,v,'end','var(--soft)',9.5,400)).join('')+tx(G.X(20),G.Y(0)-6,'t (s)','end','var(--soft)',10,400)+tx(G.X(0)+4,G.Y(10.5)+10,'u (V)','start','var(--soft)',10,400);
  for(let k=2;k<=t+1e-9;k+=2)g+=dot(G.X(k),G.Y(u(k)),'#2433a8',3.6);
  if(t>0)g+=`<path d="M${G.X(0)} ${G.Y(0)}L${G.X(t)} ${G.Y(u(t))}" stroke="#2433a8" stroke-width="2.4"/>`+dot(G.X(t),G.Y(u(t)),'#c8203a',4.5);
  S.innerHTML=g;q(el,'.vI').textContent=Is.value;
  q(el,'.wnote').innerHTML=t>0?`t = ${nfr(t,1)} s : q = It = ${nfr(I*t*1e6,0)} µC et u = ${nfr(u(t),2)} V.<br>Le rapport q/u = <b>${nfr(C*1e6,0)} µF</b> reste constant : c’est la capacité C.`:'Lance la charge : un point est relevé toutes les 2 s.'};
 Is.addEventListener('input',()=>{stop();t=0;dr()});q(el,'.go').onclick=()=>{stop();t=0;stop=joue(el,4,p=>{t=20*p;dr()})};dr()};

ILL.circrc=SVG('0 0 330 206','Montage d’étude : un générateur de tension E, un inverseur K, un résistor R et un condensateur C. En position 1, le générateur charge le condensateur à travers R ; en position 2, le condensateur se décharge à travers R. Un oscilloscope visualise la tension u_C',
 `<path d="M40 60V86M40 114V170H250V130M250 112V60H184M152 60H110M90 70V170" fill="none" stroke="var(--ink)" stroke-width="1.6"/>`+genV(40,100)+`<path d="M40 60H70" stroke="var(--ink)" stroke-width="1.6"/>`
 +dot(70,60,'var(--ink)',2.6)+dot(90,70,'var(--ink)',2.6)+`<path d="M110 60L76 58" stroke="var(--ink)" stroke-width="2"/>`+dot(110,60,'var(--ink)',2.6)+tx(66,50,'1','middle','var(--ink)',11)+tx(84,86,'2','end','var(--ink)',11)+tx(110,48,'K','middle','var(--ink)',11)
 +resH(168,60,32)+tx(168,46,'R','middle','var(--ink)',12)+`<path d="M236 112H264M236 130H264" stroke="var(--ink)" stroke-width="2.6"/>`+tx(274,124,'C','start','var(--ink)',12)+tx(14,104,'E','end','var(--ink)',11)
 +fleche(286,150,286,96,'#2d8a4e',1.8)+tx(292,140,'u<tspan dy="3" font-size="8">C</tspan>','start','#2d8a4e',11)
 +fleche(196,52,226,52,'#c8203a',1.8)+tx(212,44,'i','middle','#c8203a',11)
 +tx(20,194,'position 1 : charge sous la tension E ; position 2 : décharge dans R','start','var(--soft)',10,400));

W.chargeRC=el=>{const iR=nid('R'),iC=nid('C'),E=6;let mode='ch';
 el.innerHTML=`<div class="wg col"><div class="wctl row2"><div><label for="${iR}">Résistance R : <b class="vR"></b> kΩ</label><input type="range" id="${iR}" min="1" max="20" step="1" value="10"><label for="${iC}">Capacité C : <b class="vC"></b> µF</label><input type="range" id="${iC}" min="10" max="200" step="10" value="50"></div><div>${btns(['ch','Charge'],['de','Décharge'])}</div></div>
 <svg class="wsvg wide" viewBox="0 0 330 290" role="img" aria-label="Tension aux bornes du condensateur et intensité du courant, en fonction du temps, pendant la charge ou la décharge d’un dipôle RC sous E = 6 V. La constante de temps τ = RC fixe la durée du régime transitoire"></svg><p class="wnote"></p></div>`;
 const Rs=q(el,'#'+iR),Cs=q(el,'#'+iC),S=q(el,'svg'),U=rep(0,5,0,6.8,{W:330,H:160,sx:1,sy:1,m:28,u:0,v:0}),J=rep(0,5,-1.15,1.15,{W:330,H:126,sx:1,sy:.5,m:24,u:0,v:0}),B=[q(el,'.ch'),q(el,'.de')],
 dr=()=>{const R=+Rs.value*1e3,C=+Cs.value*1e-6,ta=R*C,I0=E/R,ch=mode=='ch',u=t=>ch?E*(1-Math.exp(-t/ta)):E*Math.exp(-t/ta),j=t=>ch?Math.exp(-t/ta):-Math.exp(-t/ta),yt=ch?.632*E:.368*E;
  let g=U.g+[1,2,3,4,5].map(t=>tx(U.X(t),U.Y(0)+13,t,'middle','var(--soft)',9.5,400)).join('')+[2,4,6].map(v=>tx(U.X(0)-4,U.Y(v)+3,v,'end','var(--soft)',9.5,400)).join('')+tx(U.X(0)+4,U.Y(6.8)+10,'u<tspan dy="3" font-size="8">C</tspan><tspan dy="-3"> (V)</tspan>','start','var(--soft)',10,400)+tx(U.X(5),U.Y(0)-5,'t (s)','end','var(--soft)',10,400)
   +ln_(U.X(0),U.Y(E),U.X(5),U.Y(E),'var(--soft)',1,'5 4')+tx(U.X(5)-2,U.Y(E)-5,'E','end','var(--soft)',10,400)
   +(ta<=5?`<path d="M${U.X(0)} ${U.Y(ch?0:E)}L${U.X(Math.min(5,ta))} ${U.Y(ch?E*Math.min(1,5/ta):E*Math.max(0,1-5/ta))}" stroke="#c8203a" stroke-width="1.3" stroke-dasharray="5 3" ${U.clip}/>`+ln_(U.X(ta),U.Y(0),U.X(ta),U.Y(yt),'var(--soft)',1,'3 3')+dot(U.X(ta),U.Y(yt),'#c8203a',4)+tx(U.X(ta),U.Y(0)-5,'τ','middle','#c8203a',12):'')+cb_(U,u,'#2433a8',3);
  g+=pan(J,0,160,cb_(J,j,'#c8203a',2.6)+tx(J.X(0)+4,J.Y(1.15)+10,'i / I₀','start','var(--soft)',10,400)+tx(J.X(0)-4,J.Y(1)+3,'1','end','var(--soft)',9.5,400)+tx(J.X(0)-4,J.Y(-1)+3,'−1','end','var(--soft)',9.5,400));
  S.innerHTML=g;q(el,'.vR').textContent=Rs.value;q(el,'.vC').textContent=Cs.value;B.forEach(b=>b.setAttribute('aria-pressed',b.classList.contains(mode)));
  q(el,'.wnote').innerHTML=`τ = RC = <b>${nfr(ta,2)} s</b> ; I₀ = E/R = ${nfr(I0*1000,2)} mA.<br>`+(ch?`u<sub>C</sub> = E(1 − e<sup>−t/τ</sup>) et i = I₀e<sup>−t/τ</sup> : à t = τ, u<sub>C</sub> = 0,63E ≈ 3,8 V.`:`u<sub>C</sub> = Ee<sup>−t/τ</sup> et i = −I₀e<sup>−t/τ</sup> : le courant change de sens ; à t = τ, u<sub>C</sub> = 0,37E ≈ 2,2 V.`)+` Régime permanent vers 5τ = ${nfr(5*ta,2)} s.`};
 [Rs,Cs].forEach(x=>x.addEventListener('input',dr));B.forEach(b=>b.onclick=()=>{mode=b.classList.contains('ch')?'ch':'de';dr()});dr()};

ILL.decrc=(()=>{const U=rep(0,5.2,0,1.2,{W:160,H:150,sx:1,sy:.5,m:22,u:0,v:0}),J=rep(0,5.2,-1.2,.25,{W:160,H:150,sx:1,sy:.5,m:22,u:0,v:0}),e=Math.exp(-1);
 const a=pan(U,0,10,cb_(U,t=>Math.exp(-t),'#2433a8',2.8)+ln_(U.X(1),U.Y(0),U.X(1),U.Y(e),'var(--soft)',1,'3 3')+dot(U.X(1),U.Y(e),'#c8203a',3.5)+tx(U.X(1),U.Y(0)+12,'τ','middle','#c8203a',11)+tx(U.X(0)-3,U.Y(1)+3,'E','end','var(--ink)',10)+tx(U.X(1)+5,U.Y(e)-4,'0,37E','start','var(--soft)',9.5,400)+tx(U.X(5.2),U.Y(0)-5,'t','end','var(--soft)',10,400)+tx(U.X(2.6),18,'tension u<tspan dy="3" font-size="8">C</tspan>','middle','#2433a8',11));
 const b=pan(J,166,10,cb_(J,t=>-Math.exp(-t),'#c8203a',2.8)+tx(J.X(0)-3,J.Y(-1)+3,'−E/R','end','var(--ink)',9.5)+tx(J.X(5.2),J.Y(0)-5,'t','end','var(--soft)',10,400)+tx(J.X(2.6),18,'intensité i','middle','#c8203a',11)+tx(J.X(2.6),J.H-8,'i < 0 : le courant change de sens','middle','var(--soft)',9,400));
 return SVG('0 0 330 170','Décharge d’un condensateur dans un résistor : la tension u_C décroît exponentiellement de E vers 0 ; il en reste 37 % à t = τ. L’intensité est négative : le courant circule en sens inverse de la charge, et sa valeur décroît de E/R vers 0',a+b)})();

W.oscrc=el=>{const Rv=1e3,Cv=2.2e-6,ta=2.2,E=5,P=20;let tb=2,vs=1,aide=false;
 el.innerHTML=`<div class="wg col"><div class="wctl row2"><div><p class="wbig">Base de temps</p>${btns(['t1','1 ms/div'],['t2','2 ms/div'],['t5','5 ms/div'])}</div><div><p class="wbig">Sensibilité</p>${btns(['v1','1 V/div'],['v2','2 V/div'],['ai','Lire τ'])}</div></div>
 <svg class="wsvg wide" viewBox="0 0 330 230" role="img" aria-label="Écran d’oscilloscope : en jaune, la tension créneau du générateur, entre 0 et 5 V ; en bleu, la tension aux bornes du condensateur, qui se charge et se décharge à chaque demi-période. On règle la base de temps et la sensibilité, puis on lit la constante de temps"></svg><p class="wnote"></p></div>`;
 const S=q(el,'svg'),a=Math.exp(-(P/2)/ta),uh=E/(1+a),ul=uh*a,uc=t=>{const m=((t%P)+P)%P;return m<P/2?E-(E-ul)*Math.exp(-m/ta):uh*Math.exp(-(m-P/2)/ta)},sq=t=>((t%P)+P)%P<P/2?E:0,
 dr=()=>{const x0=15,y0=10,dx=30,dy=25,X=t=>x0+t/tb*dx,Y0=y0+6*dy,Y=v=>Y0-v/vs*dy,tm=10*tb;
  let g=`<rect x="${x0}" y="${y0}" width="${10*dx}" height="${8*dy}" fill="#0f1a14"/>`;for(let i=1;i<10;i++)g+=ln_(X(i*tb),y0,X(i*tb),y0+8*dy,'#2f4a3a',1);for(let j=1;j<8;j++)g+=ln_(x0,y0+j*dy,x0+10*dx,y0+j*dy,'#2f4a3a',1);
  g+=ln_(x0,Y0,x0+10*dx,Y0,'#4f7a60',1.4)+`<clipPath id="osrc"><rect x="${x0}" y="${y0}" width="${10*dx}" height="${8*dy}"/></clipPath>`;
  let d1='',d2='';for(let i=0;i<=600;i++){const t=tm*i/600;d1+=(i?'L':'M')+X(t).toFixed(1)+' '+Y(sq(t)).toFixed(1);d2+=(i?'L':'M')+X(t).toFixed(1)+' '+Y(uc(t)).toFixed(1)}
  g+=`<g clip-path="url(#osrc)"><path d="${d1}" fill="none" stroke="#f4d03f" stroke-width="1.6" stroke-opacity=".8"/><path d="${d2}" fill="none" stroke="#5dade2" stroke-width="2.4"/>`;
  if(aide){const y63=ul+.632*(E-ul);g+=ln_(x0,Y(y63),x0+10*dx,Y(y63),'#ff6b6b',1.2,'5 3')+ln_(X(0),Y(ul),X(ta),Y(E),'#ff6b6b',1.4,'3 3')+ln_(X(ta),Y(0),X(ta),Y(E),'#ff6b6b',1.2,'2 3')+dot(X(ta),Y(y63),'#ff6b6b',3.5)}
  g+='</g>';S.innerHTML=g+tx(x0,y0+8*dy+16,`${tb} ms/div · ${vs} V/div`,'start','var(--soft)',10.5,400)+tx(x0+10*dx,y0+8*dy+16,'R = 1 kΩ','end','var(--soft)',10.5,400);
  [['t1',tb==1],['t2',tb==2],['t5',tb==5],['v1',vs==1],['v2',vs==2],['ai',aide]].forEach(([c,v])=>q(el,'.'+c).setAttribute('aria-pressed',v));
  q(el,'.wnote').innerHTML=aide?`La tangente au début de la charge atteint 5 V à t = τ, et u<sub>C</sub> vaut 63 % de 5 V, soit 3,2 V, au même instant : <b>τ ≈ 2,2 ms</b>, soit ${nfr(ta/tb,1)} division. D’où C = τ/R = 2,2 µF.`:'Le créneau dure 10 ms à 5 V puis 10 ms à 0 V. Choisis une base de temps qui étale la charge, puis lis la durée qu’il faut pour atteindre 63 % de 5 V.'};
 [['t1',()=>tb=1],['t2',()=>tb=2],['t5',()=>tb=5],['v1',()=>vs=1],['v2',()=>vs=2],['ai',()=>aide=!aide]].forEach(([c,f])=>q(el,'.'+c).onclick=()=>{f();dr()});dr()};

ILL.flashf=SVG('0 0 330 190','Circuit d’un flash : un montage élévateur, alimenté par une pile, charge lentement le condensateur à travers une grande résistance, jusqu’à environ 300 V. Au déclenchement, le condensateur se décharge en une milliseconde dans la lampe à éclats : la puissance est énorme pendant un temps très court',
 `<path d="M20 60H60M110 60H141M171 60H210V86M210 96V140H20V60M210 60H262V86M262 112V140H210" fill="none" stroke="var(--ink)" stroke-width="1.6"/><rect x="60" y="44" width="50" height="32" rx="4" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.6"/>`+tx(85,64,'élévateur','middle','var(--ink)',9.5)
 +`<rect x="10" y="88" width="20" height="30" rx="3" fill="#2433a8" fill-opacity=".2" stroke="var(--ink)" stroke-width="1.4"/>`+tx(20,108,'3 V','middle','var(--ink)',8.5)+resH(156,60,30)+tx(156,46,'R grande','middle','var(--ink)',10)
 +`<path d="M196 86H224M196 96H224" stroke="var(--ink)" stroke-width="2.6"/>`+tx(228,95,'C','start','var(--ink)',11)
 +`<rect x="250" y="86" width="24" height="26" rx="10" fill="#fff6c2" stroke="#c29200" stroke-width="1.6"/><path d="M280 92l14 -6M280 99h16M280 106l14 6" stroke="#ffb400" stroke-width="2"/>`+tx(296,124,'lampe à éclats','end','var(--ink)',9.5,400)
 +tx(20,164,'charge lente : quelques secondes, jusqu’à 300 V','start','var(--soft)',10,400)+tx(20,180,'décharge dans la lampe : environ 1 ms','start','#c25a00',10,700));
/* fin P5a */
/* lot P5b */
/* osce : oscillations électriques */
const osc2=(lam,w0,T,dt,y0=1,v0=0)=>{let y=y0,v=v0;const P=[[0,y0,v0]],a=(y,v)=>-2*lam*v-w0*w0*y;for(let t=0;t<T-1e-9;t+=dt){const k1y=v,k1v=a(y,v),k2y=v+dt/2*k1v,k2v=a(y+dt/2*k1y,v+dt/2*k1v),k3y=v+dt/2*k2v,k3v=a(y+dt/2*k2y,v+dt/2*k2v),k4y=v+dt*k3v,k4v=a(y+dt*k3y,v+dt*k3v);y+=dt/6*(k1y+2*k2y+2*k3y+k4y);v+=dt/6*(k1v+2*k2v+2*k3v+k4v);P.push([t+dt,y,v])}return P};
const ecran=(x0,y0,nx,ny,d)=>{let g=`<rect x="${x0}" y="${y0}" width="${nx*d}" height="${ny*d}" fill="#0f1a14"/>`;for(let i=1;i<nx;i++)g+=ln_(x0+i*d,y0,x0+i*d,y0+ny*d,'#2f4a3a',1);for(let j=1;j<ny;j++)g+=ln_(x0,y0+j*d,x0+nx*d,y0+j*d,'#2f4a3a',1);return g};
const sbs=(b,s)=>`${b}<tspan dy="3" font-size="8">${s}</tspan><tspan dy="-3"> </tspan>`;

ILL.lccirc=(()=>{let g=`<path d="M30 60V86M30 114V160H170V128M170 112V60H131M80 70V160" fill="none" stroke="var(--ink)" stroke-width="1.6"/>`+genV(30,100)+`<path d="M30 60H52" stroke="var(--ink)" stroke-width="1.6"/>`
  +dot(52,60,'var(--ink)',2.6)+dot(80,70,'var(--ink)',2.6)+`<path d="M96 60L84 70" stroke="var(--ink)" stroke-width="2"/>`+dot(96,60,'var(--ink)',2.6)+tx(50,50,'1','middle','var(--ink)',11)+tx(74,86,'2','end','var(--ink)',11)+tx(96,48,'K','middle','var(--ink)',11)
  +`<path d="M156 112H184M156 128H184" stroke="var(--ink)" stroke-width="2.6"/>`+tx(190,124,'C','start','var(--ink)',12)+selfH(113,60,3,6)+tx(113,44,'L','middle','var(--ink)',12)+tx(12,104,'E','end','var(--ink)',11)
  +tx(20,186,'1 : on charge C ; 2 : C se décharge dans la bobine','start','var(--soft)',10,400);
 const R=rep(0,6,-1.15,1.15,{W:120,H:120,sx:1,sy:.5,m:10,u:0,v:0});g+=pan(R,206,34,cb_(R,t=>Math.cos(2*Math.PI*t/1.5),'#2433a8',2.4)+tx(R.X(0),R.Y(1.15)-4,sbs('u','C'),'start','var(--soft)',10,400)+tx(R.X(6),R.Y(0)+12,'t','end','var(--soft)',10,400));
 return SVG('0 0 330 200','Circuit LC : en position 1, le générateur charge le condensateur ; en position 2, le condensateur se décharge dans une bobine de résistance négligeable. La tension u_C oscille alors de façon sinusoïdale',g+tx(266,170,'oscillations libres','middle','#2433a8',10.5))})();

W.lcosc=el=>{const iR=nid('R'),L=.1,C=1e-5,w0=1000;
 el.innerHTML=`<div class="wg col"><div class="wctl"><label for="${iR}">Résistance totale du circuit R : <b class="vR"></b> Ω</label><input type="range" id="${iR}" min="0" max="320" step="5" value="0"></div>
 <svg class="wsvg wide" viewBox="0 0 330 290" role="img" aria-label="Décharge d’un condensateur dans une bobine : en haut, la tension u_C en fonction du temps ; en bas, l’énergie du condensateur, celle de la bobine et l’énergie totale. Sans résistance, l’énergie totale reste constante et les oscillations ne s’amortissent pas ; avec une résistance, elles s’amortissent, et au-delà de la résistance critique il n’y a plus d’oscillation"></svg><p class="wnote"></p></div>`;
 const Rs=q(el,'input'),S=q(el,'svg'),U=rep(0,20,-1.15,1.15,{W:330,H:150,sx:2.5,sy:.5,m:24,u:0,v:0}),E=rep(0,20,0,1.35,{W:330,H:136,sx:2.5,sy:.5,m:24,u:0,v:0}),
 dr=()=>{const R=+Rs.value,lam=R/(2*L)/1000,P=osc2(lam,1,20,.04),Ec=p=>p[1]*p[1],El=p=>p[2]*p[2],path=(G,f)=>ptsPath(G,P.map(p=>[p[0],f(p)]));
  let g=U.g+[5,10,15].map(t=>tx(U.X(t),U.Y(0)+13,t,'middle','var(--soft)',9.5,400)).join('')+tx(U.X(0)+4,U.Y(1.15)-4,sbs('u','C')+'/ U₀','start','var(--soft)',10,400)+tx(U.X(20),U.Y(0)+13,'t (ms)','end','var(--soft)',10,400)
   +`<path d="${path(U,p=>p[1])}" fill="none" stroke="#2433a8" stroke-width="2.6" ${U.clip}/>`;
  g+=pan(E,0,152,`<path d="${path(E,Ec)}" fill="none" stroke="#2433a8" stroke-width="1.6" ${E.clip}/><path d="${path(E,El)}" fill="none" stroke="#c8203a" stroke-width="1.6" ${E.clip}/><path d="${path(E,p=>Ec(p)+El(p))}" fill="none" stroke="var(--ink)" stroke-width="2.4" ${E.clip}/>`
   +tx(E.X(0)+4,E.Y(1.35)+10,'énergies','start','var(--soft)',10,400)+tx(E.X(20)-2,E.Y(1.35)+10,'condensateur','end','#2433a8',10)+tx(E.X(20)-78,E.Y(1.35)+10,'bobine','end','#c8203a',10)+tx(E.X(20)-120,E.Y(1.35)+10,'totale','end','var(--ink)',10));
  S.innerHTML=g;q(el,'.vR').textContent=R;const Rc=2*Math.sqrt(L/C);
  q(el,'.wnote').innerHTML=`L = 0,1 H et C = 10 µF : T₀ = 2π√(LC) ≈ 6,3 ms ; résistance critique R<sub>c</sub> = 2√(L/C) = ${nfr(Rc,0)} Ω.<br>`+(R==0?'R = 0 : oscillations sinusoïdales non amorties, l’énergie totale se conserve.':R<Rc?`Régime <b>pseudo-périodique</b> : pseudo-période ${nfr(2*Math.PI/Math.sqrt(1-lam*lam),2)} ms ; l’énergie est dissipée par effet Joule.`:R==Rc?'Régime <b>critique</b> : retour le plus rapide à zéro, sans oscillation.':'Régime <b>apériodique</b> : plus aucune oscillation.')};
 Rs.addEventListener('input',dr);dr()};

ILL.regRLC=(()=>{const R=rep(0,30,-.85,1.12,{W:320,H:200,sx:5,sy:.5,m:24,u:0,v:0}),L=[[.12,'#2433a8','pseudo-périodique, R < R_c'],[1,'#2d8a4e','critique, R = R_c'],[2.6,'#c8203a','apériodique, R > R_c']];
 let g=R.g+[10,20,30].map(t=>tx(R.X(t),R.Y(0)+13,t,'middle','var(--soft)',9.5,400)).join('')+tx(R.X(30),R.Y(0)-5,'t (ms)','end','var(--soft)',10,400)+tx(R.X(0)+4,R.Y(1.12)+10,sbs('u','C')+'/ U₀','start','var(--soft)',10,400);
 L.forEach(([l,c,t],i)=>{const P=osc2(l,1,30,.05);g+=`<path d="${ptsPath(R,P.map(p=>[p[0],p[1]]))}" fill="none" stroke="${c}" stroke-width="2.4" ${R.clip}/>`+tx(R.X(30)-2,R.Y(1.12)+10+i*14,t.replace('R_c',sbs('R','c')),'end',c,10)});
 return SVG(`0 0 ${R.W} ${R.H}`,'Décharge d’un condensateur dans une bobine résistive : avec une faible résistance, les oscillations s’amortissent peu à peu, c’est le régime pseudo-périodique. Pour la résistance critique, la tension revient à zéro le plus vite possible sans osciller. Au-delà, elle revient lentement à zéro : c’est le régime apériodique',g)})();

ILL.dephas=(()=>{const x0=15,y0=8,d=25,X=t=>x0+t*25,Y=v=>y0+4*d-v*d;let g=ecran(x0,y0,10,8,d);const T=4,dt=.5;let a='',b='';
 for(let i=0;i<=400;i++){const t=10*i/400;a+=(i?'L':'M')+X(t).toFixed(1)+' '+Y(3*Math.cos(2*Math.PI*t/T)).toFixed(1);b+=(i?'L':'M')+X(t).toFixed(1)+' '+Y(2*Math.cos(2*Math.PI*(t-dt)/T)).toFixed(1)}
 g+=`<path d="${a}" fill="none" stroke="#f4d03f" stroke-width="2"/><path d="${b}" fill="none" stroke="#5dade2" stroke-width="2"/>`;
 const xa=X(4),xb=X(4.5);g+=ln_(xa,y0,xa,y0+8*d,'#ff6b6b',1,'3 3')+ln_(xb,y0,xb,y0+8*d,'#ff6b6b',1,'3 3')+`<path d="M${xa} ${y0+8*d-12}H${xb}" stroke="#ff6b6b" stroke-width="1.4"/>`+tx((xa+xb)/2,y0+8*d-16,'Δt','middle','#ff6b6b',11)
  +ln_(X(0),y0+12,X(4),y0+12,'#fff',1)+tx(X(2),y0+24,'T','middle','#fff',11);
 return SVG('0 0 330 230','Oscillogramme de deux tensions sinusoïdales de même période : en jaune la tension u aux bornes du dipôle, en bleu la tension u_R, image de l’intensité. Les maximums sont décalés de Δt : le déphasage vaut φ = 2π Δt / T. Ici, l’intensité est en retard sur la tension',
  g+tx(15,y0+8*d+16,'en jaune : u ; en bleu : '+sbs('u','R')+'= Ri','start','var(--soft)',10.5,400)+tx(315,y0+8*d+16,'φ = 2π Δt / T','end','var(--ink)',11))})();

ILL.troisdip=(()=>{const pan3=(cx,lab,ang,z,c)=>{const O=[cx-42,ang<0?70:150],L=86,U=[O[0]+L*Math.cos(ang),O[1]-L*Math.sin(ang)-(ang?0:10)];
  let g=fleche(O[0],O[1],O[0]+L,O[1],'var(--soft)',1.8)+tx(O[0]+L,O[1]+(ang<0?-6:16),'I','end','var(--soft)',12)+fleche(O[0],O[1]-(ang?0:10),U[0],U[1],c,3)+tx(U[0]+(ang?8:-4),U[1]+(ang>0?10:ang<0?-2:-6),'U',ang?'start':'end',c,13);
  if(ang)g+=`<path d="M${O[0]+30} ${O[1]}A30 30 0 0 ${ang>0?0:1} ${O[0]} ${O[1]-(ang>0?30:-30)}" fill="none" stroke="var(--ink)" stroke-width="1.2"/>`+tx(O[0]+26,O[1]+(ang>0?-24:34),ang>0?'+π/2':'−π/2','start','var(--ink)',11);
  else g+=tx(O[0]+L/2,O[1]+34,'en phase','middle','var(--ink)',11);
  return g+tx(cx,24,lab,'middle',c,12.5)+tx(cx,ang<0?182:44,z,'middle','var(--ink)',11.5)};
 return SVG('0 0 330 196','Constructions de Fresnel pour trois dipôles, l’intensité servant de référence. Résistor : la tension est en phase avec l’intensité, Z = R. Bobine pure : la tension est en avance de π/2, Z = Lω. Condensateur : la tension est en retard de π/2, Z = 1/(Cω)',
  ln_(112,14,112,190,'var(--rule)',1)+ln_(222,14,222,190,'var(--rule)',1)+pan3(56,'résistor',0,'Z = R','#9a7400')+pan3(167,'bobine pure',Math.PI/2,'Z = Lω','#c8203a')+pan3(278,'condensateur',-Math.PI/2,'Z = 1/(Cω)','#2433a8'))})();

W.fresnelW=el=>{const iF=nid('f'),R=100,L=.5,C=1e-5,U=10;
 el.innerHTML=`<div class="wg"><div class="wctl"><p class="wbig">Dipôle RLC série</p><label for="${iF}">Fréquence f : <b class="vf"></b> Hz</label><input type="range" id="${iF}" min="20" max="200" step="1" value="50"><p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 280 240" role="img" aria-label="Construction de Fresnel du dipôle RLC série : la tension aux bornes du résistor est en phase avec l’intensité, celle de la bobine en avance de π/2, celle du condensateur en retard de π/2. Leur somme donne la tension U et le déphasage φ"></svg></div>`;
 const F=q(el,'input'),S=q(el,'svg'),up=()=>{const f=+F.value,w=2*Math.PI*f,XL=L*w,XC=1/(C*w),Z=Math.hypot(R,XL-XC),I=U/Z,ph=Math.atan2(XL-XC,R),k=6,O=[40,150],ur=R*I*k,ul=XL*I*k,uc=XC*I*k,A=[O[0]+ur,O[1]],B=[A[0],A[1]-ul],Cc=[A[0],B[1]+uc];
  let g=ln_(10,O[1],270,O[1],'var(--rule)',1)+fleche(O[0],O[1],A[0],A[1],'#9a7400',2.6)+fleche(A[0],A[1],B[0],B[1],'#c8203a',2.6)+fleche(B[0]+7,B[1],Cc[0]+7,Cc[1],'#2433a8',2.6)+fleche(O[0],O[1],Cc[0],Cc[1],'var(--ink)',3)
   +tx((O[0]+A[0])/2,O[1]+16,sbs('U','R'),'middle','#9a7400',11)+tx(A[0]-6,(A[1]+B[1])/2,sbs('U','L'),'end','#c8203a',11)+tx(B[0]+14,(B[1]+Cc[1])/2,sbs('U','C'),'start','#2433a8',11)+tx(Cc[0]+8,Cc[1]+(ph>0?-4:14),'U','start','var(--ink)',13)+tx(262,O[1]-6,'I','end','var(--soft)',12);
  if(Math.abs(ph)>.03)g+=`<path d="M${O[0]+30} ${O[1]}A30 30 0 0 ${ph>0?0:1} ${(O[0]+30*Math.cos(ph)).toFixed(1)} ${(O[1]-30*Math.sin(ph)).toFixed(1)}" fill="none" stroke="var(--ink)" stroke-width="1.2"/>`+tx(O[0]+38*Math.cos(ph/2)+2,O[1]-38*Math.sin(ph/2)+4,'φ','start','var(--ink)',12);
  S.innerHTML=g;q(el,'.vf').textContent=f;const f0=1/(2*Math.PI*Math.sqrt(L*C));
  q(el,'.wnote').innerHTML=`R = 100 Ω, L = 0,5 H, C = 10 µF, U = 10 V.<br>Lω = ${nfr(XL,0)} Ω ; 1/(Cω) = ${nfr(XC,0)} Ω ; Z = ${nfr(Z,0)} Ω ; I = ${nfr(I*1000,1)} mA ; φ = ${nfr(ph*180/Math.PI,0)}°.<br>`+(Math.abs(f-f0)<1?'<b>Résonance</b> : U est en phase avec I, Z = R.':f<f0?'Circuit <b>capacitif</b> : i est en avance sur u.':'Circuit <b>inductif</b> : i est en retard sur u.')+` Fréquence propre : ${nfr(f0,1)} Hz.`};
 F.addEventListener('input',up);up()};

W.reson=el=>{const iR=nid('R'),L=.5,C=1e-5,U=10,w0=1/Math.sqrt(L*C),f0=w0/(2*Math.PI);
 el.innerHTML=`<div class="wg col"><div class="wctl"><label for="${iR}">Résistance R : <b class="vR"></b> Ω</label><input type="range" id="${iR}" min="20" max="100" step="5" value="40"></div>
 <svg class="wsvg wide" viewBox="0 0 330 214" role="img" aria-label="Courbe de résonance d’un circuit RLC série alimenté sous tension efficace constante : l’intensité efficace passe par un maximum à la fréquence propre. La bande passante est l’intervalle où l’intensité dépasse le maximum divisé par racine de deux ; elle s’élargit quand R augmente"></svg><p class="wnote"></p></div>`;
 const Rs=q(el,'input'),S=q(el,'svg'),G=rep(0,150,0,.55,{W:330,H:210,sx:25,sy:.1,m:30,u:0,v:0}),
 dr=()=>{const R=+Rs.value,I=f=>{const w=2*Math.PI*f;return U/Math.hypot(R,L*w-1/(C*w))},a=R/(2*L),w1=-a+Math.sqrt(a*a+w0*w0),w2=a+Math.sqrt(a*a+w0*w0),f1=w1/(2*Math.PI),f2=w2/(2*Math.PI),I0=U/R,Q=f0/(f2-f1);
  let g=G.g+[25,50,75,100,125,150].map(f=>tx(G.X(f),G.Y(0)+14,f,'middle','var(--soft)',9.5,400)).join('')+[.1,.2,.3,.4,.5].map(v=>tx(G.X(0)-4,G.Y(v)+3,nfr(v,1),'end','var(--soft)',9.5,400)).join('')+tx(G.X(150),G.Y(0)+27,'f (Hz)','end','var(--soft)',10,400)+tx(G.X(0)+4,G.Y(.55)+10,'I (A)','start','var(--soft)',10,400)
   +`<rect x="${G.X(f1)}" y="${G.Y(.55)}" width="${G.X(f2)-G.X(f1)}" height="${G.Y(0)-G.Y(.55)}" fill="#2d8a4e" fill-opacity=".1"/>`+ln_(G.X(0),G.Y(I0/Math.SQRT2),G.X(150),G.Y(I0/Math.SQRT2),'#2d8a4e',1,'4 3')+ln_(G.X(f0),G.Y(0),G.X(f0),G.Y(I0),'var(--soft)',1,'3 3')
   +cb_(G,f=>f>.5?I(f):0,'#2433a8',2.8,400)+tx(G.X(f0)+4,G.Y(I0)-6,'I₀ = U/R','start','#2433a8',10.5)+tx(G.X(150)-2,G.Y(I0/Math.SQRT2)-5,'I₀/√2','end','#2d8a4e',10.5)+tx(G.X(f0),G.Y(0)-6,'f₀','middle','var(--ink)',11);
  S.innerHTML=g;q(el,'.vR').textContent=R;
  q(el,'.wnote').innerHTML=`L = 0,5 H, C = 10 µF, U = 10 V : f₀ = ${nfr(f0,1)} Hz et I₀ = ${nfr(I0,2)} A.<br>Bande passante : f₁ = ${nfr(f1,1)} Hz, f₂ = ${nfr(f2,1)} Hz, Δf = R/(2πL) = <b>${nfr(f2-f1,1)} Hz</b> ; facteur de qualité Q = f₀/Δf = <b>${nfr(Q,1)}</b>. Plus R est petite, plus la résonance est aiguë.`};
 Rs.addEventListener('input',dr);dr()};

ILL.bande=(()=>{const G=rep(0,10,0,1.15,{W:320,H:200,sx:1,sy:.5,m:26,u:0,v:0}),f0=5,Qf=3.2,I=f=>f>.05?1/Math.sqrt(1+Qf*Qf*(f/f0-f0/f)**2):0,b=Math.SQRT1_2,a=f0/(2*Qf),f1=-a+Math.sqrt(a*a+f0*f0),f2=a+Math.sqrt(a*a+f0*f0);
 let g=G.g+`<rect x="${G.X(f1)}" y="${G.Y(1.15)}" width="${G.X(f2)-G.X(f1)}" height="${G.Y(0)-G.Y(1.15)}" fill="#2d8a4e" fill-opacity=".1"/>`+ln_(G.X(0),G.Y(b),G.X(10),G.Y(b),'#2d8a4e',1,'4 3')+cb_(G,I,'#2433a8',2.8,400)
  +[f1,f0,f2].map(f=>ln_(G.X(f),G.Y(0),G.X(f),G.Y(I(f)),'var(--soft)',1,'3 3')).join('')+tx(G.X(f1),G.Y(0)+14,'f₁','middle','var(--ink)',11)+tx(G.X(f0),G.Y(0)+14,'f₀','middle','var(--ink)',11)+tx(G.X(f2),G.Y(0)+14,'f₂','middle','var(--ink)',11)
  +tx(G.X(0)-4,G.Y(1)+4,'I₀','end','var(--ink)',11)+tx(G.X(0)-4,G.Y(b)+4,'I₀/√2','end','#2d8a4e',9.5)+`<path d="M${G.X(f1)} ${G.Y(.25)}H${G.X(f2)}" stroke="#2d8a4e" stroke-width="1.4"/>`+tx(G.X(f0),G.Y(.25)-5,'Δf','middle','#2d8a4e',11)
  +tx(G.X(10)-2,G.Y(1.05),'Δf = f₂ − f₁ = R / 2πL','end','var(--ink)',10.5)+tx(G.X(10)-2,G.Y(.92),'Q = f₀ / Δf','end','var(--ink)',10.5)+tx(G.X(10),G.Y(0)-6,'f','end','var(--soft)',10,400);
 return SVG(`0 0 ${G.W} ${G.H}`,'Courbe de résonance : l’intensité efficace est maximale, égale à I₀ = U/R, à la fréquence propre f₀. Entre f₁ et f₂, elle reste supérieure à I₀/√2 : c’est la bande passante, de largeur Δf = R / (2πL). Le facteur de qualité Q = f₀/Δf mesure l’acuité de la résonance',g)})();

/* oscm : oscillations mécaniques */
const ressH=(x1,x2,y,n=12,a=8)=>{const h=(x2-x1-12)/n;let d=`M${x1} ${y}H${x1+6}`;for(let i=0;i<n;i++)d+=`L${(x1+6+h*(i+.5)).toFixed(1)} ${y+(i%2?-a:a)}`;return`<path d="${d}L${x2-6} ${y}H${x2}" fill="none" stroke="var(--ink)" stroke-width="1.6"/>`};
const mur=(x,y1,y2)=>`<path d="M${x} ${y1}V${y2}" stroke="var(--ink)" stroke-width="3"/>`+[...Array(Math.floor((y2-y1)/10))].map((_,i)=>ln_(x,y1+5+i*10,x-7,y1+12+i*10,'var(--soft)',1)).join('');

ILL.pelast=(()=>{const y=96,O=176,x=O+52;let g=mur(30,50,116)+`<path d="M24 116H320" stroke="var(--ink)" stroke-width="2"/>`+ressH(30,x-20,y,12,8)+`<rect x="${x-20}" y="${y-20}" width="40" height="40" rx="4" fill="#c29200" fill-opacity=".35" stroke="#9a7400" stroke-width="2"/>`+tx(x,y+5,'S','middle','var(--ink)',13);
 g+=fleche(x+12,y,x+12,y+44,'#2433a8',2.4)+tx(x+18,y+44,'P','start','#2433a8',12)+fleche(x-12,y,x-12,y-46,'#9a7400',2.4)+tx(x-18,y-38,'R','end','#9a7400',12)+fleche(x-20,y+13,x-64,y+13,'#c8203a',2.6)+tx(x-56,y+28,'T','middle','#c8203a',12)
  +fleche(40,150,320,150,'var(--ink)',1.2)+tx(320,144,'x','end','var(--ink)',12)+ln_(O,145,O,155,'var(--ink)',1.6)+tx(O,168,'O','middle','var(--ink)',12)+ln_(x,145,x,155,'#2d8a4e',1.6)+tx(x,168,'x','middle','#2d8a4e',12)+`<path d="M${O} 158H${x}" stroke="#2d8a4e" stroke-width="1.4" stroke-dasharray="3 2"/>`
  +ln_(O,48,O,145,'var(--soft)',1,'3 3')+tx(O,42,'équilibre','middle','var(--soft)',10,400)+tx(320,30,'T = −kx : vers O','end','#c8203a',11);
 return SVG('0 0 330 180','Pendule élastique horizontal : un solide S, attaché à un ressort de raideur k, glisse sans frottement sur un plan horizontal. L’origine O est la position d’équilibre. Écarté de x, le solide subit son poids, la réaction du support et la tension du ressort T = −kx, dirigée vers O',g)})();

W.oscres=el=>{const iM=nid('m'),iK=nid('k'),iX=nid('X'),y=60;let t=0,run=true,hist=[];
 el.innerHTML=`<div class="wg col"><div class="wctl row2"><div><label for="${iM}">Masse m : <b class="vm"></b> g</label><input type="range" id="${iM}" min="100" max="800" step="50" value="200"><label for="${iK}">Raideur k : <b class="vk"></b> N/m</label><input type="range" id="${iK}" min="10" max="80" step="5" value="20"></div><div><label for="${iX}">Amplitude X<sub>m</sub> : <b class="vX"></b> cm</label><input type="range" id="${iX}" min="1" max="5" step="0.5" value="3">${btns(['pa','Pause'])}</div></div>
 <svg class="wsvg wide" viewBox="0 0 330 230" role="img" aria-label="Un solide attaché à un ressort oscille horizontalement, et la courbe de sa position en fonction du temps se trace en dessous. La période dépend de la masse et de la raideur, pas de l’amplitude"></svg><p class="wnote"></p></div>`;
 const M=q(el,'#'+iM),K=q(el,'#'+iK),Xs=q(el,'#'+iX),S=q(el,'svg'),G=rep(0,4,-5.5,5.5,{W:330,H:130,sx:.5,sy:5,m:20,u:0,v:0}),
 par=()=>{const m=+M.value/1000,k=+K.value;return{m,k,w:Math.sqrt(k/m),X:+Xs.value}},
 dr=()=>{const{m,k,w,X}=par(),x=X*Math.cos(w*t),O=175,px=O+x*12;
  let g=mur(22,30,90)+`<path d="M18 90H322" stroke="var(--ink)" stroke-width="1.6"/>`+ressH(22,px-18,y,14,7)+`<rect x="${px-18}" y="${y-18}" width="36" height="36" rx="4" fill="#c29200" fill-opacity=".35" stroke="#9a7400" stroke-width="2"/>`+ln_(O,92,O,100,'var(--ink)',1.4)+tx(O,110,'O','middle','var(--ink)',10);
  const T0=2*Math.PI/w,tw=t%4;g+=pan(G,0,100,tx(G.X(4),G.Y(0)-5,'t (s)','end','var(--soft)',10,400)+[1,2,3,4].map(s=>tx(G.X(s),G.Y(0)+12,s,'middle','var(--soft)',9,400)).join('')+tx(G.X(0)+4,G.Y(5.5)+9,'x (cm)','start','var(--soft)',10,400)
   +cb_(G,s=>s<=tw?X*Math.cos(w*(t-tw+s)):NaN,'#2433a8',2.2,400)+dot(G.X(tw),G.Y(x),'#c8203a',3.5));
  S.innerHTML=g;q(el,'.vm').textContent=M.value;q(el,'.vk').textContent=K.value;q(el,'.vX').textContent=nfr(X,1);
  q(el,'.wnote').innerHTML=`ω₀ = √(k/m) = ${nfr(w,2)} rad/s ; <b>T₀ = 2π√(m/k) = ${nfr(T0,2)} s</b>. Vitesse maximale V<sub>m</sub> = X<sub>m</sub>ω₀ = ${nfr(X/100*w,2)} m/s. Change l’amplitude : la période ne bouge pas.`};
 [M,K,Xs].forEach(x=>x.addEventListener('input',()=>{t=0;dr()}));q(el,'.pa').onclick=()=>{run=!run;q(el,'.pa').textContent=run?'Pause':'Reprendre'};
 dr();anime(el,dt=>{if(!run)return;t+=Math.min(dt,.05);dr()})};

ILL.energie2=(()=>{const G=rep(-1.25,1.25,0,1.25,{W:320,H:210,sx:.25,sy:.25,m:24,u:0,v:0}),x=.55,ep=x*x;
 let g=G.g+cb_(G,s=>s*s,'#2433a8',2.6)+ln_(G.X(-1),G.Y(1),G.X(1),G.Y(1),'var(--ink)',2.2)+ln_(G.X(x),G.Y(0),G.X(x),G.Y(1),'var(--soft)',1,'3 3')
  +`<path d="M${G.X(x)+6} ${G.Y(0)}V${G.Y(ep)}" stroke="#2433a8" stroke-width="6"/><path d="M${G.X(x)+6} ${G.Y(ep)}V${G.Y(1)}" stroke="#c8203a" stroke-width="6"/>`
  +tx(G.X(x)+14,G.Y(ep/2)+4,sbs('E','p'),'start','#2433a8',12)+tx(G.X(x)+14,G.Y((1+ep)/2)+4,sbs('E','c'),'start','#c8203a',12)+tx(G.X(-.1),G.Y(1)-7,sbs('E','m')+'= ½kX<tspan dy="3" font-size="8">m</tspan><tspan dy="-3">²</tspan>','middle','var(--ink)',12)
  +tx(G.X(-1),G.Y(0)+14,'−X','middle','var(--ink)',11)+tx(G.X(1),G.Y(0)+14,'X','middle','var(--ink)',11)+tx(G.X(0),G.Y(0)+14,'0','middle','var(--ink)',11)+tx(G.X(x),G.Y(0)+14,'x','middle','var(--soft)',11)+tx(G.X(1.25),G.Y(0)-6,'x','end','var(--soft)',10,400)
  +dot(G.X(-1),G.Y(1),'#2433a8',3.5)+dot(G.X(1),G.Y(1),'#2433a8',3.5)+tx(G.X(-.64),G.Y(.24),sbs('E','p')+'= ½kx²','end','#2433a8',11);
 return SVG(`0 0 ${G.W} ${G.H}`,'Énergies d’un pendule élastique sans frottement : l’énergie potentielle élastique ½kx² est une parabole ; l’énergie mécanique est constante, égale à ½kX². En chaque position, l’énergie cinétique est la différence entre les deux. Aux extrémités, elle est nulle ; à l’équilibre, elle est maximale',g)})();

ILL.pvert=(()=>{const top=24,l0=70,d0=36,xx=24,col=(cx,L,lab,fl)=>{let g=`<path d="M${cx-24} ${top}H${cx+24}" stroke="var(--ink)" stroke-width="3"/>`+`<path d="${ressort(cx,top,top+L,10,8)}" fill="none" stroke="var(--ink)" stroke-width="1.6"/>`;
   if(fl)g+=`<rect x="${cx-15}" y="${top+L}" width="30" height="26" rx="3" fill="#c29200" fill-opacity=".35" stroke="#9a7400" stroke-width="2"/>`;return g+tx(cx,212,lab,'middle','var(--ink)',10.5)};
 let g=col(50,l0,'ressort à vide',0)+col(165,l0+d0,'équilibre',1)+col(280,l0+d0+xx,'écarté de x',1);
 g+=ln_(18,top+l0,312,top+l0,'var(--soft)',1,'3 3')+ln_(140,top+l0+d0,312,top+l0+d0,'var(--soft)',1,'3 3')+`<path d="M196 ${top+l0}V${top+l0+d0}" stroke="#2d8a4e" stroke-width="1.6"/>`+tx(200,top+l0+d0/2+4,'Δℓ₀','start','#2d8a4e',11)
  +`<path d="M311 ${top+l0+d0}V${top+l0+d0+xx}" stroke="#c8203a" stroke-width="1.6"/>`+tx(314,top+l0+d0+xx/2+4,'x','start','#c8203a',11)
  +fleche(165,top+l0+d0+13,165,top+l0+d0+60,'#2433a8',2.4)+tx(171,top+l0+d0+58,'P','start','#2433a8',12)+fleche(165,top+l0+d0,165,top+l0+d0-34,'#c8203a',2.4)+tx(171,top+l0+d0-26,'T₀','start','#c8203a',12)
  +tx(165,200,'kΔℓ₀ = mg','middle','var(--ink)',11);
 return SVG('0 0 330 222','Pendule élastique vertical. À vide, le ressort a sa longueur naturelle. À l’équilibre, il est allongé de Δℓ₀ et la tension compense le poids : kΔℓ₀ = mg. Écarté de x à partir de cette position, le solide oscille autour d’elle avec la même période qu’un pendule horizontal',g)})();

W.pendS=el=>{const iL=nid('l');let g0=9.8,t=0,run=true;
 el.innerHTML=`<div class="wg"><div class="wctl"><p class="wbig">Pendule simple</p><label for="${iL}">Longueur ℓ : <b class="vl"></b> m</label><input type="range" id="${iL}" min="0.2" max="2" step="0.05" value="1">${btns(['te','Sur la Terre'],['lu','Sur la Lune'],['pa','Pause'])}<p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 240 236" role="img" aria-label="Un pendule simple oscille avec une faible amplitude. Sa période dépend de sa longueur et de l’intensité de la pesanteur, pas de sa masse"></svg></div>`;
 const Ls=q(el,'input'),S=q(el,'svg'),bt=[q(el,'.te'),q(el,'.lu')],
 dr=()=>{const l=+Ls.value,w=Math.sqrt(g0/l),th=.17*Math.cos(w*t),Lp=20+l*85,O=[120,16],M=[O[0]+Lp*Math.sin(th),O[1]+Lp*Math.cos(th)];
  S.innerHTML=`<path d="M70 ${O[1]}H170" stroke="var(--ink)" stroke-width="3"/>`+ln_(O[0],O[1],O[0],O[1]+Lp+14,'var(--rule)',1,'4 3')+ln_(O[0],O[1],M[0],M[1],'var(--ink)',1.4)+`<circle cx="${M[0].toFixed(1)}" cy="${M[1].toFixed(1)}" r="9" fill="#c27a2c"/>`+tx(232,228,'θ ≈ 10°','end','var(--soft)',10,400);
  q(el,'.vl').textContent=nfr(l,2);bt.forEach(b=>b.setAttribute('aria-pressed',(b.classList.contains('te')&&g0==9.8)||(b.classList.contains('lu')&&g0==1.6)));
  q(el,'.wnote').innerHTML=`g = ${nfr(g0,1)} N/kg : <b>T₀ = 2π√(ℓ/g) = ${nfr(2*Math.PI/w,2)} s</b>.<br>La masse n’intervient pas ; quadrupler la longueur double la période.`};
 Ls.addEventListener('input',()=>{t=0;dr()});q(el,'.te').onclick=()=>{g0=9.8;t=0;dr()};q(el,'.lu').onclick=()=>{g0=1.6;t=0;dr()};q(el,'.pa').onclick=()=>{run=!run;q(el,'.pa').textContent=run?'Pause':'Reprendre'};
 dr();anime(el,dt=>{if(!run)return;t+=Math.min(dt,.05);dr()})};

W.amortW=el=>{const iH=nid('h'),m=.2,k=20,w0=10;
 el.innerHTML=`<div class="wg col"><div class="wctl"><label for="${iH}">Coefficient de frottement h : <b class="vh"></b> kg/s</label><input type="range" id="${iH}" min="0" max="8" step="0.1" value="0.4"></div>
 <svg class="wsvg wide" viewBox="0 0 330 210" role="img" aria-label="Position d’un pendule élastique amorti par un frottement fluide, en fonction du temps. Avec un faible frottement, les oscillations s’amortissent lentement à l’intérieur d’une enveloppe exponentielle ; avec un fort frottement, le solide revient à l’équilibre sans osciller"></svg><p class="wnote"></p></div>`;
 const H=q(el,'input'),S=q(el,'svg'),G=rep(0,4,-1.1,1.3,{W:330,H:200,sx:.5,sy:.5,m:26,u:0,v:0}),
 dr=()=>{const h=+H.value,lam=h/(2*m),P=osc2(lam,w0,4,.004),hc=2*Math.sqrt(k*m);
  let g=G.g+[1,2,3,4].map(s=>tx(G.X(s),G.Y(0)+13,s,'middle','var(--soft)',9.5,400)).join('')+tx(G.X(4),G.Y(0)-5,'t (s)','end','var(--soft)',10,400)+tx(G.X(0)+8,G.Y(1.3)+10,'x / X₀','start','var(--soft)',10,400);
  if(lam>0&&lam<w0)g+=cb_(G,s=>Math.exp(-lam*s),'#c8203a',1.2)+cb_(G,s=>-Math.exp(-lam*s),'#c8203a',1.2);
  g+=`<path d="${ptsPath(G,P.map(p=>[p[0],p[1]]))}" fill="none" stroke="#2433a8" stroke-width="2.6" ${G.clip}/>`;
  S.innerHTML=g;q(el,'.vh').textContent=nfr(h,1);
  q(el,'.wnote').innerHTML=`m = 0,2 kg et k = 20 N/m : T₀ = 0,63 s. Frottement critique : h<sub>c</sub> = 2√(km) = ${nfr(hc,0)} kg/s.<br>`+(h==0?'Sans frottement : oscillations sinusoïdales de période T₀.':h<hc?`Régime <b>pseudo-périodique</b> : pseudo-période T = ${nfr(2*Math.PI/Math.sqrt(w0*w0-lam*lam),3)} s, un peu plus que T₀. L’amplitude décroît suivant l’enveloppe en rouge.`:'Régime <b>apériodique</b> : le solide revient à l’équilibre sans osciller.')};
 H.addEventListener('input',dr);dr()};

ILL.amort=(()=>{let g=`<rect x="40" y="26" width="140" height="34" rx="8" fill="#2433a8" fill-opacity=".18" stroke="#2433a8" stroke-width="2"/>`+tx(110,48,'caisse','middle','#2433a8',11)
  +`<path d="${ressort(80,60,140,8,10)}" fill="none" stroke="var(--ink)" stroke-width="1.8"/><rect x="128" y="70" width="18" height="40" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.8"/><path d="M137 60V92M129 92H145M137 110V140" stroke="var(--ink)" stroke-width="1.8"/>`
  +`<path d="M60 140H160" stroke="var(--ink)" stroke-width="3"/><circle cx="110" cy="164" r="24" fill="var(--ink)" fill-opacity=".85"/><circle cx="110" cy="164" r="9" fill="var(--paper)"/>`+tx(70,104,'ressort','end','var(--ink)',10)+tx(152,96,'amortisseur','start','var(--ink)',10)
  +tx(110,206,'amortisseur : proche du régime critique','middle','var(--soft)',10,400);
 g+=`<rect x="200" y="110" width="128" height="70" fill="#2fb7ff" fill-opacity=".18"/><path d="M200 110H328" stroke="#2fb7ff" stroke-width="1.6"/><rect x="250" y="76" width="28" height="64" rx="4" fill="#c29200" fill-opacity=".4" stroke="#9a7400" stroke-width="1.8"/>`
  +fleche(264,140,264,166,'#2433a8',2.2)+tx(270,166,'P','start','#2433a8',11)+fleche(256,140,256,92,'#2d8a4e',2.2)+tx(286,98,'poussée','start','#2d8a4e',10)+tx(264,206,'flotteur : il oscille','middle','var(--soft)',10,400)+tx(264,220,'autour de l’équilibre','middle','var(--soft)',10,400);
 return SVG('0 0 330 224','Deux oscillateurs de la vie courante. À gauche, la suspension d’une voiture : un ressort et un amortisseur, réglé près du régime critique pour que la caisse revienne vite à l’équilibre sans osciller. À droite, un flotteur enfoncé puis lâché oscille verticalement : la poussée d’Archimède joue le rôle de la force de rappel',g)})();
/* fin P5b */
/* lot P5c */
/* interf : interférences lumineuses */
const coulL=(l,a=1)=>{let r=0,g=0,b=0;if(l<440){r=(440-l)/60;b=1}else if(l<490){g=(l-440)/50;b=1}else if(l<510){g=1;b=(510-l)/20}else if(l<580){r=(l-510)/70;g=1}else if(l<645){r=1;g=(645-l)/65}else r=1;const f=l<420?.3+.7*Math.max(0,l-380)/40:l>700?.3+.7*Math.max(0,780-l)/80:1;return[r*f*a,g*f*a,b*f*a]};
const rgbV=v=>`rgb(${v.map(x=>Math.round(255*Math.pow(Math.max(0,Math.min(1,x)),.8))).join(',')})`;
const rgbL=(l,a=1)=>rgbV(coulL(l,a));
const DOM=[[-12,-11,'γ','#7d5ba6'],[-11,-8,'X','#5b6fa6'],[-8,Math.log10(4e-7),'UV','#8f6bd6'],[Math.log10(4e-7),Math.log10(8e-7),'visible',''],[Math.log10(8e-7),-3,'IR','#c0504d'],[-3,-1,'micro-ondes','#d9893b'],[-1,3,'radio','#6f8a3b']];
const arc_=(cx,cy,r,a1,a2,c,w=1.4,o=1)=>`<path d="M${(cx+r*Math.cos(a1)).toFixed(1)} ${(cy+r*Math.sin(a1)).toFixed(1)}A${r} ${r} 0 0 1 ${(cx+r*Math.cos(a2)).toFixed(1)} ${(cy+r*Math.sin(a2)).toFixed(1)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-opacity="${o}"/>`;

ILL.onde2=(()=>{const y0=86,A=26,L=100,x0=24,Y=x=>y0-A*Math.sin(2*Math.PI*(x-x0)/L);let d='';for(let x=x0;x<=314;x+=2)d+=(x==x0?'M':'L')+x+' '+Y(x).toFixed(1);
 let g=`<path d="${d}" fill="none" stroke="var(--ink)" stroke-width="2.4"/>`+fleche(12,y0,12,y0-30,'#c8203a',1.6)+fleche(12,y0,12,y0+30,'#c8203a',1.6)+tx(6,y0+46,'source','start','#c8203a',10);
 const xa=x0+25,xb=xa+L,xc=xb+L/2;g+=`<path d="M${xa} 46H${xb}M${xa} 41V51M${xb} 41V51" stroke="#2d8a4e" stroke-width="1.4"/>`+tx((xa+xb)/2,40,'λ','middle','#2d8a4e',13)
  +dot(xa,Y(xa),'#2d8a4e',4.5)+dot(xb,Y(xb),'#2d8a4e',4.5)+dot(xc,Y(xc),'#c8203a',4.5)+tx(xa-8,Y(xa)+4,'A','end','#2d8a4e',12)+tx(xb+8,Y(xb)+4,'B','start','#2d8a4e',12)+tx(xc,Y(xc)+20,'C','middle','#c8203a',12)
  +fleche(252,130,316,130,'#2433a8',2)+tx(284,145,'propagation','middle','#2433a8',10)+tx(318,22,'λ = vT = v / N','end','var(--ink)',12)
  +tx(14,156,'A et B : en phase ; B et C : en opposition','start','var(--soft)',10,400);
 return SVG('0 0 330 164','Onde sinusoïdale le long d’une corde, à un instant donné. La longueur d’onde λ est la distance entre deux crêtes successives : c’est la distance parcourue par l’onde pendant une période, λ = vT. Les points A et B, distants de λ, vibrent en phase ; B et C, distants de λ/2, vibrent en opposition de phase',g)})();

W.cuveW=el=>{const iL=nid('l'),iA=nid('a');let ph=0,lig=true;
 el.innerHTML=`<div class="wg col"><div class="wctl row2"><div><label for="${iL}">Longueur d’onde λ : <b class="vl"></b> cm</label><input type="range" id="${iL}" min="0.8" max="2.4" step="0.1" value="1.4"></div><div><label for="${iA}">Distance S₁S₂ : <b class="va"></b> cm</label><input type="range" id="${iA}" min="3" max="9" step="0.5" value="6">${btns(['li','Lignes de repos'])}</div></div>
 <svg class="wsvg wide" viewBox="0 0 330 230" role="img" aria-label="Cuve à ondes vue de dessus : deux pointes S1 et S2 frappent l’eau en même temps et émettent des ondes circulaires. Les crêtes sont dessinées en trait plein, les creux en pointillé. Les points où une crête rencontre un creux restent immobiles : ils forment des lignes de repos, des branches d’hyperboles"></svg><p class="wnote"></p></div>`;
 const Ls=q(el,'#'+iL),As=q(el,'#'+iA),S=q(el,'svg'),cl=nid('cl'),cx=165,ys=36,R=[10,10,320,220],
 hyp=(dl,c)=>{const A=Math.abs(dl)/2,B=Math.sqrt(c*c-A*A),sg=dl>0?-1:1;let d='';for(let v=-30;v<=190;v+=3){const u=A*Math.sqrt(1+v*v/(B*B));d+=(d?'L':'M')+(cx+sg*u).toFixed(1)+' '+(ys+v).toFixed(1)}return d},
 dr=()=>{const l=+Ls.value*10,a=+As.value*10,c=a/2,S1=[cx-c,ys],S2=[cx+c,ys];
  let g=`<defs><clipPath id="${cl}"><rect x="${R[0]}" y="${R[1]}" width="${R[2]-R[0]}" height="${R[3]-R[1]}" rx="6"/></clipPath></defs><rect x="${R[0]}" y="${R[1]}" width="${R[2]-R[0]}" height="${R[3]-R[1]}" rx="6" fill="#2fb7ff" fill-opacity=".1" stroke="var(--rule)"/><g clip-path="url(#${cl})">`;
  [S1,S2].forEach(s=>{for(let n=0;n*l<380;n++){const r=(n+ph)*l,r2=(n+ph+.5)*l;if(r>1)g+=`<circle cx="${s[0]}" cy="${s[1]}" r="${r.toFixed(1)}" fill="none" stroke="#2433a8" stroke-opacity=".45" stroke-width="1.3"/>`;g+=`<circle cx="${s[0]}" cy="${s[1]}" r="${r2.toFixed(1)}" fill="none" stroke="#2433a8" stroke-opacity=".22" stroke-width="1" stroke-dasharray="3 3"/>`}});
  let nb=0;if(lig){for(let k=-20;k<20;k++){const dl=(k+.5)*l;if(Math.abs(dl)<a){nb++;g+=`<path d="${hyp(dl,c)}" fill="none" stroke="#c8203a" stroke-width="2"/>`}}g+=ln_(cx,ys-30,cx,R[3],'#2d8a4e',1.6,'5 4')}
  g+='</g>'+dot(S1[0],S1[1],'var(--ink)',4)+dot(S2[0],S2[1],'var(--ink)',4)+tx(S1[0]-6,S1[1]-6,'S₁','end','var(--ink)',11)+tx(S2[0]+6,S2[1]-6,'S₂','start','var(--ink)',11);
  S.innerHTML=g;q(el,'.vl').textContent=nfr(l/10,1);q(el,'.va').textContent=nfr(a/10,1);q(el,'.li').setAttribute('aria-pressed',lig);
  q(el,'.wnote').innerHTML=(lig?`<b style="color:#c8203a">${nb} lignes de repos</b> : d₂ − d₁ = (k + ½)λ, les ondes arrivent en opposition. En vert, la médiatrice : d₂ − d₁ = 0, amplitude maximale.`:'Une crête rencontre une crête : amplitude maximale ; une crête rencontre un creux : repos.')+` Plus λ est petite devant S₁S₂, plus il y a de lignes.`};
 [Ls,As].forEach(x=>x.addEventListener('input',dr));q(el,'.li').onclick=()=>{lig=!lig;dr()};dr();anime(el,dt=>{ph=(ph+dt*.7)%1;dr()})};

ILL.diffrL=(()=>{const rouge='#c8203a';let g='';
 for(let x=14;x<=62;x+=12)g+=ln_(x,36,x,134,rouge,1.6);g+=`<rect x="70" y="16" width="8" height="40" fill="var(--ink)"/><rect x="70" y="114" width="8" height="40" fill="var(--ink)"/>`;for(let x=90;x<=150;x+=12)g+=ln_(x,56,x,114,rouge,1.6);
 for(let x=180;x<=222;x+=12)g+=ln_(x,36,x,134,rouge,1.6);g+=`<rect x="234" y="16" width="8" height="65" fill="var(--ink)"/><rect x="234" y="89" width="8" height="65" fill="var(--ink)"/>`;for(let r=12;r<=84;r+=12)g+=arc_(242,85,r,-1.35,1.35,rouge,1.6);
 g+=tx(80,170,'fente large : faisceau rectiligne','middle','var(--ink)',10.5)+tx(254,170,'fente fine : diffraction','middle','var(--ink)',10.5)+ln_(166,14,166,176,'var(--rule)',1);
 return SVG('0 0 330 178','Diffraction de la lumière. À gauche, une onde plane traverse une large ouverture : le faisceau reste limité, rectiligne. À droite, la fente est très fine : derrière elle, l’onde s’étale dans toutes les directions, comme une onde circulaire issue de la fente',g)})();

ILL.youngD=(()=>{const xs=110,xe=284,y1=86,y2=114;let g=`<polygon points="40,100 ${xs},${y1-6} ${xs},${y2+6}" fill="#f4c430" fill-opacity=".22"/><polygon points="${xs},${y1} ${xe},22 ${xe},170" fill="#f4c430" fill-opacity=".2"/><polygon points="${xs},${y2} ${xe},30 ${xe},178" fill="#f4c430" fill-opacity=".2"/>`;
 g+=`<rect x="36" y="20" width="6" height="76" fill="var(--ink)"/><rect x="36" y="104" width="6" height="76" fill="var(--ink)"/><rect x="${xs-3}" y="16" width="6" height="${y1-18}" fill="var(--ink)"/><rect x="${xs-3}" y="${y1+2}" width="6" height="${y2-y1-4}" fill="var(--ink)"/><rect x="${xs-3}" y="${y2+2}" width="6" height="${182-y2}" fill="var(--ink)"/>`;
 for(let y=26;y<176;y+=2){const I=Math.cos(Math.PI*(y-100)/12)**2;g+=`<rect x="${xe}" y="${y}" width="9" height="2.2" fill="#c8203a" fill-opacity="${(.08+.92*I).toFixed(2)}"/>`}
 g+=ln_(xe,14,xe,186,'var(--ink)',1.6)+ln_(42,100,xe,100,'var(--soft)',1,'4 3')+tx(30,96,'S','end','var(--ink)',12)+tx(xs-6,y1-6,'S₁','end','var(--ink)',11)+tx(xs-6,y2+16,'S₂','end','var(--ink)',11)
  +`<path d="M${xs+10} ${y1}V${y2}" stroke="#2d8a4e" stroke-width="1.4"/>`+tx(xs+14,104,'a','start','#2d8a4e',12)+`<path d="M${xs} 194H${xe}M${xs} 189V199M${xe} 189V199" stroke="#2d8a4e" stroke-width="1.4"/>`+tx((xs+xe)/2,189,'D','middle','#2d8a4e',12)
  +tx(xe+12,104,'O','start','var(--ink)',11)+fleche(xe+24,100,xe+24,30,'var(--ink)',1.2)+tx(xe+30,40,'x','start','var(--ink)',11)+tx(xe-2,12,'écran','end','var(--soft)',10,400)
  +tx(232,128,'champ','middle','#9a7400',10)+tx(232,140,'d’interférences','middle','#9a7400',10);
 return SVG('0 0 330 202','Dispositif des fentes de Young : une source S éclaire deux fentes fines S1 et S2, distantes de a. Les faisceaux diffractés par les deux fentes se superposent dans le champ d’interférences. Sur l’écran, placé à la distance D, on observe des franges brillantes et obscures équidistantes ; la frange centrale, en O, est brillante',g)})();

ILL.marche=(()=>{const S1=[60,78],S2=[60,122],xe=286,M=[xe,44];let g=ln_(xe,16,xe,190,'var(--ink)',1.6)+ln_(60,100,xe,100,'var(--soft)',1,'4 3')+ln_(S1[0],S1[1],xe,S1[1],'var(--soft)',1,'2 3')+ln_(S2[0],S2[1],xe,S2[1],'var(--soft)',1,'2 3')
  +ln_(S1[0],S1[1],M[0],M[1],'#2433a8',2)+ln_(S2[0],S2[1],M[0],M[1],'#c8203a',2)+dot(S1[0],S1[1],'var(--ink)',3.5)+dot(S2[0],S2[1],'var(--ink)',3.5)+dot(M[0],M[1],'var(--ink)',3.5)
  +tx(54,74,'S₁','end','var(--ink)',11)+tx(54,134,'S₂','end','var(--ink)',11)+tx(279,38,'M','end','var(--ink)',12)+tx(279,113,'O','end','var(--ink)',11)+tx(279,92,'H₁','end','var(--soft)',10,400)+tx(279,136,'H₂','end','var(--soft)',10,400)
  +tx(172,54,'d₁','middle','#2433a8',12)+tx(190,96,'d₂','middle','#c8203a',12)+`<path d="M298 100V44M293 100H303M293 44H303" stroke="#2d8a4e" stroke-width="1.4"/>`+tx(304,76,'x','start','#2d8a4e',12)
  +`<path d="M44 78V122M39 78H49M39 122H49" stroke="#2d8a4e" stroke-width="1.4"/>`+tx(36,104,'a','end','#2d8a4e',12)+`<path d="M60 200H${xe}M60 195V205M${xe} 195V205" stroke="#2d8a4e" stroke-width="1.4"/>`+tx(173,195,'D','middle','#2d8a4e',12)
  +tx(14,20,'d₂² − d₁² = 2ax','start','var(--ink)',11.5,400)+tx(14,37,'δ = d₂ − d₁ ≈ ax / D','start','var(--ink)',12);
 return SVG('0 0 330 210','Calcul de la différence de marche. Le point M de l’écran est à l’abscisse x. Les triangles rectangles S1H1M et S2H2M donnent d1² = D² + (x − a/2)² et d2² = D² + (x + a/2)², d’où d2² − d1² = 2ax. Comme d1 + d2 vaut environ 2D, la différence de marche vaut δ = ax/D',g)})();

W.frangesW=el=>{const iL=nid('l'),iA=nid('a'),iD=nid('D');let bl=false;
 el.innerHTML=`<div class="wg col"><div class="wctl row2"><div><label for="${iL}">Longueur d’onde λ : <b class="vl"></b> nm</label><input type="range" id="${iL}" min="400" max="750" step="5" value="600"><label for="${iA}">Distance des fentes a : <b class="va"></b> mm</label><input type="range" id="${iA}" min="0.2" max="0.8" step="0.05" value="0.5"></div><div><label for="${iD}">Distance fentes–écran D : <b class="vD"></b> m</label><input type="range" id="${iD}" min="0.5" max="2" step="0.1" value="1.5">${btns(['bl','Lumière blanche'])}</div></div>
 <svg class="wsvg wide" viewBox="0 0 330 200" role="img" aria-label="Écran de l’expérience de Young vu de face, avec ses franges, et courbe de l’intensité lumineuse en fonction de l’abscisse x. L’interfrange i = λD/a varie avec la longueur d’onde, la distance des fentes et la distance de l’écran. En lumière blanche, la frange centrale est blanche et bordée de franges irisées"></svg><p class="wnote"></p></div>`;
 const Ls=q(el,'#'+iL),As=q(el,'#'+iA),Ds=q(el,'#'+iD),S=q(el,'svg'),N=300,G=rep(-10,10,0,1.2,{W:330,H:112,sx:2,sy:.5,m:15,u:0,v:0}),
 LS=[];for(let l=400;l<=750;l+=10)LS.push([l,coulL(l)]);const S0=[0,1,2].map(c=>LS.reduce((s,p)=>s+p[1][c],0)),I=(x,a,D,l)=>Math.cos(Math.PI*a*x*1000/(D*l))**2,
 dr=()=>{const l=+Ls.value,a=+As.value,D=+Ds.value,i=l*D/a/1000;Ls.disabled=bl;
  let g=`<rect x="15" y="16" width="300" height="58" fill="#111"/>`+tx(15,11,'écran vu de face','start','var(--soft)',10,400)+tx(315,11,'x en mm','end','var(--soft)',10,400);
  for(let k=0;k<N;k++){const x=-10+20*(k+.5)/N,v=bl?[0,1,2].map(c=>LS.reduce((s,p)=>s+p[1][c]*I(x,a,D,p[0]),0)/S0[c]):coulL(l,I(x,a,D,l));g+=`<rect x="${15+k}" y="16" width="1.3" height="58" fill="${rgbV(v)}"/>`}
  let h=G.g+[-10,-5,0,5,10].map(x=>tx(G.X(x),G.Y(0)+11,x,'middle','var(--soft)',9,400)).join('')
  if(bl)h+=[[450,'#2433a8'],[550,'#2d8a4e'],[650,'#c8203a']].map(([ll,c])=>cb_(G,x=>I(x,a,D,ll),c,1.4,600)).join('');
  else{h+=cb_(G,x=>I(x,a,D,l),l<430||l>700?'var(--ink)':rgbL(l),2.4,600);if(i<=9.5)h+=`<path d="M${G.X(0)} ${G.Y(1.1)}H${G.X(i)}M${G.X(0)} ${G.Y(1.04)}V${G.Y(1.16)}M${G.X(i)} ${G.Y(1.04)}V${G.Y(1.16)}" stroke="var(--ink)" stroke-width="1.3"/>`+tx((G.X(0)+G.X(i))/2,G.Y(1.1)-3,'i','middle','var(--ink)',11)}
  S.innerHTML=g+pan(G,0,84,h);q(el,'.vl').textContent=l;q(el,'.va').textContent=nfr(a,2);q(el,'.vD').textContent=nfr(D,1);q(el,'.bl').setAttribute('aria-pressed',bl);
  q(el,'.wnote').innerHTML=bl?'Lumière blanche : en O, δ = 0 pour toutes les couleurs, la frange centrale est <b>blanche</b>. Elle est bordée de franges irisées, puis les systèmes de franges se brouillent : <b>blanc d’ordre supérieur</b>.':`<b>i = λD/a = ${nfr(i,2)} mm</b>. Frange centrale brillante (δ = 0) ; franges obscures en x = ±${nfr(i/2,2)} mm, ±${nfr(1.5*i,2)} mm… ${2*Math.floor(10/i+1e-9)+1} franges brillantes sur ces 2 cm.`};
 [Ls,As,Ds].forEach(x=>x.addEventListener('input',dr));q(el,'.bl').onclick=()=>{bl=!bl;dr()};dr()};

ILL.echelle=(()=>{const X=s=>15+(s+12)/15*300;let g='';
 DOM.forEach(([a,b,n,c])=>{if(c)g+=`<rect x="${X(a)}" y="30" width="${X(b)-X(a)}" height="20" fill="${c}" fill-opacity=".28"/>`;else for(let k=0;k<6;k++)g+=`<rect x="${(X(a)+k*(X(b)-X(a))/6).toFixed(2)}" y="30" width="${((X(b)-X(a))/6+.3).toFixed(2)}" height="20" fill="${rgbL(400+k*70)}"/>`;
  if(n!='visible')g+=tx((X(a)+X(b))/2,44,n,'middle','var(--ink)',n.length>4?8.5:10)});
 [[-12,'1 pm'],[-9,'1 nm'],[-6,'1 µm'],[-3,'1 mm'],[0,'1 m'],[3,'1 km']].forEach(([s,t])=>g+=ln_(X(s),50,X(s),55,'var(--ink)',1)+tx(X(s),65,t,'middle','var(--soft)',9,400));
 g+=`<rect x="15" y="30" width="300" height="20" fill="none" stroke="var(--ink)" stroke-width="1"/>`+tx(15,22,'longueur d’onde dans le vide (échelle logarithmique)','start','var(--soft)',10,400);
 const x1=40,x2=290,Z=l=>x1+(l-400)/400*(x2-x1);for(let l=400;l<800;l+=4)g+=`<rect x="${Z(l).toFixed(1)}" y="104" width="${(Z(l+4)-Z(l)+.4).toFixed(1)}" height="24" fill="${rgbL(l+2)}"/>`;
 g+=ln_(X(DOM[3][0]),50,x1,104,'var(--soft)',1,'3 3')+ln_(X(DOM[3][1]),50,x2,104,'var(--soft)',1,'3 3')+[400,500,600,700,800].map(l=>ln_(Z(l),128,Z(l),133,'var(--ink)',1)+tx(Z(l),143,l,'middle','var(--ink)',9.5,400)).join('')
  +tx(x2+4,120,'nm','start','var(--soft)',9.5,400)+tx(x1-4,120,'UV','end','#8f6bd6',10)+tx(x2+22,120,'IR','start','#c0504d',10)
  +[[415,'violet'],[470,'bleu'],[525,'vert'],[573,'jaune'],[622,'orange'],[700,'rouge']].map(([l,n])=>tx(Z(l),160,n,'middle','var(--soft)',8.5,400)).join('')+tx(165,96,'le visible','middle','var(--ink)',10.5);
 return SVG('0 0 330 168','Échelle des longueurs d’onde des ondes électromagnétiques : rayons gamma et X, ultraviolet, visible, infrarouge, micro-ondes et ondes radio. Le visible n’occupe qu’une bande étroite, de 400 nm (violet) à 800 nm (rouge), agrandie en dessous',g)})();

W.echL=el=>{const iS=nid('s'),UT=[['γ','noyaux radioactifs, radiothérapie'],['X','radiographie'],['UV','bronzage, stérilisation, lampe à vapeur de mercure'],['visible','perçu par l’œil'],['IR','caméra thermique, télécommande'],['micro-ondes','four, téléphone portable, wifi'],['radio','radio, télévision, antennes']],
 fL=L=>{const u=[[1e-12,'pm',1e12],[1e-9,'nm',1e9],[1e-6,'µm',1e6],[1e-3,'mm',1e3],[1e-2,'cm',100],[1,'m',1],[1e3,'km',1e-3]];let r=u[0];u.forEach(x=>{if(L>=x[0]*.999)r=x});return nfr(L*r[2],L*r[2]<10?2:L*r[2]<100?1:0)+' '+r[1]};
 el.innerHTML=`<div class="wg col"><div class="wctl"><label for="${iS}">Longueur d’onde : <b class="vs"></b></label><input type="range" id="${iS}" min="-12" max="3" step="0.02" value="${Math.log10(6e-7).toFixed(2)}"></div>
 <svg class="wsvg wide" viewBox="0 0 330 150" role="img" aria-label="Spectre électromagnétique : un curseur parcourt les longueurs d’onde, des rayons gamma aux ondes radio. Pour chaque valeur, on lit la fréquence, l’énergie d’un photon et le domaine ; dans le visible, la couleur s’affiche"></svg><p class="wnote"></p></div>`;
 const Ss=q(el,'input'),S=q(el,'svg'),X=s=>15+(s+12)/15*300,
 dr=()=>{const s=+Ss.value,L=10**s,k=DOM.findIndex(d=>s>=d[0]-1e-9&&s<d[1]+1e-9),nu=3e8/L,E=1.24125e-6/L,lnm=L*1e9;
  let g='';DOM.forEach(([a,b,n,c],j)=>{if(c)g+=`<rect x="${X(a)}" y="40" width="${X(b)-X(a)}" height="22" fill="${c}" fill-opacity="${j==k?.55:.22}"/>`;else for(let m=0;m<6;m++)g+=`<rect x="${(X(a)+m*(X(b)-X(a))/6).toFixed(2)}" y="40" width="${((X(b)-X(a))/6+.3).toFixed(2)}" height="22" fill="${rgbL(400+m*70)}"/>`;if(n!='visible')g+=tx((X(a)+X(b))/2,32,n,'middle',j==k?'var(--ink)':'var(--soft)',n.length>4?8.5:10,j==k?700:400)});
  g+=tx(X(-6.25),32,'vis.','middle',k==3?'var(--ink)':'var(--soft)',8.5,k==3?700:400)+`<rect x="15" y="40" width="300" height="22" fill="none" stroke="var(--ink)"/>`+[[-12,'1 pm'],[-9,'1 nm'],[-6,'1 µm'],[-3,'1 mm'],[0,'1 m'],[3,'1 km']].map(([v,t])=>tx(X(v),76,t,'middle','var(--soft)',9,400)).join('')
   +`<path d="M${X(s)} 64l-6 9h12z" fill="var(--ink)"/>`+ln_(X(s),36,X(s),64,'var(--ink)',2);
  const vis=k==3;g+=`<rect x="15" y="90" width="300" height="52" rx="6" fill="${vis?rgbL(lnm):'var(--field)'}" stroke="var(--rule)"/>`+tx(165,121,vis?`${nfr(lnm,0)} nm`:'invisible pour l’œil','middle',vis?(lnm>480&&lnm<600?'#111':'#fff'):'var(--soft)',13);
  S.innerHTML=g;q(el,'.vs').textContent=fL(L);
  q(el,'.wnote').innerHTML=`Domaine : <b>${UT[k][0]}</b> (${UT[k][1]}). Fréquence ν = c/λ = ${sci(nu)} Hz ; énergie d’un photon E = hc/λ = ${E>=.01&&E<1e4?nfr(E,E<1?3:1):sci(E)} eV.`};
 Ss.addEventListener('input',dr);dr()};

ILL.lameM=(()=>{let g=`<rect x="10" y="70" width="200" height="28" fill="#f4c430" fill-opacity=".25"/><rect x="10" y="98" width="200" height="50" fill="#2fb7ff" fill-opacity=".15"/>`+ln_(10,70,210,70,'var(--ink)',1.2)+ln_(10,98,210,98,'var(--ink)',1.2);
 const A=[90,70],B=[112,98],C=[134,70];g+=fleche(30,14,A[0],A[1],'#c8203a',2)+fleche(A[0],A[1],A[0]+54,14,'#c8203a',2)+ln_(A[0],A[1],B[0],B[1],'#c8203a',1.6)+ln_(B[0],B[1],C[0],C[1],'#c8203a',1.6)+fleche(C[0],C[1],C[0]+54,14,'#c8203a',2)
  +tx(A[0]+58,14,'1','start','#c8203a',12)+tx(C[0]+58,14,'2','start','#c8203a',12)+`<path d="M196 70V98M191 70H201M191 98H201" stroke="#2d8a4e" stroke-width="1.4"/>`+tx(190,88,'e','end','#2d8a4e',12)
  +tx(16,88,'film mince','start','#9a7400',10)+tx(16,140,'eau ou verre','start','#2a7fb0',10);
 const O=[272,80];['#7d5ba6','#2433a8','#2d8a4e','#f4c430','#e07b00','#c8203a'].forEach((c,i)=>g+=`<ellipse cx="${O[0]}" cy="${O[1]-18+i*7}" rx="${44-i*3}" ry="${16-i}" fill="none" stroke="${c}" stroke-width="3" stroke-opacity=".5"/>`);
 g+=`<circle cx="${O[0]}" cy="${O[1]}" r="50" fill="none" stroke="var(--soft)" stroke-width="1.2"/>`+tx(O[0],146,'bulle irisée','middle','var(--soft)',10,400);
 return SVG('0 0 330 156','Interférences par une lame mince : la lumière se réfléchit sur les deux faces d’un film d’épaisseur e. Les rayons réfléchis 1 et 2 interfèrent ; selon l’épaisseur, certaines couleurs sont renforcées et d’autres éteintes, d’où les irisations d’une bulle de savon ou d’une tache d’huile',g)})();

/* photo : effet photoélectrique */
W.electro=el=>{let qc=-1,lum=0,verre=false,E=[],acc=0;
 el.innerHTML=`<div class="wg"><div class="wctl"><p class="wbig">Expérience de Hertz</p>${btns(['mo','Charger −'],['po','Charger +'])}${btns(['uv','Lampe UV'],['vi','Lampe visible'],['et','Éteindre'])}${btns(['ve','Plaque de verre'])}<p class="wnote"></p></div>
 <svg class="wsvg" viewBox="0 0 260 240" role="img" aria-label="Une plaque de zinc est fixée sur un électroscope. Chargée négativement et éclairée en ultraviolet, elle perd ses électrons et les feuilles de l’électroscope se rapprochent. Avec une plaque de verre, avec une lumière visible ou avec une plaque chargée positivement, rien ne change"></svg></div>`;
 const S=q(el,'svg'),actif=()=>lum==1&&!verre,
 dr=()=>{const th=Math.min(1,Math.abs(qc))*.75,lc=lum==1?'#8f6bd6':'#f4b400';
  let g=`<rect x="8" y="34" width="44" height="32" rx="6" fill="${lum?lc:'var(--field)'}" fill-opacity="${lum?.85:1}" stroke="var(--ink)" stroke-width="1.6"/>`+tx(30,28,lum==1?'UV':lum==2?'visible':'lampe','middle','var(--ink)',10);
  if(lum)for(let k=0;k<4;k++){const x2=140+k*24,bloque=lum==1&&verre,xx=bloque?94:x2,yy=bloque?50+42*(94-52)/(x2-52):92;g+=ln_(52,50,xx,yy.toFixed(1),lc,1.8,'5 4')}
  if(verre)g+=`<rect x="94" y="16" width="7" height="104" fill="#9fd6ea" fill-opacity=".7" stroke="#2a7fb0"/>`+tx(97,12,'verre','middle','#2a7fb0',10);
  g+=`<rect x="130" y="92" width="100" height="8" fill="#9aa3ad" stroke="var(--ink)"/>`+tx(236,100,'zinc','start','var(--ink)',10)+ln_(180,100,180,160,'var(--ink)',2.4)+`<circle cx="180" cy="176" r="44" fill="none" stroke="var(--soft)" stroke-width="1.4"/><rect x="146" y="218" width="68" height="8" fill="var(--soft)"/>`;
  [-1,1].forEach(s=>g+=ln_(180,160,180+s*36*Math.sin(th),160+36*Math.cos(th),'#c29200',3.2));
  const n=Math.round(6*Math.min(1,Math.abs(qc)));for(let k=0;k<n;k++)g+=tx(138+k*16,88,qc<0?'−':'+','middle',qc<0?'#2433a8':'#c8203a',13);
  E.forEach(e=>g+=dot(e.x,e.y,'#2433a8',2.6));
  S.innerHTML=g;[['uv',lum==1],['vi',lum==2],['ve',verre]].forEach(([c,v])=>q(el,'.'+c).setAttribute('aria-pressed',v));
  q(el,'.wnote').innerHTML=!lum?(qc<-.02?'Plaque chargée négativement : les feuilles s’écartent. Allume une lampe.':qc>.02?'Plaque chargée positivement. Allume une lampe.':'Plaque déchargée : recharge-la.'):lum==2?'Lumière visible : aucun effet, même très intense. Le seuil du zinc est dans l’ultraviolet.':verre?'Le verre absorbe les ultraviolets : la plaque ne se décharge pas.':qc<-.02?'Les UV <b>arrachent des électrons</b> au zinc : la plaque se décharge, les feuilles se rapprochent.':qc>.02?'Plaque positive : les électrons arrachés sont rappelés par la plaque. Sa charge ne change pas.':'La plaque est déchargée.'},
 maj=()=>{if(calme&&actif()&&qc<0)qc=0;dr()};
 q(el,'.mo').onclick=()=>{qc=-1;E=[];maj()};q(el,'.po').onclick=()=>{qc=1;E=[];maj()};q(el,'.uv').onclick=()=>{lum=1;maj()};q(el,'.vi').onclick=()=>{lum=2;E=[];maj()};q(el,'.et').onclick=()=>{lum=0;maj()};q(el,'.ve').onclick=()=>{verre=!verre;maj()};
 dr();anime(el,dt=>{dt=Math.min(dt,.05);let ch=E.length>0;
  if(actif()&&Math.abs(qc)>.02){acc+=dt*14;while(acc>1){acc--;E.push({x:136+Math.random()*88,y:90,vx:(Math.random()-.5)*50,vy:-60-Math.random()*40,p:qc>0})}if(qc<0)qc=Math.min(0,qc+dt*.2);ch=true}
  E.forEach(e=>{e.x+=e.vx*dt;e.y+=e.vy*dt;if(e.p)e.vy+=170*dt});E=E.filter(e=>e.y>-5&&!(e.p&&e.vy>0&&e.y>89));if(ch)dr()})};

ILL.photon=(()=>{let d='';for(let x=14;x<=150;x+=2)d+=(x==14?'M':'L')+x+' '+(62-16*Math.sin(2*Math.PI*(x-14)/34)).toFixed(1);
 let g=`<path d="${d}" fill="none" stroke="#2433a8" stroke-width="2.2"/>`+fleche(14,96,150,96,'#2433a8',1.4)+tx(82,26,'modèle ondulatoire','middle','#2433a8',11)+tx(82,112,'onde de fréquence ν','middle','var(--soft)',10,400);
 [190,226,262,298].forEach(cx=>{let p='';for(let x=cx-14;x<=cx+14;x+=1)p+=(x==cx-14?'M':'L')+x+' '+(62-12*Math.exp(-(((x-cx)/7)**2))*Math.sin(2*Math.PI*(x-cx)/7)).toFixed(1);g+=`<path d="${p}" fill="none" stroke="#c8203a" stroke-width="2"/>`+tx(cx,42,'hν','middle','#c8203a',10.5)});
 g+=fleche(178,96,316,96,'#c8203a',1.4)+tx(247,110,'vitesse c','middle','var(--soft)',10,400)+tx(247,26,'modèle corpusculaire : photons','middle','#c8203a',11)+ln_(166,14,166,120,'var(--rule)',1)
  +tx(165,138,'E = hν = hc / λ','middle','var(--ink)',12.5);
 return SVG('0 0 330 146','Deux modèles de la lumière. À gauche, une onde de fréquence ν. À droite, un flux de photons, grains d’énergie se déplaçant à la vitesse c, chacun transportant l’énergie E = hν = hc/λ',g)})();

ILL.extrac=(()=>{const pan2=(x0,h,t,em)=>{const yb=150,yf=82;let g=`<rect x="${x0+10}" y="${yb}" width="140" height="14" fill="#9aa3ad"/>`+ln_(x0+10,yb,x0+150,yb,'var(--ink)',2)+ln_(x0+10,yf,x0+150,yf,'var(--ink)',1.4,'5 4')
   +tx(x0+150,yb+28,'électron lié au métal','end','var(--soft)',9.5,400)+tx(x0+150,yf+13,'électron libre','end','var(--soft)',9.5,400)
   +`<path d="M${x0+30} ${yb}V${yf}M${x0+25} ${yb}H${x0+35}M${x0+25} ${yf}H${x0+35}" stroke="#2d8a4e" stroke-width="1.4"/>`+tx(x0+36,(yb+yf)/2+4,'W₀','start','#2d8a4e',11)+fleche(x0+80,yb,x0+80,yb-h,'#c8203a',2.8)+tx(x0+86,yb-h/2+(em?18:4),'hν','start','#c8203a',12)+tx(x0+80,18,t,'middle','var(--ink)',11);
  if(em)g+=`<path d="M${x0+112} ${yf}V${yb-h}M${x0+107} ${yf}H${x0+117}M${x0+107} ${yb-h}H${x0+117}" stroke="#2433a8" stroke-width="1.6"/>`+tx(x0+120,(yf+yb-h)/2+4,sbs('E','c'),'start','#2433a8',11)+dot(x0+80,yb-h,'#2433a8',4);
  else g+=tx(x0+80,64,'pas d’émission','middle','var(--soft)',10,400);
  return g};
 return SVG('0 0 330 182','Bilan d’énergie de l’effet photoélectrique. Il faut fournir au moins le travail d’extraction W0 pour arracher un électron au métal. À gauche, l’énergie hν du photon est inférieure à W0 : pas d’émission. À droite, hν est supérieure à W0 : l’électron est émis, avec une énergie cinétique au plus égale à hν − W0',
  pan2(0,42,'hν < W₀',0)+pan2(168,116,'hν > W₀',1)+ln_(166,10,166,176,'var(--rule)',1))})();

W.seuilW=el=>{const iL=nid('l'),iI=nid('i'),M=[['Cs','césium',1.9],['K','potassium',2.25],['Na','sodium',2.3],['Zn','zinc',4.3]];let mi=0,P=[],Ev=[],cpt=0,acc=0;
 el.innerHTML=`<div class="wg col"><div class="wctl row2"><div><label for="${iL}">Longueur d’onde λ : <b class="vl"></b> nm</label><input type="range" id="${iL}" min="200" max="800" step="5" value="450"></div><div><label for="${iI}">Intensité lumineuse : <b class="vi"></b></label><input type="range" id="${iI}" min="1" max="10" step="1" value="4"></div></div><div class="wctl">${btns(...M.map(m=>['m'+m[0],m[1]]))}</div>
 <svg class="wsvg wide" viewBox="0 0 330 200" role="img" aria-label="Des photons tombent sur un métal. Si leur énergie dépasse le travail d’extraction du métal, chaque photon arrache un électron, qui repart avec une énergie cinétique égale à la différence. Sinon, aucun électron n’est émis, quelle que soit l’intensité. À droite, un diagramme compare l’énergie du photon au travail d’extraction"></svg><p class="wnote"></p></div>`;
 const Ls=q(el,'#'+iL),Is=q(el,'#'+iI),S=q(el,'svg'),coul=l=>l<400?'#8f6bd6':l>760?'#7a2a2a':rgbL(l),
 val=()=>{const l=+Ls.value,E=1241.25/l,W0=M[mi][2];return{l,E,W0,Ec:E-W0}},
 dr=()=>{const{l,E,W0,Ec}=val(),c=coul(l),k=28,yb=190;
  let g=`<rect x="10" y="150" width="200" height="40" fill="#9aa3ad"/>`+tx(110,175,M[mi][1],'middle','#222',12)+tx(14,16,`électrons émis : ${cpt}`,'start','#2433a8',10.5);
  P.forEach(p=>{const x=p.x+75*p.t,y=-6+156*p.t;g+=`<path d="M${(x-6).toFixed(1)} ${(y-12).toFixed(1)}q3 -2 4 2t4 2t4 2" fill="none" stroke="${c}" stroke-width="2.2"/>`+dot(x,y,c,2.6)});
  Ev.forEach(e=>g+=dot(e.x,e.y,'#2433a8',3));
  g+=ln_(232,yb,232,14,'var(--ink)',1.2)+ln_(228,yb,320,yb,'var(--ink)',1.4)+tx(320,yb-4,'électron lié','end','var(--soft)',9,400)+ln_(228,yb-W0*k,320,yb-W0*k,'#2d8a4e',1.8)+tx(320,yb-W0*k+13,`W₀ = ${nfr(W0,2)} eV`,'end','#2d8a4e',10)
   +fleche(254,yb,254,Math.max(14,yb-E*k),c,3)+tx(246,Math.max(26,yb-E*k+12),'hν','end',c,11);
  if(Ec>0){const y1=yb-W0*k,y2=Math.max(14,yb-E*k);g+=`<path d="M290 ${y1}V${y2}M285 ${y1}H295M285 ${y2}H295" stroke="#2433a8" stroke-width="1.6"/>`+tx(298,(y1+y2)/2+4,sbs('E','c'),'start','#2433a8',10.5)}
  S.innerHTML=g;q(el,'.vl').textContent=l;q(el,'.vi').textContent=Is.value;M.forEach((m,j)=>q(el,'.m'+m[0]).setAttribute('aria-pressed',j==mi));
  q(el,'.wnote').innerHTML=`Photon : E = hc/λ = <b>${nfr(E,2)} eV</b>. ${M[mi][1][0].toUpperCase()+M[mi][1].slice(1)} : W₀ = ${nfr(W0,2)} eV, λ₀ = ${nfr(1241.25/W0,0)} nm.<br>`+(Ec>=0?`<b>Émission</b> : E<sub>c max</sub> = ${nfr(Ec,2)} eV, v<sub>max</sub> ≈ ${nfr(Math.sqrt(2*Ec*1.6e-19/9.1e-31)/1000,0)} km/s. L’intensité change le nombre d’électrons, pas leur énergie.`:`<b>Aucune émission</b> : E < W₀, quelle que soit l’intensité.`)},
 fixe=()=>{if(!calme)return;const{Ec}=val();P=[0,1,2,3,4].map(j=>({x:20+j*36,t:.35+.1*j}));Ev=Ec>=0?[0,1,2].map(j=>({x:70+j*40,y:120-j*14})):[]};
 Ls.addEventListener('input',()=>{fixe();dr()});Is.addEventListener('input',dr);M.forEach((m,j)=>q(el,'.m'+m[0]).onclick=()=>{mi=j;cpt=0;fixe();dr()});fixe();dr();
 anime(el,dt=>{dt=Math.min(dt,.05);const{Ec}=val(),sp=60+150*Math.sqrt(Math.max(0,Ec)/3);acc+=dt*(+Is.value)*2.2;while(acc>1){acc--;P.push({x:10+Math.random()*120,t:0})}
  P.forEach(p=>{p.t+=dt/.9;if(p.t>=1&&Ec>=0){const a=-Math.PI/2+(Math.random()-.3)*1.2;Ev.push({x:p.x+75,y:150,vx:sp*Math.cos(a),vy:sp*Math.sin(a)});cpt++}});P=P.filter(p=>p.t<1);
  Ev.forEach(e=>{e.x+=e.vx*dt;e.y+=e.vy*dt});Ev=Ev.filter(e=>e.y>-4&&e.x<214&&e.x>-4);dr()})};

ILL.ecnu=(()=>{const G=rep(0,16,-5,5,{W:320,H:220,sx:2,sy:1,m:28,u:0,v:0}),h=.41375,L=[[1.9,'#2433a8','césium'],[4.3,'#c8203a','zinc']];
 let g=G.g+[4,8,12,16].map(v=>tx(G.X(v),G.Y(0)+13,v,'middle','var(--soft)',9,400)).join('')+[-4,-2,2,4].map(v=>tx(G.X(0)-4,G.Y(v)+3,v,'end','var(--soft)',9,400)).join('')
  +tx(G.X(16),G.Y(0)-6,'ν (10¹⁴ Hz)','end','var(--soft)',10,400)+tx(G.X(0)+4,G.Y(5)+10,sbs('E','c max')+' (eV)','start','var(--soft)',10,400);
 L.forEach(([W,c,n],i)=>{const n0=W/h;g+=`<path d="M${G.X(0)} ${G.Y(-W)}L${G.X(n0)} ${G.Y(0)}" stroke="${c}" stroke-width="1.4" stroke-dasharray="4 3"/><path d="M${G.X(n0)} ${G.Y(0)}L${G.X(16)} ${G.Y(h*16-W)}" stroke="${c}" stroke-width="2.6"/>`
  +dot(G.X(n0),G.Y(0),c,3.5)+tx(G.X(n0),G.Y(0)+(i?-8:24),'ν₀','middle',c,10.5)+tx(G.X(0)+6,G.Y(-W)+4,'−W₀','start',c,10.5)+tx(G.X(16)-2,G.Y(h*16-W)+16,n,'end',c,11)});
 g+=tx(G.X(9),G.Y(4.2),'même pente h','middle','var(--ink)',11);
 return SVG(`0 0 ${G.W} ${G.H}`,'Énergie cinétique maximale des électrons émis en fonction de la fréquence, pour le césium et le zinc. Ce sont deux droites parallèles, de pente h, la constante de Planck. Chacune coupe l’axe des fréquences à la fréquence seuil ν0 du métal et, prolongée, l’axe des énergies en −W0',g)})();

W.dualW=el=>{let n=0,run=false,d='';const B=60,H=new Array(B).fill(0),pdf=u=>Math.cos(Math.PI*u*4)**2*Math.exp(-u*u/.35),
 tire=()=>{for(;;){const u=Math.random()*2-1;if(Math.random()<pdf(u))return u}};
 el.innerHTML=`<div class="wg col"><div class="wctl">${btns(['p1','1 photon'],['p100','+ 100'],['p1k','+ 1 000'],['go','Lancer'],['ef','Effacer'])}</div>
 <svg class="wsvg wide" viewBox="0 0 330 222" role="img" aria-label="Expérience de Young avec une lumière si faible que les photons arrivent un par un sur l’écran. Chaque photon fait un impact ponctuel, à un endroit imprévisible. Après des milliers d’impacts, les franges d’interférences apparaissent"><rect x="15" y="10" width="300" height="100" fill="#111"/><path class="imp" d="" stroke="#ffd34d" stroke-width="2.2" stroke-linecap="round" fill="none"/><g class="hi"></g><text class="nb" x="15" y="218" font-size="10.5" fill="var(--soft)"></text></svg><p class="wnote"></p></div>`;
 const imp=q(el,'.imp'),hi=q(el,'.hi'),
 add=k=>{for(let j=0;j<k&&n<6000;j++){const u=tire(),x=15+(u+1)*150,y=12+Math.random()*96;d+=`M${x.toFixed(1)} ${y.toFixed(1)}h0`;H[Math.min(B-1,Math.floor((u+1)/2*B))]++;n++}imp.setAttribute('d',d);
  const mx=Math.max(1,...H);let g=`<path d="M15 200H315" stroke="var(--ink)"/>`;H.forEach((v,i)=>g+=`<rect x="${(15+i*5).toFixed(1)}" y="${(200-80*v/mx).toFixed(1)}" width="4.4" height="${(80*v/mx).toFixed(1)}" fill="#c29200"/>`);hi.innerHTML=g;
  q(el,'.nb').textContent=`${n} photon${n>1?'s':''} reçu${n>1?'s':''}`+(n>=6000?' (maximum)':'');
  q(el,'.wnote').innerHTML=n<40?'Chaque photon arrive en un point précis : <b>aspect corpusculaire</b>. On ne peut pas prévoir où.':n<600?'Les impacts semblent d’abord répartis au hasard…':'Les <b>franges</b> apparaissent : les photons arrivent surtout là où l’onde donne une frange brillante. <b>Aspect ondulatoire</b>.'};
 q(el,'.p1').onclick=()=>add(1);q(el,'.p100').onclick=()=>add(100);q(el,'.p1k').onclick=()=>add(1000);q(el,'.ef').onclick=()=>{n=0;d='';H.fill(0);add(0)};
 q(el,'.go').onclick=()=>{if(calme){add(3000);return}run=!run;q(el,'.go').textContent=run?'Pause':'Lancer'};let acc=0;
 add(0);anime(el,dt=>{if(!run)return;acc+=Math.min(dt,.05)*(15+n*.6);const k=Math.floor(acc);if(k>0){acc-=k;add(k)}if(n>=6000){run=false;q(el,'.go').textContent='Lancer'}})};

ILL.cellule=(()=>{let g=`<rect x="14" y="30" width="10" height="120" fill="var(--soft)"/><rect x="146" y="30" width="10" height="120" fill="var(--soft)"/>`+ln_(10,150,160,150,'var(--ink)',2)
  +`<rect x="24" y="82" width="12" height="16" fill="#f4b400" stroke="var(--ink)"/><rect x="134" y="82" width="12" height="16" fill="#2433a8" stroke="var(--ink)"/>`+ln_(36,90,76,90,'#c8203a',2,'5 3')+ln_(94,90,134,90,'#c8203a',1,'2 4')
  +`<circle cx="85" cy="62" r="8" fill="none" stroke="var(--ink)" stroke-width="2"/><path d="M85 70V112M85 112L74 148M85 112L96 148M85 82L72 98M85 82L98 98" stroke="var(--ink)" stroke-width="2" fill="none"/>`
  +tx(30,24,'émetteur','start','var(--soft)',9.5,400)+tx(152,24,'cellule','end','var(--soft)',9.5,400)+tx(85,168,'faisceau coupé : la porte s’ouvre','middle','var(--ink)',10);
 g+=`<circle cx="204" cy="40" r="14" fill="#f4b400"/>`+[0,1,2,3,4,5,6,7].map(k=>{const a=k*Math.PI/4;return ln_(204+18*Math.cos(a),40+18*Math.sin(a),204+25*Math.cos(a),40+25*Math.sin(a),'#f4b400',2)}).join('')
  +`<path d="M230 130L250 86H322L302 130Z" fill="#2433a8" fill-opacity=".85" stroke="var(--ink)"/>`+[1,2,3].map(k=>ln_(230+18*k,130,250+18*k,86,'#9fb4ff',1)).join('')+ln_(240,108,312,108,'#9fb4ff',1)
  +fleche(218,52,250,90,'#f4b400',1.6)+fleche(226,46,268,88,'#f4b400',1.6)+`<path d="M276 130V150H300" fill="none" stroke="var(--ink)" stroke-width="1.6"/>`+lamp(310,150)+tx(262,168,'panneau photovoltaïque','middle','var(--ink)',9.5)+ln_(168,14,168,176,'var(--rule)',1);
 return SVG('0 0 330 178','Deux applications. À gauche, une porte automatique : un émetteur éclaire une cellule photoélectrique ; quand une personne coupe le faisceau, le courant de la cellule s’arrête et un relais ouvre la porte. À droite, un panneau photovoltaïque transforme directement l’énergie lumineuse du Soleil en énergie électrique',g)})();
/* fin P5c */
/* lot P5d */
/* nivx : niveaux d'énergie de l'atome */
const EH=n=>-13.6/(n*n);
const yNiv=(E,y0,h)=>y0+(-E)/13.6*h;
const raiesL=(x0,w,l0,l1,L,fond,y,h)=>{const Z=l=>x0+(l-l0)/(l1-l0)*w;let g='';if(fond=='cont')for(let l=l0;l<l1;l+=3)g+=`<rect x="${Z(l).toFixed(1)}" y="${y}" width="${(Z(l+3)-Z(l)+.4).toFixed(1)}" height="${h}" fill="${rgbL(l+1.5)}"/>`;else g+=`<rect x="${x0}" y="${y}" width="${w}" height="${h}" fill="#111"/>`;
 L.forEach(l=>g+=`<rect x="${(Z(l)-1).toFixed(1)}" y="${y}" width="2" height="${h}" fill="${fond=='cont'?'#111':rgbL(l)}"/>`);return g};
const SPEC={H:['hydrogène',[656.3,486.1,434.0,410.2]],He:['hélium',[447.1,471.3,492.2,501.6,587.6,667.8,706.5]],Na:['sodium',[498.3,568.8,589.0,589.6,616.1]],Hg:['mercure',[404.7,435.8,546.1,577.0,579.1]],Ne:['néon',[585.2,588.2,594.5,607.4,609.6,614.3,616.4,621.7,626.6,633.4,638.3,640.2,650.6,659.9,692.9,703.2]]};

ILL.spectres2=(()=>{const x0=100,w=220,l0=400,l1=750;let g='';
 [['spectre continu','cont',[]],['émission (H)','noir',SPEC.H[1]],['absorption (H)','cont',SPEC.H[1]],['émission (Na)','noir',SPEC.Na[1]]].forEach(([t,f,L],i)=>{const y=14+i*30;g+=raiesL(x0,w,l0,l1,L,f,y,20)+tx(x0-6,y+14,t,'end','var(--ink)',9.5,i?700:400)});
 [400,500,600,700].forEach(l=>{const x=x0+(l-l0)/(l1-l0)*w;g+=ln_(x,134,x,139,'var(--ink)',1)+tx(x,150,l,'middle','var(--soft)',9,400)});g+=tx(x0-16,150,'λ (nm)','end','var(--soft)',9,400);
 return SVG('0 0 330 156','Quatre spectres. Le spectre continu de la lumière blanche contient toutes les couleurs. Le spectre d’émission de l’hydrogène ne contient que quelques raies colorées sur fond noir, à 410, 434, 486 et 656 nm. Son spectre d’absorption est un spectre continu barré de raies noires aux mêmes longueurs d’onde. Le sodium a ses propres raies, dont un doublet jaune à 589 nm',g)})();

W.specW=el=>{let e='H',mode='em';
 el.innerHTML=`<div class="wg col"><div class="wctl">${btns(...Object.keys(SPEC).map(k=>['s'+k,SPEC[k][0]]))}${btns(['em','Émission'],['ab','Absorption'])}</div>
 <svg class="wsvg wide" viewBox="0 0 330 92" role="img" aria-label="Spectroscope : spectre de raies de l’élément choisi, en émission (raies colorées sur fond noir) ou en absorption (raies noires sur un spectre continu). Chaque élément a ses propres raies"></svg><p class="wnote"></p></div>`;
 const S=q(el,'svg'),dr=()=>{const L=SPEC[e][1];let g=raiesL(15,300,400,750,L,mode=='em'?'noir':'cont',10,52);[400,450,500,550,600,650,700,750].forEach(l=>{const x=15+(l-400)/350*300;g+=ln_(x,62,x,67,'var(--ink)',1)+tx(x,79,l,'middle','var(--soft)',9,400)});g+=tx(315,90,'λ (nm)','end','var(--soft)',9,400);
  S.innerHTML=g;Object.keys(SPEC).forEach(k=>q(el,'.s'+k).setAttribute('aria-pressed',k==e));q(el,'.em').setAttribute('aria-pressed',mode=='em');q(el,'.ab').setAttribute('aria-pressed',mode=='ab');
  q(el,'.wnote').innerHTML=`<b>${SPEC[e][0][0].toUpperCase()+SPEC[e][0].slice(1)}</b> : raies à ${L.map(l=>nfr(l,1)).join(' ; ')} nm.`+(e=='Na'?' Le doublet jaune 589,0 / 589,6 nm domine : c’est la couleur des lampes à vapeur de sodium.':e=='Ne'?' Beaucoup de raies rouges et orangées : la couleur des enseignes au néon.':'')+(mode=='ab'?' En absorption, les raies noires sont aux mêmes places qu’en émission.':'')};
 Object.keys(SPEC).forEach(k=>q(el,'.s'+k).onclick=()=>{e=k;dr()});q(el,'.em').onclick=()=>{mode='em';dr()};q(el,'.ab').onclick=()=>{mode='ab';dr()};dr()};

ILL.bohr=(()=>{const y0=22,h=164,Y=E=>yNiv(E,y0,h),x1=36,x2=250;let g='';
 for(let n=1;n<=8;n++)g+=ln_(x1,Y(EH(n)),x2,Y(EH(n)),'var(--ink)',n==1?2.2:1.2);g+=ln_(x1,y0,x2,y0,'var(--ink)',1.4,'5 3');
 [[1,'n = 1 : −13,6 eV',4],[2,'n = 2 : −3,40 eV',4],[3,'n = 3 : −1,51',4],[4,'n = 4 : −0,85',-1]].forEach(([n,t,d])=>g+=tx(x2+4,Y(EH(n))+d,t,'start','var(--ink)',9,n<3?700:400));g+=tx(x2+4,y0-4,'n → ∞ : 0','start','var(--ink)',9);
 const fl=(x,n,p,c)=>fleche(x,Y(n==99?0:EH(n)),x,Y(EH(p)),c,1.8);
 [2,3,4,99].forEach((n,i)=>g+=fl(50+i*12,n,1,'#8f6bd6'));[3,4,5,6].forEach((n,i)=>g+=fl(128+i*14,n,2,rgbL(1241.25/(EH(n)-EH(2)))));[4,5,99].forEach((n,i)=>g+=fl(206+i*12,n,3,'#c0504d'));
 g+=tx(68,Y(EH(1))+16,'Lyman (UV)','middle','#8f6bd6',10)+tx(150,Y(EH(2))+16,'Balmer (visible)','middle','#9a7400',10)+tx(218,Y(EH(3))+18,'Paschen (IR)','middle','#c0504d',10)
  +tx(x2-2,Y(EH(1))-5,'état fondamental','end','var(--soft)',9,400);
 return SVG('0 0 330 206','Diagramme des niveaux d’énergie de l’atome d’hydrogène, En = −13,6/n² eV. Le niveau n = 1 est l’état fondamental ; les niveaux se resserrent vers 0, qui correspond à l’atome ionisé. Les flèches descendantes sont les transitions qui émettent des photons : vers n = 1, la série de Lyman dans l’ultraviolet ; vers n = 2, la série de Balmer, en partie visible ; vers n = 3, la série de Paschen dans l’infrarouge',g)})();

W.transW=el=>{const iN=nid('n'),iP=nid('p');
 el.innerHTML=`<div class="wg col"><div class="wctl row2"><div><label for="${iN}">Niveau de départ n : <b class="vn"></b></label><input type="range" id="${iN}" min="2" max="7" step="1" value="3"></div><div><label for="${iP}">Niveau d’arrivée p : <b class="vp"></b></label><input type="range" id="${iP}" min="1" max="3" step="1" value="2"></div></div>
 <svg class="wsvg wide" viewBox="0 0 330 200" role="img" aria-label="Transition de l’atome d’hydrogène d’un niveau n vers un niveau p plus bas : l’atome émet un photon d’énergie En − Ep. Le photon est situé sur une échelle allant de l’ultraviolet à l’infrarouge"></svg><p class="wnote"></p></div>`;
 const Ns=q(el,'#'+iN),Ps=q(el,'#'+iP),S=q(el,'svg'),y0=18,h=128,Y=E=>yNiv(E,y0,h),Lx=l=>15+Math.log(l/80)/Math.log(2000/80)*300,
 dr=()=>{let n=+Ns.value,p=+Ps.value;if(p>=n){p=n-1;Ps.value=p}const dE=EH(n)-EH(p),l=1241.25/dE,ser=['Lyman','Balmer','Paschen'][p-1],dom=l<400?'ultraviolet':l<=800?'visible':'infrarouge',c=l<400?'#8f6bd6':l>800?'#c0504d':rgbL(l);
  let g='';for(let k=1;k<=7;k++)g+=ln_(30,Y(EH(k)),220,Y(EH(k)),k==n||k==p?'var(--ink)':'var(--soft)',k==n||k==p?2:1)+(k<=4?tx(226,Y(EH(k))+(k==4?-1:4),`n = ${k}`,'start',k==n||k==p?'var(--ink)':'var(--soft)',9,k==n||k==p?700:400):'');
  g+=ln_(30,y0,220,y0,'var(--soft)',1,'5 3')+fleche(120,Y(EH(n)),120,Y(EH(p)),c,3)+`<path d="M128 ${((Y(EH(n))+Y(EH(p)))/2).toFixed(1)}q6 -5 12 0t12 0t12 0" fill="none" stroke="${c}" stroke-width="2"/>`+tx(170,(Y(EH(n))+Y(EH(p)))/2+4,'hν','start',c,12);
  const yb=158;g+=`<rect x="${Lx(80)}" y="${yb}" width="${Lx(400)-Lx(80)}" height="12" fill="#8f6bd6" fill-opacity=".3"/><rect x="${Lx(800)}" y="${yb}" width="${Lx(2000)-Lx(800)}" height="12" fill="#c0504d" fill-opacity=".3"/>`;
  for(let k=400;k<800;k+=10)g+=`<rect x="${Lx(k).toFixed(1)}" y="${yb}" width="${(Lx(k+10)-Lx(k)+.3).toFixed(1)}" height="12" fill="${rgbL(k+5)}"/>`;
  g+=tx(Lx(180),yb-4,'UV','middle','#8f6bd6',9.5)+tx(Lx(565),yb-4,'visible','middle','var(--soft)',9.5,400)+tx(Lx(1270),yb-4,'IR','middle','#c0504d',9.5)+[[100,'100 nm','middle'],[400,'400','middle'],[800,'800','middle'],[2000,'2 000 nm','end']].map(([v,t,a])=>tx(Lx(v),yb+34,t,a,'var(--soft)',9,400)).join('')
   +`<path d="M${Lx(l).toFixed(1)} ${yb+14}l-5 8h10z" fill="var(--ink)"/>`+ln_(Lx(l),yb,Lx(l),yb+12,'var(--ink)',2);
  S.innerHTML=g;q(el,'.vn').textContent=n;q(el,'.vp').textContent=p;
  q(el,'.wnote').innerHTML=`Transition ${n} → ${p} : hν = E<sub>${n}</sub> − E<sub>${p}</sub> = ${nfr(EH(n),2)} − (${nfr(EH(p),2)}) = <b>${nfr(dE,2)} eV</b>, d’où λ = hc/(E<sub>${n}</sub> − E<sub>${p}</sub>) = <b>${nfr(l,0)} nm</b>. Série de <b>${ser}</b>, domaine ${dom}.`};
 Ns.addEventListener('input',dr);Ps.addEventListener('input',dr);dr()};

W.absorbW=el=>{const iE=nid('E');
 el.innerHTML=`<div class="wg col"><div class="wctl"><label for="${iE}">Énergie du photon envoyé : <b class="vE"></b> eV</label><input type="range" id="${iE}" min="5" max="16" step="0.01" value="10.2">${btns(['a1','10,2 eV'],['a2','11 eV'],['a3','12,09 eV'],['a4','12,75 eV'],['a5','15 eV'])}</div>
 <svg class="wsvg wide" viewBox="0 0 330 200" role="img" aria-label="Un photon arrive sur un atome d’hydrogène dans son état fondamental. Il n’est absorbé que si son énergie est exactement égale à l’écart entre le niveau 1 et un autre niveau, ou s’il dépasse 13,6 eV, auquel cas l’atome est ionisé"></svg><p class="wnote"></p></div>`;
 const Es=q(el,'input'),S=q(el,'svg'),y0=26,h=150,Y=E=>yNiv(E,y0,h),
 dr=()=>{const E=+Es.value;let n=0;for(let k=2;k<=8;k++)if(Math.abs(EH(k)-EH(1)-E)<.02)n=k;const ion=E>=13.6-1e-9;
  let g='';for(let k=1;k<=8;k++)g+=ln_(110,Y(EH(k)),300,Y(EH(k)),k==n?'#c8203a':'var(--ink)',k==1||k==n?2:1);g+=ln_(110,y0,300,y0,'var(--ink)',1.2,'5 3')+tx(304,y0+3,'0','start','var(--soft)',9,400)+tx(304,Y(EH(1))+3,'−13,6','start','var(--soft)',9,400)+tx(304,Y(EH(2))+3,'−3,4','start','var(--soft)',9,400);
  const yph=Y(EH(1))-E/13.6*h;g+=`<path d="M14 ${Y(EH(1))-30}q6 -6 12 0t12 0t12 0t12 0" fill="none" stroke="#8f6bd6" stroke-width="2.2"/>`+fleche(62,Y(EH(1))-30,96,Y(EH(1))-30,'#8f6bd6',1.6)+tx(14,Y(EH(1))-42,`photon ${nfr(E,2)} eV`,'start','#8f6bd6',10);
  if(n||ion){g+=fleche(160,Y(EH(1)),160,ion?y0-14:Y(EH(n)),'#c8203a',3);if(ion){g+=dot(160,y0-14,'#2433a8',4)+fleche(166,y0-14,206,y0-14,'#2433a8',1.6)+tx(210,y0-10,'électron libéré','start','#2433a8',10)}
   else{for(let k=n-1,i=0;k>=1;k--,i++)g+=fleche(200+i*12,Y(EH(n)),200+i*12,Y(EH(k)),'#2d8a4e',1.4)+(i==0?tx(200,Y(EH(n))-6,'retours possibles','start','#2d8a4e',9.5):'')}}
  else g+=ln_(110,yph,300,yph,'#8f6bd6',1,'2 3')+tx(205,yph-4,'aucun niveau ici','middle','#8f6bd6',9.5,400);
  S.innerHTML=g;q(el,'.vE').textContent=nfr(E,2);
  q(el,'.wnote').innerHTML=ion?`E ≥ 13,6 eV : le photon est absorbé et <b>ionise</b> l’atome ; l’électron part avec E<sub>c</sub> = ${nfr(E-13.6,2)} eV.`:n?`E = E<sub>${n}</sub> − E<sub>1</sub> : le photon est <b>absorbé</b>, l’atome passe au niveau ${n}. Il se désexcite ensuite en émettant un ou plusieurs photons (flèches vertes).`:'Aucun écart entre niveaux ne vaut cette énergie : le photon <b>n’est pas absorbé</b>, il traverse le gaz.'};
 Es.addEventListener('input',dr);[['a1',10.2],['a2',11],['a3',12.09],['a4',12.75],['a5',15]].forEach(([c,v])=>q(el,'.'+c).onclick=()=>{Es.value=v;dr()});dr()};

ILL.etoile=(()=>{let g='';[[60,'#9fc3ff','étoile bleue','20 000 K'],[165,'#fff1a8','Soleil','5 800 K'],[270,'#ff9a6b','étoile rouge','3 000 K']].forEach(([x,c,n,t])=>g+=`<circle cx="${x}" cy="40" r="20" fill="${c}" stroke="var(--rule)"/>`+tx(x,76,n,'middle','var(--ink)',10)+tx(x,89,t,'middle','var(--soft)',9.5,400));
 const L=[[656.3,'H'],[589.3,'Na'],[527,''],[518,'Mg'],[486.1,'H'],[430.8,''],[434,''],[410.2,'H']];g+=raiesL(15,300,400,700,L.map(a=>a[0]),'cont',104,22);
 L.forEach(([l,n])=>{if(n)g+=tx(15+(l-400)/300*300,140,n,'middle','var(--ink)',9.5)});g+=tx(165,156,'spectre du Soleil : raies d’absorption de son atmosphère','middle','var(--soft)',9.5,400);
 return SVG('0 0 330 162','En haut, la couleur d’une étoile indique sa température : les étoiles bleues sont les plus chaudes, les rouges les plus froides. En bas, le spectre du Soleil est barré de raies noires, absorbées par les atomes de son atmosphère : hydrogène, sodium, magnésium, fer',g)})();

/* nucl : réactions nucléaires */
const nuc_=(x,y,p,c=6.5)=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${c}" fill="${p?'#c8203a':'#9aa3ad'}" stroke="var(--paper)" stroke-width="1.2"/>`;
const amas=(cx,cy,Z,N,r=6.5)=>{const T=Z+N,P=[];let k=0;for(let i=0;P.length<T;i++){const a=i*2.39996,rr=r*1.05*Math.sqrt(i+.5);P.push([cx+rr*Math.cos(a),cy+rr*Math.sin(a)])}let g='';P.forEach((p,i)=>g+=nuc_(p[0],p[1],(i*Z/T%1+Z/T>=1)&&k++<Z,r));return g};

ILL.noyauF=(()=>{let g=amas(70,78,6,6,8)+tx(70,140,'noyau de carbone 12','middle','var(--ink)',10)+tx(70,153,'6 protons, 6 neutrons','middle','var(--soft)',9.5,400);
 g+=nuc_(30,20,1)+tx(40,24,'proton','start','#c8203a',9.5)+nuc_(94,20,0)+tx(104,24,'neutron','start','var(--soft)',9.5);
 g+=tx(232,92,'X','middle','var(--ink)',34)+tx(214,64,'A','end','#2433a8',16)+tx(214,104,'Z','end','#c8203a',16)+tx(232,124,'symbole de l’élément','middle','var(--soft)',9.5,400)
  +tx(232,146,'A : nombre de nucléons','middle','#2433a8',10)+tx(232,159,'Z : nombre de protons ; N = A − Z','middle','#c8203a',10);
 return SVG('0 0 330 162','Un noyau est formé de nucléons : Z protons et N neutrons, soit A = Z + N nucléons. On le note avec le symbole de l’élément, le nombre de masse A en haut et le numéro atomique Z en bas. Exemple : le carbone 12 a 6 protons et 6 neutrons',g)})();

ILL.defaut=(()=>{const a=-.12,cx=165,cy=70,L=110,P1=[cx-L*Math.cos(a),cy+L*Math.sin(a)],P2=[cx+L*Math.cos(a),cy-L*Math.sin(a)];
 let g=`<path d="M${cx} ${cy}V156M${cx-30} 156H${cx+30}" stroke="var(--ink)" stroke-width="3"/>`+ln_(P1[0],P1[1],P2[0],P2[1],'var(--ink)',3)+dot(cx,cy,'var(--ink)',4);
 [[P1,1],[P2,0]].forEach(([P,s])=>g+=ln_(P[0]-26,P[1]+34,P[0],P[1],'var(--soft)',1)+ln_(P[0]+26,P[1]+34,P[0],P[1],'var(--soft)',1)+`<path d="M${P[0]-32} ${P[1]+34}H${P[0]+32}" stroke="var(--ink)" stroke-width="2.4"/>`);
 g+=amas(P1[0],P1[1]+20,2,2,5.5);[[-15,1],[-5,1],[5,0],[15,0]].forEach(([d,p])=>g+=nuc_(P2[0]+d,P2[1]+27,p,5.5));
 g+=tx(P1[0],P1[1]+54,'noyau d’hélium 4 : m','middle','var(--ink)',10)+tx(P2[0],P2[1]+54,'nucléons séparés','middle','var(--ink)',10)+tx(P2[0],P2[1]+67,'2m'+'<tspan dy="3" font-size="8">p</tspan><tspan dy="-3"> + 2m</tspan><tspan dy="3" font-size="8">n</tspan>','middle','var(--soft)',9.5,400)
  +tx(165,16,'les nucléons séparés sont plus lourds','middle','#c8203a',10.5)+tx(165,176,'Δm = 2m'+'<tspan dy="3" font-size="8">p</tspan><tspan dy="-3"> + 2m</tspan><tspan dy="3" font-size="8">n</tspan><tspan dy="-3"> − m ≈ 0,0304 u, soit E</tspan><tspan dy="3" font-size="8">l</tspan><tspan dy="-3"> = Δm c² ≈ 28,3 MeV</tspan>','middle','var(--ink)',10.5);
 return SVG('0 0 330 184','Défaut de masse : sur une balance, le noyau d’hélium 4 est plus léger que ses deux protons et ses deux neutrons séparés. La différence, Δm ≈ 0,0304 u, correspond à l’énergie de liaison El = Δm c² ≈ 28,3 MeV, qu’il faudrait fournir pour séparer les nucléons',g)})();

ILL.aston=(()=>{const G=rep(0,240,0,11,{W:320,H:216,sx:40,sy:1,m:28,u:0,v:0}),P=[[2,1.11],[3,2.83],[4,7.07],[6,5.33],[7,5.61],[9,6.46],[12,7.68],[14,7.48],[16,7.98],[20,8.03],[24,8.26],[28,8.45],[32,8.49],[40,8.55],[56,8.79],[62,8.79],[84,8.72],[90,8.71],[120,8.5],[138,8.39],[184,8.0],[208,7.87],[235,7.59],[238,7.57]];
 let g=G.g+[40,80,120,160,200,240].map(v=>tx(G.X(v),G.Y(0)+13,v,'middle','var(--soft)',9,400)).join('')+[2,4,6,8].map(v=>tx(G.X(0)-4,G.Y(v)+3,v,'end','var(--soft)',9,400)).join('')
  +tx(G.X(240),G.Y(0)-5,'A','end','var(--soft)',10,400)+tx(G.X(0)+4,G.Y(11)+10,'E'+'<tspan dy="3" font-size="8">l</tspan><tspan dy="-3"> / A (MeV)</tspan>','start','var(--soft)',10,400);
 g+=`<path d="${ptsPath(G,[[2,1.11],[4,4.4],[8,6.6],[12,7.4],...P.filter(p=>p[0]>=16)])}" fill="none" stroke="#2433a8" stroke-width="2.4" stroke-linejoin="round"/>`+P.map(p=>dot(G.X(p[0]),G.Y(p[1]),'#2433a8',2.6)).join('');
 [[2,1.11,'²H',10,4],[4,7.07,'⁴He',2,-9],[12,7.68,'¹²C',10,14],[56,8.79,'⁵⁶Fe',0,-9],[235,7.59,'²³⁵U',-4,-10]].forEach(([x,y,t,dx,dy])=>g+=tx(G.X(x)+dx,G.Y(y)+dy,t,'middle','var(--ink)',10.5));
 g+=fleche(G.X(30),G.Y(3.4),G.X(70),G.Y(5.6),'#c8203a',1.6)+tx(G.X(20),G.Y(2.8),'fusion','start','#c8203a',10.5)+fleche(G.X(228),G.Y(5.4),G.X(170),G.Y(7.0),'#2d8a4e',1.6)+tx(G.X(236),G.Y(4.8),'fission','end','#2d8a4e',10.5)+tx(G.X(120),G.Y(9.9),'noyaux les plus stables','middle','var(--soft)',9.5,400);
 return SVG(`0 0 ${G.W} ${G.H}`,'Courbe d’Aston : énergie de liaison par nucléon en fonction du nombre de masse A. Elle monte vite pour les noyaux légers, passe par un maximum voisin de 8,8 MeV vers le fer 56, puis décroît lentement jusqu’à 7,6 MeV pour l’uranium. La fusion de noyaux légers et la fission de noyaux lourds rapprochent les noyaux de ce maximum et libèrent de l’énergie',g)})();

ILL.zn=(()=>{const G=rep(0,100,0,150,{W:320,H:220,sx:20,sy:30,m:28,u:0,v:0});let d='',d2='';
 for(let A=2;A<=250;A+=2){const Z=A/(1.98+.0155*A**(2/3)),N=A-Z;if(Z<=96)d+=(d?'L':'M')+G.X(Z).toFixed(1)+' '+G.Y(N).toFixed(1)}
 let g=G.g+[20,40,60,80,100].map(v=>tx(G.X(v),G.Y(0)+13,v,'middle','var(--soft)',9,400)).join('')+[30,60,90,120,150].map(v=>tx(G.X(0)-4,G.Y(v)+3,v,'end','var(--soft)',9,400)).join('')
  +tx(G.X(100),G.Y(0)-5,'Z','end','var(--soft)',10,400)+tx(G.X(0)+4,G.Y(150)+10,'N','start','var(--soft)',10,400)+ln_(G.X(0),G.Y(0),G.X(100),G.Y(100),'var(--soft)',1.2,'5 4')+tx(G.X(92),G.Y(96),'N = Z','end','var(--soft)',9.5,400)
  +`<path d="${d}" fill="none" stroke="#2d8a4e" stroke-opacity=".35" stroke-width="12" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#2d8a4e" stroke-width="1.6"/>`;
 g+=tx(G.X(26),G.Y(78),'excès de neutrons : β⁻','middle','#2433a8',10)+fleche(G.X(36),G.Y(66),G.X(42),G.Y(60),'#2433a8',1.6)+tx(G.X(70),G.Y(46),'excès de protons : β⁺','middle','#c8203a',10)+fleche(G.X(62),G.Y(58),G.X(56),G.Y(64),'#c8203a',1.6)
  +tx(G.X(64),G.Y(146),'noyaux lourds : α','middle','#9a7400',10)+fleche(G.X(88),G.Y(138),G.X(80),G.Y(130),'#9a7400',1.6)+tx(G.X(44),G.Y(110),'vallée de stabilité','middle','#2d8a4e',10);
 return SVG(`0 0 ${G.W} ${G.H}`,'Diagramme nombre de neutrons N en fonction du nombre de protons Z. Les noyaux stables forment une bande étroite, la vallée de stabilité, proche de N = Z pour les noyaux légers et au-dessus pour les lourds. Les noyaux trop riches en neutrons sont émetteurs β−, ceux trop riches en protons émetteurs β+, et les noyaux lourds souvent émetteurs α : chaque désintégration rapproche le noyau de la vallée',g)})();

W.rayW=el=>{let mode='B';
 el.innerHTML=`<div class="wg col"><div class="wctl">${btns(['b','Champ magnétique'],['e','Champ électrique'],['p','Pénétration'])}</div>
 <svg class="wsvg wide" viewBox="0 0 330 220" role="img" aria-label="Rayonnements radioactifs. Dans un champ magnétique ou électrique, les particules alpha, positives et lourdes, sont peu déviées ; les électrons bêta moins sont fortement déviés de l’autre côté ; les positons bêta plus du même côté que les alpha ; les photons gamma ne sont pas déviés. Une feuille de papier arrête les alpha, quelques millimètres d’aluminium les bêta, et il faut du plomb épais pour atténuer les gamma"></svg><p class="wnote"></p></div>`;
 const S=q(el,'svg'),R=[['α','#9a7400',1,700],['β⁻','#2433a8',-1,95],['β⁺','#c8203a',1,95],['γ','#2d8a4e',0,0]],
 dr=()=>{let g='';if(mode=='p'){[['α','#9a7400',100],['β','#2433a8',176],['γ','#2d8a4e',330]].forEach(([n,c,xs],i)=>{const y=46+i*62;g+=`<rect x="10" y="${y-12}" width="26" height="24" fill="var(--soft)"/>`+ln_(36,y,Math.min(xs,316),y,c,3)+tx(20,y-16,n,'middle',c,12);if(n=='γ')g+=ln_(272,y,316,y,c,1.4)});
   g+=`<rect x="98" y="20" width="4" height="180" fill="#e8dcc0" stroke="var(--soft)"/><rect x="172" y="20" width="10" height="180" fill="#c9ced4" stroke="var(--soft)"/><rect x="236" y="20" width="34" height="180" fill="#6b7280"/>`
    +tx(100,214,'papier','middle','var(--ink)',10)+tx(177,214,'aluminium','middle','var(--ink)',10)+tx(253,214,'plomb','middle','var(--ink)',10)+tx(253,14,'quelques cm','middle','var(--soft)',9,400)+tx(177,14,'quelques mm','middle','var(--soft)',9,400)}
  else{const x0=165,y0=196;g+=`<rect x="${x0-18}" y="${y0-4}" width="36" height="22" fill="var(--soft)"/><rect x="${x0-3}" y="${y0-4}" width="6" height="12" fill="#111"/>`+tx(x0+22,y0+12,'source','start','var(--soft)',9.5,400);
   if(mode=='B')g+=pointsB(40,30,290,170,30,'var(--soft)')+tx(300,30,'B ⊙','start','var(--soft)',10);else g+=`<rect x="34" y="26" width="8" height="150" fill="#c8203a" fill-opacity=".7"/><rect x="288" y="26" width="8" height="150" fill="#2433a8" fill-opacity=".7"/>`+tx(38,20,'+','middle','#c8203a',14)+tx(292,20,'−','middle','#2433a8',14);
   R.forEach(([n,c,s,r])=>{let d=`M${x0} ${y0-4}`,end=[x0,24];if(s){if(mode=='B'){const L=170,ang=L/r,xe=x0+s*r*(1-Math.cos(ang)),ye=y0-4-r*Math.sin(ang);d+=`A${r} ${r} 0 0 ${s>0?1:0} ${xe.toFixed(1)} ${ye.toFixed(1)}`;end=[xe,ye]}else{const k=s*(r>200?.0012:.0068);let pts='';for(let y=y0-4;y>=24;y-=4){const dy=y0-4-y,x=x0+k*dy*dy;if(x<46||x>284)break;pts+=`L${x.toFixed(1)} ${y}`;end=[x,y]}d+=pts}}else d+=`L${x0} 24`;
    g+=`<path d="${d}" fill="none" stroke="${c}" stroke-width="2.6"/>`+tx(end[0]+(s>0?6:s<0?-6:0),end[1]-6,n,s>0?'start':s<0?'end':'middle',c,12)})}
  S.innerHTML=g;q(el,'.b').setAttribute('aria-pressed',mode=='B');q(el,'.e').setAttribute('aria-pressed',mode=='E');q(el,'.p').setAttribute('aria-pressed',mode=='p');
  q(el,'.wnote').innerHTML=mode=='p'?'<b>α</b> : très ionisant, peu pénétrant, arrêté par une feuille de papier ou quelques cm d’air. <b>β</b> : moins ionisant, pénétrant, arrêté par quelques mm d’aluminium. <b>γ</b> : très pénétrant, seulement atténué par plusieurs cm de plomb.':'Les α (noyaux d’hélium, charge +2e) sont lourds : peu déviés. Les β⁻ (électrons) et β⁺ (positons) sont très légers : fortement déviés, en sens contraires. Les γ (photons) ne sont pas déviés. Courbures non à l’échelle.'};
 q(el,'.b').onclick=()=>{mode='B';dr()};q(el,'.e').onclick=()=>{mode='E';dr()};q(el,'.p').onclick=()=>{mode='p';dr()};dr()};

ILL.famille=(()=>{const P=[[92,238,'U','4,5 × 10⁹ ans'],[90,234,'Th','24 jours'],[91,234,'Pa','1,2 min'],[92,234,'U','2,5 × 10⁵ ans'],[90,230,'Th','7,5 × 10⁴ ans'],[88,226,'Ra','1 600 ans'],[86,222,'Rn','3,8 jours'],[84,218,'Po','3,1 min'],[82,214,'Pb','27 min'],[83,214,'Bi','20 min'],[84,214,'Po','164 µs'],[82,210,'Pb','22 ans'],[83,210,'Bi','5 jours'],[84,210,'Po','138 jours'],[82,206,'Pb','stable']],
 bw=50,bh=46,cx=c=>8+c*65,ry=r=>8+r*72,pos=i=>{const r=Math.floor(i/5),c=i%5;return[cx(r==1?4-c:c),ry(r)]};let g='';
 for(let i=0;i<P.length-1;i++){const[a1,b1]=pos(i),[a2,b2]=pos(i+1),al=P[i+1][1]<P[i][1],col=al?'#c8203a':'#2433a8',lb=al?'α':'β⁻';
  if(b1==b2){const d=a2>a1?1:-1,xs=d>0?a1+bw:a1,xe=d>0?a2:a2+bw;g+=fleche(xs+1*d,b1+bh/2,xe-2*d,b1+bh/2,col,1.6)+tx((xs+xe)/2,b1+bh/2-5,lb,'middle',col,10)}
  else g+=fleche(a1+bw/2,b1+bh,a1+bw/2,b2-2,col,1.6)+tx(a1+bw/2+5,(b1+bh+b2)/2+4,lb,'start',col,10)}
 P.forEach(([Z,A,sy,t],i)=>{const[x,y]=pos(i),f=i==P.length-1;g+=`<rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="6" fill="${f?'#2d8a4e':'var(--field)'}" fill-opacity="${f?.2:1}" stroke="${f?'#2d8a4e':'var(--rule)'}" stroke-width="1.3"/>`
  +tx(x+bw/2,y+18,`<tspan font-size="8" dy="-4">${A}</tspan><tspan dy="4">${sy}</tspan>`,'middle','var(--ink)',12)+tx(x+bw/2,y+30,'Z = '+Z,'middle','var(--soft)',8.5,400)+tx(x+bw/2,y+41,t,'middle',f?'#2d8a4e':'var(--soft)',8,f?700:400)});
 g+=tx(8,232,'α : A − 4 et Z − 2','start','#c8203a',10)+tx(322,232,'β⁻ : A ne change pas, Z + 1','end','#2433a8',10);
 return SVG('0 0 330 238','Famille radioactive de l’uranium 238, avec la période de chaque noyau. Par une suite de 8 désintégrations alpha (A diminue de 4 et Z de 2) et 6 désintégrations bêta moins (Z augmente de 1), l’uranium 238 aboutit au plomb 206, stable. On passe par le thorium, le protactinium, le radium, le radon, le polonium et le bismuth',g)})();

W.desint=el=>{const iT=nid('T'),N0=200;let st=[],t=0,run=false,hist=[[0,N0]];
 el.innerHTML=`<div class="wg col"><div class="wctl"><label for="${iT}">Période T (durée de la simulation) : <b class="vT"></b> s</label><input type="range" id="${iT}" min="2" max="8" step="1" value="4">${btns(['go','Lancer'],['re','Recommencer'])}</div>
 <svg class="wsvg wide" viewBox="0 0 330 236" role="img" aria-label="Deux cents noyaux radioactifs se désintègrent au hasard. La courbe du nombre de noyaux restants suit la loi exponentielle N = N0 exp(−λt) : il en reste la moitié au bout d’une période, le quart au bout de deux périodes"></svg><p class="wnote"></p></div>`;
 const Ts=q(el,'input'),S=q(el,'svg'),G=rep(0,5,0,220,{W:330,H:130,sx:1,sy:50,m:22,u:0,v:0}),
 init=()=>{st=new Array(N0).fill(1);t=0;hist=[[0,N0]];run=false;q(el,'.go').textContent='Lancer'},
 dr=()=>{const T=+Ts.value,N=st.reduce((a,b)=>a+b,0),lam=Math.LN2/T;let g='';st.forEach((s,i)=>{const x=22+(i%20)*15,y=14+Math.floor(i/20)*8.4;g+=`<circle cx="${x}" cy="${y.toFixed(1)}" r="3.3" fill="${s?'#c8203a':'var(--rule)'}"/>`});
  let h=G.g+[1,2,3,4,5].map(v=>tx(G.X(v),G.Y(0)+12,v+'T','middle','var(--soft)',9,400)).join('')+[50,100,150,200].map(v=>tx(G.X(0)-3,G.Y(v)+3,v,'end','var(--soft)',8.5,400)).join('')+tx(G.X(0)+4,G.Y(220)+9,'N','start','var(--soft)',10,400)
   +cb_(G,u=>N0*Math.pow(.5,u),'var(--soft)',1.4)+[[1,100],[2,50],[3,25]].map(([u,v])=>ln_(G.X(u),G.Y(0),G.X(u),G.Y(v),'var(--soft)',1,'3 3')+ln_(G.X(0),G.Y(v),G.X(u),G.Y(v),'var(--soft)',1,'3 3')).join('')
   +`<path d="${ptsPath(G,hist.map(([s,n])=>[s/T,n]))}" fill="none" stroke="#c8203a" stroke-width="2.2"/>`;
  S.innerHTML=g+pan(G,0,100,h);q(el,'.vT').textContent=T;
  q(el,'.wnote').innerHTML=`t = ${nfr(t/T,2)} T : il reste <b>${N}</b> noyaux sur ${N0} (loi : ${nfr(N0*Math.pow(.5,t/T),0)}). Activité A = λN ≈ ${nfr(lam*N,1)} désintégrations par seconde. On ne peut pas prévoir quel noyau va se désintégrer, mais la moitié a disparu au bout d’une période.`},
 pas=dt=>{const T=+Ts.value,p=1-Math.exp(-Math.LN2/T*dt);st=st.map(s=>s&&Math.random()<p?0:s);t+=dt;hist.push([t,st.reduce((a,b)=>a+b,0)]);if(t>=5*T){run=false;q(el,'.go').textContent='Lancer'}};
 Ts.addEventListener('input',()=>{init();dr()});q(el,'.re').onclick=()=>{init();dr()};
 q(el,'.go').onclick=()=>{if(t>=5*+Ts.value)init();if(calme){while(t<5*+Ts.value)pas(.05*+Ts.value);dr();return}run=!run;q(el,'.go').textContent=run?'Pause':'Lancer'};
 init();dr();anime(el,dt=>{if(!run)return;pas(Math.min(dt,.05));dr()})};

W.fissW=el=>{let k=2,gen=-1,stop=()=>{};
 el.innerHTML=`<div class="wg col"><div class="wctl">${btns(['k2','Non contrôlée'],['k1','Contrôlée'],['go','Lancer'])}</div>
 <svg class="wsvg wide" viewBox="0 0 330 210" role="img" aria-label="Réaction en chaîne. Chaque fission d’un noyau d’uranium 235 libère environ 200 MeV et deux ou trois neutrons. Si chaque fission en provoque deux autres, le nombre de fissions double à chaque génération : c’est l’emballement de la bombe. Dans un réacteur, les barres de contrôle absorbent les neutrons en excès : une fission en provoque une seule"></svg><p class="wnote"></p></div>`;
 const S=q(el,'svg'),G=6,
 pos=g=>{const n=k==2?2**g:1;return[...Array(n)].map((_,i)=>[30+g*52,k==2?14+(i+.5)*(180/n):100])},
 dr=()=>{let s='';for(let g=0;g<=Math.min(gen,G-1);g++){const P=pos(g);P.forEach((p,i)=>{if(g>0){const pr=pos(g-1)[k==2?Math.floor(i/2):0];s+=ln_(pr[0]+6,pr[1],p[0]-5,p[1],'#2433a8',k==2&&g>3?.8:1.2)}s+=`<circle cx="${p[0]}" cy="${p[1].toFixed(1)}" r="${k==2&&g>3?2.6:5.5}" fill="#c27a2c"/>`;if(k==1&&g<G-1&&g<gen)s+=ln_(p[0]+6,p[1],p[0]+24,p[1]+30,'#2433a8',1.2)+`<rect x="${p[0]+20}" y="${p[1]+30}" width="8" height="24" fill="var(--soft)"/>`})}
  if(gen<0)s+=`<circle cx="30" cy="100" r="5.5" fill="#c27a2c"/>`+fleche(4,100,22,100,'#2433a8',1.4)+tx(30,84,'²³⁵U','middle','var(--ink)',10);
  if(k==1&&gen>0)s+=tx(70,170,'barres de contrôle : absorbent les neutrons en excès','start','var(--soft)',9.5,400);
  S.innerHTML=s+tx(316,204,'génération →','end','var(--soft)',9.5,400);const nf=gen<0?0:k==2?2**(Math.min(gen,G-1)+1)-1:Math.min(gen,G-1)+1;
  q(el,'.k2').setAttribute('aria-pressed',k==2);q(el,'.k1').setAttribute('aria-pressed',k==1);
  q(el,'.wnote').innerHTML=`²³⁵U + n → produits de fission + 2 ou 3 n + ≈ 200 MeV. `+(gen<0?'Un neutron lent arrive sur un noyau d’uranium 235.':`${nf} fission${nf>1?'s':''}, soit ≈ ${nfr(nf*200,0)} MeV. `+(k==2?'Le nombre de fissions double à chaque génération : <b>emballement</b> (bombe A).':'Une fission en provoque une seule : puissance <b>constante</b> (réacteur).'))};
 const lance=()=>{stop();gen=-1;dr();stop=joue(el,3,p=>{const g=Math.floor(p*G);if(g!=gen){gen=g;dr()}},()=>{gen=G-1;dr()})};
 q(el,'.k2').onclick=()=>{k=2;stop();gen=-1;dr()};q(el,'.k1').onclick=()=>{k=1;stop();gen=-1;dr()};q(el,'.go').onclick=lance;dr()};

ILL.fusion=(()=>{let g=amas(40,60,1,1,6)+amas(40,112,1,2,6)+tx(40,36,'²H (deutérium)','middle','var(--ink)',9.5)+tx(40,140,'³H (tritium)','middle','var(--ink)',9.5)+fleche(60,66,112,82,'var(--ink)',1.6)+fleche(60,106,112,92,'var(--ink)',1.6);
 g+=`<path d="M140 87l8 -16 4 14 14 -10 -4 16 16 2 -15 8 10 13 -16 -4 -4 15 -6 -14 -14 8 4 -15 -14 -6z" fill="#f4b400" fill-opacity=".85"/>`+tx(152,128,'T ≈ 10⁸ K','middle','#9a7400',10);
 g+=fleche(182,80,232,58,'var(--ink)',1.6)+fleche(182,94,250,116,'var(--ink)',1.6)+amas(256,50,2,2,6)+tx(256,26,'⁴He','middle','var(--ink)',10)+nuc_(266,120,0,6)+tx(280,124,'n','start','var(--ink)',10)+tx(165,156,'²H + ³H → ⁴He + n + 17,6 MeV','middle','var(--ink)',11.5);
 return SVG('0 0 330 164','Fusion d’un noyau de deutérium et d’un noyau de tritium : à très haute température, de l’ordre de cent millions de kelvins, les deux noyaux surmontent leur répulsion électrique et fusionnent en un noyau d’hélium 4, en libérant un neutron et 17,6 MeV',g)})();

ILL.centrale=(()=>{const box=(x,y,w,h,t,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${c}" fill-opacity=".18" stroke="${c}" stroke-width="1.6"/>`+t.map((s,i)=>tx(x+w/2,y+h/2+4+(i-(t.length-1)/2)*12,s,'middle','var(--ink)',9.5)).join('');
 let g=box(10,40,70,80,[],'#c8203a');for(let i=0;i<4;i++)g+=`<rect x="${18+i*14+(i>1?8:0)}" y="70" width="6" height="42" fill="#c27a2c"/>`;g+=`<rect x="43" y="28" width="4" height="60" fill="var(--ink)"/>`+tx(45,22,'barre de contrôle','middle','var(--soft)',9,400)+tx(45,134,'cœur du réacteur','middle','var(--ink)',9.5)+tx(45,146,'(fission)','middle','var(--ink)',9.5);
 g+=box(104,40,62,80,['générateur','de vapeur'],'#c27a2c')+box(190,40,56,36,['turbine'],'#2433a8')+box(262,40,58,36,['alternateur'],'#2d8a4e')+box(190,96,56,40,['condenseur'],'#2a7fb0');
 g+=fleche(80,62,104,62,'#c8203a',2)+fleche(104,100,80,100,'#2a7fb0',2)+tx(92,56,'eau','middle','var(--soft)',8.5,400)+fleche(166,52,190,52,'#9a7400',2)+tx(178,46,'vapeur','middle','var(--soft)',8.5,400)+fleche(246,58,262,58,'var(--ink)',2)+fleche(218,76,218,96,'#9a7400',1.6)+fleche(190,116,166,108,'#2a7fb0',2)
  +fleche(291,76,291,100,'#2d8a4e',2)+tx(291,112,'énergie','middle','#2d8a4e',9.5)+tx(291,123,'électrique','middle','#2d8a4e',9.5)+fleche(218,158,218,138,'#2a7fb0',1.4)+tx(218,170,'eau du fleuve ou de mer','middle','var(--soft)',9,400);
 return SVG('0 0 330 176','Principe d’une centrale nucléaire. Dans le cœur du réacteur, la fission de l’uranium produit de la chaleur ; les barres de contrôle règlent la réaction. Cette chaleur vaporise de l’eau dans le générateur de vapeur ; la vapeur fait tourner une turbine couplée à un alternateur, qui produit l’énergie électrique ; un condenseur refroidi par l’eau d’un fleuve ou de la mer liquéfie la vapeur',g)})();

ILL.tubeD=(()=>{let g=`<rect x="20" y="52" width="130" height="36" rx="18" fill="#ff6b9a" fill-opacity=".25" stroke="var(--ink)" stroke-width="1.6"/><rect x="26" y="62" width="8" height="16" fill="var(--ink)"/><rect x="136" y="62" width="8" height="16" fill="var(--ink)"/>`
  +`<path d="M30 62V30H140V62" fill="none" stroke="var(--ink)" stroke-width="1.4"/><circle cx="85" cy="30" r="11" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.6"/>`+tx(85,34,'HT','middle','var(--ink)',9)+tx(85,108,'gaz sous faible pression','middle','var(--soft)',9.5,400);
 [50,70,90,110].forEach((x,i)=>g+=dot(x,70+(i%2?4:-4),'#2433a8',2.4));g+=fleche(44,76,62,76,'#2433a8',1.2)+tx(52,98,'électrons','middle','#2433a8',9);
 g+=fleche(150,70,190,70,'#ff6b9a',2)+`<path d="M196 96L214 44L232 96Z" fill="#cfe8f5" fill-opacity=".7" stroke="var(--ink)" stroke-width="1.4"/>`+tx(214,112,'prisme','middle','var(--soft)',9.5,400);
 SPEC.H[1].forEach(l=>{const y=40+(l-400)/300*60;g+=ln_(226,72,312,y,rgbL(l),1.6)+`<rect x="312" y="${(y-2).toFixed(1)}" width="10" height="4" fill="${rgbL(l)}"/>`});g+=tx(318,124,'raies','end','var(--soft)',9.5,400);
 return SVG('0 0 330 130','Tube à décharge : sous une haute tension, des électrons traversent un gaz sous faible pression et excitent ses atomes par chocs. En se désexcitant, les atomes émettent de la lumière ; un prisme la décompose en quelques raies colorées, caractéristiques du gaz',g)})();
/* fin P5d */
/* lot C4a */
/* chimie organique : outils */
const IND=['','','₂','₃','₄'];
const labA=(e,h)=>e=='C'?'C'+(h?'H'+IND[h]:''):e=='N'?(h?'NH'+IND[h]:'N'):e=='O'?(h==2?'H₂O':h?'OH':'O'):e;
const largA=s=>s.replace(/[₀-₉]/g,'').length*7.6+(/[₀-₉]/.test(s)?4:0);
const chainF=(x0,y,at,subs=[],o={})=>{const dx=o.dx||40,fs=o.fs||12.5,hi=o.hi||{};let g='';const L=[];
 at.forEach((e,i)=>{const nb=(i>0)+(i<at.length-1)+subs.filter(s=>s.i==i).length+(o.db&&(o.db==i||o.db==i+1)?1:0),h=(e=='C'?4:e=='N'?3:2)-nb;const s=labA(e,Math.max(0,h));L.push(s);g+=tx(x0+i*dx,y+4.5,s,'middle',hi[i]||'var(--ink)',fs)});
 for(let i=0;i<at.length-1;i++){const a=x0+i*dx+largA(L[i])/2+2,b=x0+(i+1)*dx-largA(L[i+1])/2-2;g+=o.db==i+1?ln_(a,y-2,b,y-2,'var(--ink)',1.4)+ln_(a,y+2,b,y+2,'var(--ink)',1.4):ln_(a,y,b,y,'var(--ink)',1.4)}
 subs.forEach(s=>{const x=x0+s.i*dx,u=s.up?-1:1;g+=ln_(x,y+u*9,x,y+u*19,'var(--ink)',1.4)+tx(x,s.up?y-24:y+33,s.t,'middle',s.c||'var(--ink)',fs)});
 if(o.num)o.num.forEach((n,i)=>{if(n)g+=tx(x0+i*dx,y+(o.numY||48),n,'middle','var(--soft)',9,400)});return g};
const molB=(A,B,s=1,dx=0,dy=0)=>{let g='';B.forEach(([i,j,o])=>{const a=A[i],b=A[j],x1=dx+a[1]*s,y1=dy+a[2]*s,x2=dx+b[1]*s,y2=dy+b[2]*s;if(o==2){const L=Math.hypot(x2-x1,y2-y1),nx=-(y2-y1)/L*2.8,ny=(x2-x1)/L*2.8;g+=ln_(x1+nx,y1+ny,x2+nx,y2+ny,'#8a8f98',2.4)+ln_(x1-nx,y1-ny,x2-nx,y2-ny,'#8a8f98',2.4)}else g+=ln_(x1,y1,x2,y2,'#8a8f98',3.2)});A.forEach(([e,x,y])=>g+=bille(e,dx+x*s,dy+y*s,s));return g};
const tubeT=(x,y,h,liq,niv=.55,pp)=>{const w=20,yl=y+h-niv*h;let g=`<path d="M${x-w/2} ${yl}V${y+h-w/2}a${w/2} ${w/2} 0 0 0 ${w} 0V${yl}Z" fill="${liq}"/>`;if(pp)g+=`<path d="M${x-w/2} ${y+h-w/2-6}V${y+h-w/2}a${w/2} ${w/2} 0 0 0 ${w} 0V${y+h-w/2-6}Z" fill="${pp}"/>`;
 return g+`<path d="M${x-w/2} ${y}V${y+h-w/2}a${w/2} ${w/2} 0 0 0 ${w} 0V${y}" fill="none" stroke="var(--ink)" stroke-width="1.5"/>`};
const SUFX=['','méth','éth','prop','but','pent','hex'];

/* alco : les alcools */
ILL.alcmod=(()=>{const A=[['C',0,0],['C',34,0],['O',68,0],['H',88,-14],['H',-26,0],['H',0,-26],['H',0,26],['H',34,-26],['H',34,26]],B=[[0,1],[1,2],[2,3],[0,4],[0,5],[0,6],[1,7],[1,8]];
 let g=`<rect x="128" y="48" width="66" height="48" rx="14" fill="none" stroke="#c8203a" stroke-width="1.4" stroke-dasharray="4 3"/>`+molB(A,B,1.25,72,80);
 g+=tx(161,38,'groupe hydroxyle −OH','middle','#c8203a',10)+fleche(96,134,108,92,'var(--ink)',1.2)+tx(96,148,'carbone fonctionnel','middle','var(--ink)',10)+tx(96,160,'lié à 4 atomes','middle','var(--soft)',9,400)
  +tx(20,182,'éthanol : CH₃−CH₂−OH','start','var(--ink)',11)+tx(262,108,'formule générale','middle','var(--soft)',10,400)+tx(262,126,sbs('C','n')+sbs('H','2n+1')+'−OH','middle','var(--ink)',13)
  +tx(262,152,'méthanol : CH₃−OH','middle','var(--soft)',10,400)+tx(262,168,'propan-1-ol : C₃H₇−OH','middle','var(--soft)',10,400);
 return SVG('0 0 330 190','Modèle moléculaire de l’éthanol. Le groupe hydroxyle OH, en rouge, est lié à un carbone tétragonal, lié à quatre atomes : le carbone fonctionnel. Formule générale des alcools saturés : CnH2n+1–OH',g)})();

ILL.classes3=(()=>{let g='';[[0,'primaire','butan-1-ol',[['C','C','C','C'],[{i:3,t:'OH',up:1,c:'#c8203a'}],3],'1 carbone'],[120,'secondaire','butan-2-ol',[['C','C','C','C'],[{i:2,t:'OH',up:1,c:'#c8203a'}],2],'2 carbones'],[240,'tertiaire','2-méthylpropan-2-ol',[['C','C','C'],[{i:1,t:'OH',up:1,c:'#c8203a'},{i:1,t:'CH₃'}],1],'3 carbones']].forEach(([x,cl,nom,[at,su,k],nb])=>{
  const dx=at.length==4?31:36,x0=x+60-(at.length-1)*dx/2;g+=`<circle cx="${x0+k*dx}" cy="86" r="13" fill="#c8203a" fill-opacity=".12"/>`+chainF(x0,86,at,su,{dx,fs:10.5})+tx(x+60,20,cl,'middle','#c8203a',12)+tx(x+60,150,nom,'middle','var(--ink)',10)+tx(x+60,164,'lié à '+nb,'middle','var(--soft)',9,400)});
 g+=ln_(120,12,120,170,'var(--rule)',1)+ln_(240,12,240,170,'var(--rule)',1);
 return SVG('0 0 360 174','Les trois classes d’alcools, définies par le nombre d’atomes de carbone liés au carbone fonctionnel : un pour un alcool primaire comme le butan-1-ol, deux pour un alcool secondaire comme le butan-2-ol, trois pour un alcool tertiaire comme le 2-méthylpropan-2-ol',g)})();

W.nomAlc=el=>{const iN=nid('n'),iP=nid('p'),iM=nid('m');
 el.innerHTML=`<div class="wg col"><div class="wctl"><label for="${iN}">Carbones de la chaîne principale : <b class="vn"></b></label><input type="range" id="${iN}" min="1" max="6" step="1" value="4"><label for="${iP}">Carbone qui porte OH : <b class="vp"></b></label><input type="range" id="${iP}" min="1" max="6" step="1" value="2"><label for="${iM}">Ramification méthyle : <b class="vm"></b></label><input type="range" id="${iM}" min="0" max="4" step="1" value="0"></div>
 <svg class="wsvg wide" viewBox="0 0 330 130" role="img" aria-label="Construis un alcool : choisis la longueur de la chaîne, la position du groupe OH et une éventuelle ramification méthyle. Le nom et la classe de l’alcool s’affichent, avec la numérotation de la chaîne"></svg><p class="wnote"></p></div>`;
 const Ns=q(el,'#'+iN),Ps=q(el,'#'+iP),Ms=q(el,'#'+iM),S=q(el,'svg'),
 dr=()=>{const n=+Ns.value;Ps.max=n;if(+Ps.value>n)Ps.value=n;Ms.max=Math.max(0,n-2);if(+Ms.value>Ms.max)Ms.value=Ms.max;let p=+Ps.value,m=+Ms.value?+Ms.value+1:0;
  const inv=n+1-p<p||(n+1-p==p&&m&&n+1-m<m),P=inv?n+1-p:p,Mm=m?(inv?n+1-m:m):0;
  const su=[{i:p-1,t:'OH',up:1,c:'#c8203a'}];if(m)su.push({i:m-1,t:'CH₃'});const num=[...Array(n)].map((_,i)=>String(inv?n-i:i+1));
  S.innerHTML=chainF(165-(n-1)*22,64,Array(n).fill('C'),su,{dx:44,num:n>2?num:null,numY:m?60:46,hi:{[p-1]:'#c8203a'}});
  const nC=(p>1)+(p<n)+(m==p),cl=n==1?'primaire':['primaire','primaire','secondaire','tertiaire'][nC];
  const nom=(Mm?`${Mm}-méthyl`:'')+(n<=2&&!Mm?SUFX[n]+'anol':SUFX[n]+`an-${P}-ol`);
  q(el,'.vn').textContent=n;q(el,'.vp').textContent=p;q(el,'.vm').textContent=m?'sur le carbone '+m:'aucune';
  q(el,'.wnote').innerHTML=`<b>${nom}</b> — alcool <b>${cl}</b> : ${n==1?'son carbone fonctionnel n’est lié à aucun autre carbone, il se comporte comme un alcool primaire':`le carbone fonctionnel est lié à ${nC} atome${nC>1?'s':''} de carbone`}. Formule brute C<sub>${n+(m?1:0)}</sub>H<sub>${2*(n+(m?1:0))+2}</sub>O.${inv?' On numérote depuis la droite pour donner au groupe OH le plus petit indice.':''}`};
 [Ns,Ps,Ms].forEach(x=>x.addEventListener('input',dr));dr()};

ILL.deshyd=(()=>{let g=`<rect x="10" y="66" width="96" height="46" rx="8" fill="var(--field)" stroke="var(--rule)"/>`+tx(58,86,'éthanol','middle','var(--ink)',11)+tx(58,101,'+ H₂SO₄ concentré','middle','var(--soft)',9,400);
 g+=fleche(106,80,150,46,'#c8203a',1.8)+fleche(106,98,150,132,'#2433a8',1.8)+tx(118,52,'≈ 170 °C','end','#c8203a',10)+tx(118,138,'≈ 140 °C','end','#2433a8',10);
 g+=tx(156,36,'CH₃−CH₂−OH → CH₂=CH₂ + H₂O','start','var(--ink)',10.5)+tx(156,52,'intramoléculaire : un alcène','start','#c8203a',9.5,400)+tx(156,124,'2 CH₃−CH₂−OH →','start','var(--ink)',10.5)+tx(170,140,'CH₃−CH₂−O−CH₂−CH₃ + H₂O','start','var(--ink)',10.5)+tx(156,156,'intermoléculaire : un étheroxyde','start','#2433a8',9.5,400);
 return SVG('0 0 330 170','Déshydratation de l’éthanol en présence d’acide sulfurique concentré. Vers 170 °C, chaque molécule perd une molécule d’eau et donne de l’éthylène, un alcène : déshydratation intramoléculaire. Vers 140 °C, deux molécules d’alcool perdent une molécule d’eau et donnent un étheroxyde : déshydratation intermoléculaire',g)})();

W.oxyClass=el=>{const AL=[['butan-1-ol',1,'butanal','CH₃−CH₂−CH₂−CH₂−OH'],['butan-2-ol',2,'butanone','CH₃−CH(OH)−CH₂−CH₃'],['2-méthylpropan-1-ol',1,'2-méthylpropanal','(CH₃)₂CH−CH₂−OH'],['2-méthylpropan-2-ol',3,'','(CH₃)₃C−OH']];let k=0,et=0,stop=()=>{},pr=0;
 el.innerHTML=`<div class="wg col"><div class="wctl">${btns(...AL.map((a,i)=>['a'+i,a[0]]))}${btns(['ox','1. Dichromate acidifié'],['dn','2. Test à la DNPH'],['fe','3. Test de Fehling'])}</div>
 <svg class="wsvg wide" viewBox="0 0 330 176" role="img" aria-label="Identifier la classe d’un alcool. On le traite par le dichromate de potassium acidifié : la solution passe de l’orange au vert si l’alcool est oxydé. On teste ensuite le produit à la DNPH, précipité jaune pour un aldéhyde ou une cétone, puis à la liqueur de Fehling, précipité rouge brique pour un aldéhyde seulement"></svg><p class="wnote"></p></div>`;
 const S=q(el,'svg'),mix=(a,b,p)=>{const A=a.match(/\w\w/g).map(h=>parseInt(h,16)),B=b.match(/\w\w/g).map(h=>parseInt(h,16));return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*p).toString(16).padStart(2,'0')).join('')},
 dr=()=>{const[n,c,prod,f]=AL[k],oxy=c<3;let g=tx(165,18,f,'middle','var(--ink)',12);
  const c1=et>=1?mix('#f08c1e',oxy?'#3c9a5a':'#f08c1e',et==1?pr:1):'#e9eef3';g+=tubeT(70,36,104,c1,.5)+tx(70,160,'oxydation','middle','var(--ink)',10);
  const c2=et>=2?'#f2b84a':'#e9eef3';g+=tubeT(165,36,104,c2,.5,et>=2&&oxy?'#e8a317':null)+tx(165,160,'DNPH','middle','var(--ink)',10);
  const c3=et>=3?'#4a7fd6':'#e9eef3';g+=tubeT(260,36,104,c3,.5,et>=3&&c==1?'#b5481f':null)+tx(260,160,'Fehling, à chaud','middle','var(--ink)',10);
  S.innerHTML=g;AL.forEach((a,i)=>q(el,'.a'+i).setAttribute('aria-pressed',i==k));
  const r=[`On teste le <b>${AL[k][0]}</b>.`];if(et>=1)r.push(oxy?`Le dichromate (orange) est réduit en ions Cr³⁺ (verts) : l’alcool est oxydé en <b>${prod}</b>.`:'La solution reste <b>orange</b> : pas d’oxydation ménagée, l’alcool est <b>tertiaire</b>.');
  if(et>=2&&c<3)r.push('Précipité jaune avec la DNPH : le produit possède un groupe carbonyle C=O.');if(et>=2&&c==3)r.push('DNPH : pas de précipité, il n’y a pas de produit carbonylé.');
  if(et>=3&&c<3)r.push(c==1?'Précipité <b>rouge brique</b> : c’est un aldéhyde, l’alcool est <b>primaire</b>.':'Pas de précipité rouge : c’est une cétone, l’alcool est <b>secondaire</b>.');q(el,'.wnote').innerHTML=r.join(' ')},
 go=e=>{if(e>et+1)return;et=e;if(e==1){stop();pr=0;stop=joue(el,1.6,p=>{pr=p;dr()})}else dr()};
 AL.forEach((a,i)=>q(el,'.a'+i).onclick=()=>{stop();k=i;et=0;dr()});q(el,'.ox').onclick=()=>go(1);q(el,'.dn').onclick=()=>go(2);q(el,'.fe').onclick=()=>go(3);dr()};

ILL.reflux=(()=>{let g=`<rect x="96" y="160" width="88" height="26" rx="4" fill="#c8203a" fill-opacity=".3" stroke="var(--ink)" stroke-width="1.4"/>`+tx(140,177,'chauffe-ballon','middle','var(--ink)',9.5)
  +`<circle cx="140" cy="138" r="26" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.6"/><path d="M118 146a26 26 0 0 0 44 0Z" fill="#f4d03f" fill-opacity=".6"/><path d="M134 113V96H146V113" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.6"/>`
  +dot(132,154,'var(--soft)',2.2)+dot(146,152,'var(--soft)',2.2)+`<rect x="128" y="26" width="24" height="70" rx="6" fill="#9fd6ea" fill-opacity=".45" stroke="var(--ink)" stroke-width="1.4"/><path d="M136 18V96M144 18V96" stroke="var(--ink)" stroke-width="1.2"/>`
  +fleche(186,86,152,86,'#2a7fb0',1.6)+fleche(152,36,186,36,'#2a7fb0',1.6)+tx(190,90,'entrée d’eau froide','start','#2a7fb0',9.5)+tx(190,40,'sortie d’eau','start','#2a7fb0',9.5);
 [[140,76],[140,60]].forEach(([x,y])=>g+=`<path d="M${x} ${y}v-8" stroke="#c8203a" stroke-width="1.4"/>`);g+=tx(120,60,'les vapeurs','end','#c8203a',9.5)+tx(120,72,'se condensent','end','#c8203a',9.5)+tx(120,84,'et retombent','end','#c8203a',9.5)
  +tx(190,138,'acide + alcool','start','var(--ink)',10)+tx(190,151,'+ quelques gouttes d’H₂SO₄','start','var(--soft)',9,400)+tx(190,164,'+ pierre ponce','start','var(--soft)',9,400);
 return SVG('0 0 330 192','Montage de chauffage à reflux. Le mélange d’acide, d’alcool et de quelques gouttes d’acide sulfurique est chauffé dans un ballon surmonté d’un réfrigérant à eau. Les vapeurs se condensent dans le réfrigérant et retombent dans le ballon : on accélère la réaction sans perdre de matière',g)})();

W.esterW=el=>{const iA=nid('a'),K={1:4,2:2.25,3:.00277};let cl=1,cat=false,eau=false;
 el.innerHTML=`<div class="wg col"><div class="wctl"><label for="${iA}">Quantité d’alcool pour 1 mol d’acide : <b class="va"></b> mol</label><input type="range" id="${iA}" min="0.5" max="3" step="0.1" value="1"></div><div class="wctl">${btns(['c1','Alcool primaire'],['c2','secondaire'],['c3','tertiaire'])}${btns(['ca','Chauffage + H₂SO₄'],['ea','Éliminer l’eau'])}</div>
 <svg class="wsvg wide" viewBox="0 0 330 200" role="img" aria-label="Quantité d’ester formé en fonction du temps lors de l’estérification d’une mole d’acide éthanoïque. La réaction est lente et limitée : avec un alcool primaire en quantités égales, elle s’arrête à 67 %. Le chauffage et l’acide sulfurique accélèrent la réaction sans changer la limite ; un excès d’alcool ou l’élimination de l’eau augmentent le rendement"></svg><p class="wnote"></p></div>`;
 const As=q(el,'input'),S=q(el,'svg'),G=rep(0,48,0,1.1,{W:330,H:196,sx:6,sy:.2,m:28,u:0,v:0}),
 xeq=a=>{if(eau)return Math.min(1,a)*.98;const k=K[cl];if(Math.abs(k-1)<1e-9)return a/(1+a);const A=1-k,B=k*(1+a),C=-k*a,d=Math.sqrt(B*B-4*A*C);return(-B+d)/(2*A)},
 dr=()=>{const a=+As.value,x=xeq(a),kt=cat?.35:.012,lim=Math.min(1,a);
  let g=G.g+[12,24,36,48].map(v=>tx(G.X(v),G.Y(0)+13,v,'middle','var(--soft)',9,400)).join('')+[.2,.4,.6,.8,1].map(v=>tx(G.X(0)-4,G.Y(v)+3,nfr(v,1),'end','var(--soft)',9,400)).join('')+tx(G.X(48),G.Y(0)-5,'t (h)','end','var(--soft)',10,400)+tx(G.X(0)+4,G.Y(1.1)+10,'n(ester) en mol','start','var(--soft)',10,400)
   +ln_(G.X(0),G.Y(x),G.X(48),G.Y(x),'#c8203a',1,'4 3')+tx(G.X(47),G.Y(x)-5,`limite : ${nfr(x,2)} mol`,'end','#c8203a',10)+cb_(G,t=>x*(1-Math.exp(-kt*t)),'#2433a8',2.6);
  S.innerHTML=g;q(el,'.va').textContent=nfr(a,1);[['c1',cl==1],['c2',cl==2],['c3',cl==3],['ca',cat],['ea',eau]].forEach(([c,v])=>q(el,'.'+c).setAttribute('aria-pressed',v));
  q(el,'.wnote').innerHTML=`Rendement final : <b>${nfr(100*x/lim,0)} %</b>. `+(eau?'L’eau est éliminée au fur et à mesure : l’hydrolyse ne peut plus se faire, la réaction devient pratiquement totale.':cat?'Le chauffage et l’acide sulfurique rendent la réaction plus rapide, mais la limite ne change pas.':'Sans chauffage ni catalyseur, la réaction est très lente.')};
 As.addEventListener('input',dr);[1,2,3].forEach(c=>q(el,'.c'+c).onclick=()=>{cl=c;dr()});q(el,'.ca').onclick=()=>{cat=!cat;dr()};q(el,'.ea').onclick=()=>{eau=!eau;dr()};dr()};

/* amin : les amines */
ILL.lewisN=(()=>{const pan=(cx,lab,sub,nom)=>{let g=tx(cx,92,'N','middle','#2433a8',22)+ln_(cx-6,66,cx+6,66,'#2433a8',2.6)+ln_(cx-9,96,cx-30,118,'var(--ink)',1.8)+ln_(cx+9,96,cx+30,118,'var(--ink)',1.8)+ln_(cx,100,cx,124,'var(--ink)',1.8)
  +tx(cx-36,130,'H','middle','var(--ink)',14)+tx(cx,140,'H','middle','var(--ink)',14)+tx(cx+36,130,sub,'middle','var(--ink)',14)+tx(cx,24,lab,'middle','var(--ink)',11)+tx(cx,168,nom,'middle','var(--soft)',10,400);return g};
 let g=pan(80,'ammoniac NH₃','H','pyramidal')+pan(240,'méthanamine CH₃−NH₂','CH₃','une amine primaire')+tx(160,58,'doublet non liant','middle','#2433a8',10)+fleche(126,62,90,66,'#2433a8',1.2)+fleche(194,62,230,66,'#2433a8',1.2)
  +tx(160,190,'le doublet peut capter un proton H⁺ : caractère basique','middle','var(--ink)',10);
 return SVG('0 0 330 198','Schémas de Lewis de l’ammoniac et de la méthanamine. L’atome d’azote est lié à trois atomes et porte un doublet non liant, dessiné comme un tiret au-dessus de N. Une amine dérive de l’ammoniac par remplacement d’atomes d’hydrogène par des groupes carbonés. Le doublet non liant peut capter un proton : c’est l’origine du caractère basique',g)})();

ILL.classesN=(()=>{let g='';[[0,'primaire','éthanamine',['C','C','N'],[],2,'1 carbone'],[120,'secondaire','N-méthyl-|méthanamine',['C','N','C'],[],1,'2 carbones'],[240,'tertiaire','N,N-diméthyl-|méthanamine',['C','N','C'],[{i:1,t:'CH₃'}],1,'3 carbones']].forEach(([x,cl,nom,at,su,k,nb])=>{
  const dx=38,x0=x+60-(at.length-1)*dx/2;g+=`<circle cx="${x0+k*dx}" cy="70" r="13" fill="#2433a8" fill-opacity=".12"/>`+chainF(x0,70,at,su,{dx,fs:10.5,hi:{[k]:'#2433a8'}})+tx(x+60,22,cl,'middle','#2433a8',12)+nom.split('|').map((l,i)=>tx(x+60,132+i*12,l,'middle','var(--ink)',10)).join('')+tx(x+60,162,'N lié à '+nb,'middle','var(--soft)',9,400)});
 g+=ln_(120,12,120,166,'var(--rule)',1)+ln_(240,12,240,166,'var(--rule)',1);
 return SVG('0 0 360 168','Les trois classes d’amines, définies par le nombre d’atomes de carbone liés à l’atome d’azote : un pour une amine primaire comme l’éthanamine, deux pour une amine secondaire comme la N-méthylméthanamine, trois pour une amine tertiaire comme la N,N-diméthylméthanamine',g)})();

W.nomAm=el=>{const iN=nid('n'),iP=nid('p'),G=[['aucun',0],['méthyle',1],['éthyle',2]];let r2=0,r3=0;
 el.innerHTML=`<div class="wg col"><div class="wctl row2"><div><label for="${iN}">Carbones de la chaîne principale : <b class="vn"></b></label><input type="range" id="${iN}" min="1" max="5" step="1" value="3"></div><div><label for="${iP}">Carbone lié à l’azote : <b class="vp"></b></label><input type="range" id="${iP}" min="1" max="3" step="1" value="1"></div></div>
 <div class="wctl row2"><div><p class="wnote">Premier groupe sur N</p>${btns(...G.map((x,i)=>['b'+i,x[0]]))}</div><div><p class="wnote">Second groupe sur N</p>${btns(...G.map((x,i)=>['c'+i,x[0]]))}</div></div>
 <svg class="wsvg wide" viewBox="0 46 330 106" role="img" aria-label="Construis une amine : chaîne principale, position de l’azote et groupes méthyle ou éthyle portés par l’azote. Le nom et la classe s’affichent"></svg><p class="wnote nm"></p></div>`;
 const Ns=q(el,'#'+iN),Ps=q(el,'#'+iP),S=q(el,'svg'),R=v=>v==1?'CH₃':'CH₂−CH₃',
 dr=()=>{if(!r2)r3=0;let n=+Ns.value;const mx=Math.max(r2,r3);if(n<mx){n=mx;Ns.value=n}Ps.max=Math.ceil(n/2);if(+Ps.value>Ps.max)Ps.value=Ps.max;const p=+Ps.value;
  const x0=165-(n-1)*22,xp=x0+(p-1)*44,y=112,yN=y-24,nb=(r2?1:0)+(r3?1:0),Nl=nb==0?'NH₂':nb==1?'NH':'N';
  let g=chainF(x0,y,Array(n).fill('C'),[{i:p-1,t:Nl,up:1,c:'#2433a8'}],{dx:44,num:n>2?[...Array(n)].map((_,i)=>String(i+1)):null,numY:30});
  if(r2)g+=ln_(xp,yN-10,xp,yN-22,'var(--ink)',1.4)+tx(xp,yN-27,R(r2),'middle','var(--ink)',12);if(r3)g+=ln_(xp+14,yN-4,xp+30,yN-4,'var(--ink)',1.4)+tx(xp+34,yN+1,R(r3),'start','var(--ink)',12);S.innerHTML=g;
  const nm={1:'méthyl',2:'éthyl'},sb=[r2,r3].filter(Boolean).map(v=>nm[v]).sort((a,b)=>a.localeCompare(b,'fr'));const pre=sb.length==2&&sb[0]==sb[1]?'N,N-di'+sb[0]:sb.map(s=>'N-'+s).join('-');
  const nom=pre+(n<=2?SUFX[n]+'anamine':SUFX[n]+`an-${p}-amine`),cl=['primaire','secondaire','tertiaire'][nb];
  q(el,'.vn').textContent=n;q(el,'.vp').textContent=p;G.forEach((x,i)=>{q(el,'.b'+i).setAttribute('aria-pressed',r2==i);q(el,'.c'+i).setAttribute('aria-pressed',r3==i);q(el,'.c'+i).disabled=!r2&&i>0});
  const C=n+r2+r3;q(el,'.nm').innerHTML=`<b>${nom}</b> — amine <b>${cl}</b> : l’azote est lié à ${nb+1} atome${nb?'s':''} de carbone. Formule brute C<sub>${C}</sub>H<sub>${2*C+3}</sub>N.`};
 G.forEach((x,i)=>{q(el,'.b'+i).onclick=()=>{r2=i;dr()};q(el,'.c'+i).onclick=()=>{r3=i;dr()}});[Ns,Ps].forEach(x=>x.addEventListener('input',dr));dr()};

ILL.ionAm=(()=>{let g=tx(165,26,'CH₃−NH₂ + H₂O ⇌ CH₃−NH₃⁺ + HO⁻','middle','var(--ink)',13);
 g+=molB([['N',0,0],['C',-30,0],['H',6,-24],['H',6,24]],[[0,1],[0,2],[0,3]],1.15,64,100)+ln_(84,93,84,107,'#2433a8',2.6);
 g+=molB([['O',0,0],['H',-20,0],['H',12,16]],[[0,1],[0,2]],1.15,146,100);
 g+=`<path d="M88 90Q104 62 120 90" fill="none" stroke="#c8203a" stroke-width="1.4" stroke-dasharray="3 2"/>`+fleche(118,86,121,93,'#c8203a',1.4)+tx(104,62,'H⁺','middle','#c8203a',11);
 g+=fleche(176,98,204,98,'var(--ink)',1.6)+fleche(204,105,176,105,'var(--ink)',1.6);
 g+=molB([['N',0,0],['C',-30,0],['H',6,-24],['H',6,24],['H',24,0]],[[0,1],[0,2],[0,3],[0,4]],1.15,250,100)+tx(282,76,'+','middle','var(--ink)',14)+molB([['O',0,0],['H',16,12]],[[0,1]],1.15,286,146)+tx(302,136,'−','middle','var(--ink)',14);
 g+=tx(52,154,'amine','middle','var(--soft)',9.5,400)+tx(146,154,'eau','middle','var(--soft)',9.5,400)+tx(238,154,'ion ammonium','middle','var(--soft)',9.5,400)
  +tx(165,184,'une petite partie seulement des molécules réagit : ionisation partielle','middle','var(--soft)',9.5,400);
 return SVG('0 0 330 192','Ionisation de la méthanamine dans l’eau. Le doublet non liant de l’azote capte un proton d’une molécule d’eau : il se forme un ion méthylammonium et un ion hydroxyde. La réaction est limitée : seule une petite partie des molécules d’amine est ionisée',g)})();

W.phAm=el=>{const iC=nid('c');
 el.innerHTML=`<div class="wg col"><div class="wctl"><label for="${iC}">Concentration apportée : <b class="vc"></b> mol/L</label><input type="range" id="${iC}" min="-3" max="-1" step="0.1" value="-1"></div>
 <svg class="wsvg wide" viewBox="0 0 330 190" role="img" aria-label="Trois solutions de même concentration : soude, éthanamine et ammoniac. La soude est totalement dissociée et a le pH le plus élevé ; l’éthanamine et l’ammoniac ne sont que partiellement ionisés et ont un pH plus faible. La part ionisée est indiquée pour chacune"></svg><p class="wnote"></p></div>`;
 const Cs=q(el,'input'),S=q(el,'svg'),B=[['soude NaOH',0,'#7d5ba6'],['éthanamine',5.0e-4,'#2433a8'],['ammoniac',1.58e-5,'#2d8a4e']],
 dr=()=>{const C=10**+Cs.value;let g='';B.forEach(([n,K,c],i)=>{const x=K?(-K+Math.sqrt(K*K+4*K*C))/2:C,pH=14+Math.log10(x),cx=60+i*105,h=pH/14*120;
   g+=`<rect x="${cx-26}" y="${150-h}" width="52" height="${h}" fill="${c}" fill-opacity=".75" rx="3"/>`+tx(cx,144-h,'pH '+nfr(pH,1),'middle','var(--ink)',11.5)+tx(cx,166,n,'middle','var(--ink)',10)+tx(cx,180,K?`ionisée à ${nfr(100*x/C,x/C<.1?1:0)} %`:'dissociation totale','middle','var(--soft)',9,400)});
  g+=ln_(14,150,316,150,'var(--ink)',1.2)+ln_(14,150-7/14*120,316,150-7/14*120,'var(--soft)',1,'4 3')+tx(316,150-7/14*120-4,'pH 7','end','var(--soft)',9,400);
  S.innerHTML=g;q(el,'.vc').innerHTML=sci(C).replace(/^1 × /,'');
  q(el,'.wnote').innerHTML='À concentration égale, la solution d’amine est moins basique que la soude : l’amine ne réagit que <b>partiellement</b> avec l’eau. Plus on dilue, plus la part ionisée augmente.'};
 Cs.addEventListener('input',dr);dr()};

W.ionsM=el=>{const I=[['Cu²⁺','#5aa7e0','#3d7fd0','Cu(OH)₂','bleu',1],['Fe³⁺','#e8c070','#a5521d','Fe(OH)₃','rouille',0],['Fe²⁺','#cfe6c4','#5f8d4e','Fe(OH)₂','vert',0],['Al³⁺','#eef1f4','#ffffff','Al(OH)₃','blanc',0]];let k=0,g0=0;
 el.innerHTML=`<div class="wg"><div class="wctl"><p class="wbig">Amine et ions métalliques</p>${btns(...I.map((x,i)=>['i'+i,x[0]]))}${btns(['go','Ajouter de l’amine'],['re','Vider'])}<p class="wnote"></p></div><svg class="wsvg" viewBox="0 0 160 200" role="img" aria-label="Tube à essai contenant une solution d’ions métalliques. En ajoutant une solution d’amine, il se forme un précipité d’hydroxyde : bleu pour le cuivre II, rouille pour le fer III, vert pour le fer II, blanc pour l’aluminium. En excès d’amine, le précipité bleu d’hydroxyde de cuivre se redissout en donnant une solution bleu intense"></svg></div>`;
 const S=q(el,'svg'),dr=()=>{const[ion,sol,pp,f,col,cu]=I[k],dis=cu&&g0>=5,liq=dis?'#2a4fd0':sol,ppt=g0>0&&!dis;
  const nv=.55+g0*.04,yl=180-nv*150;let fl='';if(ppt){let r=7;for(let i=0;i<6+g0*4;i++){r=(r*73+19)%101;const xx=72+(r%17),yy=yl+6+((r*7)%Math.max(8,Math.round(160-yl-8*g0)));fl+=`<circle cx="${xx}" cy="${yy}" r="1.8" fill="${pp}" stroke="var(--soft)" stroke-width=".3"/>`}}
  S.innerHTML=tubeT(80,30,150,liq,nv,null)+fl+(ppt?`<path d="M70 ${180-10-Math.min(40,8*g0)}h20v${Math.min(40,8*g0)}a10 10 0 0 1 -20 0z" fill="${pp}" stroke="var(--soft)" stroke-width=".6"/>`:'')+tx(80,22,ion,'middle','var(--ink)',12)+(g0?tx(120,60,`${g0} ajout${g0>1?'s':''}`,'start','var(--soft)',9,400):'');
  I.forEach((x,i)=>q(el,'.i'+i).setAttribute('aria-pressed',i==k));
  q(el,'.wnote').innerHTML=!g0?`Solution contenant des ions ${ion}.`:dis?'En excès d’amine, le précipité se redissout : solution <b>bleu intense</b> (ion complexe).':`Les ions HO⁻ libérés par l’amine précipitent ${ion} : <b>${f}</b>, précipité ${col}.`};
 I.forEach((x,i)=>q(el,'.i'+i).onclick=()=>{k=i;g0=0;dr()});q(el,'.go').onclick=()=>{g0=Math.min(6,g0+1);dr()};q(el,'.re').onclick=()=>{g0=0;dr()};dr()};

ILL.indicN=(()=>{let g='';[['BBT','#2a5bd7','bleu'],['phénolphtaléine','#e0458f','rose'],['hélianthine','#f2c531','jaune']].forEach(([n,c,t],i)=>{const x=60+i*105;g+=tubeT(x,24,110,c,.55)+tx(x,154,n,'middle','var(--ink)',10)+tx(x,168,t,'middle','var(--soft)',9.5,400)});
 return SVG('0 0 330 176','Une solution aqueuse d’amine colore le bleu de bromothymol en bleu, la phénolphtaléine en rose et l’hélianthine en jaune : elle est basique',g+tx(165,14,'solution d’éthanamine + quelques gouttes d’indicateur','middle','var(--soft)',9.5,400))})();
/* fin C4a */
/* lot C4b */
/* acarb : acides carboxyliques et dérivés */
const Rch=n=>n==1?'H':n==2?'CH₃':n>=5?`CH₃−(CH₂)${IND[n-2]||'₃'}`:'CH₃−'+'CH₂−'.repeat(n-3)+'CH₂';
const elis=w=>/^[aeiouyéèh]/i.test(w)?'d’'+w:'de '+w;
const tsp=(s,c)=>`<tspan fill="${c}">${s}</tspan>`;

ILL.carboxy=(()=>{const A=[['C',0,0],['C',36,0],['O',54,-30],['O',64,18],['H',86,10],['H',-24,-10],['H',-10,24],['H',-4,-26]],B=[[0,1],[1,2,2],[1,3],[3,4],[0,5],[0,6],[0,7]];
 let g=`<rect x="100" y="46" width="92" height="92" rx="16" fill="none" stroke="#c8203a" stroke-width="1.4" stroke-dasharray="4 3"/>`+molB(A,B,1.25,70,100)+tx(146,36,'groupe carboxyle','middle','#c8203a',10.5);
 g+=tx(262,72,'R−COOH','middle','var(--ink)',15)+tx(262,92,'formule générale','middle','var(--soft)',9.5,400)+tx(262,118,sbs('C','n')+sbs('H','2n+1')+'−COOH','middle','var(--ink)',12)+tx(262,134,'acide saturé','middle','var(--soft)',9.5,400);
 [[55,'H−COOH','acide méthanoïque'],[165,'CH₃−COOH','acide éthanoïque'],[275,'C₆H₅−COOH','acide benzoïque']].forEach(([x,f,n])=>g+=tx(x,174,f,'middle','var(--ink)',11)+tx(x,188,n,'middle','var(--soft)',9.5,400));
 return SVG('0 0 330 196','Modèle moléculaire de l’acide éthanoïque. Le groupe carboxyle −COOH, entouré, réunit sur un même carbone une double liaison C=O et un groupe OH. Formule générale R−COOH ; exemples : acide méthanoïque, acide éthanoïque, acide benzoïque',g)})();

ILL.carteD=(()=>{let g=`<rect x="6" y="104" width="86" height="46" rx="10" fill="#c8203a" fill-opacity=".1" stroke="#c8203a" stroke-width="1.4"/>`+tx(49,124,'R−COOH','middle','var(--ink)',12)+tx(49,140,'acide','middle','var(--soft)',9.5,400)+ln_(92,127,108,127,'var(--ink)',1.4)+ln_(108,34,108,220,'var(--ink)',1.4);
 [[34,'R−COCl','chlorure d’acyle','PCl₅ ou SOCl₂','hydrolyse : rapide, totale'],[94,'R−CO−O−CO−R','anhydride d’acide','P₄O₁₀ (déshydratant)','hydrolyse : totale'],[154,'R−COO−R′','ester','R′−OH : lente, limitée','hydrolyse : lente, limitée'],[214,'R−CO−NH₂','amide','NH₃, puis chauffage','']].forEach(([y,f,n,a,r])=>{
  g+=fleche(108,y,224,y,'var(--ink)',1.5)+tx(166,y-6,a,'middle','var(--ink)',9.5)+(r?ln_(224,y+8,121,y+8,'var(--soft)',1.1,'4 3')+fleche(122,y+8,114,y+8,'var(--soft)',1.1)+tx(166,y+20,r,'middle','var(--soft)',9,400):'')
   +`<rect x="226" y="${y-19}" width="110" height="38" rx="8" fill="var(--field)" stroke="var(--rule)"/>`+tx(281,y-2,f,'middle','var(--ink)',11)+tx(281,y+13,n,'middle','var(--soft)',9,400)});
 return SVG('0 0 340 240','Passages de l’acide carboxylique à ses dérivés. Avec le pentachlorure de phosphore ou le chlorure de thionyle, on obtient un chlorure d’acyle ; avec un déshydratant puissant, un anhydride d’acide ; avec un alcool, un ester, réaction lente et limitée ; avec l’ammoniac puis par chauffage, un amide. Les flèches en pointillés indiquent les hydrolyses, qui redonnent l’acide',g)})();

W.nomDer=el=>{const iN=nid('n'),iR=nid('r'),F=[['ac','acide'],['io','ion carboxylate'],['cl','chlorure d’acyle'],['an','anhydride'],['es','ester'],['am','amide']];let f='ac',na=0;
 el.innerHTML=`<div class="wg col"><div class="wctl">${btns(...F)}</div><div class="wctl row2"><div><label for="${iN}">Carbones de la partie acide : <b class="vn"></b></label><input type="range" id="${iN}" min="1" max="6" step="1" value="2"></div><div class="xr"><label for="${iR}">Carbones du groupe R′ de l’ester : <b class="vr"></b></label><input type="range" id="${iR}" min="1" max="3" step="1" value="2"></div></div><div class="wctl xa">${btns(['m0','−NH₂'],['m1','−NH−CH₃'],['m2','−N(CH₃)₂'])}</div>
 <svg class="wsvg wide" viewBox="0 0 330 96" role="img" aria-label="Choisis une fonction, acide, ion carboxylate, chlorure d’acyle, anhydride, ester ou amide, et la longueur de la chaîne : la formule semi-développée, la formule brute et le nom s’affichent"></svg><p class="wnote"></p></div>`;
 const Ns=q(el,'#'+iN),Rs=q(el,'#'+iR),S=q(el,'svg'),C='#c8203a',AL=['','méthyle','éthyle','propyle'],AR=['','CH₃','CH₂−CH₃','CH₂−CH₂−CH₃'],
 dr=()=>{if((f=='cl'||f=='an')&&+Ns.value<2)Ns.value=2;const n=+Ns.value,m=+Rs.value,st=SUFX[n]+'an',R=Rch(n);let fo,nom,br,fn;
  const s1=v=>v>1?`<sub>${v}</sub>`:'',B=(c,h,o,x='')=>`C${s1(c)}H${s1(h)}${o?'O'+s1(o):''}${x}`;
  if(f=='ac'){fo=R+tsp('−COOH',C);nom='acide '+st+'oïque';br=B(n,2*n,2);fn='acide carboxylique'}
  else if(f=='io'){fo=R+tsp('−COO⁻',C);nom='ion '+st+'oate';br=B(n,2*n-1,2,'<sup>−</sup>');fn='base conjuguée de l’acide'}
  else if(f=='cl'){fo=R+tsp('−COCl',C);nom='chlorure '+elis(st+'oyle');br=B(n,2*n-1,1,'Cl');fn='chlorure d’acyle'}
  else if(f=='an'){fo='('+R+tsp('−CO',C)+')₂'+tsp('O',C);nom='anhydride '+st+'oïque';br=B(2*n,4*n-2,3);fn='anhydride d’acide'}
  else if(f=='es'){fo=R+tsp('−COO−',C)+AR[m];nom=st+'oate '+elis(AL[m]);br=B(n+m,2*(n+m),2);fn='ester'}
  else{fo=R+tsp(['−CO−NH₂','−CO−NH−','−CO−N('][na],C)+['','CH₃','CH₃)₂'][na];nom=['','N-méthyl','N,N-diméthyl'][na]+st+'amide';br=B(n+na,2*n+1+2*na,1,'N');fn=['amide','amide N-substitué','amide N,N-disubstitué'][na]}
  S.innerHTML=tx(165,44,fo,'middle','var(--ink)',fo.replace(/<[^>]+>/g,'').length>30?13:15)+tx(165,74,fn,'middle','var(--soft)',10.5,400);
  F.forEach(([c])=>q(el,'.'+c).setAttribute('aria-pressed',c==f));[0,1,2].forEach(i=>q(el,'.m'+i).setAttribute('aria-pressed',i==na));
  q(el,'.xr').style.visibility=f=='es'?'visible':'hidden';q(el,'.xa').style.display=f=='am'?'':'none';q(el,'.vn').textContent=n;q(el,'.vr').textContent=m;
  q(el,'.wnote').innerHTML=`<b>${nom}</b> — formule brute ${br}. `+{ac:'Le carbone du groupe −COOH est le carbone 1 de la chaîne.',io:'On remplace « acide …oïque » par « ion …oate ».',cl:'On remplace « acide …oïque » par « chlorure de …oyle ».',an:'Deux groupes acyle reliés par un atome d’oxygène.',es:'La partie R−CO, issue de l’acide, est nommée en premier ; la partie R′, issue de l’alcool, ensuite.',am:'On remplace « acide …oïque » par « …amide » ; les groupes portés par l’azote sont précédés de N.'}[f]};
 F.forEach(([c])=>q(el,'.'+c).onclick=()=>{f=c;dr()});[0,1,2].forEach(i=>q(el,'.m'+i).onclick=()=>{na=i;dr()});[Ns,Rs].forEach(x=>x.addEventListener('input',dr));dr()};

W.ionAc=el=>{const iC=nid('c'),A=[['HCl','acide chlorhydrique',0,'HCl + H₂O → H₃O⁺ + Cl⁻'],['HCOOH','acide méthanoïque',3.75,'HCOOH + H₂O ⇌ HCOO⁻ + H₃O⁺'],['CH₃COOH','acide éthanoïque',4.75,'CH₃−COOH + H₂O ⇌ CH₃−COO⁻ + H₃O⁺'],['C₆H₅COOH','acide benzoïque',4.2,'C₆H₅−COOH + H₂O ⇌ C₆H₅−COO⁻ + H₃O⁺']];let k=2,bul=[],h=0;
 el.innerHTML=`<div class="wg col"><div class="wctl">${btns(...A.map((a,i)=>['a'+i,a[0]]))}<label for="${iC}">Concentration apportée : <b class="vc"></b> mol/L</label><input type="range" id="${iC}" min="-3" max="-1" step="0.1" value="-1"></div>
 <svg class="wsvg wide" viewBox="0 0 330 206" role="img" aria-label="Solution d’acide avec quelques gouttes d’hélianthine et un ruban de magnésium. À concentration égale, l’acide chlorhydrique est totalement ionisé : pH plus bas, dégagement de dihydrogène plus vif. Un acide carboxylique n’est que partiellement ionisé : la grille montre combien de molécules sur cent sont ionisées"></svg><p class="wnote"></p></div>`;
 const Cs=q(el,'input'),S=q(el,'svg'),col=p=>p<3.1?'#d8352a':p<4.4?'#f08c1e':'#f2c531',
 calc=()=>{const C=10**+Cs.value,pk=A[k][2];if(!pk)return[C,C];const K=10**-pk;return[C,(-K+Math.sqrt(K*K+4*K*C))/2]},
 dr=()=>{const[C,x]=calc(),pH=-Math.log10(x),al=x/C,ni=Math.max(al>0?1:0,Math.round(100*al));let g=`<path d="M24 46V176a8 8 0 0 0 8 8H132a8 8 0 0 0 8-8V46" fill="none" stroke="var(--ink)" stroke-width="1.6"/><rect x="25" y="64" width="114" height="119" rx="6" fill="${col(pH)}" fill-opacity=".55"/><rect x="77" y="92" width="9" height="84" rx="2" fill="#a9b1ba" stroke="var(--soft)" stroke-width=".8"/>`;
  bul.forEach(b=>g+=`<circle cx="${b.x.toFixed(1)}" cy="${b.y.toFixed(1)}" r="${b.r}" fill="#fff" fill-opacity=".85" stroke="var(--soft)" stroke-width=".6"/>`);
  g+=tx(82,30,'pH '+nfr(pH,1),'middle','var(--ink)',14)+tx(100,88,'Mg','start','var(--soft)',9.5,400)+tx(82,200,'hélianthine + ruban de magnésium','middle','var(--soft)',9,400);
  for(let i=0;i<100;i++){const c=i%10,r=Math.floor(i/10);g+=`<rect x="${182+c*13}" y="${52+r*13}" width="11" height="11" rx="2" fill="${i<ni?'#c8203a':'var(--field)'}" stroke="${i<ni?'#c8203a':'var(--rule)'}" stroke-width=".8"/>`}
  g+=tx(246,40,'sur 100 molécules apportées','middle','var(--soft)',9.5,400)+tx(246,200,`ionisées : ${al>.995?'100':nfr(100*al,1)}`,'middle','#c8203a',11);S.innerHTML=g;
  A.forEach((a,i)=>q(el,'.a'+i).setAttribute('aria-pressed',i==k));q(el,'.vc').innerHTML=sci(C).replace(/^1 × /,'');
  q(el,'.wnote').innerHTML=`${A[k][3]}. `+(A[k][2]?`Ionisation <b>partielle</b> : ${nfr(100*al,1)} % des molécules réagissent avec l’eau. Le ruban de magnésium est attaqué plus lentement qu’avec l’acide chlorhydrique de même concentration.`:'Ionisation <b>totale</b> : [H₃O⁺] est égale à la concentration apportée.')};
 const step=dt=>{const[,x]=calc(),rate=Math.sqrt(x)*90;h+=rate*dt;while(h>1){h--;bul.push({x:78+Math.random()*8,y:96+Math.random()*78,r:1.2+Math.random()*1.6})}bul.forEach(b=>{b.y-=48*dt;b.x+=(Math.random()-.5)*.8});bul=bul.filter(b=>b.y>68)};
 A.forEach((a,i)=>q(el,'.a'+i).onclick=()=>{k=i;bul=[];dr()});Cs.addEventListener('input',()=>{bul=[];dr()});
 if(calme){for(let i=0;i<60;i++)step(1/30)}dr();anime(el,dt=>{step(Math.min(dt,.05));dr()})};

W.estComp=el=>{const iT=nid('t');let mo='f';
 const M={f:[['acide + alcool','#2433a8',.67,.012,'R−COOH + R′−OH ⇌ R−COO−R′ + H₂O'],['anhydride + alcool','#2d8a4e',1,.1,'(R−CO)₂O + R′−OH → R−COO−R′ + R−COOH'],['chlorure d’acyle + alcool','#c8203a',1,1,'R−COCl + R′−OH → R−COO−R′ + HCl']],d:[['ester + eau (hydrolyse)','#2433a8',.33,.012,'R−COO−R′ + H₂O ⇌ R−COOH + R′−OH'],['ester + soude (saponification)','#c8203a',1,.08,'R−COO−R′ + HO⁻ → R−COO⁻ + R′−OH']]};
 el.innerHTML=`<div class="wg col"><div class="wctl">${btns(['f','Former un ester'],['d','Détruire un ester'])}<label for="${iT}">Durée : <b class="vt"></b> min</label><input type="range" id="${iT}" min="0" max="60" step="1" value="20"></div>
 <svg class="wsvg wide" viewBox="0 0 330 210" role="img" aria-label="Comparaison des réactions d’un ester, à partir d’une mole de réactif. Estérification directe, lente et limitée ; estérification par un anhydride ou un chlorure d’acyle, rapide et totale. Hydrolyse de l’ester, lente et limitée ; saponification par la soude, totale"></svg><p class="wnote"></p></div>`;
 const Ts=q(el,'input'),S=q(el,'svg'),G=rep(0,60,0,1.1,{W:330,H:210,sx:10,sy:.2,m:30,u:0,v:0}),
 dr=()=>{const t=+Ts.value,L=M[mo];let g=G.g+[10,20,30,40,50,60].map(v=>tx(G.X(v),G.Y(0)+13,v,'middle','var(--soft)',9,400)).join('')+[.2,.4,.6,.8,1].map(v=>tx(G.X(0)-4,G.Y(v)+3,nfr(v,1),'end','var(--soft)',9,400)).join('')
   +tx(G.X(60),G.Y(0)-5,'t (min)','end','var(--soft)',10,400)+tx(G.X(0)+4,G.Y(1.1)+10,mo=='f'?'n(ester formé) en mol':'n(ester détruit) en mol','start','var(--soft)',10,400)+ln_(G.X(t),G.Y(0),G.X(t),G.Y(1.1),'var(--soft)',1,'3 3');
  const r=[];L.forEach(([n,c,lim,k],i)=>{const v=lim*(1-Math.exp(-k*t));g+=cb_(G,x=>lim*(1-Math.exp(-k*x)),c,2.4)+dot(G.X(t),G.Y(v),c,4)+tx(G.X(59),G.Y(lim*(1-Math.exp(-k*60)))+(i==1&&mo=='f'?14:-6),n,'end',c,9.5);r.push(`${n} : <b>${nfr(v,2)} mol</b>`)});
  S.innerHTML=g;q(el,'.vt').textContent=t;['f','d'].forEach(c=>q(el,'.'+c).setAttribute('aria-pressed',c==mo));
  q(el,'.wnote').innerHTML=r.join(' ; ')+'. '+(mo=='f'?'Le chlorure d’acyle et l’anhydride donnent une estérification <b>rapide et totale</b> ; l’acide, une réaction <b>lente et limitée</b> à 0,67 mol.':'La saponification est <b>totale</b> : l’ion carboxylate ne réagit pas avec l’alcool. L’hydrolyse s’arrête à 0,33 mol.')};
 ['f','d'].forEach(c=>q(el,'.'+c).onclick=()=>{mo=c;dr()});Ts.addEventListener('input',dr);dr()};

ILL.trigly=(()=>{const R='#2433a8',G='#c8203a';let g='';
 ['CH₂−O−','CH−O−','CH₂−O−'].forEach((t,i)=>g+=tx(10,40+i*34,tsp(t,G)+tsp('CO−R','var(--ink)'),'start','var(--ink)',12));g+=ln_(14,45,14,62,G,1.3)+ln_(14,79,14,96,G,1.3);
 g+=tx(136,66,'3 (Na⁺ + HO⁻)','middle','var(--ink)',10)+fleche(100,74,172,74,'var(--ink)',1.6)+tx(136,90,'à chaud','middle','var(--soft)',9,400);
 ['CH₂−OH','CH−OH','CH₂−OH'].forEach((t,i)=>g+=tx(180,40+i*34,t,'start',G,12));g+=ln_(184,45,184,62,G,1.3)+ln_(184,79,184,96,G,1.3);
 g+=tx(234,78,'+ 3 R−COO⁻ + 3 Na⁺','start','var(--ink)',11);
 g+=tx(46,134,'corps gras : triester','middle','var(--soft)',9.5,400)+tx(46,146,'du glycérol','middle','var(--soft)',9.5,400)+tx(204,134,'glycérol','middle',G,9.5)+tx(294,104,'savon','middle',R,10)+tx(294,116,'carboxylate de sodium','middle','var(--soft)',9,400);
 return SVG('0 0 360 156','Saponification d’un corps gras. Un triglycéride est un triester du glycérol et de trois acides gras. Chauffé avec de la soude, il donne du glycérol et trois ions carboxylate, qui, avec les ions sodium, forment le savon',g)})();

ILL.micelle=(()=>{let g='';const ion=(x,y,a,L=26)=>{const c=Math.cos(a),s=Math.sin(a);let d=`M${x} ${y}`;for(let i=1;i<=6;i++){const r=i*L/6,o=(i%2?3:-3);d+=`L${(x+c*r-s*o).toFixed(1)} ${(y+s*r+c*o).toFixed(1)}`}return`<path d="${d}" fill="none" stroke="var(--ink)" stroke-width="1.4"/><circle cx="${x}" cy="${y}" r="5" fill="#c8203a"/>`};
 g+=ion(16,74,0,80)+tx(8,46,'tête hydrophile','start','#c8203a',9.5)+tx(8,58,'−COO⁻','start','#c8203a',9.5,400)+tx(58,96,'queue hydrophobe','middle','var(--ink)',9.5)+tx(58,108,'chaîne carbonée','middle','var(--soft)',9,400);
 g+=`<rect x="112" y="10" width="212" height="160" rx="10" fill="#9fd6ea" fill-opacity=".22"/><circle cx="218" cy="90" r="30" fill="#f4d03f" fill-opacity=".75"/>`+tx(218,94,'graisse','middle','var(--ink)',10);
 for(let i=0;i<16;i++){const a=i/16*2*Math.PI,x=218+58*Math.cos(a),y=90+58*Math.sin(a);g+=ion(+x.toFixed(1),+y.toFixed(1),a+Math.PI,26)}
 g+=tx(218,166,'eau','middle','#2a7fb0',9.5);
 return SVG('0 0 330 176','Ion carboxylate du savon : une tête chargée, hydrophile, et une longue chaîne carbonée, hydrophobe. Dans l’eau, les ions entourent une goutte de graisse, queues vers la graisse, têtes vers l’eau : la graisse est emportée par l’eau de lavage',g)})();

ILL.nylon=(()=>{let g=`<path d="M40 70V176a8 8 0 0 0 8 8H132a8 8 0 0 0 8-8V70" fill="none" stroke="var(--ink)" stroke-width="1.6"/><rect x="41" y="88" width="98" height="44" fill="#f7e9a6" fill-opacity=".8"/><rect x="41" y="132" width="98" height="51" rx="6" fill="#9fd6ea" fill-opacity=".55"/>`;
 g+=ln_(41,132,139,132,'#7d5ba6',3)+`<path d="M90 132C90 100 92 70 96 40" fill="none" stroke="#7d5ba6" stroke-width="2.6"/><rect x="70" y="30" width="56" height="8" rx="4" fill="#8a8f98"/>`+tx(132,30,'fil de nylon enroulé','start','#7d5ba6',9.5);
 g+=tx(150,100,'chlorure d’hexanedioyle','start','var(--ink)',9.5)+tx(150,112,'dans le cyclohexane','start','var(--soft)',9,400)+tx(150,150,'hexane-1,6-diamine','start','var(--ink)',9.5)+tx(150,162,'dans l’eau','start','var(--soft)',9,400)+tx(150,132,'film à l’interface','start','#7d5ba6',9.5);
 g+=tx(165,204,'motif : [−CO−(CH₂)₄−CO−NH−(CH₂)₆−NH−]','middle','var(--ink)',11);
 return SVG('0 0 330 212','Synthèse du nylon 6-6 à l’interface de deux liquides. En haut, une solution de chlorure d’hexanedioyle dans le cyclohexane ; en bas, une solution d’hexane-1,6-diamine dans l’eau. Un film de polyamide se forme à l’interface ; on le tire et on l’enroule en un fil',g)})();

/* cin : cinétique chimique */
ILL.echT=(()=>{const X=e=>20+(e+6)/14*300;let g=`<defs><linearGradient id="gEchT"><stop offset="0" stop-color="#c8203a" stop-opacity=".35"/><stop offset="1" stop-color="#2433a8" stop-opacity=".35"/></linearGradient></defs><rect x="20" y="84" width="300" height="12" rx="6" fill="url(#gEchT)"/>`;
 [-6,-3,0,3,6,8].forEach(e=>g+=ln_(X(e),96,X(e),102,'var(--ink)',1)+tx(X(e),114,e==0?'1 s':`10${'<tspan dy="-4" font-size="8">'+String(e)+'</tspan>'}`,'middle','var(--soft)',9,400));
 [[-5,'explosion',1],[-2.5,'précipitation AgCl',0],[2.3,'I⁻ + S₂O₈²⁻',1],[6.6,'estérification',0],[7.8,'rouille',1]].forEach(([e,t,up])=>g+=ln_(X(e),up?62:96,X(e),up?84:126,'var(--soft)',1)+dot(X(e),90,'var(--ink)',3)+tx(X(e),up?56:138,t,'middle','var(--ink)',9.5));
 g+=ln_(X(0),20,X(0),150,'var(--ink)',1,'3 3')+tx(X(0)-6,30,'rapides','end','#c8203a',11)+tx(X(0)+6,30,'lentes','start','#2433a8',11)+tx(170,166,'durée de la réaction (échelle logarithmique)','middle','var(--soft)',9.5,400);
 return SVG('0 0 340 172','Durées de quelques réactions, sur une échelle logarithmique de dix puissance moins six secondes à dix puissance huit secondes. Une explosion ou une précipitation sont quasi instantanées ; la réaction des ions iodure sur les ions peroxodisulfate dure environ une heure, l’estérification des mois à froid, la formation de la rouille des années',g)})();

ILL.suiviI=(()=>{let g='';const bec=(x,c,lab,sub)=>`<path d="M${x-30} 70V146a6 6 0 0 0 6 6H${x+24}a6 6 0 0 0 6-6V70" fill="none" stroke="var(--ink)" stroke-width="1.5"/><rect x="${x-29}" y="100" width="58" height="51" rx="5" fill="${c}"/>`+tx(x,172,lab,'middle','var(--ink)',10)+tx(x,185,sub,'middle','var(--soft)',9,400);
 g+=bec(55,'#c98a3a','1. mélange','I⁻ + S₂O₈²⁻ à t = 0')+`<rect x="68" y="30" width="6" height="88" rx="3" fill="none" stroke="var(--ink)" stroke-width="1.3"/>`+tx(78,28,'pipette','start','var(--soft)',9,400);
 g+=fleche(92,110,128,110,'var(--ink)',1.5)+bec(165,'#dfeef7','2. trempe','dans l’eau glacée')+[150,166,180].map((x,i)=>`<rect x="${x}" y="${104+i*10}" width="9" height="9" rx="2" fill="#fff" stroke="#7fb6d6"/>`).join('');
 g+=fleche(202,110,238,110,'var(--ink)',1.5)+bec(280,'#f3e2b8','3. dosage','par S₂O₃²⁻')+`<rect x="276" y="10" width="8" height="66" rx="2" fill="#eef3f7" stroke="var(--ink)" stroke-width="1.2"/><path d="M280 76V86" stroke="var(--ink)" stroke-width="1.6"/>`+tx(290,24,'burette','start','var(--soft)',9,400);
 return SVG('0 0 340 192','Suivi de la réaction des ions iodure sur les ions peroxodisulfate. À la date t, on prélève une partie du mélange à la pipette ; on la verse dans de l’eau glacée pour bloquer la réaction, c’est la trempe ; on dose le diiode formé par une solution de thiosulfate de sodium',g)})();

W.vitW=el=>{const iT=nid('t'),iD=nid('d'),nf=2.5,ta=12,f=t=>nf*(1-Math.exp(-t/ta)),D=[[0,0],[5,.85],[10,1.41],[15,1.78],[20,2.03],[30,2.3],[40,2.41],[60,2.48]];let re=0;
 el.innerHTML=`<div class="wg col"><div class="wctl row2"><div><label for="${iT}">Date t : <b class="vt"></b> min</label><input type="range" id="${iT}" min="0" max="45" step="0.5" value="10"></div><div><label for="${iD}">Durée Δt : <b class="vd"></b> min</label><input type="range" id="${iD}" min="0.5" max="20" step="0.5" value="10"></div></div><div class="wctl">${btns(['pr','I₂ formé'],['re','S₂O₈²⁻ restant'])}</div>
 <svg class="wsvg wide" viewBox="0 0 330 214" role="img" aria-label="Quantité de diiode formé, ou d’ions peroxodisulfate restants, en fonction du temps. La sécante entre t et t + Δt donne la vitesse moyenne ; la tangente à la date t donne la vitesse instantanée. Le temps de demi-réaction est marqué"></svg><p class="wnote"></p></div>`;
 const Ts=q(el,'#'+iT),Ds=q(el,'#'+iD),S=q(el,'svg'),G=rep(0,60,0,2.75,{W:330,H:214,sx:10,sy:.5,m:30,u:0,v:0}),
 dr=()=>{const t=+Ts.value,d=+Ds.value,F=x=>re?nf-f(x):f(x),sg=re?-1:1,v=nf/ta*Math.exp(-t/ta),vm=(f(t+d)-f(t))/d,th=ta*Math.LN2,c=re?'#2d8a4e':'#7d5ba6';
  let g=G.g+[10,20,30,40,50,60].map(x=>tx(G.X(x),G.Y(0)+13,x,'middle','var(--soft)',9,400)).join('')+[.5,1,1.5,2,2.5].map(y=>tx(G.X(0)-4,G.Y(y)+3,nfr(y,1),'end','var(--soft)',9,400)).join('')+tx(G.X(60),G.Y(0)-5,'t (min)','end','var(--soft)',10,400)+tx(G.X(0)+4,G.Y(2.75)+10,re?'n(S₂O₈²⁻) en mmol':'n(I₂) en mmol','start','var(--soft)',10,400);
  g+=ln_(G.X(0),G.Y(1.25),G.X(th),G.Y(1.25),'var(--soft)',1,'2 3')+ln_(G.X(th),G.Y(1.25),G.X(th),G.Y(0),'var(--soft)',1,'2 3')+tx(G.X(th)+3,G.Y(0)-5,'t½','start','var(--soft)',10)+cb_(G,F,c,2.6);
  D.forEach(([x,y])=>g+=odot(G.X(x),G.Y(re?nf-y:y),c,3));
  g+=`<path d="M${G.X(t-12)} ${G.Y(F(t)-sg*v*12)}L${G.X(t+12)} ${G.Y(F(t)+sg*v*12)}" stroke="#2433a8" stroke-width="1.8" ${G.clip}/>`+ln_(G.X(t),G.Y(F(t)),G.X(t+d),G.Y(F(t+d)),'#c8203a',1.8,'5 3')+dot(G.X(t),G.Y(F(t)),'#2433a8',4)+dot(G.X(t+d),G.Y(F(t+d)),'#c8203a',4);
  S.innerHTML=g;q(el,'.vt').textContent=nfr(t,1);q(el,'.vd').textContent=nfr(d,1);q(el,'.pr').setAttribute('aria-pressed',!re);q(el,'.re').setAttribute('aria-pressed',!!re);
  const w=re?'disparition':'formation';q(el,'.wnote').innerHTML=`Vitesse moyenne de ${w} entre ${nfr(t,1)} et ${nfr(t+d,1)} min : <b style="color:#c8203a">${nfr(vm,3)} mmol/min</b>. Vitesse instantanée à ${nfr(t,1)} min (pente de la tangente) : <b style="color:#2433a8">${nfr(v,3)} mmol/min</b>. t½ ≈ ${nfr(th,1)} min.`};
 [Ts,Ds].forEach(x=>x.addEventListener('input',dr));q(el,'.pr').onclick=()=>{re=0;dr()};q(el,'.re').onclick=()=>{re=1;dr()};dr()};

W.facteurs=el=>{const iC=nid('c'),iT=nid('t');let cat=false;
 el.innerHTML=`<div class="wg col"><div class="wctl row2"><div><label for="${iC}">Concentration des ions iodure : <b class="vc"></b></label><input type="range" id="${iC}" min="0.5" max="2" step="0.25" value="1"></div><div><label for="${iT}">Température : <b class="vt"></b> °C</label><input type="range" id="${iT}" min="10" max="50" step="5" value="20"></div></div><div class="wctl">${btns(['ca','Ajouter des ions Fe²⁺'])}</div>
 <svg class="wsvg wide" viewBox="0 0 330 210" role="img" aria-label="Concentration du diiode formé en fonction du temps. La courbe grise est l’expérience de référence, à 20 °C sans catalyseur. Augmenter la concentration des ions iodure, la température, ou ajouter des ions fer II rend la réaction plus rapide ; la quantité finale de diiode ne change pas"></svg><p class="wnote"></p></div>`;
 const Cs=q(el,'#'+iC),Ts=q(el,'#'+iT),S=q(el,'svg'),G=rep(0,40,0,27.5,{W:330,H:210,sx:5,sy:5,m:30,u:0,v:0}),k0=1/12,
 dr=()=>{const c=+Cs.value,T=+Ts.value,k=k0*c*2**((T-20)/10)*(cat?5:1),th=Math.LN2/k;
  let g=G.g+[10,20,30,40].map(x=>tx(G.X(x),G.Y(0)+13,x,'middle','var(--soft)',9,400)).join('')+[5,10,15,20,25].map(y=>tx(G.X(0)-4,G.Y(y)+3,y,'end','var(--soft)',9,400)).join('')+tx(G.X(40),G.Y(0)-5,'t (min)','end','var(--soft)',10,400)+tx(G.X(0)+4,G.Y(27.5)+10,'[I₂] en mmol/L','start','var(--soft)',10,400);
  g+=cb_(G,t=>25*(1-Math.exp(-k0*t)),'#9aa3ad',2)+cb_(G,t=>25*(1-Math.exp(-k*t)),'#c8203a',2.6)+ln_(G.X(0),G.Y(12.5),G.X(40),G.Y(12.5),'var(--soft)',1,'2 3');
  if(th<=40)g+=ln_(G.X(th),G.Y(12.5),G.X(th),G.Y(0),'#c8203a',1,'2 3');g+=ln_(G.X(8.32),G.Y(12.5),G.X(8.32),G.Y(0),'#9aa3ad',1,'2 3')+tx(G.X(39),G.Y(25)+14,'référence','end','#9aa3ad',9.5);
  S.innerHTML=g;q(el,'.vc').textContent='× '+nfr(c,2);q(el,'.vt').textContent=T;q(el,'.ca').setAttribute('aria-pressed',cat);
  q(el,'.wnote').innerHTML=`t½ = <b>${nfr(th,1)} min</b> (référence : 8,3 min). `+(th<8.2?'La réaction est plus rapide':th>8.4?'La réaction est plus lente':'Même vitesse que la référence')+', mais la concentration finale en diiode, 25 mmol/L, ne change pas : elle dépend seulement du réactif limitant.'};
 [Cs,Ts].forEach(x=>x.addEventListener('input',dr));q(el,'.ca').onclick=()=>{cat=!cat;dr()};dr()};

ILL.catFe=(()=>{let g=`<circle cx="165" cy="92" r="52" fill="none" stroke="var(--rule)" stroke-width="10"/>`+tx(165,36,'Fe³⁺','middle','#a5521d',14)+tx(165,160,'Fe²⁺','middle','#5f8d4e',14);
 g+=`<path d="M206 60A52 52 0 0 1 206 124" fill="none" stroke="#7d5ba6" stroke-width="2"/>`+fleche(207,120,204,128,'#7d5ba6',2)+`<path d="M124 124A52 52 0 0 1 124 60" fill="none" stroke="#2433a8" stroke-width="2"/>`+fleche(123,64,126,56,'#2433a8',2);
 g+=tx(224,84,'2 I⁻ → I₂','start','#7d5ba6',11)+tx(224,100,'2Fe³⁺ + 2I⁻ → 2Fe²⁺ + I₂','start','var(--soft)',9,400)+tx(106,84,'S₂O₈²⁻ → 2 SO₄²⁻','end','#2433a8',11)+tx(106,100,'2Fe²⁺ + S₂O₈²⁻ →','end','var(--soft)',9,400)+tx(106,112,'2Fe³⁺ + 2SO₄²⁻','end','var(--soft)',9,400);
 g+=tx(165,190,'bilan : 2 I⁻ + S₂O₈²⁻ → I₂ + 2 SO₄²⁻ ; les ions fer sont régénérés','middle','var(--ink)',10);
 return SVG('0 0 330 198','Catalyse par les ions fer. Les ions fer III oxydent rapidement les ions iodure en diiode et deviennent des ions fer II ; les ions fer II réduisent rapidement les ions peroxodisulfate et redeviennent des ions fer III. Le bilan est la réaction des ions iodure sur les ions peroxodisulfate : le catalyseur est régénéré',g)})();

ILL.autocat=(()=>{const G=rep(0,10,0,1.3,{W:330,H:190,sx:1,sy:.25,m:28,u:0,v:0}),f=t=>1/(1+Math.exp((t-4.2)/.7))*1.02;let g=G.g+cb_(G,f,'#7d5ba6',2.6)+tx(G.X(0)+4,G.Y(1.3)+10,'[MnO₄⁻] / [MnO₄⁻]₀','start','var(--soft)',10,400)+tx(G.X(10),G.Y(0)-5,'temps','end','var(--soft)',10,400);
 g+=tx(G.X(.3),G.Y(.84),'démarrage lent','start','var(--ink)',9.5)+fleche(G.X(5.5),G.Y(.6),G.X(4.5),G.Y(.42),'var(--ink)',1.1)+tx(G.X(5.6),G.Y(.62),'Mn²⁺ formé :','start','var(--ink)',9.5)+tx(G.X(5.6),G.Y(.62)+12,'la réaction s’accélère','start','var(--ink)',9.5);
 return SVG('0 0 330 190','Autocatalyse : décoloration du permanganate par l’acide oxalique. Au début, la réaction est lente ; les ions manganèse II formés la catalysent, et la décoloration s’accélère brusquement avant de s’achever',g)})();

W.chocs=el=>{const iN=nid('n'),iT=nid('t');let P=[],h=[],tt=0,ef=0,ch=0;
 el.innerHTML=`<div class="wg col"><div class="wctl row2"><div><label for="${iN}">Particules de chaque réactif : <b class="vn"></b></label><input type="range" id="${iN}" min="6" max="30" step="2" value="16"></div><div><label for="${iT}">Agitation thermique : <b class="vt"></b></label><input type="range" id="${iT}" min="1" max="3" step="1" value="2"></div></div><div class="wctl">${btns(['go','Recommencer'])}</div>
 <svg class="wsvg wide" viewBox="0 0 330 236" role="img" aria-label="Particules de deux réactifs, bleues et rouges, qui s’agitent dans un récipient. Un choc entre une bleue et une rouge ne donne le produit, en violet, que s’il est assez énergique : choc efficace. Le graphique compte les produits formés au cours du temps"></svg><p class="wnote"></p></div>`;
 const Ns=q(el,'#'+iN),Tt=q(el,'#'+iT),S=q(el,'svg'),W0=320,H0=150,C={A:'#2433a8',B:'#c8203a',P:'#7d5ba6'},
 init=()=>{const n=+Ns.value,s=[0,.6,1,1.5][+Tt.value];P=[];for(let i=0;i<2*n;i++){const a=Math.random()*6.283,v=(.5+Math.random())*55*s;P.push({x:10+Math.random()*(W0-10),y:10+Math.random()*(H0-10),vx:v*Math.cos(a),vy:v*Math.sin(a),t:i<n?'A':'B'})}h=[[0,0]];tt=0;ef=0;ch=0},
 step=dt=>{const s=[0,.6,1,1.5][+Tt.value];P.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.x<9){p.x=9;p.vx=Math.abs(p.vx)}if(p.x>W0+1){p.x=W0+1;p.vx=-Math.abs(p.vx)}if(p.y<9){p.y=9;p.vy=Math.abs(p.vy)}if(p.y>H0+1){p.y=H0+1;p.vy=-Math.abs(p.vy)}});
  for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const a=P[i],b=P[j],dx=b.x-a.x,dy=b.y-a.y,d2=dx*dx+dy*dy;if(d2>64||d2<1e-6)continue;const d=Math.sqrt(d2),nx=dx/d,ny=dy/d,vr=(a.vx-b.vx)*nx+(a.vy-b.vy)*ny;if(vr<=0)continue;
   if(a.t!=b.t&&a.t!='P'&&b.t!='P'){ch++;if(vr>70){a.t=b.t='P';ef++;continue}}a.vx-=vr*nx;a.vy-=vr*ny;b.vx+=vr*nx;b.vy+=vr*ny}
  tt+=dt;if(tt-h[h.length-1][0]>.25)h.push([tt,P.filter(p=>p.t=='P').length/2])},
 dr=()=>{const n=+Ns.value;let g=`<rect x="4" y="4" width="322" height="152" rx="8" fill="var(--field)" stroke="var(--rule)"/>`+P.map(p=>`<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4.5" fill="${C[p.t]}"/>`).join('');
  const X=t=>34+Math.min(t,30)/30*286,Y=v=>226-v/n*56;g+=ln_(34,226,322,226,'var(--ink)',1)+ln_(34,226,34,166,'var(--ink)',1)+tx(38,174,'produits formés','start','var(--soft)',9,400)+tx(322,222,'t','end','var(--soft)',9,400);
  if(h.length>1)g+=`<path d="${h.filter(x=>x[0]<=30).map((x,i)=>(i?'L':'M')+X(x[0]).toFixed(1)+' '+Y(x[1]).toFixed(1)).join('')}" fill="none" stroke="#7d5ba6" stroke-width="2"/>`;
  S.innerHTML=g;q(el,'.vn').textContent=n;q(el,'.vt').textContent=['','faible','moyenne','forte'][+Tt.value];
  const np=P.filter(p=>p.t=='P').length/2;q(el,'.wnote').innerHTML=`Chocs entre réactifs : ${ch}, dont <b>${ef} efficaces</b> (${ch?nfr(100*ef/ch,0):0} %). Produits formés : ${np} sur ${n}.`};
 [Ns,Tt].forEach(x=>x.addEventListener('input',()=>{init();dr()}));q(el,'.go').onclick=()=>{init();dr()};init();if(calme)for(let i=0;i<240;i++)step(1/30);dr();anime(el,dt=>{step(Math.min(dt,.04));dr()})};

ILL.cocotte=(()=>{let g=`<path d="M30 92H140V168a10 10 0 0 1 -10 10H40a10 10 0 0 1 -10-10Z" fill="#b9c2cc" stroke="var(--ink)" stroke-width="1.5"/><path d="M24 92Q85 66 146 92Z" fill="#8a8f98" stroke="var(--ink)" stroke-width="1.5"/><rect x="80" y="64" width="10" height="14" rx="3" fill="var(--ink)"/>`;
 g+=`<path d="M85 60q-6-10 0-20q6-10 0-20" fill="none" stroke="var(--soft)" stroke-width="1.4"/>`+tx(100,38,'soupape','start','var(--soft)',9,400)+tx(85,196,'autocuiseur','middle','var(--ink)',10)+tx(85,130,'≈ 2 bar','middle','var(--ink)',11)+tx(85,146,'eau à 120 °C','middle','var(--ink)',10);
 const Y=T=>170-(T+20)/140*150;g+=`<rect x="226" y="14" width="12" height="160" rx="6" fill="var(--field)" stroke="var(--ink)" stroke-width="1.3"/><circle cx="232" cy="178" r="10" fill="#c8203a"/><rect x="229" y="${Y(120)}" width="6" height="${178-Y(120)}" fill="#c8203a"/>`;
 [[120,'cuisson rapide'],[100,'ébullition'],[20,'ambiante'],[4,'réfrigérateur'],[-18,'congélateur']].forEach(([T,t])=>g+=ln_(238,Y(T),246,Y(T),'var(--ink)',1.2)+tx(250,Y(T)+4,`${T} °C`,'start','var(--ink)',9.5)+tx(222,Y(T)+4,t,'end','var(--soft)',9,400));
 g+=fleche(306,170,306,24,'#c8203a',1.6)+`<text transform="rotate(-90 322 100)" x="322" y="100" font-size="9" text-anchor="middle" fill="#c8203a">vitesse des réactions</text>`;
 return SVG('0 0 330 204','Applications de la cinétique. Dans un autocuiseur, la pression atteint environ deux bars et l’eau bout vers 120 °C : les aliments cuisent beaucoup plus vite. À l’inverse, le froid du réfrigérateur, 4 °C, et du congélateur, −18 °C, ralentit les réactions qui dégradent les aliments',g)})();
/* fin C4b */
/* lot C5a */
/* outils acide-base */
const mixC=(a,b,p)=>{const A=a.match(/\w\w/g).map(h=>parseInt(h,16)),B=b.match(/\w\w/g).map(h=>parseInt(h,16));return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*Math.max(0,Math.min(1,p))).toString(16).padStart(2,'0')).join('')};
const IDC=[['hélianthine',3.1,4.4,'#d8352a','#f08c1e','#f2c531','rouge','jaune'],['rouge de méthyle',4.2,6.2,'#d8352a','#f08c1e','#f2c531','rouge','jaune'],['BBT',6.0,7.6,'#f2c531','#3c9a5a','#2a5bd7','jaune','bleu'],['phénolphtaléine',8.2,10,'#f4f6f8','#f2a6c8','#e0458f','incolore','rose']];
const indC=(k,p)=>{const[,a,b,c1,c2,c3]=IDC[k];if(p<=a)return c1;if(p>=b)return c3;const u=(p-a)/(b-a);return u<.5?mixC(c1,c2,u*2):mixC(c2,c3,u*2-1)};
const UNIV=['#d0021b','#e2231a','#f04e23','#f7941d','#fbb040','#f9ed32','#c2d82e','#5cb85c','#2e9e7a','#1f8fb5','#2a5bd7','#3d3fb8','#5a2ea6','#6b2296','#5c1a7a'];
const univ=p=>{const i=Math.max(0,Math.min(13.999,p)),k=Math.floor(i);return mixC(UNIV[k],UNIV[k+1],i-k)};
const PKE=[[0,14.96],[10,14.53],[20,14.17],[25,14],[30,13.83],[40,13.53],[50,13.26],[60,13.02],[70,12.8],[80,12.6],[90,12.42],[100,12.26]];
const pKeT=t=>{for(let i=0;i<PKE.length-1;i++){const[a,x]=PKE[i],[b,y]=PKE[i+1];if(t<=b)return x+(y-x)*(t-a)/(b-a)}return 12.26};
const phAB=(CA,VA,CB,VB)=>{const D=(CA*VA-CB*VB)/(VA+VB),h=(D+Math.sqrt(D*D+4e-14))/2;return-Math.log10(h)};
const sciS=x=>{const e=Math.floor(Math.log10(x)+1e-9),m=x/10**e;return(Math.abs(m-1)<.005?'':nfr(m,1)+' × ')+`10<tspan dy="-4" font-size="8">${e}</tspan>`};
const bech=(x,y,w,h,liq,niv=.6)=>`<rect x="${x+1}" y="${y+h-niv*h}" width="${w-2}" height="${niv*h-1}" rx="4" fill="${liq}"/><path d="M${x} ${y}V${y+h-5}a5 5 0 0 0 5 5H${x+w-5}a5 5 0 0 0 5-5V${y}" fill="none" stroke="var(--ink)" stroke-width="1.5"/>`;

/* ph : pH d’une solution aqueuse */
ILL.autoprot=(()=>{let g=tx(165,24,'2 H₂O ⇌ H₃O⁺ + HO⁻','middle','var(--ink)',14);
 g+=molB([['O',0,0],['H',-16,12],['H',20,0]],[[0,1],[0,2]],1.15,52,100)+molB([['O',0,0],['H',14,12],['H',14,-12]],[[0,1],[0,2]],1.15,124,100)+ln_(108,93,108,107,'#2433a8',2.6);
 g+=`<path d="M106 90Q94 66 80 92" fill="none" stroke="#c8203a" stroke-width="1.4" stroke-dasharray="3 2"/>`+fleche(80,88,77,95,'#c8203a',1.4)+tx(94,64,'H⁺','middle','#c8203a',11);
 g+=fleche(170,98,198,98,'var(--ink)',1.6)+fleche(198,105,170,105,'var(--ink)',1.6);
 g+=molB([['O',0,0],['H',14,12],['H',14,-12],['H',-20,0]],[[0,1],[0,2],[0,3]],1.15,240,100)+tx(270,78,'+','middle','var(--ink)',14)+molB([['O',0,0],['H',16,12]],[[0,1]],1.15,288,140)+tx(304,130,'−','middle','var(--ink)',14);
 g+=tx(240,150,'ion hydronium','middle','var(--soft)',9.5,400)+tx(292,172,'ion hydroxyde','middle','var(--soft)',9.5,400)+tx(165,196,'à 25 °C, dans l’eau pure : [H₃O⁺] = [HO⁻] = 10⁻⁷ mol/L','middle','var(--ink)',10);
 return SVG('0 0 330 204','Autoprotolyse de l’eau : une molécule d’eau cède un proton à une autre. Il se forme un ion hydronium H3O+ et un ion hydroxyde HO-. La réaction est très limitée : à 25 °C, l’eau pure contient 10 puissance moins 7 mole par litre de chacun de ces ions',g)})();

ILL.phmetre=(()=>{let g=`<rect x="14" y="30" width="110" height="78" rx="10" fill="var(--field)" stroke="var(--ink)" stroke-width="1.5"/><rect x="26" y="42" width="86" height="30" rx="4" fill="#1d2a3a"/>`+tx(69,64,'7,00','middle','#7ee0a0',18)+tx(69,94,'pH-mètre','middle','var(--ink)',10);
 g+=`<path d="M124 60C170 60 196 40 214 56V70" fill="none" stroke="var(--ink)" stroke-width="1.6"/><rect x="208" y="70" width="12" height="96" rx="5" fill="#eef3f7" stroke="var(--ink)" stroke-width="1.3"/><circle cx="214" cy="168" r="7" fill="#cfe3ef" stroke="var(--ink)" stroke-width="1.3"/>`+bech(176,104,76,80,'#9fd6ea',.6);
 g+=tx(226,92,'sonde combinée','start','var(--ink)',9.5)+tx(226,104,'électrode de verre','start','var(--soft)',9,400)+tx(226,116,'+ électrode de référence','start','var(--soft)',9,400)+tx(14,134,'1. étalonner avec des','start','var(--ink)',9.5)+tx(14,146,'solutions tampons','start','var(--ink)',9.5)+tx(14,158,'de pH 7 puis 4 (ou 10)','start','var(--soft)',9,400)+tx(14,176,'2. rincer la sonde à l’eau','start','var(--ink)',9.5)+tx(14,188,'distillée entre deux mesures','start','var(--soft)',9,400);
 return SVG('0 0 330 196','pH-mètre : un boîtier électronique relié à une sonde combinée, qui réunit une électrode de verre et une électrode de référence. La tension entre les deux électrodes dépend du pH de la solution. On étalonne l’appareil avec des solutions tampons de pH connu, et on rince la sonde entre deux mesures',g)})();

W.echPH=el=>{const iP=nid('p'),EX=[[1.5,'suc gastrique'],[2.4,'citron'],[2.9,'vinaigre'],[4.5,'tomate'],[5.5,'peau'],[6.7,'lait'],[7,'eau pure'],[7.4,'sang'],[8.2,'eau de mer'],[10,'savon'],[11.5,'ammoniaque'],[13,'soude à 0,1 mol/L']];
 el.innerHTML=`<div class="wg col"><div class="wctl"><label for="${iP}">pH : <b class="vp"></b></label><input type="range" id="${iP}" min="0" max="14" step="0.1" value="7"></div>
 <svg class="wsvg wide" viewBox="0 0 330 206" role="img" aria-label="Échelle de pH de 0 à 14 avec des exemples de la vie courante. Pour le pH choisi, on lit les concentrations en ions hydronium et hydroxyde : quand le pH diminue d’une unité, la concentration en ions hydronium est multipliée par dix"></svg><p class="wnote"></p></div>`;
 const Ps=q(el,'input'),S=q(el,'svg'),X=p=>20+p/14*290,
 dr=()=>{const p=+Ps.value,h=10**-p,o=10**(p-14);let g='';for(let i=0;i<140;i++)g+=`<rect x="${X(i/10).toFixed(1)}" y="70" width="2.2" height="16" fill="${univ(i/10)}"/>`;
  for(let i=0;i<=14;i+=2)g+=tx(X(i),100,i,'middle','var(--soft)',9,400);g+=tx(X(3),62,'acide','middle','#d0021b',10)+tx(X(11),62,'basique','middle','#5a2ea6',10)+ln_(X(7),64,X(7),90,'var(--ink)',1,'2 2');
  EX.forEach(([v,n],i)=>{const up=i%2,y=up?40:118;g+=ln_(X(v),up?44:104,X(v),up?68:88,'var(--rule)',1)+tx(X(v),up?y-(i%4==1?12:0):y+(i%4==2?12:0),n,'middle',Math.abs(v-p)<.35?'var(--ink)':'var(--soft)',8.5,Math.abs(v-p)<.35?700:400)});
  g+=`<path d="M${X(p)} 88l-6 10h12z" fill="var(--ink)"/>`;
  const L=v=>Math.max(2,(14+Math.log10(v))/14*230);g+=tx(20,158,'[H₃O⁺]','start','#c8203a',10)+`<rect x="70" y="149" width="${L(h).toFixed(1)}" height="11" rx="3" fill="#c8203a" fill-opacity=".75"/>`+tx(20,180,'[HO⁻]','start','#2433a8',10)+`<rect x="70" y="171" width="${L(o).toFixed(1)}" height="11" rx="3" fill="#2433a8" fill-opacity=".75"/>`+tx(320,202,'longueurs en échelle logarithmique','end','var(--soft)',8.5,400);
  S.innerHTML=g;q(el,'.vp').textContent=nfr(p,1);
  q(el,'.wnote').innerHTML=`[H₃O⁺] = ${sci(h)} mol/L ; [HO⁻] = ${sci(o)} mol/L. Solution <b>${p<6.95?'acide':p>7.05?'basique':'neutre'}</b> à 25 °C.`};
 Ps.addEventListener('input',dr);dr()};

W.keT=el=>{const iT=nid('t');
 el.innerHTML=`<div class="wg col"><div class="wctl"><label for="${iT}">Température : <b class="vt"></b> °C</label><input type="range" id="${iT}" min="0" max="100" step="5" value="25"></div>
 <svg class="wsvg wide" viewBox="0 0 330 200" role="img" aria-label="Produit ionique de l’eau en fonction de la température. Ke augmente avec la température : 1,1 fois dix puissance moins 15 à 0 °C, 10 puissance moins 14 à 25 °C, 5,5 fois dix puissance moins 13 à 100 °C. Le pH de l’eau pure, égal à pKe sur 2, passe de 7,48 à 6,13 : l’eau pure reste neutre"></svg><p class="wnote"></p></div>`;
 const Ts=q(el,'input'),S=q(el,'svg'),G=rep(0,100,6,7.6,{W:330,H:200,sx:10,sy:.2,m:30,u:0,v:0}),
 dr=()=>{const t=+Ts.value,pk=pKeT(t),pn=pk/2;let g=G.g+[20,40,60,80,100].map(x=>tx(G.X(x),G.Y(6)+13,x,'middle','var(--soft)',9,400)).join('')+[6.2,6.6,7,7.4].map(y=>tx(G.X(0)-4,G.Y(y)+3,nfr(y,1),'end','var(--soft)',9,400)).join('')
   +tx(G.X(100),G.Y(6)-5,'θ (°C)','end','var(--soft)',10,400)+tx(G.X(0)+4,G.Y(7.6)+10,'pH de l’eau pure','start','var(--soft)',10,400)+ln_(G.X(0),G.Y(7),G.X(100),G.Y(7),'var(--soft)',1,'4 3')+cb_(G,x=>pKeT(x)/2,'#2433a8',2.6)+dot(G.X(t),G.Y(pn),'#c8203a',5);
  S.innerHTML=g;q(el,'.vt').textContent=t;const Ke=10**-pk;
  q(el,'.wnote').innerHTML=`K<sub>e</sub> = ${sci(Ke)} ; pK<sub>e</sub> = ${nfr(pk,2)}. Eau pure : [H₃O⁺] = [HO⁻] = √K<sub>e</sub> = ${sci(Math.sqrt(Ke))} mol/L, pH = <b>${nfr(pn,2)}</b>. Elle est neutre à toute température ; ${t==25?'à 25 °C, la neutralité correspond à pH 7.':`à ${t} °C, une solution de pH 7 est ${pn<7?'basique':'acide'}.`}`};
 Ts.addEventListener('input',dr);dr()};

ILL.zonesV=(()=>{const X=p=>110+p/14*218;let g='';IDC.forEach(([n,a,b,,,,ta,tb],k)=>{const y=22+k*34;for(let i=0;i<140;i++)g+=`<rect x="${X(i/10).toFixed(1)}" y="${y}" width="1.8" height="14" fill="${indC(k,i/10)}"/>`;
  g+=`<rect x="${X(0)}" y="${y}" width="${X(14)-X(0)}" height="14" fill="none" stroke="var(--rule)"/>`+tx(104,y+11,n,'end','var(--ink)',10)+ln_(X(a),y-3,X(a),y+17,'var(--ink)',1)+ln_(X(b),y-3,X(b),y+17,'var(--ink)',1)+tx(X(a),y+27,nfr(a,1),'middle','var(--soft)',8.5,400)+tx(X(b),y+27,nfr(b,1),'middle','var(--soft)',8.5,400)});
 for(let i=0;i<=14;i+=2)g+=tx(X(i),162,i,'middle','var(--soft)',9,400);g+=tx(X(7),176,'pH','middle','var(--soft)',9.5,400);
 return SVG('0 0 340 180','Teintes et zones de virage de quatre indicateurs colorés. Hélianthine : rouge sous 3,1, jaune au-dessus de 4,4. Rouge de méthyle : rouge sous 4,2, jaune au-dessus de 6,2. Bleu de bromothymol : jaune sous 6,0, vert entre 6,0 et 7,6, bleu au-dessus. Phénolphtaléine : incolore sous 8,2, rose au-dessus de 10',g)})();

W.indW=el=>{const iP=nid('p');let k=2;
 el.innerHTML=`<div class="wg"><div class="wctl">${btns(...IDC.map((x,i)=>['k'+i,x[0]]))}<label for="${iP}">pH de la solution : <b class="vp"></b></label><input type="range" id="${iP}" min="0" max="14" step="0.1" value="7"><p class="wnote"></p></div><svg class="wsvg" viewBox="0 0 160 200" role="img" aria-label="Tube contenant une solution de pH réglable et quelques gouttes d’indicateur. La teinte dépend du pH : teinte acide en dessous de la zone de virage, teinte sensible dans la zone, teinte basique au-dessus"></svg></div>`;
 const Ps=q(el,'input'),S=q(el,'svg'),dr=()=>{const p=+Ps.value,[n,a,b,,,,ta,tb]=IDC[k],c=indC(k,p);
  S.innerHTML=tubeT(80,20,150,c,.62)+tx(80,192,'pH '+nfr(p,1),'middle','var(--ink)',12);IDC.forEach((x,i)=>q(el,'.k'+i).setAttribute('aria-pressed',i==k));q(el,'.vp').textContent=nfr(p,1);
  q(el,'.wnote').innerHTML=`${n} : zone de virage ${nfr(a,1)} – ${nfr(b,1)}. `+(p<a?`pH < ${nfr(a,1)} : <b>teinte acide</b>, ${ta}.`:p>b?`pH > ${nfr(b,1)} : <b>teinte basique</b>, ${tb}.`:`Dans la zone de virage : <b>teinte sensible</b>, mélange des deux teintes.`)};
 IDC.forEach((x,i)=>q(el,'.k'+i).onclick=()=>{k=i;dr()});Ps.addEventListener('input',dr);dr()};

ILL.bissap=(()=>{let g=tx(165,16,'quelques gouttes d’extrait de bissap (calices d’oseille)','middle','var(--soft)',9.5,400);
 [['jus de citron','#c0143c','rouge vif','acide'],['eau salée','#8e3a7a','violet','neutre'],['eau de cendre','#4f8a3a','vert','basique']].forEach(([n,c,t,nat],i)=>{const x=60+i*105;g+=tubeT(x,28,110,c,.55)+tx(x,158,n,'middle','var(--ink)',10)+tx(x,172,t+' : '+nat,'middle','var(--soft)',9,400)});
 return SVG('0 0 330 180','Indicateur naturel : l’extrait de calices d’oseille, le bissap, devient rouge vif dans le jus de citron, acide, violet dans l’eau salée, neutre, et vert dans l’eau de cendre, basique',g)})();

/* afbf : acide fort, base forte */
ILL.jetEau=(()=>{let g=`<circle cx="165" cy="70" r="52" fill="#f2f6f8" stroke="var(--ink)" stroke-width="1.6"/><path d="M160 121V160M170 121V160" stroke="var(--ink)" stroke-width="1.5"/>`+bech(70,146,190,44,'#3c9a5a',.75);
 g+=`<path d="M165 120V60" stroke="#f2c531" stroke-width="3"/>`;[[150,50],[180,46],[158,36],[174,62],[146,70],[186,74]].forEach(([x,y])=>g+=`<circle cx="${x}" cy="${y}" r="3" fill="#f2c531"/>`);g+=`<path d="M117 104Q165 128 213 104L213 110Q165 136 117 110Z" fill="#f2c531" opacity=".8"/>`;
 g+=tx(230,30,'ballon rempli de','start','var(--ink)',9.5)+tx(230,42,'chlorure d’hydrogène','start','var(--ink)',9.5)+tx(230,74,'le jet devient jaune :','start','#b8860b',9.5)+tx(230,86,'la solution est acide','start','#b8860b',9.5)+tx(76,140,'eau + BBT (vert)','start','var(--ink)',9.5);
 return SVG('0 0 330 196','Expérience du jet d’eau. Un ballon rempli de chlorure d’hydrogène gazeux est relié par un tube à une cuve d’eau additionnée de bleu de bromothymol. Le gaz se dissout si vite dans l’eau que celle-ci est aspirée en jet dans le ballon, où elle devient jaune : la solution obtenue est acide',g)})();

W.especes=el=>{const iC=nid('c');let b=0;
 el.innerHTML=`<div class="wg col"><div class="wctl">${btns(['a0','acide chlorhydrique'],['a1','solution de soude'])}<label for="${iC}">Concentration apportée C : <b class="vc"></b> mol/L</label><input type="range" id="${iC}" min="-8" max="-1" step="0.5" value="-2"></div>
 <svg class="wsvg wide" viewBox="0 0 330 176" role="img" aria-label="Concentrations des espèces présentes dans une solution d’acide chlorhydrique ou de soude, sur une échelle logarithmique. Pour l’acide, la concentration en ions chlorure est égale à C et celle de HCl est nulle : la réaction avec l’eau est totale. Pour des solutions très diluées, les ions de l’eau ne sont plus négligeables"></svg><p class="wnote"></p></div>`;
 const Cs=q(el,'input'),S=q(el,'svg'),X=v=>96+(14+Math.log10(Math.max(v,1e-14)))/14*220,
 dr=()=>{const C=10**+Cs.value,w=(C+Math.sqrt(C*C+4e-14))/2,o=1e-14/w,pE=b?14+Math.log10(w):-Math.log10(w),pA=b?14+Math.log10(C):-Math.log10(C);
  const L=b?[['HO⁻',w,'#2433a8'],['Na⁺',C,'#7d5ba6'],['H₃O⁺',o,'#c8203a']]:[['H₃O⁺',w,'#c8203a'],['Cl⁻',C,'#2d8a4e'],['HO⁻',o,'#2433a8'],['HCl',0,'#9aa3ad']];
  let g='';[-14,-10,-6,-2,0].forEach(e=>g+=ln_(X(10**e),14,X(10**e),L.length*30+12,'var(--rule)',1)+tx(X(10**e),L.length*30+26,e?`10<tspan dy="-4" font-size="8">${e}</tspan>`:'1','middle','var(--soft)',9,400));
  L.forEach(([n,v,c],i)=>{const y=18+i*30;g+=tx(88,y+12,n,'end',c,11)+(v?`<rect x="96" y="${y}" width="${(X(v)-96).toFixed(1)}" height="16" rx="3" fill="${c}" fill-opacity=".75"/>`+tx(X(v)+4,y+12,sciS(v),'start','var(--ink)',9,400):tx(100,y+12,'non détecté : 0','start','var(--soft)',9,400))});
  S.innerHTML=g;['a0','a1'].forEach((c,i)=>q(el,'.'+c).setAttribute('aria-pressed',i==b));q(el,'.vc').innerHTML=sci(C).replace(/^1 × /,'');
  const ok=Math.abs(pE-pA)<.05;q(el,'.wnote').innerHTML=(b?'Électroneutralité : [Na⁺] + [H₃O⁺] = [HO⁻] ; conservation : [Na⁺] = C.':'Électroneutralité : [H₃O⁺] = [Cl⁻] + [HO⁻] ; conservation : [Cl⁻] = C.')+` pH = <b>${nfr(pE,2)}</b> ; ${b?'14 + log C':'−log C'} = ${nfr(pA,2)}`+(ok?' : la formule convient.':` : la formule ne convient plus, les ions apportés par l’eau ne sont plus négligeables.`)};
 ['a0','a1'].forEach((c,i)=>q(el,'.'+c).onclick=()=>{b=i;dr()});Cs.addEventListener('input',dr);dr()};

W.melAB=el=>{const iV=nid('v'),CA=.1,VA=20,CB=.1;
 el.innerHTML=`<div class="wg col"><div class="wctl"><label for="${iV}">Volume de soude ajouté V<sub>B</sub> : <b class="vv"></b> mL</label><input type="range" id="${iV}" min="0" max="40" step="1" value="10"></div>
 <svg class="wsvg wide" viewBox="0 0 330 170" role="img" aria-label="On mélange 20 mL d’acide chlorhydrique à 0,1 mol/L et un volume réglable de soude à 0,1 mol/L. Les barres comparent les quantités d’ions hydronium et hydroxyde apportées, celles qui disparaissent, toujours égales, et celles qui restent"></svg><p class="wnote"></p></div>`;
 const Vs=q(el,'input'),S=q(el,'svg'),K=55,
 dr=()=>{const V=+Vs.value,na=CA*VA,nb=CB*V,d=Math.min(na,nb),pH=phAB(CA,VA,CB,V);let g='';
  [['apportés',na,nb,20],['disparus',d,d,74],['restants',na-d,nb-d,128]].forEach(([t,a,b,y])=>{g+=tx(80,y+12,t,'end','var(--ink)',10.5)+`<rect x="88" y="${y}" width="${(a*K).toFixed(1)}" height="14" rx="3" fill="#c8203a" fill-opacity=".75"/><rect x="88" y="${y+17}" width="${(b*K).toFixed(1)}" height="14" rx="3" fill="#2433a8" fill-opacity=".75"/>`+tx(92+a*K,y+11,nfr(a,1)+' mmol H₃O⁺','start','#c8203a',9,400)+tx(92+b*K,y+28,nfr(b,1)+' mmol HO⁻','start','#2433a8',9,400)});
  S.innerHTML=g;q(el,'.vv').textContent=V;
  q(el,'.wnote').innerHTML=`H₃O⁺ + HO⁻ → 2 H₂O : il disparaît autant d’ions H₃O⁺ que d’ions HO⁻. ${na>nb+1e-9?`Excès d’acide : [H₃O⁺] = ${nfr(na-nb,1)} / ${20+V} mol/L`:nb>na+1e-9?`Excès de base : [HO⁻] = ${nfr(nb-na,1)} / ${20+V} mol/L`:'Mélange équimolaire : solution neutre'} ; pH = <b>${nfr(pH,2)}</b>.`};
 Vs.addEventListener('input',dr);dr()};

ILL.dosMont=(()=>{let g=`<rect x="96" y="8" width="14" height="104" rx="3" fill="#eef3f7" stroke="var(--ink)" stroke-width="1.3"/><rect x="97" y="30" width="12" height="81" fill="#bcd8f0"/><path d="M103 112V124" stroke="var(--ink)" stroke-width="2"/>`;
 for(let i=0;i<6;i++)g+=ln_(96,30+i*14,102,30+i*14,'var(--ink)',.8);g+=bech(64,124,80,52,'#f2c531',.6)+`<rect x="60" y="178" width="88" height="12" rx="3" fill="#8a8f98"/><rect x="92" y="166" width="22" height="4" rx="2" fill="#fff" stroke="var(--soft)"/>`;
 g+=`<rect x="196" y="40" width="96" height="56" rx="8" fill="var(--field)" stroke="var(--ink)" stroke-width="1.4"/><rect x="206" y="50" width="76" height="24" rx="3" fill="#1d2a3a"/>`+tx(244,68,'2,35','middle','#7ee0a0',14)+tx(244,88,'pH-mètre','middle','var(--ink)',9.5)+`<path d="M196 70C160 70 136 90 128 110V160" fill="none" stroke="var(--ink)" stroke-width="1.4"/><rect x="124" y="120" width="8" height="44" rx="3" fill="#eef3f7" stroke="var(--ink)"/>`;
 g+=tx(116,24,'burette : soude','start','var(--ink)',9.5)+tx(116,36,sbs('C','B')+'connue','start','var(--soft)',9,400)+tx(58,142,'acide','end','var(--ink)',9.5)+tx(58,154,sbs('V','A')+'connu','end','var(--soft)',9,400)+tx(58,166,'+ BBT','end','var(--soft)',9,400)+tx(152,188,'agitateur magnétique','start','var(--soft)',9,400);
 return SVG('0 0 330 196','Montage du dosage pH-métrique : la burette contient la solution de soude de concentration connue ; le bécher contient un volume connu de la solution d’acide, avec un barreau aimanté sur un agitateur magnétique ; la sonde du pH-mètre plonge dans le mélange',g)})();

const tangK=(f,V1,E,Vm)=>{const d=v=>(f(v+.01)-f(v-.01))/.02,s1=d(V1);let a=E+.02,b=Vm;for(let i=0;i<60;i++){const m=(a+b)/2;Math.abs(d(m))>Math.abs(s1)?a=m:b=m}const V2=(a+b)/2;return{V2,s:s1,ym:(f(V1)+f(V2))/2,xm:(V1+V2)/2}};

ILL.tangentes=(()=>{const f=v=>phAB(.1,20,.1,v),G=rep(0,32,0,14,{W:330,H:210,sx:4,sy:2,m:28,u:0,v:0}),V1=15,{V2,s,ym,xm}=tangK(f,V1,20,32),T=(x0,y0)=>`<path d="M${G.X(x0-6)} ${G.Y(y0-6*s)}L${G.X(x0+6)} ${G.Y(y0+6*s)}" stroke="#2433a8" stroke-width="1.6" ${G.clip}/>`;
 let g=G.g+[4,8,12,16,20,24,28,32].map(x=>tx(G.X(x),G.Y(0)+13,x,'middle','var(--soft)',9,400)).join('')+[2,4,6,8,10,12,14].map(y=>tx(G.X(0)-4,G.Y(y)+3,y,'end','var(--soft)',9,400)).join('')+tx(G.X(32),G.Y(0)-5,sbs('V','B')+'(mL)','end','var(--soft)',10,400)+tx(G.X(0)+4,G.Y(14)+10,'pH','start','var(--soft)',10,400);
 g+=cb_(G,f,'#c8203a',2.4,600)+T(V1,f(V1))+T(V2,f(V2))+`<path d="M${G.X(xm-14)} ${G.Y(ym-14*s)}L${G.X(xm+14)} ${G.Y(ym+14*s)}" stroke="#2d8a4e" stroke-width="1.6" stroke-dasharray="5 3" ${G.clip}/>`+dot(G.X(20),G.Y(7),'var(--ink)',4.5)+ln_(G.X(20),G.Y(7),G.X(20),G.Y(0),'var(--ink)',1,'2 3')+ln_(G.X(0),G.Y(7),G.X(20),G.Y(7),'var(--ink)',1,'2 3');
 g+=tx(G.X(20)+6,G.Y(7)+4,'E','start','var(--ink)',12)+tx(G.X(21),G.Y(1.2),sbs('V','E')+'= 20 mL','start','var(--ink)',9.5)+tx(G.X(1),G.Y(7)-5,sbs('pH','E')+'= 7','start','var(--ink)',9.5)+tx(G.X(21.5),G.Y(3.6),'tangentes parallèles','start','#2433a8',9.5)+tx(G.X(21.5),G.Y(5),'parallèle équidistante','start','#2d8a4e',9.5);
 return SVG('0 0 330 210','Courbe de dosage de 20 mL d’acide chlorhydrique à 0,1 mol/L par la soude à 0,1 mol/L. Méthode des tangentes : on trace deux tangentes parallèles de part et d’autre du saut de pH, puis la parallèle équidistante ; elle coupe la courbe au point d’équivalence E, de coordonnées 20 mL et pH 7',g)})();

ILL.engrais=(()=>{let g='';[[30,'H₂SO₄ + 2 NH₃','(NH₄)₂SO₄','sulfate d’ammonium'],[86,'2 HNO₃ + CaCO₃','Ca(NO₃)₂ + CO₂ + H₂O','nitrate de calcium'],[142,'2 H₂SO₄ + Ca₃(PO₄)₂','Ca(H₂PO₄)₂ + 2 CaSO₄','superphosphate']].forEach(([y,r,p,n])=>{
  g+=`<rect x="6" y="${y-16}" width="132" height="34" rx="8" fill="#c8203a" fill-opacity=".08" stroke="#c8203a"/>`+tx(72,y+5,r,'middle','var(--ink)',10.5)+fleche(140,y,176,y,'var(--ink)',1.5)+`<rect x="178" y="${y-16}" width="156" height="34" rx="8" fill="#2d8a4e" fill-opacity=".08" stroke="#2d8a4e"/>`+tx(256,y,p,'middle','var(--ink)',10.5)+tx(256,y+12,n,'middle','var(--soft)',9,400)});
 g+=tx(72,178,'acide fort + réactif','middle','var(--soft)',9.5,400)+tx(256,178,'engrais','middle','var(--soft)',9.5,400);
 return SVG('0 0 340 186','Fabrication d’engrais à partir d’acides forts. L’acide sulfurique et l’ammoniac donnent le sulfate d’ammonium ; l’acide nitrique et le calcaire, le nitrate de calcium ; l’acide sulfurique et le phosphate de calcium naturel, le superphosphate, mélange de dihydrogénophosphate de calcium et de sulfate de calcium',g)})();

W.dosAB=el=>{const iC=nid('c'),iV=nid('v'),VA=20;let mo='ab',k=-1,tg=false;
 el.innerHTML=`<div class="wg col"><div class="wctl">${btns(['ab','Acide dosé par la soude'],['ba','Soude dosée par l’acide'])}${btns(['k-1','sans indicateur'],...IDC.map((x,i)=>['k'+i,x[0]]))}${btns(['tg','Tangentes'])}</div><div class="wctl row2"><div><label for="${iC}">Concentrations C<sub>A</sub> = C<sub>B</sub> : <b class="vc"></b> mol/L</label><input type="range" id="${iC}" min="-3" max="-1" step="0.5" value="-1"></div><div><label for="${iV}">Volume versé : <b class="vv"></b> mL</label><input type="range" id="${iV}" min="0" max="40" step="0.2" value="10"></div></div>
 <svg class="wsvg wide" viewBox="0 0 330 224" role="img" aria-label="Simulation d’un dosage pH-métrique entre un acide fort et une base forte. La courbe du pH en fonction du volume versé présente un saut de pH à l’équivalence, pour 20 mL et pH 7. On peut ajouter un indicateur coloré, dont la zone de virage s’affiche sur le graphique, et changer les concentrations : plus les solutions sont diluées, plus le saut est petit"></svg><p class="wnote"></p></div>`;
 const Cs=q(el,'#'+iC),Vs=q(el,'#'+iV),S=q(el,'svg'),G=rep(0,40,0,14,{W:254,H:224,sx:5,sy:2,m:28,u:0,v:0}),
 dr=()=>{const C=10**+Cs.value,V=+Vs.value,f=v=>mo=='ab'?phAB(C,VA,C,v):14-phAB(C,VA,C,v),p=f(V);
  let g=G.g+[10,20,30,40].map(x=>tx(G.X(x),G.Y(0)+13,x,'middle','var(--soft)',9,400)).join('')+[2,4,6,8,10,12,14].map(y=>tx(G.X(0)-4,G.Y(y)+3,y,'end','var(--soft)',9,400)).join('')+tx(G.X(40),G.Y(0)-5,'V (mL)','end','var(--soft)',9.5,400)+tx(G.X(0)+4,G.Y(14)+10,'pH','start','var(--soft)',10,400);
  if(k>=0){const[,a,b]=IDC[k];g+=`<rect x="${G.X(0)}" y="${G.Y(b)}" width="${G.X(40)-G.X(0)}" height="${G.Y(a)-G.Y(b)}" fill="${indC(k,(a+b)/2)}" fill-opacity=".28"/>`}
  g+=cb_(G,f,'#c8203a',2.4,800)+dot(G.X(20),G.Y(7),'var(--ink)',3.5)+tx(G.X(20)+5,G.Y(7)+4,'E','start','var(--ink)',10);
  if(tg){const V1=mo=='ab'?15:15,{V2,s,ym,xm}=tangK(f,V1,20,40),T=(x0,y0,c,L,da)=>`<path d="M${G.X(x0-L)} ${G.Y(y0-L*s)}L${G.X(x0+L)} ${G.Y(y0+L*s)}" stroke="${c}" stroke-width="1.5"${da?' stroke-dasharray="5 3"':''} ${G.clip}/>`;g+=T(V1,f(V1),'#2433a8',7)+T(V2,f(V2),'#2433a8',7)+T(xm,ym,'#2d8a4e',12,1)}
  g+=ln_(G.X(V),G.Y(0),G.X(V),G.Y(14),'var(--soft)',1,'3 3')+dot(G.X(V),G.Y(p),'#2433a8',4.5);
  const liq=k>=0?indC(k,p):'#e3eef5';g+=bech(264,96,56,70,liq,.3+.5*V/40)+tx(292,184,'pH '+nfr(p,2),'middle','var(--ink)',11)+`<rect x="286" y="20" width="12" height="62" rx="3" fill="#eef3f7" stroke="var(--ink)"/><rect x="287" y="${22+V/40*58}" width="10" height="${Math.max(0,58-V/40*58)}" fill="${mo=='ab'?'#bcd8f0':'#f6c9c9'}"/><path d="M292 82V92" stroke="var(--ink)" stroke-width="2"/>`;
  S.innerHTML=g;[['ab',mo=='ab'],['ba',mo=='ba'],['tg',tg]].forEach(([c,v])=>q(el,'.'+c).setAttribute('aria-pressed',v));[-1,0,1,2,3].forEach(i=>q(el,'.k'+i).setAttribute('aria-pressed',i==k));
  q(el,'.vc').innerHTML=sci(C).replace(/^1 × /,'');q(el,'.vv').textContent=nfr(V,1);
  let t=`pH = <b>${nfr(p,2)}</b>. Équivalence : V<sub>E</sub> = 20 mL, pH<sub>E</sub> = 7 ; C<sub>${mo=='ab'?'A':'B'}</sub> = C<sub>${mo=='ab'?'B':'A'}</sub> V<sub>E</sub> / V<sub>${mo=='ab'?'A':'B'}</sub>. Entre 19,8 et 20,2 mL, le pH passe de ${nfr(f(19.8),1)} à ${nfr(f(20.2),1)}.`;
  if(k>=0){const[n,a,b]=IDC[k],inv=x=>{let lo=0,hi=40;for(let i=0;i<50;i++){const m=(lo+hi)/2;(mo=='ab'?f(m)<x:f(m)>x)?lo=m:hi=m}return(lo+hi)/2},v1=inv(mo=='ab'?a:b),v2=inv(mo=='ab'?b:a),bon=v1>19.5&&v2<20.5;t+=` Le ${n} ${Math.abs(v1-20)<.01&&Math.abs(v2-20)<.01?'vire à 0,01 mL près de l’équivalence':`vire entre ${nfr(v1,2)} et ${nfr(v2,2)} mL`} : ${bon?'<b>bon indicateur</b> pour ce dosage.':'virage trop loin de l’équivalence, <b>mauvais choix</b>.'}`}
  q(el,'.wnote').innerHTML=t};
 ['ab','ba'].forEach(c=>q(el,'.'+c).onclick=()=>{mo=c;dr()});[-1,0,1,2,3].forEach(i=>q(el,'.k'+i).onclick=()=>{k=i;dr()});q(el,'.tg').onclick=()=>{tg=!tg;dr()};[Cs,Vs].forEach(x=>x.addEventListener('input',dr));dr()};
/* fin C5a */
/* lot C5b */
/* acides et bases faibles */
const solveH=f=>{let a=-14.5,b=1;for(let i=0;i<70;i++){const m=(a+b)/2;f(10**m)>0?b=m:a=m}return-(a+b)/2};
const phWA=(pKa,CA,VA,CB,VB)=>{const Ka=10**-pKa,C=CA*VA/(VA+VB),Na=CB*VB/(VA+VB);return solveH(h=>Na+h-1e-14/h-C*Ka/(Ka+h))};
const phWB=(pKa,CB,VB,CA,VA)=>{const Ka=10**-pKa,C=CB*VB/(VA+VB),Cl=CA*VA/(VA+VB);return solveH(h=>C*h/(Ka+h)+h-1e-14/h-Cl)};
const CPL=[['CH₃COOH / CH₃COO⁻',4.8,'CH₃COOH','CH₃COO⁻'],['HCOOH / HCOO⁻',3.8,'HCOOH','HCOO⁻'],['NH₄⁺ / NH₃',9.2,'NH₄⁺','NH₃'],['BBT (indicateur)',7.1,'forme acide, jaune','forme basique, bleue']];

/* afb */
ILL.condAB=(()=>{let g='';[[80,'HCl à 10⁻² mol/L','25 mA','#f2c531',1],[245,'CH₃COOH à 10⁻² mol/L','1 mA','#f6e7a8',0]].forEach(([x,n,I,c,f])=>{
  g+=bech(x-40,92,80,70,'#dfeef7',.7)+`<rect x="${x-22}" y="80" width="6" height="64" fill="#8a8f98"/><rect x="${x+16}" y="80" width="6" height="64" fill="#8a8f98"/><path d="M${x-19} 80V40H${x-16}M${x+19} 80V40H${x+16}" fill="none" stroke="var(--ink)" stroke-width="1.3"/><circle cx="${x}" cy="40" r="16" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.5"/>`
   +tx(x,44,'A','middle','var(--ink)',12)+tx(x,16,I,'middle',f?'#c8203a':'#2433a8',12)+tx(x,180,n,'middle','var(--ink)',10)});
 g+=tx(165,196,'même tension : l’acide éthanoïque contient bien moins d’ions','middle','var(--soft)',9,400);
 return SVG('0 0 330 202','Deux cellules de conductimétrie identiques, sous la même tension. Dans l’acide chlorhydrique à 10 puissance moins 2 mole par litre, l’intensité vaut environ 25 milliampères ; dans l’acide éthanoïque de même concentration, environ 1 milliampère : il contient beaucoup moins d’ions',g)})();

W.alphaW=el=>{const iC=nid('c'),L=[['acide éthanoïque',4.8,0],['acide méthanoïque',3.8,0],['ammoniac',9.2,1]];let k=0;
 el.innerHTML=`<div class="wg col"><div class="wctl">${btns(...L.map((x,i)=>['l'+i,x[0]]))}<label for="${iC}">Concentration apportée : <b class="vc"></b> mol/L</label><input type="range" id="${iC}" min="-4" max="-1" step="0.1" value="-1"></div>
 <svg class="wsvg wide" viewBox="0 0 330 200" role="img" aria-label="Coefficient d’ionisation d’un acide faible ou d’une base faible en fonction de la concentration. Plus la solution est diluée, plus la proportion de molécules ionisées est grande"></svg><p class="wnote"></p></div>`;
 const Cs=q(el,'input'),S=q(el,'svg'),G=rep(-4,-1,0,80,{W:330,H:200,sx:.5,sy:10,m:30,u:0,v:0}),
 al=(lc)=>{const C=10**lc,[,pk,b]=L[k];if(!b){const h=10**-phWA(pk,C,1,0,1e-9);return[h/C,-Math.log10(h),-lc]}const w=10**(phWB(pk,C,1,0,1e-9)-14);return[w/C,14+Math.log10(w),14+lc]},
 dr=()=>{const lc=+Cs.value,[a,p,pf]=al(lc),b=L[k][2];let g=G.g+[-4,-3,-2,-1].map(x=>tx(G.X(x),G.Y(0)+13,`10<tspan dy="-4" font-size="8">${x}</tspan>`,'middle','var(--soft)',9,400)).join('')+[20,40,60,80].map(y=>tx(G.X(-4)-4,G.Y(y)+3,y,'end','var(--soft)',9,400)).join('')
   +tx(G.X(-1),G.Y(0)+26,'C (mol/L)','end','var(--soft)',10,400)+tx(G.X(-4)+4,G.Y(80)+10,'α (%)','start','var(--soft)',10,400)+cb_(G,x=>100*al(x)[0],'#7d5ba6',2.6)+dot(G.X(lc),G.Y(100*a),'#c8203a',5);
  S.innerHTML=g;L.forEach((x,i)=>q(el,'.l'+i).setAttribute('aria-pressed',i==k));q(el,'.vc').innerHTML=sci(10**lc).replace(/^1 × /,'');
  q(el,'.wnote').innerHTML=`α = ${b?'[NH₄⁺]':'[A⁻]'} / C = <b>${nfr(100*a,1)} %</b>. pH = ${nfr(p,2)}, alors qu’${b?'une base forte':'un acide fort'} de même concentration aurait un pH de ${nfr(pf,2)}.`};
 L.forEach((x,i)=>q(el,'.l'+i).onclick=()=>{k=i;dr()});Cs.addEventListener('input',dr);dr()};

W.hendW=el=>{const iR=nid('r');let k=0;
 el.innerHTML=`<div class="wg col"><div class="wctl">${btns(...CPL.slice(0,3).map((x,i)=>['c'+i,x[0]]))}<label for="${iR}">log([base]/[acide]) : <b class="vr"></b></label><input type="range" id="${iR}" min="-2" max="2" step="0.1" value="0"></div>
 <svg class="wsvg wide" viewBox="0 0 330 210" role="img" aria-label="pH d’un mélange d’un acide faible et de sa base conjuguée en fonction du logarithme du rapport de leurs concentrations. On obtient une droite de pente 1 qui coupe l’axe des ordonnées en pH = pKa"></svg><p class="wnote"></p></div>`;
 const Rs=q(el,'input'),S=q(el,'svg'),G=rep(-2,2,0,12,{W:330,H:210,sx:.5,sy:2,m:30,u:0,v:0}),M=[-1.6,-1.1,-.6,-.2,.3,.7,1.2,1.7],E=[.06,-.05,.04,-.03,.05,-.06,.03,-.04],
 dr=()=>{const r=+Rs.value,[n,pk,A,B]=CPL[k],p=pk+r;let g=G.g+[-2,-1,0,1,2].map(x=>tx(G.X(x),G.Y(0)+13,x,'middle','var(--soft)',9,400)).join('')+[2,4,6,8,10,12].map(y=>tx(G.X(-2)-4,G.Y(y)+3,y,'end','var(--soft)',9,400)).join('')+tx(G.X(2),G.Y(0)-5,'log([base]/[acide])','end','var(--soft)',9.5,400)+tx(G.X(-2)+4,G.Y(12)+10,'pH','start','var(--soft)',10,400);
  g+=cb_(G,x=>pk+x,'#2433a8',2.2)+M.map((x,i)=>odot(G.X(x),G.Y(pk+x+E[i]),'#2433a8',3)).join('')+ln_(G.X(-2),G.Y(pk),G.X(0),G.Y(pk),'#c8203a',1,'3 3')+tx(G.X(-1.95),G.Y(pk)-5,'pKa = '+nfr(pk,1),'start','#c8203a',10)+dot(G.X(r),G.Y(p),'#c8203a',5);
  S.innerHTML=g;[0,1,2].forEach(i=>q(el,'.c'+i).setAttribute('aria-pressed',i==k));q(el,'.vr').textContent=nfr(r,1);const R=10**r;
  q(el,'.wnote').innerHTML=`[${B}] / [${A}] = ${nfr(R,R<1?3:1)} ; pH = pKa + log([${B}]/[${A}]) = <b>${nfr(p,2)}</b>. `+(Math.abs(r)<.05?`Concentrations égales : pH = pKa.`:r<0?`pH < pKa : <b>${A}</b> prédomine.`:`pH > pKa : <b>${B}</b> prédomine.`)};
 [0,1,2].forEach(i=>q(el,'.c'+i).onclick=()=>{k=i;dr()});Rs.addEventListener('input',dr);dr()};

ILL.predom=(()=>{const X=p=>24+p/14*290;let g='';CPL.slice(0,3).forEach(([n,pk,A,B],i)=>{const y=34+i*50;g+=`<rect x="${X(0)}" y="${y}" width="${X(pk)-X(0)}" height="16" fill="#c8203a" fill-opacity=".22"/><rect x="${X(pk)}" y="${y}" width="${X(14)-X(pk)}" height="16" fill="#2433a8" fill-opacity=".22"/>`
  +ln_(X(pk),y-6,X(pk),y+22,'var(--ink)',1.4)+tx(X(pk),y-9,'pKa = '+nfr(pk,1),'middle','var(--ink)',9.5)+tx((X(0)+X(pk))/2,y+12,A,'middle','#c8203a',10.5)+tx((X(pk)+X(14))/2,y+12,B,'middle','#2433a8',10.5)});
 for(let i=0;i<=14;i+=2)g+=tx(X(i),186,i,'middle','var(--soft)',9,400);g+=ln_(X(0),176,X(14),176,'var(--ink)',1)+tx(X(14),172,'pH','end','var(--soft)',9.5,400);
 return SVG('0 0 330 194','Domaines de prédominance de trois couples. Pour un pH inférieur au pKa, la forme acide prédomine ; pour un pH supérieur, la forme basique. Acide éthanoïque, pKa 4,8 ; acide méthanoïque, pKa 3,8 ; ion ammonium, pKa 9,2',g)})();

W.distrib=el=>{const iP=nid('p');let k=0;
 el.innerHTML=`<div class="wg col"><div class="wctl">${btns(...CPL.map((x,i)=>['d'+i,x[0]]))}<label for="${iP}">pH : <b class="vp"></b></label><input type="range" id="${iP}" min="0" max="14" step="0.1" value="4.8"></div>
 <svg class="wsvg wide" viewBox="0 0 330 200" role="img" aria-label="Diagramme de distribution d’un couple acide-base : pourcentages de la forme acide et de la forme basique en fonction du pH. Les deux courbes se croisent à 50 % pour pH = pKa"></svg><p class="wnote"></p></div>`;
 const Ps=q(el,'input'),S=q(el,'svg'),G=rep(0,14,0,100,{W:330,H:200,sx:2,sy:25,m:30,u:0,v:0}),
 dr=()=>{const p=+Ps.value,[n,pk,A,B]=CPL[k],fa=x=>100/(1+10**(x-pk)),ind=k==3;let g=G.g+[2,4,6,8,10,12,14].map(x=>tx(G.X(x),G.Y(0)+13,x,'middle','var(--soft)',9,400)).join('')+[25,50,75,100].map(y=>tx(G.X(0)-4,G.Y(y)+3,y,'end','var(--soft)',9,400)).join('')+tx(G.X(14),G.Y(0)-5,'pH','end','var(--soft)',10,400)+tx(G.X(0)+4,G.Y(100)+10,'%','start','var(--soft)',10,400);
  g+=cb_(G,fa,ind?'#d4a017':'#c8203a',2.6)+cb_(G,x=>100-fa(x),'#2433a8',2.6)+ln_(G.X(pk),G.Y(0),G.X(pk),G.Y(100),'var(--soft)',1,'3 3')+ln_(G.X(p),G.Y(0),G.X(p),G.Y(100),'var(--ink)',1.2)+dot(G.X(p),G.Y(fa(p)),ind?'#d4a017':'#c8203a',4)+dot(G.X(p),G.Y(100-fa(p)),'#2433a8',4)+tx(G.X(.3),G.Y(100)-6,A,'start',ind?'#b8860b':'#c8203a',10)+tx(G.X(13.7),G.Y(100)-6,B,'end','#2433a8',10);
  if(ind)g+=`<rect x="${G.X(0)}" y="8" width="${G.X(14)-G.X(0)}" height="8" fill="${indC(2,p)}"/>`;
  S.innerHTML=g;CPL.forEach((x,i)=>q(el,'.d'+i).setAttribute('aria-pressed',i==k));q(el,'.vp').textContent=nfr(p,1);const a=fa(p);
  q(el,'.wnote').innerHTML=`${A} : <b>${nfr(a,1)} %</b> ; ${B} : <b>${nfr(100-a,1)} %</b>. `+(Math.abs(p-pk)<.05?'pH = pKa : les deux formes sont en quantités égales.':p<pk?`pH < pKa : ${A} prédomine.`:`pH > pKa : ${B} prédomine.`)+(Math.abs(p-pk)>=1?' À plus d’une unité du pKa, l’une des formes dépasse 90 %.':'')};
 CPL.forEach((x,i)=>q(el,'.d'+i).onclick=()=>{k=i;Ps.value=CPL[i][1];dr()});Ps.addEventListener('input',dr);dr()};

ILL.classif=(()=>{const Y=p=>214-p*13;let g=`<path d="M165 20V222" stroke="var(--ink)" stroke-width="1.6"/>`+fleche(30,40,30,206,'#c8203a',1.6)+fleche(300,206,300,40,'#2433a8',1.6);
 g+=`<text transform="rotate(-90 20 124)" x="20" y="124" font-size="9" text-anchor="middle" fill="#c8203a">force croissante des acides</text><text transform="rotate(90 312 124)" x="312" y="124" font-size="9" text-anchor="middle" fill="#2433a8">force croissante des bases</text>`;
 [[0,'H₃O⁺','H₂O'],[3.8,'HCOOH','HCOO⁻'],[4.8,'CH₃COOH','CH₃COO⁻'],[6.4,'CO₂, H₂O','HCO₃⁻'],[7.2,'H₂PO₄⁻','HPO₄²⁻'],[9.2,'NH₄⁺','NH₃'],[10.3,'HCO₃⁻','CO₃²⁻'],[14,'H₂O','HO⁻']].forEach(([p,a,b])=>g+=ln_(159,Y(p),171,Y(p),'var(--ink)',1.4)+tx(152,Y(p)+3.5,a,'end','#c8203a',10)+tx(178,Y(p)+3.5,b,'start','#2433a8',10)+tx(250,Y(p)+3.5,nfr(p,1),'end','var(--soft)',9,400));
 g+=tx(165,14,'pKa','middle','var(--ink)',10)+tx(100,14,'acides','middle','#c8203a',10)+tx(222,14,'bases','middle','#2433a8',10);
 return SVG('0 0 330 228','Classification de quelques couples acide-base selon leur pKa, de 0 pour H3O+/H2O à 14 pour H2O/HO-. Plus le pKa est petit, plus l’acide est fort ; plus il est grand, plus la base est forte',g)})();

ILL.aspir=(()=>{const cx=110,cy=100,r=36,P=[...Array(6)].map((_,i)=>[cx+r*Math.cos(Math.PI/6+i*Math.PI/3),cy+r*Math.sin(Math.PI/6+i*Math.PI/3)]);let g=`<path d="M${P.map(p=>p.map(v=>v.toFixed(1)).join(' ')).join('L')}Z" fill="none" stroke="var(--ink)" stroke-width="1.8"/><circle cx="${cx}" cy="${cy}" r="${r*.6}" fill="none" stroke="var(--ink)" stroke-width="1.3"/>`;
 const a=P[0],b=P[5];g+=ln_(a[0],a[1],a[0]+30,a[1]+17,'var(--ink)',1.8)+tx(a[0]+34,a[1]+24,'COOH','start','#c8203a',13)+ln_(b[0],b[1],b[0]+30,b[1]-17,'var(--ink)',1.8)+tx(b[0]+34,b[1]-18,'O−CO−CH₃','start','#2433a8',13);
 g+=tx(a[0]+34,a[1]+40,'groupe carboxyle : acide','start','#c8203a',9.5,400)+tx(b[0]+34,b[1]-34,'groupe ester','start','#2433a8',9.5,400)+tx(cx,176,'acide acétylsalicylique (aspirine) : pKa ≈ 3,5','middle','var(--ink)',10);
 return SVG('0 0 330 186','Formule de l’aspirine, l’acide acétylsalicylique : un cycle benzénique portant, sur deux carbones voisins, un groupe carboxyle, responsable de son caractère acide, et un groupe ester. C’est un acide faible de pKa voisin de 3,5',g)})();

/* tamp */
ILL.demiEq=(()=>{const f=v=>phWA(4.8,.1,20,.1,v),G=rep(0,32,0,14,{W:330,H:214,sx:4,sy:2,m:28,u:0,v:0});
 let g=G.g+`<rect x="${G.X(5)}" y="${G.Y(14)}" width="${G.X(15)-G.X(5)}" height="${G.Y(0)-G.Y(14)}" fill="#2d8a4e" fill-opacity=".1"/>`+[4,8,12,16,20,24,28,32].map(x=>tx(G.X(x),G.Y(0)+13,x,'middle','var(--soft)',9,400)).join('')+[2,4,6,8,10,12,14].map(y=>tx(G.X(0)-4,G.Y(y)+3,y,'end','var(--soft)',9,400)).join('')+tx(G.X(32),G.Y(0)-5,sbs('V','B')+'(mL)','end','var(--soft)',10,400)+tx(G.X(0)+4,G.Y(14)+10,'pH','start','var(--soft)',10,400);
 g+=cb_(G,f,'#c8203a',2.4,600)+dot(G.X(10),G.Y(4.8),'#2d8a4e',4.5)+ln_(G.X(10),G.Y(4.8),G.X(10),G.Y(0),'#2d8a4e',1,'2 3')+ln_(G.X(0),G.Y(4.8),G.X(10),G.Y(4.8),'#2d8a4e',1,'2 3')+dot(G.X(20),G.Y(8.75),'var(--ink)',4.5)+ln_(G.X(20),G.Y(8.75),G.X(20),G.Y(0),'var(--ink)',1,'2 3');
 g+=tx(G.X(10)+4,G.Y(4.8)+16,'demi-équivalence : pH = pKa = 4,8','start','#2d8a4e',9.5)+tx(G.X(10),G.Y(10.4),'zone tampon','middle','#2d8a4e',9.5)+tx(G.X(20)+6,G.Y(8.75)+4,'E (20 mL ; 8,7)','start','var(--ink)',9.5)+tx(G.X(.6),G.Y(2.9)+13,'pH initial 2,9','start','var(--soft)',9,400);
 return SVG('0 0 330 214','Dosage de 20 mL d’acide éthanoïque à 0,1 mol/L par la soude à 0,1 mol/L. Le pH part de 2,9, varie lentement dans la zone tampon, vaut pKa = 4,8 à la demi-équivalence, pour 10 mL, puis présente un saut ; à l’équivalence, pour 20 mL, le pH vaut 8,7',g)})();

ILL.compAB=(()=>{const G=rep(0,32,0,14,{W:330,H:214,sx:4,sy:2,m:28,u:0,v:0});let g=G.g+[4,8,12,16,20,24,28,32].map(x=>tx(G.X(x),G.Y(0)+13,x,'middle','var(--soft)',9,400)).join('')+[2,4,6,8,10,12,14].map(y=>tx(G.X(0)-4,G.Y(y)+3,y,'end','var(--soft)',9,400)).join('')+tx(G.X(32),G.Y(0)-5,sbs('V','B')+'(mL)','end','var(--soft)',10,400)+tx(G.X(0)+4,G.Y(14)+10,'pH','start','var(--soft)',10,400);
 g+=cb_(G,v=>phAB(.1,20,.1,v),'#2433a8',2.2,600)+cb_(G,v=>phWA(4.8,.1,20,.1,v),'#c8203a',2.4,600)+dot(G.X(20),G.Y(7),'#2433a8',4)+dot(G.X(20),G.Y(8.75),'#c8203a',4);
 g+=tx(G.X(1),G.Y(1)+12,'HCl','start','#2433a8',10)+tx(G.X(1),G.Y(4.4),'CH₃COOH','start','#c8203a',10)+tx(G.X(21),G.Y(7)+4,'pH = 7','start','#2433a8',9.5)+tx(G.X(21),G.Y(8.75)-4,'pH = 8,7','start','#c8203a',9.5);
 return SVG('0 0 330 214','Comparaison des dosages, par la soude à 0,1 mol/L, de 20 mL d’acide chlorhydrique et de 20 mL d’acide éthanoïque à 0,1 mol/L. L’acide faible a un pH initial plus élevé, une zone tampon, un saut plus petit et un pH à l’équivalence supérieur à 7 ; après l’équivalence, les deux courbes se confondent',g)})();

W.dosWA=el=>{const iC=nid('c'),iV=nid('v'),VA=20,L=[['acide éthanoïque',4.8,0],['acide méthanoïque',3.8,0],['ammoniac',9.2,1],['méthanamine',10.7,1]];let k=0,ix=-1,tg=false;
 el.innerHTML=`<div class="wg col"><div class="wctl">${btns(...L.map((x,i)=>['s'+i,x[0]]))}${btns(['i-1','sans indicateur'],...IDC.map((x,i)=>['i'+i,x[0]]),['tg','Tangentes'])}</div><div class="wctl row2"><div><label for="${iC}">Concentrations : <b class="vc"></b> mol/L</label><input type="range" id="${iC}" min="-2" max="-1" step="0.5" value="-1"></div><div><label for="${iV}">Volume versé : <b class="vv"></b> mL</label><input type="range" id="${iV}" min="0" max="40" step="0.2" value="10"></div></div>
 <svg class="wsvg wide" viewBox="0 0 330 224" role="img" aria-label="Dosage d’un acide faible par la soude, ou d’une base faible par l’acide chlorhydrique. La courbe présente une zone tampon ; à la demi-équivalence, le pH est égal au pKa ; le pH à l’équivalence est supérieur à 7 pour un acide faible, inférieur à 7 pour une base faible"></svg><p class="wnote"></p></div>`;
 const Cs=q(el,'#'+iC),Vs=q(el,'#'+iV),S=q(el,'svg'),G=rep(0,40,0,14,{W:254,H:224,sx:5,sy:2,m:28,u:0,v:0}),
 dr=()=>{const C=10**+Cs.value,V=+Vs.value,[n,pk,b]=L[k],f=v=>b?phWB(pk,C,VA,C,v):phWA(pk,C,VA,C,v),p=f(V),pE=f(20);
  let g=G.g+[10,20,30,40].map(x=>tx(G.X(x),G.Y(0)+13,x,'middle','var(--soft)',9,400)).join('')+[2,4,6,8,10,12,14].map(y=>tx(G.X(0)-4,G.Y(y)+3,y,'end','var(--soft)',9,400)).join('')+tx(G.X(40),G.Y(0)-5,'V (mL)','end','var(--soft)',9.5,400)+tx(G.X(0)+4,G.Y(14)+10,'pH','start','var(--soft)',10,400);
  if(ix>=0){const[,a,c]=IDC[ix];g+=`<rect x="${G.X(0)}" y="${G.Y(c)}" width="${G.X(40)-G.X(0)}" height="${G.Y(a)-G.Y(c)}" fill="${indC(ix,(a+c)/2)}" fill-opacity=".28"/>`}
  g+=cb_(G,f,'#c8203a',2.4,800)+dot(G.X(10),G.Y(f(10)),'#2d8a4e',4)+ln_(G.X(0),G.Y(f(10)),G.X(10),G.Y(f(10)),'#2d8a4e',1,'2 3')+tx(G.X(10)+5,G.Y(f(10))+(b?-6:14),'pKa','start','#2d8a4e',9.5)+dot(G.X(20),G.Y(pE),'var(--ink)',3.5)+tx(G.X(20)+5,G.Y(pE)+4,'E','start','var(--ink)',10);
  if(tg){const{V2,s,ym,xm}=tangK(f,15,20,40),T=(x0,y0,c,Lg,da)=>`<path d="M${G.X(x0-Lg)} ${G.Y(y0-Lg*s)}L${G.X(x0+Lg)} ${G.Y(y0+Lg*s)}" stroke="${c}" stroke-width="1.5"${da?' stroke-dasharray="5 3"':''} ${G.clip}/>`;g+=T(15,f(15),'#2433a8',7)+T(V2,f(V2),'#2433a8',7)+T(xm,ym,'#2d8a4e',12,1)}
  g+=ln_(G.X(V),G.Y(0),G.X(V),G.Y(14),'var(--soft)',1,'3 3')+dot(G.X(V),G.Y(p),'#2433a8',4.5);
  g+=bech(264,96,56,70,ix>=0?indC(ix,p):'#e3eef5',.3+.5*V/40)+tx(292,184,'pH '+nfr(p,2),'middle','var(--ink)',11)+`<rect x="286" y="20" width="12" height="62" rx="3" fill="#eef3f7" stroke="var(--ink)"/><rect x="287" y="${22+V/40*58}" width="10" height="${Math.max(0,58-V/40*58)}" fill="${b?'#f6c9c9':'#bcd8f0'}"/><path d="M292 82V92" stroke="var(--ink)" stroke-width="2"/>`;
  S.innerHTML=g;L.forEach((x,i)=>q(el,'.s'+i).setAttribute('aria-pressed',i==k));[-1,0,1,2,3].forEach(i=>q(el,'.i'+i).setAttribute('aria-pressed',i==ix));q(el,'.tg').setAttribute('aria-pressed',tg);q(el,'.vc').innerHTML=sci(C).replace(/^1 × /,'');q(el,'.vv').textContent=nfr(V,1);
  let t=`${b?n+' dosée par l’acide chlorhydrique':n+' dosé par la soude'} : pH = <b>${nfr(p,2)}</b>. Demi-équivalence (10 mL) : pH = ${nfr(f(10),2)} ≈ pKa = ${nfr(pk,1)}. Équivalence (20 mL) : pH<sub>E</sub> = ${nfr(pE,2)} ${b?'&lt; 7':'&gt; 7'}.`;
  if(ix>=0){const[m,a,c]=IDC[ix],ok=pE>=a-.05&&pE<=c+.05;t+=` ${m} : ${ok?'sa zone de virage contient pH<sub>E</sub>, <b>bon choix</b>.':'sa zone de virage ne contient pas pH<sub>E</sub>, <b>mauvais choix</b>.'}`}
  q(el,'.wnote').innerHTML=t};
 L.forEach((x,i)=>q(el,'.s'+i).onclick=()=>{k=i;dr()});[-1,0,1,2,3].forEach(i=>q(el,'.i'+i).onclick=()=>{ix=i;dr()});q(el,'.tg').onclick=()=>{tg=!tg;dr()};[Cs,Vs].forEach(x=>x.addEventListener('input',dr));dr()};

W.especWA=el=>{const iV=nid('v'),CA=.1,VA=20,CB=.1,Ka=10**-4.8;
 el.innerHTML=`<div class="wg col"><div class="wctl"><label for="${iV}">Volume de soude versé : <b class="vv"></b> mL</label><input type="range" id="${iV}" min="0" max="30" step="0.5" value="5"></div>
 <svg class="wsvg wide" viewBox="0 0 330 170" role="img" aria-label="Quantités des espèces présentes au cours du dosage de 2 mmol d’acide éthanoïque par la soude : acide éthanoïque, ion éthanoate, ion sodium et ion hydroxyde. Les ions hydroxyde versés disparaissent tant que l’acide n’est pas épuisé : la réaction est totale"></svg><p class="wnote"></p></div>`;
 const Vs=q(el,'input'),S=q(el,'svg'),K=55,
 dr=()=>{const V=+Vs.value,Vt=(VA+V)/1000,p=phWA(4.8,CA,VA,CB,V),h=10**-p,Ct=CA*VA,nA=Ct*Ka/(Ka+h),nAH=Ct-nA,nOH=1e-14/h*Vt*1000,nNa=CB*V;let g='';
  [['CH₃COOH',nAH,'#c8203a'],['CH₃COO⁻',nA,'#2433a8'],['Na⁺',nNa,'#7d5ba6'],['HO⁻',nOH,'#2d8a4e']].forEach(([n,v,c],i)=>{const y=14+i*36;g+=tx(86,y+13,n,'end',c,11)+`<rect x="94" y="${y}" width="${Math.max(.5,v*K).toFixed(1)}" height="18" rx="3" fill="${c}" fill-opacity=".75"/>`+tx(98+v*K,y+13,nfr(v,2)+' mmol','start','var(--ink)',9.5,400)});
  S.innerHTML=g;q(el,'.vv').textContent=nfr(V,1);
  q(el,'.wnote').innerHTML=`pH = ${nfr(p,2)}. `+(V<19.9?`Les ${nfr(nNa,2)} mmol d’ions HO⁻ versés ont presque tous réagi : CH₃COOH + HO⁻ → CH₃COO⁻ + H₂O est <b>totale</b>.`:V<20.1?'Équivalence : tout l’acide a réagi ; la solution d’éthanoate de sodium est basique.':'Après l’équivalence, les ions HO⁻ versés s’accumulent.')+(Math.abs(V-10)<.3?' Demi-équivalence : [CH₃COOH] = [CH₃COO⁻] et pH = pKa.':'')};
 Vs.addEventListener('input',dr);dr()};

W.tampW=el=>{const iX=nid('x');
 el.innerHTML=`<div class="wg col"><div class="wctl"><label for="${iX}">Ajout dans 100 mL : <b class="vx"></b></label><input type="range" id="${iX}" min="-8" max="8" step="0.5" value="1"></div>
 <svg class="wsvg wide" viewBox="0 0 330 210" role="img" aria-label="pH de 100 mL d’eau pure et de 100 mL d’une solution tampon d’acide éthanoïque et d’éthanoate de sodium, à 0,1 mol/L chacun, après ajout d’acide chlorhydrique ou de soude. Le pH de l’eau varie fortement, celui du tampon presque pas"></svg><p class="wnote"></p></div>`;
 const Xs=q(el,'input'),S=q(el,'svg'),G=rep(-8,8,0,14,{W:330,H:210,sx:2,sy:2,m:30,u:0,v:0}),Ka=10**-4.8,
 eau=x=>{const D=x*.01,h=(D+Math.sqrt(D*D+4e-14))/2;return-Math.log10(h)},
 tp=x=>{const Na=(10+Math.max(0,-x))*.01,Cl=Math.max(0,x)*.01,Ct=.2;return solveH(h=>Na+h-Cl-1e-14/h-Ct*Ka/(Ka+h))},
 dr=()=>{const x=+Xs.value;let g=G.g+[-8,-4,0,4,8].map(v=>tx(G.X(v),G.Y(0)+13,v,'middle','var(--soft)',9,400)).join('')+[2,4,6,8,10,12,14].map(y=>tx(G.X(-8)-4,G.Y(y)+3,y,'end','var(--soft)',9,400)).join('')+tx(G.X(8),G.Y(0)-5,'mmol de HCl ajoutées','end','var(--soft)',9.5,400)+tx(G.X(-8)+2,G.Y(0)-5,'← soude','start','var(--soft)',9.5,400)+tx(G.X(-8)+4,G.Y(14)+10,'pH','start','var(--soft)',10,400);
  g+=cb_(G,eau,'#2433a8',2.2,600)+cb_(G,tp,'#2d8a4e',2.6,400)+ln_(G.X(x),G.Y(0),G.X(x),G.Y(14),'var(--soft)',1,'3 3')+dot(G.X(x),G.Y(eau(x)),'#2433a8',4.5)+dot(G.X(x),G.Y(tp(x)),'#2d8a4e',4.5)+tx(G.X(-7.6),G.Y(11),'eau pure','start','#2433a8',10)+tx(G.X(-7.6),G.Y(6.2),'solution tampon','start','#2d8a4e',10);
  S.innerHTML=g;q(el,'.vx').textContent=x>0?`${nfr(x,1)} mmol de HCl`:x<0?`${nfr(-x,1)} mmol de NaOH`:'rien';
  q(el,'.wnote').innerHTML=`Eau pure : pH ${nfr(eau(x),2)} (variation ${nfr(eau(x)-7,2)}). Solution tampon : pH ${nfr(tp(x),2)} (variation ${nfr(tp(x)-4.8,2)}).`};
 Xs.addEventListener('input',dr);dr()};

ILL.prepT=(()=>{let g='';[[30,'1. acide faible + sa base conjuguée','n(CH₃COOH) = n(CH₃COO⁻)','4,8'],[90,'2. demi-neutralisation d’un acide faible','par une base forte : n(HO⁻) = ½ n(CH₃COOH)','4,8'],[150,'3. demi-neutralisation d’une base faible','par un acide fort : n(H₃O⁺) = ½ n(NH₃)','9,2']].forEach(([y,t,f,v])=>{
  g+=`<rect x="6" y="${y-22}" width="248" height="46" rx="8" fill="#2d8a4e" fill-opacity=".08" stroke="#2d8a4e"/>`+tx(16,y-5,t,'start','var(--ink)',10)+tx(16,y+11,f,'start','#2d8a4e',10)+fleche(256,y,274,y,'var(--ink)',1.4)+tx(302,y+1,'pH = '+v,'middle','#2d8a4e',11)+tx(302,y+14,'= pKa','middle','var(--soft)',9,400)});
 return SVG('0 0 330 180','Trois façons de préparer une solution tampon : mélanger un acide faible et sa base conjuguée en quantités égales ; ajouter à un acide faible une base forte en quantité moitié ; ajouter à une base faible un acide fort en quantité moitié. Dans les trois cas, le pH obtenu est égal au pKa du couple : 4,8 pour l’acide éthanoïque, 9,2 pour l’ammoniac',g)})();

ILL.sang=(()=>{const X=p=>20+(p-6.8)/1.2*290;let g='';[[6.8,7,'#8a8f98','mort'],[7,7.35,'#f08c1e','acidose'],[7.35,7.45,'#2d8a4e','normal'],[7.45,7.8,'#2a7fb0','alcalose'],[7.8,8,'#8a8f98','mort']].forEach(([a,b,c,t])=>g+=`<rect x="${X(a)}" y="60" width="${X(b)-X(a)}" height="24" fill="${c}" fill-opacity=".35"/>`+tx((X(a)+X(b))/2,52,t,'middle',c=='#8a8f98'?'var(--soft)':c,9.5));
 for(let p=6.8;p<=8.001;p+=.2)g+=ln_(X(p),84,X(p),90,'var(--ink)',1)+tx(X(p),102,nfr(p,1),'middle','var(--soft)',9,400);g+=`<path d="M${X(7.4)} 36l-5-9h10z" fill="var(--ink)"/>`+tx(X(7.4),22,'7,4','middle','var(--ink)',11);
 g+=tx(165,130,'couple principal : CO₂, H₂O / HCO₃⁻','middle','var(--ink)',10.5)+tx(165,146,'CO₂ + 2 H₂O ⇌ HCO₃⁻ + H₃O⁺','middle','var(--soft)',10,400)+tx(165,166,'les cellules produisent CO₂ ; les poumons l’éliminent','middle','var(--soft)',9.5,400);
 return SVG('0 0 330 174','Le pH du sang est maintenu entre 7,35 et 7,45 grâce à des couples tampons, surtout dioxyde de carbone et ion hydrogénocarbonate. En dessous de 7,35, c’est l’acidose ; au-dessus de 7,45, l’alcalose ; en dehors de l’intervalle de 7 à 7,8, la vie n’est plus possible',g)})();
/* fin C5b */
/* lot C5c */
/* acides α-aminés */
const AAL=[['glycine','Gly','H',75,2.3,9.6],['alanine','Ala','CH₃',89,2.3,9.7],['valine','Val','CH(CH₃)₂',117,2.3,9.6],['leucine','Leu','CH₂−CH(CH₃)₂',131,2.4,9.6]];
const GRC={'NH₂':'#2433a8','COOH':'#c8203a','OH':'#d0506a','CH₃':'#6b7280','C₂H₅':'#4b5563','H':'#f4f4f4','R':'#2d8a4e'};
const aaMid=R=>R=='H'?'CH₂':`CH(${R})`;

ILL.aaGen=(()=>{let g=`<rect x="128" y="50" width="34" height="30" rx="8" fill="#2d8a4e" fill-opacity=".15" stroke="#2d8a4e"/>`+tx(145,71,'C','middle','var(--ink)',17)+tx(145,30,'R','middle','#2d8a4e',17)+ln_(145,36,145,52,'var(--ink)',1.6)+ln_(145,80,145,94,'var(--ink)',1.6)+tx(145,110,'H','middle','var(--ink)',17)
  +tx(86,71,'H₂N','middle','#2433a8',17)+ln_(104,65,128,65,'var(--ink)',1.6)+ln_(162,65,186,65,'var(--ink)',1.6)+tx(214,71,'COOH','middle','#c8203a',17)
  +tx(86,96,'groupe amino','middle','#2433a8',9.5,400)+tx(214,96,'groupe carboxyle','middle','#c8203a',9.5,400)+tx(170,42,'carbone α','start','#2d8a4e',9.5)+tx(274,60,'R : chaîne','middle','#2d8a4e',9.5,400)+tx(274,72,'latérale','middle','#2d8a4e',9.5,400);
 AAL.forEach(([n,s,R],i)=>{const x=42+i*82;g+=`<rect x="${x-38}" y="128" width="76" height="52" rx="7" fill="var(--paper)" stroke="var(--line)"/>`+tx(x,144,n,'middle','var(--ink)',10)+tx(x,158,s,'middle','var(--soft)',9.5,400)+tx(x,173,'R = '+R,'middle','#2d8a4e',R.length>6?8:9.5)});
 return SVG('0 0 330 186','Formule générale d’un acide alpha-aminé : un carbone, appelé carbone alpha, porte un atome d’hydrogène, une chaîne latérale R, un groupe amino NH2 et un groupe carboxyle COOH. Exemples : glycine, R = H ; alanine, R = CH3 ; valine, R = CH(CH3)2 ; leucine, R = CH2-CH(CH3)2',g)})();

W.chiral=el=>{const M=[['alanine','NH₂','COOH','CH₃','H'],['glycine','NH₂','COOH','H','H'],['acide lactique','OH','COOH','CH₃','H'],['butan-2-ol','OH','C₂H₅','CH₃','H'],['propan-2-ol','OH','CH₃','CH₃','H']];let k=0,mir=false,rot=0,busy=false;
 el.innerHTML=`<div class="wg col"><div class="wctl">${btns(...M.map((m,i)=>['m'+i,m[0]]))}${btns(['mi','Image dans un miroir'],['ro','Tourner l’image de 120°'])}</div>
 <svg class="wsvg wide" viewBox="0 0 330 210" role="img" aria-label="Une molécule à carbone central tétraédrique et son image dans un miroir. On fait tourner l’image autour de la liaison verticale pour essayer de la superposer à la molécule"></svg><p class="wnote"></p></div>`;
 const S=q(el,'svg'),A=[-60,60,180],nm=a=>((Math.round(a)%360)+540)%360-180,
 pos=(cx,cy,th)=>{const t=th*Math.PI/180,x=Math.sin(t)*.94,z=Math.cos(t)*.94;return[cx+x*58,cy+20+z*16,z]},
 mol=(cx,cy,m,sg,r)=>{const L=[[cx,cy-62,0,m[1]]];[2,3,4].forEach((j,i)=>{const[x,y,z]=pos(cx,cy,sg*(A[i]+30)+r);L.push([x,y,z,m[j]])});let b='',f='';
  L.sort((a,c)=>a[2]-c[2]).forEach(([x,y,z,e])=>{const R=(e=='H'?11:15)*(1+.18*z),c=GRC[e]||'#999',s=`<path d="M${cx} ${cy}L${x.toFixed(1)} ${y.toFixed(1)}" stroke="var(--ink)" stroke-width="${(3+z*1.2).toFixed(1)}"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${R.toFixed(1)}" fill="${c}" stroke="#222" stroke-width="1"/>`+tx(x,y+3.5,e,'middle',e=='H'?'#222':'#fff',e.length>3?8:9.5);z<0?b+=s:f+=s});
  return b+`<circle cx="${cx}" cy="${cy}" r="10" fill="#3b3b3b" stroke="#222"/>`+tx(cx,cy+3.5,'C','middle','#fff',9.5)+f},
 same=()=>{const m=M[k],o={},w={};A.forEach((a,i)=>{o[nm(a)]=m[i+2];w[nm(-a+rot)]=m[i+2]});return A.every(a=>o[nm(a)]==w[nm(a)])},
 dr=()=>{const m=M[k];let g=mol(85,96,m,1,0)+tx(85,200,'molécule','middle','var(--soft)',9.5,400)+ln_(165,12,165,190,'#7d8aa0',1.4,'5 4')+tx(165,9,'miroir','middle','#7d8aa0',9.5,400);
  g+=mir?mol(245,96,m,-1,rot)+tx(250,200,'image'+(Math.round(rot)%360?' (+'+Math.round(rot)%360+'°)':''),'middle','var(--soft)',9.5,400):tx(245,100,'?','middle','var(--line)',40);
  S.innerHTML=g;M.forEach((x,i)=>q(el,'.m'+i).setAttribute('aria-pressed',i==k));q(el,'.mi').setAttribute('aria-pressed',mir);q(el,'.ro').disabled=!mir;
  const d=new Set(m.slice(1)).size==4;let t=`Le carbone central porte ${m.slice(1).join(', ')} : `+(d?'<b>quatre groupes différents</b>, c’est un carbone asymétrique C*.':'deux groupes identiques, il n’est <b>pas asymétrique</b>.');
  const rr=Math.round(rot)%360;if(mir&&!busy)t+=same()?' L’image se superpose à la molécule : <b>molécule achirale</b>.':!d?' Pas encore superposée : fais-la tourner.':rr==0?' L’image ne se superpose pas à la molécule : fais-la tourner.':rr==120?' Toujours pas superposable : tourne encore.':' Aucune rotation n’y parvient : la molécule est <b>chirale</b>, elle et son image sont deux <b>énantiomères</b>.';
  q(el,'.wnote').innerHTML=t};
 M.forEach((x,i)=>q(el,'.m'+i).onclick=()=>{k=i;rot=0;mir=false;dr()});q(el,'.mi').onclick=()=>{mir=!mir;rot=0;dr()};
 q(el,'.ro').onclick=()=>{if(busy||!mir)return;busy=true;const r0=rot;joue(el,.7,p=>{rot=r0+120*p;dr()},()=>{rot=(r0+120)%360;busy=false;dr()})};dr()};

W.fischerW=el=>{const B=[['alanine','CH₃'],['valine','CH(CH₃)₂'],['leucine','CH₂−CH(CH₃)₂'],['sérine','CH₂OH']],REF=['COOH','H','R','NH₂'];let k=0,P=REF.slice(),busy=false,ang=0;
 el.innerHTML=`<div class="wg col"><div class="wctl">${btns(...B.map((b,i)=>['b'+i,b[0]]))}${btns(['fL','L'],['fD','D'],['r1','Rotation de 180° dans le plan'],['sw','Échanger H et NH₂'])}</div>
 <svg class="wsvg wide" viewBox="0 0 330 200" role="img" aria-label="Représentation en perspective et projection de Fischer d’un acide alpha-aminé : liaisons horizontales vers l’avant, liaisons verticales vers l’arrière. Le groupe carboxyle en haut, la chaîne R en bas : groupe NH2 à gauche pour la configuration L, à droite pour la configuration D"></svg><p class="wnote"></p></div>`;
 const S=q(el,'svg'),par=()=>{const p=P.map(e=>REF.indexOf(e));let n=0;for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)if(p[i]>p[j])n++;return n%2},
 lab=e=>e=='R'?B[k][1]:e,col=e=>e=='R'?'#2d8a4e':e=='H'?'var(--ink)':GRC[e]||'var(--ink)',
 dr=()=>{const c=lab,[T,Ri,Bo,Le]=P,cx=80,cy=96,fx=245,W=(x1,y1,x2,y2)=>{const dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy),nx=-dy/l*5,ny=dx/l*5;return`<path d="M${x1} ${y1}L${(x2+nx).toFixed(1)} ${(y2+ny).toFixed(1)}L${(x2-nx).toFixed(1)} ${(y2-ny).toFixed(1)}Z" fill="var(--ink)"/>`},
  H=(x1,y1,x2,y2)=>{let s='';for(let i=1;i<=6;i++){const u=i/7,x=x1+(x2-x1)*u,y=y1+(y2-y1)*u,w=1.5+u*4;s+=ln_(x-w,y,x+w,y,'var(--ink)',1.2)}return s},
  L2=(e,x,y,a)=>tx(x,y,c(e),a,col(e),e=='R'&&c(e).length>6?9:11);
  let g=`<g transform="rotate(${ang} ${cx} ${cy})">`+H(cx,cy-8,cx,cy-44)+H(cx,cy+8,cx,cy+44)+W(cx-8,cy,cx-44,cy)+W(cx+8,cy,cx+44,cy)+tx(cx,cy+4,'C','middle','var(--ink)',12)+`</g>`;
  if(!ang)g+=L2(T,cx,cy-50,'middle')+L2(Bo,cx,cy+60,'middle')+L2(Le,cx-48,cy+4,'end')+L2(Ri,cx+48,cy+4,'start');
  g+=tx(cx,190,'perspective','middle','var(--soft)',9.5,400)+fleche(150,cy,176,cy,'var(--soft)',1.3);
  g+=`<g transform="rotate(${ang} ${fx} ${cy})">`+ln_(fx,cy-40,fx,cy+40,'var(--ink)',1.8)+ln_(fx-40,cy,fx+40,cy,'var(--ink)',1.8)+`</g>`;
  if(!ang)g+=L2(T,fx,cy-46,'middle')+L2(Bo,fx,cy+56,'middle')+L2(Le,fx-44,cy+4,'end')+L2(Ri,fx+44,cy+4,'start');
  g+=tx(fx,190,'projection de Fischer','middle','var(--soft)',9.5,400);S.innerHTML=g;
  B.forEach((x,i)=>q(el,'.b'+i).setAttribute('aria-pressed',i==k));const p=par(),cn=T=='COOH'&&Bo=='R',nmC=(p?'D':'L')+'-'+B[k][0];
  q(el,'.fL').setAttribute('aria-pressed',cn&&!p);q(el,'.fD').setAttribute('aria-pressed',cn&&!!p);
  q(el,'.wnote').innerHTML=busy?'':cn?`COOH en haut, chaîne R en bas, NH₂ à ${Le=='NH₂'?'gauche':'droite'} : <b>${nmC}</b>.`:`Ici, COOH n’est pas en haut : pour lire D ou L, il faut remettre COOH en haut et R en bas. Cette représentation est celle de la <b>${nmC}</b>.`};
 B.forEach((x,i)=>q(el,'.b'+i).onclick=()=>{k=i;dr()});q(el,'.fL').onclick=()=>{P=REF.slice();dr()};q(el,'.fD').onclick=()=>{P=['COOH','NH₂','R','H'];dr()};
 q(el,'.sw').onclick=()=>{if(busy)return;P=P.map(e=>e=='H'?'NH₂':e=='NH₂'?'H':e);dr()};
 q(el,'.r1').onclick=()=>{if(busy)return;busy=true;joue(el,.8,p=>{ang=180*p;dr()},()=>{ang=0;busy=false;P=[P[2],P[3],P[0],P[1]];dr()})};dr()};

ILL.confo=(()=>{const NW=(cx,cy,off,lab)=>{let g=`<circle cx="${cx}" cy="${cy}" r="17" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.5"/>`;[0,120,240].forEach(a=>{const t=(a+off)*Math.PI/180;g+=ln_(cx+17*Math.sin(t),cy-17*Math.cos(t),cx+31*Math.sin(t),cy-31*Math.cos(t),'#7d8aa0',1.5)+tx(cx+39*Math.sin(t),cy-39*Math.cos(t)+3.5,'H','middle','#7d8aa0',9.5)});
  [0,120,240].forEach(a=>{const t=a*Math.PI/180;g+=ln_(cx,cy,cx+25*Math.sin(t),cy-25*Math.cos(t),'var(--ink)',1.8)+tx(cx+(off<30?27:32)*Math.sin(t)-(off<30?7:0)*Math.cos(t),cy-(off<30?27:32)*Math.cos(t)+3.5-(off<30?7:0)*Math.sin(t),'H','middle','var(--ink)',9.5)});return g+dot(cx,cy,'var(--ink)',2.5)+tx(cx,cy+56,lab,'middle','var(--soft)',9.5,400)};
 let g=tx(80,16,'deux conformations','middle','#2433a8',11)+NW(40,78,60,'décalée')+NW(120,78,20,'presque éclipsée')+`<path d="M58 146q22 12 44 0" fill="none" stroke="#2433a8" stroke-width="1.4"/><path d="M96 143l6 3-5 4" fill="none" stroke="#2433a8" stroke-width="1.4"/>`+tx(80,166,'rotation autour de C−C','middle','#2433a8',9.5,400)+tx(80,178,'sans rupture de liaison','middle','#2433a8',9.5,400);
 g+=ln_(163,10,163,182,'var(--line)',1);
 const F=(cx,l,r,nm)=>ln_(cx,58,cx,122,'var(--ink)',1.6)+ln_(cx-24,90,cx+24,90,'var(--ink)',1.6)+tx(cx,52,'COOH','middle','#c8203a',10)+tx(cx,136,'CH₃','middle','#2d8a4e',10)+tx(cx-28,94,l,'end',l=='H'?'var(--ink)':'#2433a8',10)+tx(cx+28,94,r,'start',r=='H'?'var(--ink)':'#2433a8',10)+tx(cx,154,nm,'middle','var(--soft)',9.5,400);
 g+=tx(257,16,'deux configurations','middle','#c8203a',11)+F(214,'NH₂','H','L-alanine')+F(300,'H','NH₂','D-alanine')+ln_(257,40,257,140,'#7d8aa0',1.2,'4 3')+tx(257,172,'il faut rompre des liaisons','middle','#c8203a',9.5,400);
 return SVG('0 0 350 186','À gauche, deux conformations de l’éthane en projection de Newman, décalée et presque éclipsée : on passe de l’une à l’autre par rotation autour de la liaison carbone-carbone, sans rompre de liaison. À droite, deux configurations, la L-alanine et la D-alanine, images l’une de l’autre dans un miroir : pour passer de l’une à l’autre, il faut rompre des liaisons',g)})();

ILL.polarim=(()=>{let g=`<circle cx="24" cy="70" r="12" fill="#f6d55c" stroke="var(--ink)"/>`;[-30,0,30].forEach(a=>{const t=a*Math.PI/180;g+=ln_(40,70+Math.sin(t)*6,52,70+Math.sin(t)*14,'#d4a017',1.2)});
 g+=`<ellipse cx="74" cy="70" rx="7" ry="26" fill="#e6eef6" stroke="var(--ink)"/>`+ln_(74,52,74,88,'#2433a8',2)+`<rect x="104" y="54" width="100" height="32" rx="6" fill="#dfeef7" stroke="var(--ink)"/>`+tx(154,74,'solution','middle','var(--soft)',9.5,400)+`<ellipse cx="236" cy="70" rx="7" ry="26" fill="#e6eef6" stroke="var(--ink)"/>`+ln_(236-9,70+18,236+9,70-18,'#c8203a',2);
 g+=`<path d="M270 62q10 8 0 16M268 70h-6" fill="none" stroke="var(--ink)" stroke-width="1.4"/><circle cx="292" cy="70" r="9" fill="var(--paper)" stroke="var(--ink)"/><circle cx="295" cy="70" r="3.5" fill="var(--ink)"/>`;
 g+=`<path d="M88 52v36M84 56l4-5 4 5M84 84l4 5 4-5" fill="none" stroke="#2433a8" stroke-width="1.2"/><path d="M212 87l14-34M210 81l1 7 6-3M222 58l4-5 1 7" fill="none" stroke="#c8203a" stroke-width="1.2"/>`+ln_(219,46,219,94,'#2433a8',.8,'3 3')+`<path d="M219 50a20 20 0 0 1 7 1.5" fill="none" stroke="#c8203a" stroke-width="1.2"/>`+tx(228,44,'α','start','#c8203a',11);
 [[24,'source'],[74,'polariseur'],[154,'tube de longueur ℓ'],[236,'analyseur'],[292,'œil']].forEach(([x,t])=>g+=tx(x,114,t,'middle','var(--ink)',9.5));
 g+=tx(165,140,'α > 0 : dextrogyre (+), vers la droite de l’observateur','middle','var(--soft)',9.5,400)+tx(165,154,'α < 0 : lévogyre (−) ; deux énantiomères : angles opposés','middle','var(--soft)',9.5,400)+tx(165,168,'mélange racémique : α = 0','middle','var(--soft)',9.5,400);
 return SVG('0 0 330 176','Polarimètre : la lumière issue de la source traverse un polariseur, qui la polarise dans un plan vertical, puis un tube contenant la solution, qui fait tourner ce plan d’un angle alpha, puis un analyseur que l’on tourne pour retrouver l’extinction. Alpha positif : dextrogyre ; alpha négatif : lévogyre. Deux énantiomères font tourner le plan d’angles opposés ; un mélange racémique est inactif',g)})();

W.amphW=el=>{const iP=nid('p');let k=1;
 el.innerHTML=`<div class="wg col"><div class="wctl">${btns(...AAL.slice(0,3).map((a,i)=>['a'+i,a[0]]))}<label for="${iP}">pH : <b class="vp"></b></label><input type="range" id="${iP}" min="0" max="14" step="0.1" value="6"></div>
 <svg class="wsvg wide" viewBox="0 0 330 236" role="img" aria-label="Pourcentages des trois formes d’un acide alpha-aminé en fonction du pH : cation en milieu très acide, amphion dans la zone intermédiaire, anion en milieu très basique"></svg><p class="wnote"></p></div>`;
 const Ps=q(el,'input'),S=q(el,'svg'),G=rep(0,14,0,100,{W:330,H:170,sx:2,sy:25,m:28,u:0,v:0}),
 fr=(p,a,b)=>{const h=10**-p,K1=10**-a,K2=10**-b,D=h*h+K1*h+K1*K2;return[h*h/D,K1*h/D,K1*K2/D].map(x=>100*x)},
 dr=()=>{const p=+Ps.value,[n,s,R,,a,b]=AAL[k],F=fr(p,a,b),m=aaMid(R),C=['#c8203a','#2d8a4e','#2433a8'],Nm=['cation','amphion','anion'],
  Fo=[`H₃N⁺−${m}−COOH`,`H₃N⁺−${m}−COO⁻`,`H₂N−${m}−COO⁻`],j=F.indexOf(Math.max(...F));
  let g=G.g+[2,4,6,8,10,12,14].map(x=>tx(G.X(x),G.Y(0)+13,x,'middle','var(--soft)',9,400)).join('')+[50,100].map(y=>tx(G.X(0)-4,G.Y(y)+3,y,'end','var(--soft)',9,400)).join('')+tx(G.X(14),G.Y(0)-5,'pH','end','var(--soft)',10,400)+tx(G.X(0)+4,G.Y(100)+10,'%','start','var(--soft)',10,400);
  [0,1,2].forEach(i=>g+=cb_(G,x=>fr(x,a,b)[i],C[i],2.4,400));g+=[a,b].map(v=>ln_(G.X(v),G.Y(0),G.X(v),G.Y(100),'var(--soft)',1,'3 3')+tx(G.X(v),G.Y(100)-4,'pKa = '+nfr(v,1),'middle','var(--soft)',9,400)).join('');
  g+=ln_(G.X(p),G.Y(0),G.X(p),G.Y(100),'var(--ink)',1.2)+[0,1,2].map(i=>dot(G.X(p),G.Y(F[i]),C[i],3.5)).join('');
  g+=`<rect x="20" y="182" width="290" height="44" rx="10" fill="${C[j]}" fill-opacity=".1" stroke="${C[j]}"/>`+tx(165,202,Fo[j],'middle',C[j],R.length>4?12:14)+tx(165,219,Nm[j]+' : '+nfr(F[j],1)+' %','middle','var(--soft)',10,400);
  S.innerHTML=g;[0,1,2].forEach(i=>q(el,'.a'+i).setAttribute('aria-pressed',i==k));q(el,'.vp').textContent=nfr(p,1);
  q(el,'.wnote').innerHTML=`${Nm.map((x,i)=>`<span style="color:${C[i]}">${x}</span> ${nfr(F[i],1)} %`).join(' ; ')}. `+(p<a?'Milieu très acide : le cation, acide conjugué de l’amphion, prédomine.':p>b?'Milieu très basique : l’anion, base conjuguée de l’amphion, prédomine.':'Entre les deux pKa, l’amphion prédomine.')};
 [0,1,2].forEach(i=>q(el,'.a'+i).onclick=()=>{k=i;dr()});Ps.addEventListener('input',dr);dr()};

ILL.peptide=(()=>{let g=tx(10,40,'H₂N−CH₂−C','start','var(--ink)',13)+`<rect x="92" y="26" width="30" height="20" rx="4" fill="none" stroke="#c8203a" stroke-dasharray="3 2"/>`+tx(96,40,'OH','start','#c8203a',13)+tx(130,40,'+','start','var(--ink)',13)+`<rect x="146" y="26" width="16" height="20" rx="4" fill="none" stroke="#c8203a" stroke-dasharray="3 2"/>`+tx(150,40,'H','start','#c8203a',13)+tx(162,40,'−NH−CH−COOH','start','var(--ink)',13)+ln_(84,44,84,58,'var(--ink)',1.2)+ln_(87,44,87,58,'var(--ink)',1.2)+tx(85,70,'O','middle','var(--ink)',13)+ln_(218,44,218,56,'var(--ink)',1.2)+tx(218,68,'CH₃','middle','var(--ink)',12)
  +tx(60,94,'glycine (Gly)','middle','var(--soft)',9.5,400)+tx(220,94,'alanine (Ala)','middle','var(--soft)',9.5,400)+fleche(165,104,165,122,'var(--ink)',1.4);
 g+=`<rect x="76" y="132" width="78" height="24" rx="6" fill="#2d8a4e" fill-opacity=".14" stroke="#2d8a4e"/>`+tx(10,149,'H₂N−CH₂−','start','var(--ink)',13)+tx(80,149,'C−NH','start','#2d8a4e',13)+tx(120,149,'−CH−COOH','start','var(--ink)',13)+ln_(84,154,84,166,'#2d8a4e',1.2)+ln_(87,154,87,166,'#2d8a4e',1.2)+tx(85,178,'O','middle','#2d8a4e',13)+ln_(143,154,143,164,'var(--ink)',1.2)+tx(143,176,'CH₃','middle','var(--ink)',12)+tx(214,149,'+  H₂O','start','#c8203a',13);
 g+=tx(116,196,'liaison peptidique −CO−NH−','middle','#2d8a4e',10)+tx(270,176,'Gly-Ala','middle','var(--ink)',11);
 return SVG('0 0 330 204','Formation de la liaison peptidique : le groupe carboxyle de la glycine réagit avec le groupe amino de l’alanine ; une molécule d’eau est éliminée et il se forme le dipeptide Gly-Ala, dont les deux parties sont reliées par le groupe amide -CO-NH-, appelé liaison peptidique',g)})();

W.peptW=el=>{let a=0,b=1;
 el.innerHTML=`<div class="wg col"><div class="wctl row2"><div><label>Premier acide aminé (NH₂ libre)</label>${btns(...AAL.map((x,i)=>['p'+i,x[1]]))}</div><div><label>Second acide aminé (COOH libre)</label>${btns(...AAL.map((x,i)=>['s'+i,x[1]]))}</div></div>
 <svg class="wsvg wide" viewBox="0 0 330 150" role="img" aria-label="Formule du dipeptide obtenu en reliant le groupe carboxyle du premier acide aminé au groupe amino du second par une liaison peptidique"></svg><p class="wnote"></p></div>`;
 const S=q(el,'svg'),
 dr=()=>{const A=AAL[a],B=AAL[b],y=96,br=(x,R)=>ln_(x,y-14,x,y-30,'var(--ink)',1.3)+tx(x,y-36,R,'middle','#2d8a4e',R.length>6?9.5:11);
  let g=`<rect x="114" y="${y-18}" width="72" height="50" rx="8" fill="#2d8a4e" fill-opacity=".12" stroke="#2d8a4e"/>`+tx(150,y+44,'liaison peptidique','middle','#2d8a4e',9.5);
  g+=tx(30,y+5,'H₂N','middle','#2433a8',13)+ln_(46,y,62,y,'var(--ink)',1.3)+tx(76,y+5,'CH','middle','var(--ink)',13)+br(76,A[2])+ln_(90,y,118,y,'var(--ink)',1.3)+tx(126,y+5,'C','middle','var(--ink)',13)+ln_(124,y+8,124,y+20,'var(--ink)',1.2)+ln_(128,y+8,128,y+20,'var(--ink)',1.2)+tx(126,y+31,'O','middle','var(--ink)',12)
   +ln_(134,y,164,y,'var(--ink)',1.3)+tx(172,y+5,'N','middle','var(--ink)',13)+ln_(172,y+8,172,y+20,'var(--ink)',1.2)+tx(172,y+31,'H','middle','var(--ink)',12)+ln_(180,y,206,y,'var(--ink)',1.3)+tx(220,y+5,'CH','middle','var(--ink)',13)+br(220,B[2])+ln_(234,y,250,y,'var(--ink)',1.3)+tx(278,y+5,'COOH','middle','#c8203a',13);
  g+=tx(76,22,A[1],'middle','var(--soft)',10)+tx(220,22,B[1],'middle','var(--soft)',10);
  S.innerHTML=g;AAL.forEach((x,i)=>{q(el,'.p'+i).setAttribute('aria-pressed',i==a);q(el,'.s'+i).setAttribute('aria-pressed',i==b)});const M=A[3]+B[3]-18,n=A[1]+'-'+B[1];
  q(el,'.wnote').innerHTML=`<b>${n}</b> : ${A[1]} + ${B[1]} → ${n} + H₂O ; M = ${A[3]} + ${B[3]} − 18 = <b>${M} g/mol</b>. `+(a==b?`Avec un seul acide aminé, un seul dipeptide est possible.`:`Un mélange de ${A[1]} et de ${B[1]} donne, sans précaution, quatre dipeptides : ${A[1]}-${A[1]}, ${B[1]}-${B[1]}, ${A[1]}-${B[1]} et ${B[1]}-${A[1]}.`)};
 AAL.forEach((x,i)=>{q(el,'.p'+i).onclick=()=>{a=i;dr()};q(el,'.s'+i).onclick=()=>{b=i;dr()}});dr()};

ILL.synthSel=(()=>{const Bx=(x,y,w,t,f,c)=>`<rect x="${x}" y="${y}" width="${w}" height="40" rx="8" fill="${c}" fill-opacity=".09" stroke="${c}"/>`+tx(x+w/2,y+15,t,'middle','var(--ink)',9.5)+tx(x+w/2,y+31,f,'middle',c,10);
 let g=tx(82,14,'glycine','middle','var(--ink)',10.5)+tx(248,14,'alanine','middle','var(--ink)',10.5);
 g+=Bx(6,22,152,'1. bloquer −NH₂ (amide)','Z−NH−CH₂−COOH','#7d5ba6')+fleche(82,62,82,74,'var(--ink)',1.2)+Bx(6,76,152,'2. activer −COOH (SOCl₂)','Z−NH−CH₂−COCl','#c8203a');
 g+=Bx(172,22,152,'3. bloquer −COOH (ester)','H₂N−CH(CH₃)−COOCH₃','#2433a8');
 g+=fleche(82,116,140,140,'var(--ink)',1.2)+fleche(248,62,190,140,'var(--ink)',1.2)+Bx(60,142,210,'4. couplage : −COCl + H₂N− → −CO−NH− + HCl','Z−Gly-Ala−OCH₃','#2d8a4e')+fleche(165,182,165,194,'var(--ink)',1.2)+tx(165,208,'5. déblocage (hydrolyse ménagée) : Gly-Ala seul','middle','var(--ink)',10);
 return SVG('0 0 330 216','Synthèse sélective du dipeptide Gly-Ala : on bloque le groupe amino de la glycine en le transformant en amide, on active son groupe carboxyle en le transformant en chlorure d’acyle, on bloque le groupe carboxyle de l’alanine en le transformant en ester ; le chlorure d’acyle réagit alors sur le seul groupe amino libre ; un déblocage final libère Gly-Ala',g)})();

ILL.proteine=(()=>{const C=['#2d8a4e','#2433a8','#c8203a','#d4a017','#7d5ba6'],N=['Gly','Ala','Val','Leu','Ser','Gly','Leu','Ala','Val','Gly','Ser','Ala'];let g='',P=[];
 N.forEach((n,i)=>{const x=22+i*26,y=50+(i%2?14:-6)+8*Math.sin(i*.9);P.push([x,y])});g+=`<path d="M${P.map(p=>p.map(v=>v.toFixed(1)).join(' ')).join('L')}" fill="none" stroke="var(--ink)" stroke-width="1.6"/>`;
 P.forEach(([x,y],i)=>g+=`<circle cx="${x}" cy="${y.toFixed(1)}" r="11" fill="${C['GAVLS'.indexOf(N[i][0])]}" fill-opacity=".85"/>`+tx(x,y+3,N[i],'middle','#fff',7.5));
 g+=fleche(70,98,58,74,'var(--soft)',1)+tx(72,106,'liaison peptidique −CO−NH−','start','var(--soft)',9,400)+tx(165,16,'polypeptide : enchaînement d’acides α-aminés','middle','var(--ink)',10.5);
 [['enzymes','catalyse des réactions'],['hémoglobine','transport du dioxygène'],['kératine, collagène','cheveux, peau, tendons'],['anticorps','défense'],['insuline (51 acides aminés)','hormone, glycémie']].forEach(([a,b],i)=>{const y=124+i*12;g+=tx(14,y,'• '+a,'start','var(--ink)',9.5)+tx(316,y,b,'end','var(--soft)',9.5,400)});
 return SVG('0 0 330 186','Une protéine est une longue chaîne d’acides alpha-aminés reliés par des liaisons peptidiques. Rôles de quelques protéines : enzymes, qui catalysent les réactions ; hémoglobine, qui transporte le dioxygène ; kératine et collagène, dans les cheveux, la peau et les tendons ; anticorps, pour la défense ; insuline, hormone de 51 acides aminés qui règle la glycémie',g)})();
/* fin C5c */
}
