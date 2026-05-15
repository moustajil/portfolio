/**
 * Main Application Entry Point
 * ============================
 * Initializes all controllers and sets up the application
 */

/**
 * Application Class
 * Main entry point for the portfolio application
 */
class Application {
    constructor() {
        this.navigationController = null;
        this.projectController = null;
        this.contactController = null;
        this.portfolioScene = null;
        this.isInitialized = false;
        this.version = '1.0.0';
    }

    /**
     * Initialize application
     */
    async init() {
        console.log(`Portfolio Application v${this.version} - Initializing...`);

        try {
            if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', () => this.start());
            } else {
                this.start();
            }
        } catch (error) {
            console.error('Application: Initialization error', error);
            this.displayFatalError(error);
        }
    }

    /**
     * Start application
     */
    async start() {
        try {
            console.log('Portfolio Application - Starting...');

            this.setupPageTransition();
            this.initializeControllers();
            this.setupScene();
            this.setupCustomCursor();
            this.setupThemeToggle();
            this.setupScrollReveal();
            this.setupErrorHandling();
            this.setupPerformanceMonitoring();

            this.isInitialized = true;
            console.log('Portfolio Application - Ready');

            window.dispatchEvent(new CustomEvent('portfolioAppReady'));
        } catch (error) {
            console.error('Application: Start error', error);
            this.displayFatalError(error);
        }
    }

    /**
     * Initialize all controllers
     */
    initializeControllers() {
        try {
            if (typeof NavigationController !== 'undefined') {
                this.navigationController = new NavigationController();
                console.log('NavigationController initialized');
            }

            if (typeof ProjectController !== 'undefined' && typeof projectService !== 'undefined') {
                this.projectController = new ProjectController(projectService);
                console.log('ProjectController initialized');
            }

            if (typeof ContactController !== 'undefined' && typeof contactService !== 'undefined') {
                this.contactController = new ContactController(contactService);
                console.log('ContactController initialized');
            }

            this.initializeSkillAnimations();
        } catch (error) {
            console.error('Application: Controller initialization error', error);
        }
    }

    /**
     * Setup the 3D hero scene when available
     */
    setupScene() {
        if (typeof PortfolioScene === 'undefined') {
            return;
        }

        const createScene = () => {
            if (!window.THREE) {
                return;
            }
            this.portfolioScene = new PortfolioScene();
            console.log('PortfolioScene initialized');
        };

        if (window.THREE) {
            createScene();
        } else {
            window.addEventListener('load', createScene, { once: true });
        }
    }

    /**
     * Setup animated cursor interactions
     */
    setupCustomCursor() {
        const cursor = document.querySelector('.custom-cursor');
        if (!cursor) return;

        document.addEventListener('mousemove', (event) => {
            cursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
        });

        const hoverTargets = document.querySelectorAll('a, button, .btn, .hero-card, .project-card');
        hoverTargets.forEach((item) => {
            item.addEventListener('mouseenter', () => cursor.classList.add('cursor-hover'));
            item.addEventListener('mouseleave', () => cursor.classList.remove('cursor-hover'));
        });
    }

    /**
     * Setup the theme toggle and load preferred mode
     */
    setupThemeToggle() {
        const themeToggle = document.querySelector('.theme-toggle');
        if (!themeToggle) return;

        const storedTheme = localStorage.getItem('portfolioTheme');
        const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
        const activeTheme = storedTheme || (prefersLight ? 'light' : 'dark');

        const applyTheme = (theme) => {
            document.body.classList.toggle('light-mode', theme === 'light');
            document.body.classList.toggle('dark-mode', theme === 'dark');
            themeToggle.textContent = theme === 'light' ? '🌙' : '☀️';
            themeToggle.setAttribute('aria-label', `Switch to ${theme === 'light' ? 'dark' : 'light'} mode`);
            localStorage.setItem('portfolioTheme', theme);
        };

        themeToggle.addEventListener('click', () => {
            const nextTheme = document.body.classList.contains('light-mode') ? 'dark' : 'light';
            applyTheme(nextTheme);
        });

        applyTheme(activeTheme);
    }

    /**
     * Setup section reveal animations and skill bar motion
     */
    setupScrollReveal() {
        const revealItems = document.querySelectorAll('.reveal-on-scroll');

        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver((entries, observerRef) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('revealed');
                        observerRef.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.16
            });

            revealItems.forEach((item) => observer.observe(item));
        }

        if (window.gsap && window.gsap.ScrollTrigger) {
            gsap.registerPlugin(ScrollTrigger);

            gsap.utils.toArray('.reveal-on-scroll').forEach((section) => {
                gsap.from(section, {
                    opacity: 0,
                    y: 50,
                    duration: 1,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: section,
                        start: 'top 85%',
                        once: true
                    }
                });
            });

            gsap.utils.toArray('.skill-bar-fill').forEach((bar) => {
                gsap.fromTo(bar, {
                    width: '0%'
                }, {
                    width: bar.dataset.value,
                    duration: 1.4,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: bar,
                        start: 'top 90%',
                        once: true
                    }
                });
            });

            gsap.to('.navbar', {
                backgroundColor: 'rgba(5, 4, 11, 0.93)',
                boxShadow: '0 22px 60px rgba(53, 40, 118, 0.35)',
                scrollTrigger: {
                    trigger: '#home',
                    start: 'bottom top',
                    end: 'bottom top',
                    scrub: 0.5
                }
            });
        }
    }

    /**
     * Initialize skill tag animation fallback
     */
    initializeSkillAnimations() {
        const skillTags = document.querySelectorAll('.skill-tag');
        skillTags.forEach((tag, index) => {
            setTimeout(() => {
                tag.style.opacity = '0';
                tag.style.animation = 'none';
                void tag.offsetWidth;
                tag.style.animation = 'fadeIn 0.45s ease-out forwards';
            }, index * 60);
        });
    }

    /**
     * Setup global error handling
     */
    setupErrorHandling() {
        window.addEventListener('error', (e) => {
            console.error('Uncaught error:', e.error || e.message || e);
        });

        window.addEventListener('unhandledrejection', (e) => {
            console.error('Unhandled promise rejection:', e.reason || e);
        });
    }

    /**
     * Setup performance monitoring
     */
    setupPerformanceMonitoring() {
        if (window.performance && window.performance.timing) {
            window.addEventListener('load', () => {
                setTimeout(() => {
                    const timing = window.performance.timing;
                    const loadTime = timing.loadEventEnd - timing.navigationStart;
                    const domReady = timing.domContentLoadedEventEnd - timing.navigationStart;
                    console.log('Performance Metrics:');
                    console.log(`  - DOM Ready: ${domReady}ms`);
                    console.log(`  - Page Load: ${loadTime}ms`);
                }, 0);
            });
        }
    }

    /**
     * Setup page transition overlay
     */
    setupPageTransition() {
        const transition = document.querySelector('.page-transition');
        if (!transition) return;

        document.body.classList.add('page-loading');
        window.addEventListener('load', () => {
            transition.classList.add('page-ready');
            document.body.classList.remove('page-loading');
            setTimeout(() => {
                transition.style.opacity = '0';
                transition.style.pointerEvents = 'none';
            }, 900);
        });
    }

    /**
     * Display fatal error
     */
    displayFatalError(error) {
        const errorMessage = error.message || 'An unexpected error occurred';
        const errorHtml = `
            <div style="
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                background-color: #12101f;
                color: #f8f8ff;
                padding: 2rem;
                border-radius: 1rem;
                box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
                max-width: 520px;
                z-index: 10000;
                font-family: Arial, sans-serif;
            ">
                <h2 style="color: #a855f7; margin-top: 0;">Application Error</h2>
                <p style="color: #cbd5e1; line-height: 1.5;">
                    ${errorMessage}
                </p>
                <p style="color: #94a3b8; font-size: 0.9rem;">
                    Please refresh the page or contact support.
                </p>
            </div>
        `;

        document.body.insertAdjacentHTML('beforeend', errorHtml);
    }

    /**
     * Get application status
     */
    getStatus() {
        return {
            version: this.version,
            isInitialized: this.isInitialized,
            controllers: {
                navigationController: !!this.navigationController,
                projectController: !!this.projectController,
                contactController: !!this.contactController
            }
        };
    }

    /**
     * Get project statistics
     */
    async getProjectStats() {
        if (!this.projectController) return null;

        return {
            total: this.projectController.getProjectCount(),
            filtered: this.projectController.getFilteredProjectCount(),
            technologies: this.projectController.getAllTechnologies()
        };
    }

    /**
     * Scroll to section
     */
    scrollToSection(sectionId) {
        if (this.navigationController) {
            this.navigationController.scrollToSection(sectionId);
        }
    }

    /**
     * Filter projects
     */
    filterProjects(technology) {
        if (this.projectController) {
            this.projectController.filterByTechnology(technology);
        }
    }

    /**
     * Search projects
     */
    async searchProjects(query) {
        if (this.projectController) {
            await this.projectController.searchProjects(query);
        }
    }

    /**
     * Submit contact message
     */
    async submitContact(name, email, subject, message) {
        if (this.contactController) {
            return await this.contactController.contactService.submitContactMessage(
                name, email, subject, message
            );
        }
    }
}

const app = new Application();
app.init();

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { Application, app };
}

window.portfolioApp = app;
