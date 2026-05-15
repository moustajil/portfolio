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
        this.isInitialized = false;
        this.version = '1.0.0';
    }

    /**
     * Initialize application
     */
    async init() {
        console.log(`Portfolio Application v${this.version} - Initializing...`);

        try {
            // Check if DOM is ready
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

            // Initialize controllers
            this.initializeControllers();

            // Setup global error handling
            this.setupErrorHandling();

            // Setup performance monitoring
            this.setupPerformanceMonitoring();

            // Log initialization complete
            this.isInitialized = true;
            console.log('Portfolio Application - Ready');

            // Dispatch custom event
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
            // Navigation Controller
            if (typeof NavigationController !== 'undefined') {
                this.navigationController = new NavigationController();
                console.log('NavigationController initialized');
            }

            // Project Controller
            if (typeof ProjectController !== 'undefined' && typeof projectService !== 'undefined') {
                this.projectController = new ProjectController(projectService);
                console.log('ProjectController initialized');
            }

            // Contact Controller
            if (typeof ContactController !== 'undefined' && typeof contactService !== 'undefined') {
                this.contactController = new ContactController(contactService);
                console.log('ContactController initialized');
            }

            // Skill animations
            this.initializeSkillAnimations();
        } catch (error) {
            console.error('Application: Controller initialization error', error);
        }
    }

    /**
     * Initialize skill animations
     */
    initializeSkillAnimations() {
        const skillTags = document.querySelectorAll('.skill-tag');
        
        skillTags.forEach((tag, index) => {
            // Add staggered animation
            setTimeout(() => {
                tag.style.opacity = '0';
                tag.style.animation = 'none';
                
                // Trigger reflow to restart animation
                void tag.offsetWidth;
                
                tag.style.animation = 'fadeIn 0.5s ease-out forwards';
            }, index * 50);
        });
    }

    /**
     * Setup global error handling
     */
    setupErrorHandling() {
        // Handle uncaught errors
        window.addEventListener('error', (e) => {
            console.error('Uncaught error:', e.error);
        });

        // Handle unhandled promise rejections
        window.addEventListener('unhandledrejection', (e) => {
            console.error('Unhandled promise rejection:', e.reason);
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

                    console.log(`Performance Metrics:`);
                    console.log(`  - DOM Ready: ${domReady}ms`);
                    console.log(`  - Page Load: ${loadTime}ms`);
                }, 0);
            });
        }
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
                background-color: #fff;
                padding: 2rem;
                border-radius: 0.5rem;
                box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
                max-width: 500px;
                z-index: 10000;
                font-family: Arial, sans-serif;
            ">
                <h2 style="color: #ef4444; margin-top: 0;">Application Error</h2>
                <p style="color: #6b7280; line-height: 1.5;">
                    ${errorMessage}
                </p>
                <p style="color: #9ca3af; font-size: 0.875rem;">
                    Please try refreshing the page or contacting support.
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

/**
 * Initialize application when script loads
 */
const app = new Application();
app.init();

// Export for external use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { Application, app };
}

// Make app available globally for debugging and external access
window.portfolioApp = app;
