const initTheme = () => {
    const toggle = document.querySelector('.theme-toggle');
    const stored = localStorage.getItem('aerioTheme');
    const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    const theme = stored || (prefersLight ? 'light' : 'dark');

    const apply = (value) => {
        document.body.classList.toggle('light-mode', value === 'light');
        document.body.classList.toggle('dark-mode', value === 'dark');
        toggle.textContent = value === 'light' ? '🌙' : '☀️';
        toggle.setAttribute('aria-label', `Switch to ${value === 'light' ? 'dark' : 'light'} mode`);
        localStorage.setItem('aerioTheme', value);
    };

    toggle.addEventListener('click', () => {
        const next = document.body.classList.contains('light-mode') ? 'dark' : 'light';
        apply(next);
    });

    apply(theme);
};

const initCursor = () => {
    const cursor = document.querySelector('.custom-cursor');
    if (!cursor) return;

    document.addEventListener('mousemove', (event) => {
        cursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
    });

    const hoverable = document.querySelectorAll('a, button, .btn, .feature-card, .screen-card');
    hoverable.forEach((item) => {
        item.addEventListener('mouseenter', () => cursor.classList.add('cursor-hover'));
        item.addEventListener('mouseleave', () => cursor.classList.remove('cursor-hover'));
    });
};

const initNav = () => {
    const nav = document.querySelector('.navbar');
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    hamburger?.addEventListener('click', () => {
        navMenu?.classList.toggle('active');
        hamburger.classList.toggle('open');
    });

    window.addEventListener('scroll', () => {
        nav.classList.toggle('active', window.scrollY > 20);
    });
};

const initScrollAnimations = () => {
    gsap.registerPlugin(ScrollTrigger);

    const revealItems = document.querySelectorAll('.reveal');
    revealItems.forEach((item) => {
        gsap.fromTo(item, { autoAlpha: 0, y: 40 }, {
            duration: 1.1,
            autoAlpha: 1,
            y: 0,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: item,
                start: 'top 90%',
                once: true
            }
        });
    });

    gsap.from('.hero-copy', {
        duration: 1.2,
        y: 30,
        autoAlpha: 0,
        delay: 0.15,
        ease: 'power3.out'
    });

    gsap.from('.mockup-phone', {
        duration: 1.5,
        y: 40,
        autoAlpha: 0,
        delay: 0.25,
        ease: 'power3.out'
    });

    gsap.from('.hero-buttons .btn', {
        duration: 1,
        y: 20,
        autoAlpha: 0,
        stagger: 0.12,
        delay: 0.9,
        ease: 'power3.out'
    });

    gsap.to('.mockup-floating', {
        y: 16,
        duration: 4.5,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true
    });
};

const initSwiper = () => {
    new Swiper('.screen-slider', {
        loop: true,
        speed: 900,
        autoplay: {
            delay: 2600,
            disableOnInteraction: false,
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        slidesPerView: 1,
        grabCursor: true,
    });
};

const initCounters = () => {
    const counters = document.querySelectorAll('.stat-value');
    counters.forEach((counter) => {
        const endValue = Number(counter.dataset.value) || 0;
        gsap.fromTo(counter, { innerText: 0 }, {
            innerText: endValue,
            duration: 1.8,
            ease: 'power1.out',
            snap: { innerText: 1 },
            scrollTrigger: {
                trigger: counter,
                start: 'top 90%',
                once: true
            },
            onUpdate: function () {
                counter.textContent = String(Math.floor(this.targets()[0].innerText));
            }
        });
    });
};

const initMarquee = () => {
    const track = document.querySelector('.marquee-track');
    if (!track) return;
    const copies = track.innerHTML;
    track.innerHTML += copies;
};

const initPageTransition = () => {
    const transition = document.querySelector('.page-transition');
    if (!transition) return;
    window.addEventListener('load', () => {
        transition.classList.add('finished');
        document.body.classList.add('page-transition-done');
    });
};

const init = () => {
    initTheme();
    initCursor();
    initNav();
    initPageTransition();
    initScrollAnimations();
    initSwiper();
    initCounters();
    initMarquee();
};

window.addEventListener('DOMContentLoaded', init);
