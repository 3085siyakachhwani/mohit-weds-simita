/* street geometry: where each event opens */
const R3=n=>Math.round(n*10)/10;
function archD(cx,y0,hw,y1,rise=hw*.95,n=7){let d=`M${cx-hw} ${y1}V${R3(y0+rise)}`;for(let i=1;i<=n;i++){const a=Math.PI*(1-i/n),k=Math.pow(Math.sin(a),.8)||0,x=cx+Math.cos(a)*hw,y=y0+rise-k*rise,pa=Math.PI*(1-(i-1)/n),px=cx+Math.cos(pa)*hw,py=y0+rise-(Math.pow(Math.sin(pa),.8)||0)*rise,c=Math.hypot(x-px,y-py)*.56;d+=`A${R3(c)} ${R3(c)} 0 0 1 ${R3(x)} ${R3(y)}`}return d+`V${y1}Z`}
const OPS=[{x:1680,y0:470,y1:800,hw:90,type:'door',c:['#9a5a2e','#7a431e']},{x:2230,y0:400,y1:792,hw:150,type:'window'},{x:2780,y0:470,y1:800,hw:90,type:'door',c:['#2f7d78','#1d5b58']},{x:3320,y0:330,y1:530,hw:100,type:'round'},{x:3880,y0:420,y1:800,hw:114,type:'door',c:['#7c9a72','#587650']}];
const SW=4180;
const $=q=>document.querySelector(q),C=CONFIG,stage=$('#stage'),cv=$('#cv');let c=cv.getContext('2d',{alpha:false});
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,t)=>a+(b-a)*t,seg=(t,a,b)=>clamp((t-a)/(b-a)),io=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,out=t=>1-Math.pow(1-t,3);
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
let W=0,H=0,D=1;
/* the other links show the same invite with fewer events: their page says which to leave out */
const ONLY=window.INVITE||{};if(ONLY.dates)C.dates=ONLY.dates;C.events.forEach(e=>e.off=(ONLY.skip||[]).includes(e.title));
const FIRST=C.events.findIndex(e=>!e.off),LEAD=i=>i===FIRST?[0,1,1.8,2.4,3][i]:0; /* a longer walk down the street to the first event when earlier ones are left out */
/* ---------- text ---------- */
const box=(id,cls,parts)=>{const e=document.createElement('section');e.id=id;e.className='box '+cls;e.innerHTML=parts;e.querySelectorAll('.r').forEach((x,i)=>x.style.setProperty('--i',i));$('#texts').append(e);return e};
const L=(cls,t)=>`<p class="r ${cls}">${esc(t)}</p>`,RULE='<div class="r rule"></div>',TAG=L('tag',C.hashtag);
const mapBtn=C.mapUrl?`<a class="btn" target="_blank" rel="noopener" href="${esc(C.mapUrl)}">View map</a>`:'';
const T={
 temple:box('tTemple','',`<p class="r ek">ੴ</p>`+C.temple.map(x=>L('w',x)).join('')+L('l',C.templeLine)),
 intro:box('tIntro','',`<img class="r" src="images/logo.png" alt="SM">${TAG}${RULE}${L('script t',C.countdown.title)}<div class="r cd"></div>${L('d caps',C.dates)}`),
 ganesh:box('tGanesh','cloth',`<img id="gan" class="r" src="images/wc-gan.webp" alt="Shri Ganesh"><div class="gs">${C.godNames.map(x=>L('g',x)).join('')}</div>${RULE}<div class="r sh">${C.shloka.map(esc).join('<br>')}</div>${RULE}${L('mean',C.shlokaMeaning)}`),
 invite:box('tInvite','cloth',L('top caps',C.inviteTop)+L('big',C.groom)+`<p class="r par">${C.groomParents.map(esc).join('<br>')}</p>`+L('script with','weds')+L('big',C.bride)+`<p class="r par">${C.brideParents.map(esc).join('<br>')}</p>`+TAG),
 bless:box('tBless','page',`<div class="sec">${L('script bt',C.blessingsTitle)+C.blessings.flat().map(x=>L('nm',x)).join('')}</div>${RULE}<div class="sec">${L('big rs',C.rsvpTitle)+C.rsvp.map(x=>L('nm',x)).join('')+L('city',C.rsvpCity)}</div>${RULE}<div class="sec">${L('script bt',C.specialTitle)+C.special.map(x=>L('nm',x)).join('')}</div>`),
 end:box('tEnd','',L('aw caps',C.awaiting)+L('fm',C.families)+TAG+L('d caps',C.dates)+RULE+L('caps v','Venue')+L('big vn',C.venue)+`<div class="r btns">${mapBtn}<button class="btn" id="again">Watch again</button></div><div class="r credit"><span>${esc(C.credit.top)}</span><img src="${C.credit.logo}" alt="3085 designs"><span>${esc(C.credit.name)}</span><span class="ctc"><a href="tel:${esc(C.credit.phone.replace(/\s/g,''))}">${esc(C.credit.phone)}</a><a href="mailto:${esc(C.credit.email)}">${esc(C.credit.email)}</a></span></div>`)
};
const CH=['One','Two','Three','Four','Five','Six'];
C.events.forEach((e,i)=>e.off||e.slides.forEach((s,j)=>{const last=j===e.slides.length-1,n='ev'+i+'_'+j;T[n]=box(n,'ev'+(e.night?' night':'')+(last?' det':' say'),last?
 `<div class="ft">${L('join',`Please join us for the ${e.pre||''}`)}${L('script',e.title)}<div class="r card"><div class="date"><span>${e.day}</span><b>${e.dd}</b><span>${e.month}</span></div><div class="cols"><div><i>Time</i><strong>${e.time}</strong></div><div><i>Venue</i><strong>${esc(C.venue)}</strong></div></div>${e.theme?`<p class="th"><i>Theme</i><span>${esc(e.theme)}</span></p>`:''}${e.after?`<p class="th"><span>${esc(e.after)}</span></p>`:''}</div><div class="r btns"><button class="btn" data-cal="${i}">Add to calendar</button>${mapBtn}</div></div>`
 :`<div class="ft">${s.big?L('chap','Chapter '+CH[C.events.slice(0,i).filter(x=>!x.off).length])+L('script',e.title):''}${RULE}${s.line?L('ln',s.line):''}${s.say?L('note',s.say):''}</div>`)}));
$('#cover .tag').textContent=C.hashtag;
function tick(){const ms=new Date(C.countdown.to)-Date.now(),e=$('.cd');if(ms<=0){$('#tIntro .t').textContent=C.countdown.done;e.style.display='none';return}
 const s=ms/1000|0;e.innerHTML=[[s/86400|0,'Days'],[s/3600%24|0,'Hours'],[s/60%60|0,'Mins'],[s%60,'Secs']].map(([n,l])=>`<div><b>${String(n).padStart(2,'0')}</b><span>${l}</span></div>`).join('')}
