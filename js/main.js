/* Mesin website. Biasanya tidak perlu diedit. Isi konten ada di data/content.js */
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ---------- isi konten umum ---------- */
document.title=SITE.name+' — '+SITE.headline1+' '+SITE.headline2;
$('navLogo').textContent=SITE.initials;
$('h1a').textContent=SITE.headline1;$('h1b').textContent=SITE.headline2;
$('tagline').textContent=SITE.tagline;
$('aboutText').innerHTML=SITE.about.map(p=>`<p>${esc(p)}</p>`).join('');
$('tools').innerHTML=SITE.tools.map(t=>`<span>${esc(t)}</span>`).join('');
$('skills').innerHTML=SITE.skills.map(s=>`<div class="skill"><h4>${esc(s.title)}</h4><p>${esc(s.desc)}</p></div>`).join('');
$('ctaTitle').textContent=SITE.ctaTitle;
$('mail').textContent=SITE.email;$('mail').href='mailto:'+SITE.email;
$('soc').innerHTML=SITE.socials.map(s=>`<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a>`).join('');
$('copy').textContent='© '+new Date().getFullYear()+' '+SITE.name;
$('avail').textContent=SITE.availability;

/* ---------- showreel ---------- */
if(SITE.showreelFile||SITE.showreelEmbed){
  $('showreelSec').hidden=false;
  $('showreelBox').innerHTML=SITE.showreelFile
    ?`<video src="${esc(SITE.showreelFile)}" controls playsinline preload="metadata"></video>`
    :`<iframe src="${esc(SITE.showreelEmbed)}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen loading="lazy"></iframe>`;
}

/* ---------- daftar project ---------- */
const list=$('list'),peek=$('peek'),peekImg=peek.querySelector('img');
PROJECTS.forEach((p,i)=>{
  const b=document.createElement('button');b.className='row rv';
  b.innerHTML=`<div><h3 class="d">${esc(p.title)}</h3><small>${esc(p.client)}</small></div><span class="yr">${esc(p.year)}</span>`;
  b.onclick=()=>openP(i);
  b.onmouseenter=()=>{if(!p.cover)return;peekImg.onload=()=>peek.classList.add('on');peekImg.onerror=()=>peek.classList.remove('on');peekImg.src=p.cover};
  b.onmouseleave=()=>peek.classList.remove('on');
  list.appendChild(b);
});

/* ---------- renderer fasad ---------- */
const MODES=['Gelombang','Riak','Pemindai','Pecahan'];
function draw(ctx,w,h,t,mode,hue,mx,my,full){
  ctx.fillStyle='#03040b';ctx.fillRect(0,0,w,h);
  const cols=full?Math.round(w/70):26,rows=full?Math.round(h/70):13;
  const bw=full?w*.78:w*.9,bh=full?h*.62:h*.86,x0=full?w*.11:w*.05,y0=full?h*.08:h*.07;
  const cw=bw/cols,ch=bh/rows;
  ctx.fillStyle='#070914';ctx.fillRect(x0-8,y0-8,bw+16,bh+16);
  for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){
    const u=c/cols,v=r/rows;let a=0;
    if(mode===0)a=.5+.5*Math.sin(u*9+v*3-t*1.6);
    else if(mode===1){const dx=(x0+c*cw)-mx,dy=(y0+r*ch)-my;a=.5+.5*Math.sin(Math.hypot(dx,dy)*.025-t*3)}
    else if(mode===2){a=Math.max(0,1-Math.abs(((t*.35)%1.3)-v-.15)*7)+(Math.sin(u*40)>.9?.15:0)}
    else{a=(Math.sin(c*12.9898+r*78.233+Math.floor(t*2.5)*3.7)*43758.5)%1;a=Math.abs(a)>.55?Math.abs(a):.04}
    a=Math.max(0,Math.min(1,a));a=a*a;
    const hh=(hue+u*70+(mode===1?v*40:0))%360;
    ctx.fillStyle=`hsla(${hh},95%,${28+a*40}%,${.12+a*.88})`;
    ctx.fillRect(x0+c*cw+2,y0+r*ch+2,cw-4,ch-4);
    if(a>.7){ctx.shadowColor=`hsl(${hh},100%,60%)`;ctx.shadowBlur=14;ctx.fillRect(x0+c*cw+2,y0+r*ch+2,cw-4,ch-4);ctx.shadowBlur=0}
  }
}
function setup(cv){const d=Math.min(devicePixelRatio||1,2);const s=()=>{cv.width=cv.clientWidth*d;cv.height=cv.clientHeight*d};s();addEventListener('resize',s);return d}
const hero=$('facade'),hctx=hero.getContext('2d'),hd=setup(hero);
let mode=0,mx=-999,my=-999,cur=null,mc=null,mctx=null;
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
$('hud').onclick=()=>{mode=(mode+1)%4;$('modeName').textContent=MODES[mode]};
hero.parentElement.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();mx=(e.clientX-r.left)*hd;my=(e.clientY-r.top)*hd});
addEventListener('pointermove',e=>{
  $('glow').style.transform=`translate(${e.clientX-170}px,${e.clientY-170}px)`;
  peek.style.transform=`translate(${e.clientX+28}px,${e.clientY-100}px)`;
});

/* ---------- halaman detail ---------- */
const modal=$('modal');
function openP(i){
  const p=PROJECTS[i];cur=p;mc=null;
  let media='';
  if(p.video)media=`<video src="${esc(p.video)}" ${p.cover?`poster="${esc(p.cover)}"`:''} controls playsinline preload="metadata"></video>`;
  else if(p.embed)media=`<iframe src="${esc(p.embed)}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen loading="lazy"></iframe>`;
  else if(p.cover)media=`<img class="cov" src="${esc(p.cover)}" alt="${esc(p.title)}">`;
  else media='<canvas id="mc"></canvas>';
  $('mmedia').innerHTML=media;
  const img=$('mmedia').querySelector('img.cov');
  if(img)img.onerror=()=>{$('mmedia').innerHTML='<canvas id="mc"></canvas>';initMc()};
  initMc();
  $('mt').textContent=p.title;
  $('mm').innerHTML=[['Klien',p.client],['Peran',p.role],['Tahun',p.year],['Lokasi',p.venue],['Software',p.tools]].filter(x=>x[1]).map(x=>`<div><dt>${x[0]}</dt><dd>${esc(x[1])}</dd></div>`).join('');
  $('md').textContent=p.description||'';
  const l=$('mlink');l.hidden=!p.link;if(p.link)l.href=p.link;
  $('mgal').innerHTML=(p.gallery||[]).map(g=>`<img src="${esc(g)}" alt="" loading="lazy" onerror="this.remove()">`).join('');
  modal.classList.add('on');document.body.style.overflow='hidden';modal.scrollTop=0;
}
function initMc(){const c=$('mc');if(c){mc=c;mctx=c.getContext('2d');setup(c)}else mc=null}
function closeP(){modal.classList.remove('on');document.body.style.overflow='';cur=null;mc=null;$('mmedia').innerHTML=''}
$('close').onclick=closeP;
addEventListener('keydown',e=>{if(e.key==='Escape')closeP()});

/* ---------- loop animasi ---------- */
function loop(ms){
  const t=rm?0:ms/1000;
  draw(hctx,hero.width,hero.height,t,mode,mode%2?320:190,mx>-900?mx:hero.width*(.5+.3*Math.sin(t)),mx>-900?my:hero.height*.4,true);
  if(cur&&mc)draw(mctx,mc.width,mc.height,t,cur.mode||0,cur.hue??190,mc.width*(.5+.3*Math.sin(t*.7)),mc.height*.5,false);
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
