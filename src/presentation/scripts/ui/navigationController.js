/**
 * Presentation Layer - Navigation Controller
 * ==========================================
 * Handles navigation UI interactions and page navigation
 */

/**
 * Navigation Controller
 * Manages navigation menu and smooth scrolling
 */
class NavigationController {
    constructor() {
        this.hamburger = document.querySelector('.hamburger');
        this.navMenu = document.querySelector('.nav-menu');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.currentActiveLink = null;
        this.isMenuOpen = false;
        
        this.init();
    }

    /**
     * Initialize navigation controller
     */
    init() {
        this.attachEventListeners();
        this.setupSmoothScrolling();
        this.setupScrollSpying();
    }

    /**
     * Attach event listeners
     */
    attachEventListeners() {
        // Hamburger menu toggle
        if (this.hamburger) {
            this.hamburger.addEventListener('click', () => this.toggleMenu());
        }

        // Navigation links
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => this.handleNavLinkClick(e, link));
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (this.isMenuOpen && 
                !this.hamburger.contains(e.target) && 
                !this.navMenu.contains(e.target)) {
                this.closeMenu();
            }
        });
    }

    /**
     * Toggle navigation menu
     */
    toggleMenu() {
        if (this.isMenuOpen) {
            this.closeMenu();
        } else {
            this.openMenu();
        }
    }

    /**
     * Open navigation menu
     */
    openMenu() {
        this.isMenuOpen = true;
        this.navMenu.classList.add('active');
        this.hamburger.classList.add('active');
    }

    /**
     * Close navigation menu
     */
    closeMenu() {
        this.isMenuOpen = false;
        this.navMenu.classList.remove('active');
        this.hamburger.classList.remove('active');
    }

    /**
     * Handle navigation link click
     */
    handleNavLinkClick(e, link) {
        e.preventDefault();
        
        // Get the target section
        const targetId = link.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);

        if (targetSection) {
            // Smooth scroll to section
            this.smoothScroll(targetSection);

            // Update active link
            this.updateActiveLink(link);

            // Close menu on mobile
            this.closeMenu();
        }
    }

    /**
     * Smooth scroll to element
     */
    smoothScroll(element) {
        const headerOffset = 60; // Adjust based on navbar height
        const elementPosition = element.getBoundingClientRect().top + window.scrollY;
        const offsetPosition = elementPosition - headerOffset;

        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }

    /**
     * Update active navigation link
     */
    updateActiveLink(link) {
        // Remove active class from all links
        this.navLinks.forEach(l => l.classList.remove('active'));

        // Add active class to current link
        link.classList.add('active');
        this.currentActiveLink = link;
    }

    /**
     * Setup scroll spying - update active link based on scroll position
     */
    setupScrollSpying() {
        window.addEventListener('scroll', () => {
            let current = '';
            const sections = document.querySelectorAll('section[id]');

            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;

                if (scrollY >= (sectionTop - 100)) {
                    current = section.getAttribute('id');
                }
            });

            // Update active link
            this.navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${current}`) {
                    link.classList.add('active');
                }
            });
        });
    }

    /**
     * Setup smooth scrolling for all anchor links
     */
    setupSmoothScrolling() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                const href = anchor.getAttribute('href');
                if (href !== '#' && href.length > 1) {
                    e.preventDefault();
                    const target = document.querySelector(href);
                    if (target) {
                        this.smoothScroll(target);
                    }
                }
            });
        });
    }

    /**
     * Scroll to section by ID
     */
    scrollToSection(sectionId) {
        const section = document.getElementById(sectionId);
        if (section) {
            this.smoothScroll(section);
        }
    }
}

// Create and export singleton instance
const navigationController = new NavigationController();

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { NavigationController, navigationController };
}
