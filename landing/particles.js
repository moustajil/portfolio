export function initParticles(canvas){
  if(!canvas) return;
  const ctx = canvas.getContext('2d');
  let w=canvas.width=innerWidth; let h=canvas.height=innerHeight;
  const DPR = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
  canvas.width = w * DPR; canvas.height = h * DPR; canvas.style.width = w+'px'; canvas.style.height = h+'px'; ctx.scale(DPR, DPR);

  const particles = [];
  const count = Math.max(28, Math.floor((w*h)/90000));

  function rand(min,max){return Math.random()*(max-min)+min}
  function create(){
    return {
      x: rand(0,w), y: rand(0,h), r: rand(0.6,3.5),
      vx: rand(-0.2,0.6), vy: rand(-0.2,0.6),
      alpha: rand(0.04,0.22), hue: rand(180,290)
    };
  }

  for(let i=0;i<count;i++) particles.push(create());

  function resize(){ w=canvas.width=innerWidth; h=canvas.height=innerHeight; canvas.width = w*DPR; canvas.height = h*DPR; canvas.style.width = w+'px'; canvas.style.height = h+'px'; ctx.setTransform(DPR,0,0,DPR,0,0); }
  window.addEventListener('resize', resize);

  function render(){
    ctx.clearRect(0,0,w,h);
    for(const p of particles){
      p.x += p.vx; p.y += p.vy;
      if(p.x > w + 10) p.x = -10; if(p.x < -10) p.x = w + 10;
      if(p.y > h + 10) p.y = -10; if(p.y < -10) p.y = h + 10;
      ctx.beginPath(); ctx.fillStyle = `hsla(${p.hue},85%,65%,${p.alpha})`; ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fill();
    }
    requestAnimationFrame(render);
  }
  render();
}