tick();setInterval(tick,1000);
function calendar(i){const e=C.events[i],z=d=>d.toISOString().replace(/[-:]|\.\d+/g,''),a=new Date(e.start),b=new Date(+a+e.mins*6e4),q=s=>s.replace(/[,;]/g,'\\$&');
 const t=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//SM Wedding//EN','BEGIN:VEVENT','UID:sm-'+i+'-20270118@invite','DTSTAMP:'+z(new Date()),'DTSTART:'+z(a),'DTEND:'+z(b),'SUMMARY:'+q(`${e.title} · ${C.groom} weds ${C.bride}`),'LOCATION:'+q(C.venue),...(e.theme||e.after?['DESCRIPTION:'+q(e.theme?'Theme: '+e.theme:e.after)]:[]),'END:VEVENT','END:VCALENDAR'].join('\r\n');
 const l=document.createElement('a');l.href=URL.createObjectURL(new Blob([t],{type:'text/calendar'}));l.download=e.title+'.ics';l.click();setTimeout(()=>URL.revokeObjectURL(l.href),9e3)}
/* ---------- pictures ---------- */
const I={},P='images/wc-';
async function pic(src){const im=new Image();im.src=src;await im.decode();return im}
const FILES={haveli:'images/haveli.jpg'};
for(const k of ['street','road','temple'])FILES[k]=P+k+'.jpg';
for(const k of ['door0','door2','door4','rosette','cloth','rod','fringe','auto','car','crest','rec','dikhl','dikhr','u0','u1','u2','u3'])FILES[k]=P+k+'.webp';
C.events.forEach((e,i)=>{if(e.off){if(i===0)for(const k in FILES)if(/^u\d$/.test(k))delete FILES[k];if(i===1)delete FILES.rec;return}FILES['b'+i]=e.bg;FILES['p'+i+'_0']=e.slides[0].photo});
/* every picture is unpacked in the background and kept only as large as this screen needs, so nothing has to be unpacked or shrunk while a scene plays */
const tall=()=>innerWidth<600&&!(screen.width>=600)?H:Math.max(H,Math.min(screen.height||900,1100)); /* the tallest this window can become */
const need=(k,w,h)=>{const d=Math.min(devicePixelRatio||1,2),Hs=tall(),Ws=Math.max(W,Hs>H?Math.min(560,Hs*.62):0),u=Hs/1000*1.3,r=w/h;
 return d*(k==='temple'||k==='haveli'?Math.max(Ws,Hs*r)*1.05:/^b\d/.test(k)?Math.max(Ws*1.2,Hs*.8*r):/^p\d/.test(k)?Ws*1.1:({road:Ws*1.06,crest:Ws*.8,rec:Ws,auto:374*u,cloth:400*u,fringe:400*u,rod:580*u,car:Hs*.2})[k]||1e5)};
async function art(k,src){let im;try{const b=await(await fetch(src)).blob();im=await createImageBitmap(b)}catch(e){return pic(src)}
 const w=Math.round(need(k,im.width,im.height));if(w<im.width*.87)try{const s=await createImageBitmap(im,{resizeWidth:w,resizeHeight:Math.round(w*im.height/im.width),resizeQuality:'high'});if(s.width===w){im.close();im=s}else s.close()}catch(e){}
 return im}
/* the long street is cut into pieces: phones cannot hold one picture that wide, and only the pieces in view are drawn */
async function pieces(im){const n=Math.ceil(im.width/1500),out=[],q=Math.min(1,tall()*1.3*Math.min(devicePixelRatio||1,2)/im.height);
 for(let i=0;i<n;i++){const a=Math.round(i*im.width/n),b=Math.min(im.width,Math.round((i+1)*im.width/n)+4),v=document.createElement('canvas');v.width=Math.round((b-a)*q);v.height=Math.round(im.height*q);const g=v.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(im,a,0,b-a,im.height,0,0,v.width,v.height);
  const m=window.createImageBitmap?await createImageBitmap(v).catch(()=>v):v;out.push({im:m,x:a/im.width*SW,w:(b-a)/im.width*SW})}
 im.close&&im.close();return out}
/* the haveli at night, tinted once */
function night(im){const v=document.createElement('canvas');v.width=im.width;v.height=im.height;const g=v.getContext('2d');g.drawImage(im,0,0);g.globalCompositeOperation='multiply';g.fillStyle='#4a4378';g.fillRect(0,0,v.width,v.height);return window.createImageBitmap?createImageBitmap(v).catch(()=>v):v}
/* freshly loaded pictures are handed to the graphics chip one per frame, under the scene, before they are needed */
const warm=[];
const loadMore=async()=>{for(const[i,e]of C.events.entries())if(!e.off)for(let j=1;j<e.slides.length;j++)try{const k='p'+i+'_'+j;I[k]=await art(k,e.slides[j].photo);warm.push(I[k])}catch(e){}};
const load=()=>Promise.all(Object.entries(FILES).map(async([k,f])=>{let im=await art(k,f);if(k==='street'){I.street=await pieces(im);I.street.forEach(p=>warm.push(p.im));return}if(k==='haveli')im=await night(im);I[k]=im;warm.push(im)}));
/* ---------- drawing helpers ---------- */
const cam={x:380,y:500,s:1};let from={...cam};
const base=()=>H/1000,world=()=>{const hv=H/2/cam.s,y=clamp(cam.y,hv,1000-hv),x=clamp(cam.x,W/2/cam.s,SW-W/2/cam.s);return{x,y}};
function setWorld(){const w=world();c.setTransform(D*cam.s,0,0,D*cam.s,D*(W/2-w.x*cam.s),D*(H/2-w.y*cam.s))}
const screen=()=>c.setTransform(D,0,0,D,0,0);
const cover=(im,x,y,w,h,z=1)=>{const k=Math.max(w/im.width,h/im.height)*z,a=im.width*k,b=im.height*k;c.drawImage(im,x+(w-a)/2,y+(h-b)/2,a,b);return[x+(w-a)/2,y+(h-b)/2,k*im.width/600]};
/* ---------- event paintings and what moves in them ---------- */
/* which slide each event is on: now, the one it came from, and how far the change between them is (0 → 1) */
const SL=C.events.map(()=>({now:0,was:-1,q:1,age:0})),MOVE=1.9;
/* leaving the last event: its picture is kept once, with a long torn-soft lower edge like wet paint, and floats up out of view */
let lift=null;
function keepLift(i){const v=document.createElement('canvas');v.width=W*D;v.height=H*1.5*D;const main=c;c=v.getContext('2d');c.imageSmoothingQuality='high';c.scale(D,D);act=i;shown=1;c.fillStyle=`rgb(${COL[i]})`;c.fillRect(0,H-1,W,H*.5+1);painting(i,0,0,W,H,clock);
 c.globalCompositeOperation='destination-out';const g=c.createLinearGradient(0,H*1.02,0,H*1.5);[[0,0],[.3,.12],[.6,.5],[.85,.88],[1,1]].forEach(([p,a])=>g.addColorStop(p,`rgba(0,0,0,${a})`));c.fillStyle=g;c.fillRect(0,H*1.02,W,H*.5);
 for(let k=0;k<26;k++){const f=n=>{const s=Math.sin(k*n)*43758.5453;return s-Math.floor(s)},x=W*f(12.9),y=H*(1.2+.3*f(78.2)),R=W*(.12+.2*f(37.7)),b=c.createRadialGradient(x,y,0,x,y,R);b.addColorStop(0,'rgba(0,0,0,.5)');b.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=b;c.fillRect(x-R,y-R,R*2,R*2)}
 c=main;lift=v}
