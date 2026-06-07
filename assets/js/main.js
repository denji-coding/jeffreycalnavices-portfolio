// CURSOR
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursor-ring');
let mx=0, my=0, rx=0, ry=0;
document.addEventListener('mousemove', e => { mx=e.clientX; my=e.clientY; cursor.style.left=mx+'px'; cursor.style.top=my+'px'; });
(function animRing(){
  rx+=(mx-rx)*0.12; ry+=(my-ry)*0.12;
  ring.style.left=rx+'px'; ring.style.top=ry+'px';
  requestAnimationFrame(animRing);
})();
document.querySelectorAll('a,button,.glass-card').forEach(el => {
  el.addEventListener('mouseenter', ()=>{ cursor.style.transform='translate(-50%,-50%) scale(2.5)'; cursor.style.opacity='0.5'; });
  el.addEventListener('mouseleave', ()=>{ cursor.style.transform='translate(-50%,-50%) scale(1)'; cursor.style.opacity='1'; });
});

// PARTICLES
const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');
let W=canvas.width=window.innerWidth, H=canvas.height=window.innerHeight;
window.addEventListener('resize', ()=>{ W=canvas.width=window.innerWidth; H=canvas.height=window.innerHeight; });
const pts = Array.from({length:70},()=>({ x:Math.random()*W, y:Math.random()*H, vx:(Math.random()-.5)*.3, vy:(Math.random()-.5)*.3, r:Math.random()*1.5+.5 }));
function drawParticles(){
  ctx.clearRect(0,0,W,H);
  pts.forEach(p=>{
    p.x+=p.vx; p.y+=p.vy;
    if(p.x<0) p.x=W; if(p.x>W) p.x=0;
    if(p.y<0) p.y=H; if(p.y>H) p.y=0;
    ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
    ctx.fillStyle='rgba(34,197,94,0.35)'; ctx.fill();
  });
  pts.forEach((a,i)=>{ pts.slice(i+1).forEach(b=>{
    const d=Math.hypot(a.x-b.x,a.y-b.y);
    if(d<100){ ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y);
      ctx.strokeStyle=`rgba(34,197,94,${0.12*(1-d/100)})`; ctx.lineWidth=.5; ctx.stroke(); }
  }); });
  requestAnimationFrame(drawParticles);
}
drawParticles();

// NAVBAR SCROLL
window.addEventListener('scroll',()=>{
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY>60);
});

// SCROLL REVEAL
const observer = new IntersectionObserver(entries=>{
  entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('visible'); observer.unobserve(e.target); }});
},{threshold:0.1});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

// SKILL BARS
const barObserver = new IntersectionObserver(entries=>{
  entries.forEach(e=>{ if(e.isIntersecting){
    const bar = e.target.querySelector('.skill-bar');
    if(bar) setTimeout(()=>{ bar.style.width=bar.dataset.target+'%'; },200);
    barObserver.unobserve(e.target);
  }});
},{threshold:0.3});
document.querySelectorAll('.skill-card').forEach(el=>barObserver.observe(el));

// TYPED TEXT
const roles = ['Web Applications','UI/UX Experiences','Software Solutions','Digital Products'];
let ri=0, ci=0, del=false;
const typedEl = document.getElementById('typed-text');
function typeLoop(){
  const word = roles[ri];
  if(!del){ if(ci<word.length){ typedEl.textContent=word.slice(0,++ci); setTimeout(typeLoop,80); }
    else { del=true; setTimeout(typeLoop,1800); }}
  else { if(ci>0){ typedEl.textContent=word.slice(0,--ci); setTimeout(typeLoop,40); }
    else { del=false; ri=(ri+1)%roles.length; setTimeout(typeLoop,300); }}
}
typeLoop();

// HERO PARALLAX
const parallaxEl = document.getElementById('hero-parallax');
document.addEventListener('mousemove',e=>{
  if(!parallaxEl) return;
  const rx2=(e.clientX/window.innerWidth-.5)*12;
  const ry2=(e.clientY/window.innerHeight-.5)*8;
  parallaxEl.style.transform=`perspective(800px) rotateY(${rx2}deg) rotateX(${-ry2}deg)`;
});



