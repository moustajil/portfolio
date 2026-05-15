export function initCursor(){
  // Dot cursor
  const dot = document.createElement('div'); dot.className = 'cursor-dot'; document.body.appendChild(dot);
  let mouse = {x:innerWidth/2,y:innerHeight/2}; let pos = {x:mouse.x,y:mouse.y};
  window.addEventListener('pointermove', (e)=>{ mouse.x = e.clientX; mouse.y = e.clientY; const light = document.getElementById('mouseLight'); if(light) { light.style.left = `${e.clientX}px`; light.style.top = `${e.clientY}px`; }});

  function loop(){ pos.x += (mouse.x - pos.x) * 0.18; pos.y += (mouse.y - pos.y) * 0.18; dot.style.transform = `translate(${pos.x}px, ${pos.y}px)`; requestAnimationFrame(loop);} loop();

  // Hover interactions
  document.querySelectorAll('button, a, [data-magnetic]').forEach(el=>{
    el.addEventListener('pointerenter', ()=>{ dot.style.transform += ' scale(1.05)'; dot.style.width='18px'; dot.style.height='18px'; });
    el.addEventListener('pointerleave', ()=>{ dot.style.width='12px'; dot.style.height='12px'; });
  });
}
