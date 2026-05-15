import { initParticles } from './particles.js';
import { initCursor } from './cursor.js';
import { initAnimations, bindMagneticButtons } from './animations.js';

// Initialize loader then start app
function hideLoader(){
  const l = document.getElementById('loader');
  if(!l) return; l.style.opacity = '0'; setTimeout(()=>l.remove(), 500);
}

async function init() {
  // Start smooth scrolling (Lenis)
  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
  });
  function raf(time){
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  // Init modules
  initParticles(document.getElementById('particlesCanvas'));
  initCursor();
  initAnimations();
  bindMagneticButtons();

  // Hide loader after small delay
  setTimeout(hideLoader, 700);
}

// Wait for DOM
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

// Expose for debugging
window.__NeonApp = { init };
