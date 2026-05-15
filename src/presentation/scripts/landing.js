const initTheme = () => {
    const switchBtn = document.getElementById('themeSwitch');
    const stored = localStorage.getItem('aimadTheme');
    const theme = stored || 'dark';
    const applyTheme = (mode) => {
        document.body.classList.toggle('dark-mode', mode === 'dark');
        document.body.classList.toggle('light-mode', mode === 'light');
        switchBtn.textContent = mode === 'light' ? 'Dark' : 'Light';
        localStorage.setItem('aimadTheme', mode);
    };
    switchBtn.addEventListener('click', () => {
        applyTheme(document.body.classList.contains('light-mode') ? 'dark' : 'light');
    });
    applyTheme(theme);
};

const initLoader = () => {
    const loader = document.getElementById('loaderScreen');
    const bar = document.getElementById('loaderBar');
    const percent = document.getElementById('loaderPercent');
    let current = 0;
    const interval = setInterval(() => {
        current += Math.floor(Math.random() * 6) + 4;
        if (current >= 100) current = 100;
        bar.style.width = `${current}%`;
        percent.textContent = `${current}%`;
        if (current === 100) {
            clearInterval(interval);
            gsap.to(loader, { duration: 0.9, autoAlpha: 0, ease: 'power2.out', onComplete: () => loader.remove() });
        }
    }, 70);
};

const initCursor = () => {
    const glow = document.getElementById('cursorGlow');
    const label = document.getElementById('cursorLabel');
    const links = document.querySelectorAll('a, button');
    const setPosition = (x, y) => {
        glow.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        label.style.transform = `translate3d(${x + 26}px, ${y + 26}px, 0)`;
    };

    document.addEventListener('mousemove', (event) => {
        setPosition(event.clientX, event.clientY);
    });

    links.forEach((item) => {
        item.addEventListener('mouseenter', () => {
            glow.style.width = '60px';
            glow.style.height = '60px';
            label.textContent = item.getAttribute('aria-label') || 'Go';
        });
        item.addEventListener('mouseleave', () => {
            glow.style.width = '44px';
            glow.style.height = '44px';
            label.textContent = 'Explore';
        });
    });
};

const initMenu = () => {
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
};

const initProgress = () => {
    const progressLine = document.getElementById('progressLine');
    window.addEventListener('scroll', () => {
        const ratio = window.scrollY / (document.body.scrollHeight - window.innerHeight);
        progressLine.style.width = `${Math.min(100, Math.max(0, ratio * 100))}%`;
    });
};

const initThree = () => {
    const canvas = document.getElementById('bgCanvas');
    if (!canvas || !window.THREE) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.set(0, 0, 20);

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(window.innerWidth, window.innerHeight);

    const glowMaterial = new THREE.PointsMaterial({ color: 0x06b6d4, size: 0.3, transparent: true, opacity: 0.8 });
    const geometry = new THREE.BufferGeometry();
    const points = new Float32Array(400 * 3);
    for (let i = 0; i < points.length; i += 3) {
        points[i] = (Math.random() - 0.5) * 60;
        points[i + 1] = (Math.random() - 0.5) * 40;
        points[i + 2] = (Math.random() - 0.5) * 60;
    }
    geometry.setAttribute('position', new THREE.BufferAttribute(points, 3));
    const particleCloud = new THREE.Points(geometry, glowMaterial);
    scene.add(particleCloud);

    const orbGeometry = new THREE.SphereGeometry(1.2, 32, 32);
    const orbMaterial = new THREE.MeshBasicMaterial({ color: 0x7c3aed, transparent: true, opacity: 0.15 });
    const orb = new THREE.Mesh(orbGeometry, orbMaterial);
    orb.position.set(-12, 8, -12);
    scene.add(orb);

    const orb2 = orb.clone();
    orb2.material = orbMaterial.clone();
    orb2.position.set(14, -7, -8);
    orb2.scale.set(1.4, 1.4, 1.4);
    scene.add(orb2);

    const mouse = { x: 0, y: 0 };
    window.addEventListener('mousemove', (event) => {
        mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
        mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
    });

    const resize = () => {
        renderer.setSize(window.innerWidth, window.innerHeight);
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
    };

    window.addEventListener('resize', resize);

    const clock = new THREE.Clock();
    const animate = () => {
        const elapsed = clock.getElapsedTime();
        particleCloud.rotation.y = elapsed * 0.02;
        particleCloud.rotation.x = elapsed * 0.01;
        orb.position.x = -12 + Math.sin(elapsed * 0.7) * 2;
        orb.position.y = 8 + Math.cos(elapsed * 0.5) * 1.2;
        orb2.position.x = 14 + Math.cos(elapsed * 0.6) * 2.3;
        orb2.position.y = -7 + Math.sin(elapsed * 0.8) * 1.5;
        camera.position.x += (mouse.x * 4 - camera.position.x) * 0.05;
        camera.position.y += (mouse.y * 2 - camera.position.y) * 0.05;
        camera.lookAt(0, 0, 0);
        renderer.render(scene, camera);
        requestAnimationFrame(animate);
    };
    animate();
};

const initLenis = () => {
    const lenis = new Lenis({ duration: 1.35, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true, smoothTouch: true });
    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    return lenis;
};

const initAnimations = () => {
    gsap.registerPlugin(ScrollTrigger);
    gsap.utils.toArray('.reveal').forEach((section) => {
        gsap.fromTo(section, { autoAlpha: 0, y: 40 }, {
            duration: 1.2,
            autoAlpha: 1,
            y: 0,
            ease: 'power3.out',
            scrollTrigger: { trigger: section, start: 'top 85%', once: true }
        });
    });

    gsap.from('.hero-copy', { duration: 1.4, y: 30, autoAlpha: 0, ease: 'power4.out' });
    gsap.from('.hero-card', { duration: 1.5, y: 20, autoAlpha: 0, ease: 'power4.out', delay: 0.1 });
    gsap.from('.hero-floating-cards .float-card', { duration: 1.5, y: 16, autoAlpha: 0, stagger: 0.12, ease: 'power2.out', delay: 0.25 });

    gsap.to('.tech-marquee', { xPercent: -100, repeat: -1, duration: 18, ease: 'linear' });
};

const initHoverEffects = () => {
    document.querySelectorAll('.project-card').forEach((card) => {
        card.addEventListener('mousemove', (event) => {
            const bounds = card.getBoundingClientRect();
            const px = (event.clientX - bounds.left) / bounds.width - 0.5;
            const py = (event.clientY - bounds.top) / bounds.height - 0.5;
            card.style.transform = `perspective(900px) rotateY(${px * 8}deg) rotateX(${py * -8}deg) translateZ(0)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg) translateZ(0)';
        });
    });
};

const initForm = () => {
    const form = document.querySelector('.contact-form');
    form?.addEventListener('submit', (event) => {
        event.preventDefault();
        gsap.to(form, { duration: 0.4, y: -8, autoAlpha: 0.6, repeat: 1, yoyo: true, ease: 'power1.inOut' });
        alert('Thanks for reaching out! Email integration can be added next.');
    });
};

const init = () => {
    initTheme();
    initLoader();
    initCursor();
    initMenu();
    initProgress();
    initThree();
    initLenis();
    initAnimations();
    initHoverEffects();
    initForm();
};

window.addEventListener('DOMContentLoaded', init);