/* rose petals pour down with it */
function shower(q){if(q<=0||q>=1)return;const art=sprites.rose||=PETAL.rose.map(petalArt),u=Math.min(W/375,1.4);for(let i=0;i<46;i++){const r=n=>{const v=Math.sin((i+3)*n)*43758.5453;return v-Math.floor(v)},p=seg(q,r(24.6)*.38,r(24.6)*.38+.6);if(p<=0||p>=1)continue;const z=(11+26*r(37.7)**2)*u,a=r(93.9)*6.28;c.save();c.globalAlpha=Math.min(1,p*8,(1-p)*5)*.95;c.translate(W*(r(12.9)*1.1-.05+.07*Math.sin(p*5+a)),H*(-.08+1.2*(p*.6+p*p*.4)));c.rotate(a+(r(51.3)*5-2.5)*p);c.scale(1,.35+.65*Math.abs(Math.sin(p*5+a)));c.drawImage(art[i%art.length],-z/2,-z/2,z,z);c.restore()}}
let act=-1,shown=1; /* 0 = hidden, 1 = the picture is fully revealed */
const glow=(x,y,r,col,a)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${col},${a})`);g.addColorStop(1,`rgba(${col},0)`);c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)};
/* what hides each picture and how it moves away; k goes 0 → 1 */
const ease=k=>(1-Math.cos(k*Math.PI))/2,roll=k=>ease(seg(k,.12,.97));
const REVEAL=[
 /* carnival: spinning umbrellas roll aside; two stay at the top corners */
 (x,y,w,h,k,time)=>{[[.5,.5,.86,-1.1,.2,0],[.12,.30,.74,-1,-.1,1],[.9,.28,.74,1,-.1,2],[.1,.72,.8,-1,.25,3],[.92,.74,.8,1,.25,0],[.5,.95,.8,.3,1,1],[.52,.06,.78,.2,-1,3]].forEach(([px,py,d,dx,dy,n],i)=>{const e=io(seg(k,.05+i%3*.09,.72+i%3*.09)),D=Math.max(w,h*.52)*d;if(e>=1)return;c.save();c.translate(x+w*(px+dx*e*1.25),y+h*(py+dy*e*.9));c.rotate(time*.9*(i%2?-1:1)+e*4*(dx<0?-1:1));c.drawImage(I['u'+n],-D/2,-D/2,D,D);c.restore()});
  const p=out(seg(k,.55,1));for(const [s,n] of[[-1,2],[1,0]]){const D=w*.36;c.save();c.translate(x+w*(s<0?0:1)+s*D*(1-p)*.8,y+h*.045);c.rotate(s*time*.35);c.drawImage(I['u'+n],-D/2,-D/2,D,D);c.restore()}},
 /* sangeet: one spinning record with the SM logo turns into two that roll apart; the couple stands between them */
 (x,y,w,h,k,time)=>{if(k>=1)return;const e=roll(k),R=w*.49,cy=y+h*.435;
  for(const s of[1,-1]){const X=x+w*(.5+s*e*1.05),r=R;c.save();c.translate(X,cy);c.fillStyle='rgba(14,6,26,.35)';c.beginPath();c.arc(0,r*.04,r*1.02,0,7);c.fill();c.save();c.rotate(s*e*w*1.05/r-6.283*Math.pow(clamp((4.6-t+LEAD(1))/4.6),1.7))/* slows so the logo is upright just before the split */;c.drawImage(I.rec,-r,-r,r*2,r*2);c.restore();
   c.fillStyle='rgba(255,236,206,.13)';for(const a of[-.95,2.19]){c.beginPath();c.moveTo(0,0);c.arc(0,0,r*.95,a,a+.38);c.fill()}c.restore()}
  /* notes and gold sparks rise from where they part */
  for(let j=0;j<16;j++){const q=seg(k,.18+j*.022,.62+j*.022);if(q<=0||q>=1)continue;const sd=j%2?1:-1,X=x+w*(.5+sd*(.05+((j*37)%40)/100)*out(q)),Y=cy+h*(.16-.42*q-((j*53)%20)/200),z=w*(.022+((j*7)%5)*.004);c.globalAlpha=Math.sin(q*Math.PI);c.fillStyle=c.strokeStyle='#f3cf79';c.save();c.translate(X,Y);
   if(j%3){c.beginPath();for(let v=0;v<8;v++){const a=v*.7854,l=v%2?z*.16:z*.8;c.lineTo(Math.cos(a)*l,Math.sin(a)*l)}c.fill()}else{c.rotate(Math.sin(q*6+j)*.2);c.lineWidth=z*.16;c.beginPath();c.ellipse(0,0,z*.5,z*.36,-.4,0,7);c.fill();c.beginPath();c.moveTo(z*.45,-z*.1);c.lineTo(z*.45,-z*1.9);c.quadraticCurveTo(z*.6,-z*1.2,z*1.2,-z*1);c.stroke()}c.restore();c.globalAlpha=1}},
 /* dikh: one painted curtain of flowers, gold strings and tassels, in two halves (cut between the strings, so none is broken).
    the halves slide apart from the middle and the foot of the cloth trails a little behind the top */
 (x,y,w,h,k)=>{const L=I.dikhl,R=I.dikhr;if(k>=1||!L||!R)return;
  const mid=460,s=Math.max(h*1.01/R.height,w*.51/mid),go=q=>(w*.5+30*s)*ease(clamp(q)),tp=go(k*1.12),ft=go(k*1.12-.1),lean=(ft-tp)/h;
  for(const d of[-1,1]){c.save();c.translate(x+w/2+d*tp,y);c.transform(1,0,d*lean,1,0,0);
   if(tp>0){const z=w*.05,g=c.createLinearGradient(0,0,-d*z,0);g.addColorStop(0,'rgba(120,78,34,.15)');g.addColorStop(1,'rgba(92,58,24,0)');c.fillStyle=g;c.fillRect(d<0?0:-z,0,z,h)} /* soft shade the cloth throws */
   const im=d<0?L:R;c.drawImage(im,((d<0?0:448)-mid)*s,0,im.width*s,im.height*s);c.restore()}},
 /* baraat: fireworks open the night */
 (x,y,w,h,k)=>{const a=1-io(seg(k,.3,.85));if(a>0){c.fillStyle=`rgba(20,5,16,${a})`;c.fillRect(x,y,w,h)}c.globalCompositeOperation='lighter';[[.2,.25,0,'255,196,90'],[.82,.2,.2,'255,120,110'],[.86,.46,.42,'255,214,120']].forEach(([px,py,s,col],b)=>{const q=seg(k,s,s+.58),on=1-q**4;if(q<=0||q>=1)return;const R=w*.34*out(q),X=x+w*px,Y=y+h*py;glow(X,Y,w*.42,col,.4*(1-q));for(let i=0;i<44;i++){const an=i*.1428+b,l=R*(.55+.45*Math.abs(Math.sin(i*12.99+b))),dr=q*q*h*.05,p=f=>[X+Math.cos(an)*l*f,Y+Math.sin(an)*l*f+dr*f*f],A=p(.45),B=p(1),g=c.createLinearGradient(...A,...B);g.addColorStop(0,`rgba(${col},0)`);g.addColorStop(1,`rgba(${col},${on})`);c.strokeStyle=g;c.lineWidth=w*.0046;c.beginPath();c.moveTo(...A);c.lineTo(...B);c.stroke();c.fillStyle=`rgba(255,245,215,${on*(.75+.25*Math.sin(i*7+q*20))})`;c.beginPath();c.arc(B[0],B[1],w*.0048,0,7);c.fill()}});c.globalCompositeOperation='source-over'},
 /* hastmelap: nothing in the way, the doors simply open on it */
 ()=>{}
];
/* while the dikh curtain is still closed nothing in it moves, so it is drawn once and reused */
let still;
function painting(i,x,y,w,h,time){if(C.events[i].off){cover(I.haveli,x,y,w,h,1.02);return}if(i===2&&act===2&&shown===0&&I.dikhl&&I.dikhr){const key=W+'x'+H+'x'+D;if(!still||still.key!==key){const main=c,cv=document.createElement('canvas');cv.width=W*D;cv.height=H*D;c=cv.getContext('2d');c.imageSmoothingQuality='high';c.scale(D,D);paintEvent(i,0,0,W,H,time);c=main;still={key,cv};createImageBitmap(cv).then(b=>{if(still.key===key)still.cv=b})}c.drawImage(still.cv,x,y,w,h);return}paintEvent(i,x,y,w,h,time)}
const COL=['255,246,230','30,25,32','255,246,230','32,8,24','74,28,48'];
/* one couple in front of the background: dx = moved sideways (share of the width), a = how visible, z = size */
function couple(i,j,x,y,w,h,dx,a,z){const im=I['p'+i+'_'+j],s=C.events[i].slides[j];if(!im||a<=0)return;const cw=s.w*Math.min(w,h*.57)*z,ch=cw*im.height/im.width,wide=Math.max(0,(w-Math.min(w,h*.57))/2);
 const X=s.side==='right'?x+w-cw+w*.012+(cw<w*.9?-0:0):s.side==='left'?x-w*.012:x+(w-cw)/2;c.globalAlpha=a;c.drawImage(im,X+dx*w,y+s.top*h-(z-1)*ch*.4,cw+(s.side&&wide?wide*.02:0),ch);c.globalAlpha=1}
function paintEvent(i,x,y,w,h,time){const e=C.events[i],col=COL[i],k1=i===act?shown:1,s=SL[i],n=e.slides.length,q=s.q,mv=io(q);c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.fillStyle=`rgb(${col})`;c.fillRect(x,y,w,h);
 const part=i===1&&k1<1;if(part){cover(I.haveli,x,y,w,h,1.02);const o=roll(k1)*1.05;c.save();c.beginPath();c.rect(x+w*(.5-o),y,w*2*o,h);c.clip();c.fillStyle=`rgb(${col})`;c.fillRect(x,y,w,h)}
 /* the same background for every slide; the view glides a little further along it each time */
 {const im=I['b'+i],k=Math.max(w*1.2/im.width,.8*h/im.height),a=im.width*k,b=im.height*k,at=j=>.5+(j-(n-1)/2)*.8/Math.max(1,n-1),p=s.was<0?at(s.now):lerp(at(s.was),at(s.now),mv);c.drawImage(im,x-(a-w)*p,y,a,b)}
 const zoom=1+.05*(1-out(seg(k1,.2,1))),dir=s.was>s.now?-1:1;
 if(s.was>=0&&q<1){const o=seg(q,0,.56),g=seg(q,.36,1);couple(i,s.was,x,y,w,h,-dir*.62*o*o,1-ease(seg(o,.35,1)),1-.05*o);couple(i,s.now,x,y,w,h,dir*.6*(1-out(g)),ease(seg(g,0,.5)),1.05-.05*out(g))}
 else couple(i,s.now,x,y,w,h,0,1,zoom);
 /* the lower part melts into the page colour behind the words; higher on the details slide */
 {const lv=j=>e.slides[j].fade||(j===n-1?[.4,.515]:e.slides[j].big?[.5,.635]:[.56,.7]),B=lv(s.now),A=s.was<0?B:lv(s.was),u=lerp(A[0],B[0],mv),v=lerp(A[1],B[1],mv),g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,`rgba(${col},${e.night?.35:.3})`);g.addColorStop(.09,`rgba(${col},0)`);g.addColorStop(u,`rgba(${col},0)`);g.addColorStop((u+v)/2,`rgba(${col},.66)`);g.addColorStop(v,`rgba(${col},.95)`);g.addColorStop(Math.min(.99,v+.06),`rgb(${col})`);c.fillStyle=g;c.fillRect(x,y,w,h)}
 if(part)c.restore();
 if(s.was>=0&&q<1)sweep(e.fx,q,dir,x,y,w,h);
 REVEAL[i](x,y,w,h,k1,time);c.restore()}
/* between two slides a warm light and a flurry of petals blow across with the couple that leaves */
const GUST=Array.from({length:30},(_,i)=>{const r=n=>{const v=Math.sin(i*n)*43758.5453;return v-Math.floor(v)};return{d:r(12.9)*.34,y:r(78.2)*.74-.02,s:.55+r(37.7)**2*1.9,a:r(93.9)*6.28,r:r(51.3)*5-2.5,l:r(24.6)}});
function sweep(kind,q,dir,x,y,w,h){const art=sprites['g'+kind]||=(PETAL[kind]||RIB[kind]).map(petalArt),u=w/375;
 {const p=seg(q,.05,.85),X=x+w*(dir>0?1.35-1.7*p:-.35+1.7*p),r=w*.6,a=.34*Math.sin(p*Math.PI),g=c.createRadialGradient(X,y+h*.32,0,X,y+h*.32,r);g.addColorStop(0,`rgba(255,226,170,${a})`);g.addColorStop(1,'rgba(255,226,170,0)');c.fillStyle=g;c.fillRect(x,y,w,h*.75)}
 GUST.forEach((b,i)=>{const p=seg(q,b.d,b.d+.62);if(p<=0||p>=1)return;const f=ease(p)*.55+p*.45,X=x+w*(dir>0?1.12-1.26*f:-.12+1.26*f),Y=y+h*(b.y+.07*Math.sin(p*4.4+b.a)-.03*p),z=17*b.s*u;c.save();c.globalAlpha=Math.min(1,p*7,(1-p)*7)*.95;c.translate(X,Y);c.rotate(b.a+b.r*p*1.6);c.scale(1,.35+.65*Math.abs(Math.sin(p*5+b.a)));c.drawImage(art[i%art.length],-z/2,-z/2,z,z);c.restore()})}
/* ---------- the street ---------- */
const paths=OPS.map(p=>{if(p.type==='door')return new Path2D(archD(p.x,p.y0,p.hw,p.y1));const q=new Path2D();p.type==='round'?q.arc(p.x,(p.y0+p.y1)/2,p.hw,0,7):q.rect(p.x-p.hw,p.y0-40,p.hw*2,p.y1-p.y0+40);return q});
const inner=p=>p.type==='round'?{x:p.x,y:(p.y0+p.y1)/2,w:p.hw*1.38,h:p.hw*1.38}:p.type==='door'?{x:p.x,y:(p.y0+p.hw+p.y1)/2,w:p.hw*1.9,h:p.y1-p.y0-p.hw}:{x:p.x,y:(p.y0+p.y1)/2,w:p.hw*2,h:p.y1-p.y0};
const near=i=>({x:OPS[i].x,y:OPS[i].type==='round'?440:640,s:Math.max(base()*1.3,W/620)}),zoomed=i=>{const r=inner(OPS[i]);return{x:r.x,y:r.y,s:Math.max(W/r.w,H/r.h)}};
const clothCam=()=>({x:1060,y:500,s:base()}),introCam=()=>({x:380,y:500,s:base()});
function street(time){setWorld();{const v=world().x,m=W/2/cam.s+4;for(const p of I.street)if(p.x<v+m&&p.x+p.w>v-m)c.drawImage(p.im,p.x,0,p.w,1000)}
 for(let i=0;i<6;i++){const x=(i*760+time*26)%SW,y=48+(i%3)*20+Math.sin(time*2+i)*3;c.strokeStyle='#5b4a4a';c.lineWidth=2;const f=Math.sin(time*7+i)*5;c.beginPath();c.moveTo(x-10,y-f);c.quadraticCurveTo(x-4,y-4,x,y);c.quadraticCurveTo(x+4,y-4,x+10,y-f);c.stroke()}
 const wd=world();OPS.forEach((p,i)=>{if(Math.abs(p.x-wd.x)<W/2/cam.s+260)opening(i,open[i],time)})}
const open=[0,0,0,0,0];
function opening(i,o,time){const p=OPS[i],y=p.y0,h=p.y1-p.y0,cy=(p.y0+p.y1)/2;c.save();c.clip(paths[i]);
 if(o>0||p.type==='window'){const r=inner(p),wd=world(),a=Math.max(p.hw*2/W,(h+40)/H),k=out(seg(cam.s,near(i).s,zoomed(i).s)),w=lerp(W*a,W/cam.s,k),hh=lerp(H*a,H/cam.s,k);painting(i,lerp(p.x,wd.x,k)-w/2,lerp(cy-(p.type==='window'?20:0),wd.y,k)-hh/2,w,hh,time)}
 if(p.type==='door'){const sx=Math.cos(o*1.48),im=I['door'+i];for(const f of[-1,1]){c.save();c.translate(p.x+f*p.hw,y);c.scale(-f*sx,1);c.drawImage(im,0,0,p.hw,h);c.fillStyle=`rgba(30,8,4,${o*.5})`;c.fillRect(0,0,p.hw,h);c.restore()}}
 else if(p.type==='round'&&o<1){c.translate(p.x,cy);c.rotate(o*2.4);c.scale(1+o*.9,1+o*.9);c.globalAlpha=1-seg(o,.35,1);c.drawImage(I.rosette,-p.hw-2,-p.hw-2,p.hw*2+4,p.hw*2+4)}
 c.restore()}
let autoX=-320;
function auto(time,moving){const y=674+Math.sin(time*(moving?17:3))*(moving?1.6:.5);c.drawImage(I.auto,autoX,y,374,252)}
function cloth(p,time){const x=860,y=238,h=640*p,sw=Math.sin(time*.9)*.004;c.save();c.translate(1060,y);c.transform(1,0,sw,1,0,0);c.translate(-1060,-y);c.fillStyle='rgba(60,20,10,.22)';c.fillRect(x+9,y+8,400,h);if(h>1)c.drawImage(I.cloth,0,0,I.cloth.width,I.cloth.height*p,x,y,400,h);c.drawImage(I.fringe,x,y+h-6,400,44);c.restore();c.drawImage(I.rod,770,110,580,240)}
/* ---------- each page has flower petals OR party ribbons, falling mostly at the sides ---------- */
const PETAL={marigold:[['#ffd27a','#ee8a1a','#b9510c'],['#ffe49a','#f5b02a','#c9761a'],['#f58b8f','#c9243f','#7d0f25']],rose:[['#f9a9b6','#d8395a','#8a1230'],['#ffdfe3','#f29fb0','#c95f79'],['#e86a7f','#b3183a','#650a20']],ivory:[['#ffffff','#fbeee0','#dfc4a6'],['#fff3f0','#f9d3cc','#dc9f98'],['#fffdf4','#f7e6c4','#d6b67e']]};
const RIB={pastel:[['#fff0f4','#f4a9bd','#c9738b'],['#f0fffb','#9fd8ca','#5fa494'],['#f8f2ff','#c3abe8','#8a70b8'],['#fffbe6','#f6d68c','#c79d46']],gold:[['#fff6d2','#ecc258','#8f6114'],['#fff1c2','#dba63a','#7a500e'],['#fffdf0','#f4dc98','#a98238']]};
const sprites={};
function petalArt([a,b,d]){const s=document.createElement('canvas');s.width=s.height=96;const g=s.getContext('2d');g.translate(48,50);
 const shape=()=>{g.beginPath();g.moveTo(0,40);g.bezierCurveTo(-20,30,-40,4,-32,-20);g.bezierCurveTo(-26,-38,-10,-40,-1,-33);g.bezierCurveTo(12,-42,30,-34,33,-16);g.bezierCurveTo(38,8,18,32,0,40);g.closePath()};
 const r=g.createRadialGradient(4,38,4,0,0,56);r.addColorStop(0,d);r.addColorStop(.45,b);r.addColorStop(1,a);g.fillStyle=r;shape();g.fill();g.save();shape();g.clip();
 g.lineWidth=1.3;for(let i=-4;i<5;i++){g.strokeStyle=i%2?'rgba(255,255,255,.22)':'rgba(90,10,20,.10)';g.beginPath();g.moveTo(0,40);g.quadraticCurveTo(i*9,4,i*8,-40);g.stroke()}
 const l=g.createLinearGradient(-34,-20,30,20);l.addColorStop(0,'rgba(255,255,255,.55)');l.addColorStop(.4,'rgba(255,255,255,0)');l.addColorStop(1,'rgba(80,0,20,.22)');g.fillStyle=l;g.fillRect(-48,-50,96,96);g.restore();return s}
const bits=Array.from({length:15},(_,i)=>{const e=Math.random(),near=i%5===0;return{x:i%4?(i%2?e*.24:1-e*.24):.24+e*.52,y:(i+Math.random())/15,v:.05+Math.random()*.035+(near?.03:0),p:Math.random()*6.28,w:.7+Math.random()*.9,s:near?1.35:.7+Math.random()*.35,k:i}});
/* a curled streamer: the strip winds round, so its lit front and shaded back both show */
function ribbon(b,[hi,md,lo],time){const n=34,turns=1.3+b.k%3*.45,len=30+b.k%4*8,r=5.2,wd=5.4,q=time*b.w*2+b.p,pt=u=>{const a=u*turns*6.283+q;return[Math.sin(a)*r*(.75+.25*Math.sin(u*3.1)),(u-.5)*len,Math.cos(a)]};
 for(const front of[0,1])for(let i=0;i<n;i++){const A=pt(i/n),B=pt((i+1.12)/n);if((A[2]>0)!==!!front)continue;c.fillStyle=front?(A[2]>.86?hi:md):lo;c.beginPath();c.moveTo(A[0],A[1]);c.lineTo(B[0],B[1]);c.lineTo(B[0],B[1]+wd);c.lineTo(A[0],A[1]+wd);c.fill()}}
/* faces=true keeps the middle of the photo clear */
function fall(kind,dt,time,faces){screen();const rib=RIB[kind],set=rib||PETAL[kind],art=rib?0:sprites[kind]||=set.map(petalArt),u=Math.min(W/375,1.3);
 for(const b of bits){b.y+=b.v*dt;if(b.y>1.06){b.y=-.06;b.p=Math.random()*6.28}if(rib&&b.k%5===3)continue;
  const bx=b.x+Math.sin(time*.7*b.w+b.p)*.035,hide=faces?clamp(Math.min(seg(bx,.12,.24),1-seg(bx,.78,.9),seg(b.y,.17,.24),1-seg(b.y,.5,.58))):0;if(hide>=1)continue;
  c.save();c.globalAlpha=1-hide;c.translate(bx*W,b.y*H);c.rotate(rib?Math.sin(time*.6*b.w+b.p)*.75:time*.5*b.w+b.p);c.scale(b.s*u,b.s*u);
  if(rib)ribbon(b,set[b.k%set.length],time);else{const f=Math.sin(time*1.1*b.w+b.p);c.scale(1,.3+.7*Math.abs(f));c.rotate(b.p);c.globalAlpha=.95*(1-hide);c.drawImage(art[b.k%art.length],-9,-9,18,18)}c.restore()}}
/* ---------- scenes: at = when the words appear, dur = seconds before moving on ---------- */
const go=(a,b,t)=>{cam.s=Math.exp(lerp(Math.log(a.s),Math.log(b.s),t))};
function travel(b,t,d=2.6){const far=Math.abs(from.x-b.x)>30,z=io(seg(t,0,far?d*.55:d));go(from,b,z);cam.y=lerp(from.y,b.y,z);cam.x=lerp(from.x,b.x,io(seg(t,far?d*.2:0,d)))}
const closeAll=(t,not=-1)=>open.forEach((o,i)=>{if(i!==not)open[i]=Math.min(o,1-io(seg(t,.4,1.7)))});
const S=[
 {n:'temple',at:1.1,dur:8,draw(t,time){screen();const p=out(seg(t,0,4)),z=lerp(1.05,1,p);const im=I.temple,k=Math.max(W/im.width,H/im.height)*z,w=im.width*k,h=im.height*k;/* the tip of the dome is 47% down the picture: keep it below the words */
   const tip=TIP;c.drawImage(im,(W-w)/2,clamp(tip-h*.47,H-h,0),w,h);
   c.save();c.globalCompositeOperation='lighter';for(let i=0;i<9;i++){const a=.35+i*.3+Math.sin(time*.2+i)*.03,l=H*.95;c.fillStyle=`rgba(255,240,190,${.05+.03*Math.sin(time*.7+i)})`;c.beginPath();c.moveTo(W/2,-20);c.lineTo(W/2+Math.cos(a)*l,Math.sin(a)*l);c.lineTo(W/2+Math.cos(a+.11)*l,Math.sin(a+.11)*l);c.fill()}c.restore();
   const v=seg(t,.4,1.2)*.62,g=c.createLinearGradient(0,0,0,H*.5);g.addColorStop(0,`rgba(255,246,220,${v*.7})`);g.addColorStop(.7,`rgba(255,246,220,${v})`);g.addColorStop(1,'rgba(255,246,220,0)');c.fillStyle=g;c.fillRect(0,0,W,H*.5);fall('marigold',DT,time)}},
 {n:'intro',at:2.8,dur:13,draw(t,time){const b=introCam();cam.s=b.s;cam.y=500;cam.x=lerp(620,380,out(seg(t,0,3)));closeAll(9);autoX=lerp(-330,193,out(seg(t,.7,3.8)));street(time);auto(time,t<3.6);fall('marigold',DT,time);white(1-seg(t,0,1.1))}},
 {n:'ganesh',at:3.7,dur:12,draw(t,time){travel(clothCam(),t,2.4);closeAll(t);autoX=lerp(193,1700,seg(t,0,3)**1.6);street(time);cloth(io(seg(t,1.9,3.6)),time);if(t<3)auto(time,true);fall('marigold',DT,time)}},
 {n:'invite',at:2.2,dur:15,draw(t,time){travel(clothCam(),t,1.6);closeAll(t);street(time);cloth(t<.9?1-io(seg(t,0,.85)):io(seg(t,.95,2.2)),time);fall('rose',DT,time)}},
 ...C.events.flatMap((e,i)=>e.off?[]:e.slides.map((s,j)=>j?{n:'ev'+i+'_'+j,at:1.3,dur:j===e.slides.length-1?10:7,ev:i,sl:j,draw(t,time){SL[i].q=SL[i].was<0?1:seg(t,0,MOVE);if(SL[i].q>=1)SL[i].was=-1;act=i;shown=1;Object.assign(cam,zoomed(i));open.fill(0);open[i]=1;screen();painting(i,0,0,W,H,time);fall(e.fx,DT,time,true)}}
 :{n:'ev'+i+'_0',at:6.7+LEAD(i),dur:13.5+LEAD(i),ev:i,sl:0,draw(t,time){const t0=t;t-=LEAD(i);
   if(SL[i].was>=0){/* coming back from a later slide of the same event */SL[i].q=1;SL[i].was=-1}
   const a=near(i),b=zoomed(i);shown=1;closeAll(t,i);open[i]=io(seg(t,2.3,3.7));act=i;const rv=i===4?1:i===1?seg(t,4.5,7.4):i===2?seg(t,5,8.2):seg(t,4.7,7.3);if(t>=.8)shown=rv;
   if(t<3.1)travel(a,t0,2.5+LEAD(i));else{const z=io(seg(t,3.1,5));go(a,b,z);cam.x=lerp(a.x,b.x,z);const m=(1/a.s-1/cam.s)/(1/a.s-1/b.s);cam.y=lerp(a.y,b.y,clamp(m))}
   if(t<5){if(!(i===2&&t>4.4&&open[i]>=1&&W/cam.s<=inner(OPS[i]).w))street(time);if(i===FIRST&&t<2)cloth(1,time);const f=seg(t,4.4,4.95);if(f>0){screen();c.globalAlpha=f;painting(i,0,0,W,H,time);c.globalAlpha=1}}else{screen();painting(i,0,0,W,H,time)}
   if(t<.8&&prevEv>=0&&prevEv!==i){screen();shown=1;c.globalAlpha=1-t/.8;painting(prevEv,0,0,W,H,time);c.globalAlpha=1}
   fall(e.fx,DT,time,true)}})),
{n:'bless',at:2.5,dur:18,draw(t,time){screen();const im=I.road,w=W*1.06,go=lift&&!calm?io(seg(t,.1,2.7)):1;
   /* the view sinks from the last event down to the petal path: the page follows from below */
   c.save();c.translate(0,H*.55*(1-go));for(let y=(t*10)%w-w-H*.6;y<H;y+=w)if(y>-w-H*.6)c.drawImage(im,(W-w)/2,y,w,w+1);c.restore();
   const g=c.createLinearGradient(0,0,0,H);[[0,.5],[.14,.93],[.86,.93],[1,.35]].forEach(([p,a])=>g.addColorStop(p,`rgba(255,247,230,${a})`));c.fillStyle=g;c.fillRect(0,0,W,H);
   const cw=Math.min(W*.8,H*.37),ch=cw*I.crest.height/I.crest.width,q=lift?out(seg(t,1.5,3)):1;c.globalAlpha=q;c.drawImage(I.crest,(W-cw)/2,H*(.05+.05*(1-q)),cw,ch);c.globalAlpha=1;
   if(go<1&&lift){c.drawImage(lift,0,-go*H*1.5,W,H*1.5);const a=.5*Math.sin(go*Math.PI),y=H*(1.25-1.5*go),b=c.createRadialGradient(W/2,y,0,W/2,y,H*.5);b.addColorStop(0,`rgba(255,232,188,${a})`);b.addColorStop(1,'rgba(255,232,188,0)');c.fillStyle=b;c.fillRect(0,0,W,H)}
   if(lift)shower(seg(t,.1,3.6));fall('rose',DT,time)}},
 {n:'end',at:4.2,dur:0,draw(t,time){screen();const p=out(seg(t,.5,4.6)),im=I.road,w=W*1.06,h=w,sc=(p*H*1.5+Math.max(0,t-4)*16)%h;for(let y=sc-h;y<H;y+=h)c.drawImage(im,(W-w)/2,y,w,h+1);
   const ch=H*.325,cw=ch*.6,y=lerp(H*1.05,H*.045,p)+Math.sin(time*2)*1.5;
   c.save();c.translate(W/2+Math.sin(p*7)*6*(1-p),y);c.drawImage(I.car,-cw/2,0,cw,ch);c.restore();
   const v=seg(t,3.4,4.4),g=c.createLinearGradient(0,H*.345,0,H*.44);g.addColorStop(0,'rgba(255,247,230,0)');g.addColorStop(1,`rgba(255,247,230,${v*.95})`);c.fillStyle=g;c.fillRect(0,H*.345,W,H);fall('rose',DT,time);
   if(t<.9&&prevEv>=0){shown=1;c.globalAlpha=1-t/.9;painting(prevEv,0,0,W,H,time);c.globalAlpha=1}}}
];
const white=a=>{if(a>0){screen();c.fillStyle=`rgba(255,248,230,${a})`;c.fillRect(0,0,W,H)}};
/* ---------- player ---------- */
let idx=0,t=0,DT=0,last=0,clock=0,paused=false,started=false,prevEv=-1;
$('#bars').innerHTML=S.map(()=>'<span><i></i></span>').join('');const BAR=[...document.querySelectorAll('#bars i')];
function to(i,settled){if(i<0||i>=S.length)return;from={...cam};prevEv=S[idx].ev??-1;/* remember which slide of the event we leave and which one comes */
 {const N=S[i],same=N.ev!=null&&N.ev===prevEv;if(prevEv>=0){SL[prevEv].was=-1;SL[prevEv].q=1}if(N.ev!=null){const s=SL[N.ev],old=s.now;s.now=N.sl;s.was=same&&!settled&&!calm&&old!==N.sl&&N.sl>0?old:-1;s.q=s.was<0?1:0}}
 idx=i;t=0;
 if(settled||calm){t=S[i].at;if(S[i].ev==null)Object.assign(cam,i===1?introCam():clothCam());prevEv=-1}
 Object.values(T).forEach(b=>b.classList.remove('on'));$('#prev').disabled=i===0;$('#next').disabled=i===S.length-1;lift=null;if(S[i].n==='bless'&&prevEv>=0&&!settled&&!calm)keepLift(prevEv)}
const next=()=>to(idx+1),prev=()=>to(idx-1,true);
function setPause(p){paused=p;$('#ply').innerHTML=p?'<svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z" fill="currentColor"/></svg>':'<svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg>'}
/* if this screen cannot keep up, the picture is drawn a little less finely instead of stuttering */
let slow=0,seen=0;
function pace(ms){if(ms>250||document.hidden){slow=seen=0;return}seen++;if(ms>24)slow++;if(seen>=90){if(slow>36&&D>1.25){maxD=Math.max(1.25,D-(D>1.5?.5:.25));D=Math.min(D,maxD);cv.width=W*D;cv.height=H*D;c.imageSmoothingQuality='medium'}slow=seen=0}}
function frame(now){const ms=now-last;DT=Math.min(.05,ms/1000||0);last=now;if(started&&!warm.length)pace(ms);
 if(warm.length){const m=warm.shift();screen();c.drawImage(m,0,0,W,H)}
 if(started){clock+=DT;const s=S[idx];
  if(!paused||t<s.at+.01)t+=DT; /* pausing stops the slideshow, never half-way through a move */
  s.draw(t,clock);T[s.n].classList.toggle('on',t>=s.at);BAR.forEach((b,i)=>{const v=i<idx?1:i>idx?0:s.dur?clamp(t/s.dur):1;if(b.v!==v)b.style.transform=`scaleX(${b.v=v})`});if(s.dur&&t>=s.dur&&!paused)next()}
 requestAnimationFrame(frame)}
/* ---------- layout ---------- */
function fit(b,em,h){b.style.fontSize=em+'px';const f=b.firstElementChild,l=b.lastElementChild;for(let k=0;k<34&&(l.offsetTop+l.offsetHeight-f.offsetTop>h||[...b.children].some(x=>x.scrollWidth>b.clientWidth+1));k++){em*=.965;b.style.fontSize=em+'px'}}
let TIP=0,maxD=2;
function layout(){W=stage.clientWidth;H=stage.clientHeight;D=Math.min(devicePixelRatio||1,maxD);cv.width=W*D;cv.height=H*D;c.imageSmoothingQuality='medium';
 const em=Math.min(W/24.5,H/50),k=base();$('#cover').style.fontSize=em+'px';
 const put=(b,x,y,w,h)=>Object.assign(b.style,{left:W/2+(x)*k+'px',top:y*k+'px',width:w*k+'px',height:h*k+'px'});
 put(T.intro,-165,262,330,372);fit(T.intro,330*k/19.5,372*k);
 for(const b of[T.ganesh,T.invite]){put(b,-140,330,280,480);fit(b,280*k/18.2,480*k)}
 T.temple.style.fontSize=em+'px';TIP=T.temple.offsetTop+T.temple.offsetHeight+H*.025;for(const k in T)if(k.startsWith('ev'))T[k].style.fontSize=em+'px';fit(T.bless,em*1.06,T.bless.clientHeight);{const b=T.end,h=b.clientHeight;b.style.justifyContent='flex-start';fit(b,em,h*.9);b.style.justifyContent=''}}
/* ---------- music: an mp3 if given, otherwise a soft generated melody ---------- */
const M={on:true,el:null,ctx:null};
function music(on){M.on=on;$('#snd').classList.toggle('off',!on);
 if(C.music){if(!M.el){M.el=Object.assign(new Audio(C.music),{loop:true,volume:.8});M.el.onerror=()=>{C.music='';M.el=null;if(M.on)music(true)}}on?M.el.play().catch(e=>{if(e.name==='NotAllowedError')music(false)}):M.el.pause();return}
 const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;if(M.ctx){on?M.ctx.resume():M.ctx.suspend();return}if(!on)return;
 const x=M.ctx=new AC(),m=x.createGain(),dl=x.createDelay(1),fb=x.createGain();m.gain.value=.5;dl.delayTime.value=.33;fb.gain.value=.34;m.connect(x.destination);m.connect(dl);dl.connect(fb);fb.connect(dl);fb.connect(x.destination);
 const note=(f,at,len,v,type='triangle')=>{const o=x.createOscillator(),g=x.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(v,at+.008);g.gain.exponentialRampToValueAtTime(.0001,at+len);o.connect(g);g.connect(m);o.start(at);o.stop(at+len)};
 const drum=(at,f,v)=>{const o=x.createOscillator(),g=x.createGain();o.frequency.setValueAtTime(f*1.7,at);o.frequency.exponentialRampToValueAtTime(f,at+.07);g.gain.setValueAtTime(v,at);g.gain.exponentialRampToValueAtTime(.0001,at+.28);o.connect(g);g.connect(m);o.start(at);o.stop(at+.3)};
 const sc=[0,2,4,7,9,12,14,16,19,21].map(n=>293.66*2**(n/12));let p=4,st=0,at=x.currentTime+.15;
 setInterval(()=>{if(x.state!=='running')return;if(at<x.currentTime)at=x.currentTime+.1;while(at<x.currentTime+.5){const q=st%16;if(q%8===0){note(146.83,at,3,.14,'sine');note(220,at+.3,2.6,.08,'sine')}
   if([0,3,4,6,8,10,11,12,14].includes(q)&&Math.random()<.86){p=clamp(p+[-2,-1,-1,1,1,2][Math.random()*6|0],0,9);const f=sc[p];note(f,at,1.3,.17);note(f*2,at,.6,.05,'sine')}
   if(st>=16){if(q%8===0)drum(at,78,.3);if(q%8===3||q%8===6)drum(at,175,.1)}st++;at+=.235}},120)}
document.addEventListener('visibilitychange',()=>{if(!started||!M.on)return;const h=document.hidden;if(M.el)h?M.el.pause():M.el.play();if(M.ctx)h?M.ctx.suspend():M.ctx.resume()});
/* ---------- controls ---------- */
$('#next').onclick=next;$('#prev').onclick=prev;$('#ply').onclick=()=>setPause(!paused);$('#snd').onclick=()=>music(!M.on);
$('#texts').onclick=e=>{const b=e.target.closest('[data-cal]');if(b)calendar(+b.dataset.cal);if(e.target.id==='again'){setPause(false);to(0)}};
$('#seal').onclick=()=>{if(started)return;started=true;$('#cover').classList.add('hide');document.body.classList.add('started');to(0);music(true)};
addEventListener('keydown',e=>{if(!started)return;if(e.key==='ArrowRight')next();if(e.key==='ArrowLeft')prev()});
let sx=null;stage.addEventListener('pointerdown',e=>sx=e.clientX);stage.addEventListener('pointerup',e=>{if(sx==null||!started)return;const d=e.clientX-sx;sx=null;if(Math.abs(d)>50)d<0?next():prev()});
addEventListener('resize',layout);
setPause(false);layout();addEventListener('load',layout);
Promise.all([load(),document.fonts.ready]).then(()=>{layout();$('#seal').disabled=false;$('#hint').textContent='Tap the seal to open';requestAnimationFrame(frame);loadMore()}).catch(e=>{console.error(e);$('#hint').textContent='Please refresh the page'});
