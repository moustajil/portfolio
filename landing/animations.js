export function initAnimations(){
  gsap.registerPlugin(ScrollTrigger);

  // Floating cards subtle 3D parallax
  document.querySelectorAll('.glass-card.floating').forEach((card, i)=>{
    const depth = parseFloat(card.dataset.depth || '0.06');
    gsap.to(card, {y: (i%2? -10: -6), rotationZ: (i%2? 0.6:-0.4), duration: 6 + i, ease: 'sine.inOut', repeat: -1, yoyo: true});
    // parallax on mouse move
    window.addEventListener('mousemove', (e)=>{
      const rect = card.getBoundingClientRect();
      const cx = rect.left + rect.width/2; const cy = rect.top + rect.height/2;
      const dx = (e.clientX - cx) * depth; const dy = (e.clientY - cy) * depth;
      gsap.to(card, {x: dx*0.5, y: -10 + dy*0.25, rotationX: -dy*0.02, rotationY: dx*0.02, duration:0.8, ease:'power3.out'});
    });
  });

  // ScrollReveal - sections
  gsap.utils.toArray('[data-animate]').forEach(el=>{
    gsap.fromTo(el, {y:24, autoAlpha:0, scale:0.98}, {y:0, autoAlpha:1, scale:1, duration:0.9, ease:'power3.out', scrollTrigger:{trigger:el, start:'top 85%', toggleActions:'play none none reverse'}});
  });

  // Hero title entrance
  gsap.from('.hero-title',{y:32, autoAlpha:0, duration:1, delay:0.2, ease:'power3.out'});
  gsap.from('.hero-sub',{y:18, autoAlpha:0, duration:1, delay:0.35, ease:'power3.out'});
}

export function bindMagneticButtons(){
  // Magnetic button effect
  const magnets = document.querySelectorAll('[data-magnetic]');
  magnets.forEach(btn=>{
    const strength = parseFloat(btn.dataset.magneticStrength || '28');
    btn.style.transition = 'transform 280ms cubic-bezier(.2,.9,.2,1)';
    btn.addEventListener('pointermove', (e)=>{
      const r = btn.getBoundingClientRect();
      const x = e.clientX - r.left - r.width/2; const y = e.clientY - r.top - r.height/2;
      const tx = (x / r.width) * strength; const ty = (y / r.height) * strength;
      btn.style.transform = `translate(${tx}px, ${ty}px) scale(1.03)`;
    });
    btn.addEventListener('pointerleave', ()=>{ btn.style.transform = ''; });
    btn.addEventListener('pointerdown', ()=>{ btn.style.transform = 'translate(0,2px) scale(0.99)'; });
    btn.addEventListener('pointerup', ()=>{ btn.style.transform = ''; });
  });
}
