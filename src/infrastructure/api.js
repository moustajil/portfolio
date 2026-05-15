/**
 * Infrastructure Layer - API Client
 * ================================
 * Handles all HTTP requests and API communication
 * Provides abstraction for data fetching and external service calls
 */

/**
 * API Client Class
 * Provides methods for making HTTP requests
 */
class ApiClient {
    constructor(baseUrl = '') {
        this.baseUrl = baseUrl;
        this.defaultHeaders = {
            'Content-Type': 'application/json'
        };
        this.timeout = 30000; // 30 seconds
    }

    /**
     * Make HTTP request
     */
    async request(endpoint, options = {}) {
        const url = this.buildUrl(endpoint);
        const config = this.buildConfig(options);

        try {
            const response = await Promise.race([
                fetch(url, config),
                this.createTimeoutPromise(this.timeout)
            ]);

            if (!response.ok) {
                throw new Error(`HTTP Error: ${response.status} ${response.statusText}`);
            }

            const contentType = response.headers.get('content-type');
            if (contentType && contentType.includes('application/json')) {
                return await response.json();
            }

            return await response.text();
        } catch (error) {
            console.error('API Request Error:', error);
            throw this.handleError(error);
        }
    }

    /**
     * GET request
     */
    async get(endpoint, options = {}) {
        return this.request(endpoint, {
            ...options,
            method: 'GET'
        });
    }

    /**
     * POST request
     */
    async post(endpoint, data, options = {}) {
        return this.request(endpoint, {
            ...options,
            method: 'POST',
            body: JSON.stringify(data)
        });
    }

    /**
     * PUT request
     */
    async put(endpoint, data, options = {}) {
        return this.request(endpoint, {
            ...options,
            method: 'PUT',
            body: JSON.stringify(data)
        });
    }

    /**
     * DELETE request
     */
    async delete(endpoint, options = {}) {
        return this.request(endpoint, {
            ...options,
            method: 'DELETE'
        });
    }

    /**
     * PATCH request
     */
    async patch(endpoint, data, options = {}) {
        return this.request(endpoint, {
            ...options,
            method: 'PATCH',
            body: JSON.stringify(data)
        });
    }

    /**
     * Build full URL
     */
    buildUrl(endpoint) {
        if (endpoint.startsWith('http://') || endpoint.startsWith('https://')) {
            return endpoint;
        }
        return `${this.baseUrl}${endpoint}`;
    }

    /**
     * Build fetch configuration
     */
    buildConfig(options) {
        return {
            method: options.method || 'GET',
            headers: {
                ...this.defaultHeaders,
                ...options.headers
            },
            ...(options.body && { body: options.body }),
            ...options
        };
    }

    /**
     * Create timeout promise
     */
    createTimeoutPromise(ms) {
        return new Promise((_, reject) =>
            setTimeout(() => reject(new Error('Request timeout')), ms)
        );
    }

    /**
     * Handle API errors
     */
    handleError(error) {
        if (error.message === 'Request timeout') {
            return new Error('Request timed out. Please try again.');
        }
        if (!navigator.onLine) {
            return new Error('No internet connection. Please check your network.');
        }
        return error;
    }

    /**
     * Set authorization header
     */
    setAuthToken(token) {
        this.defaultHeaders['Authorization'] = `Bearer ${token}`;
    }

    /**
     * Remove authorization header
     */
    clearAuthToken() {
        delete this.defaultHeaders['Authorization'];
    }

    /**
     * Set custom header
     */
    setHeader(key, value) {
        this.defaultHeaders[key] = value;
    }

    /**
     * Remove custom header
     */
    removeHeader(key) {
        delete this.defaultHeaders[key];
    }
}

/**
 * Portfolio Data Repository
 * Handles portfolio-specific data operations
 */
class PortfolioRepository {
    constructor(apiClient = null) {
        this.apiClient = apiClient || new ApiClient();
        this.cache = {
            projects: null,
            skills: null,
            profile: null
        };
        this.cacheExpiry = 3600000; // 1 hour in milliseconds
        this.lastFetch = {};
    }

    /**
     * Get all projects
     */
    async getProjects(useCache = true) {
        if (useCache && this.isCacheValid('projects')) {
            return this.cache.projects;
        }

        try {
            // Try to fetch from API, fallback to mock data
            const projects = await this.fetchProjectsFromAPI();
            this.cache.projects = projects;
            this.lastFetch['projects'] = Date.now();
            return projects;
        } catch (error) {
            console.warn('Failed to fetch projects from API, using mock data:', error);
            return this.getMockProjects();
        }
    }

    /**
     * Get single project
     */
    async getProject(projectId) {
        const projects = await this.getProjects();
        return projects.find(p => p.id === projectId) || null;
    }

    /**
     * Get all skills
     */
    async getSkills(useCache = true) {
        if (useCache && this.isCacheValid('skills')) {
            return this.cache.skills;
        }

        try {
            const skills = await this.fetchSkillsFromAPI();
            this.cache.skills = skills;
            this.lastFetch['skills'] = Date.now();
            return skills;
        } catch (error) {
            console.warn('Failed to fetch skills from API, using mock data:', error);
            return this.getMockSkills();
        }
    }

    /**
     * Get profile information
     */
    async getProfile(useCache = true) {
        if (useCache && this.isCacheValid('profile')) {
            return this.cache.profile;
        }

        try {
            const profile = await this.fetchProfileFromAPI();
            this.cache.profile = profile;
            this.lastFetch['profile'] = Date.now();
            return profile;
        } catch (error) {
            console.warn('Failed to fetch profile from API, using mock data:', error);
            return this.getMockProfile();
        }
    }

    /**
     * Fetch projects from API
     */
    async fetchProjectsFromAPI() {
        // Replace with your actual API endpoint
        return this.apiClient.get('/api/portfolio/projects');
    }

    /**
     * Fetch skills from API
     */
    async fetchSkillsFromAPI() {
        // Replace with your actual API endpoint
        return this.apiClient.get('/api/portfolio/skills');
    }

    /**
     * Fetch profile from API
     */
    async fetchProfileFromAPI() {
        // Replace with your actual API endpoint
        return this.apiClient.get('/api/portfolio/profile');
    }

    /**
     * Check if cache is valid
     */
    isCacheValid(key) {
        if (!this.cache[key]) return false;
        if (!this.lastFetch[key]) return false;
        return Date.now() - this.lastFetch[key] < this.cacheExpiry;
    }

    /**
     * Clear cache
     */
    clearCache() {
        this.cache = {
            projects: null,
            skills: null,
            profile: null
        };
        this.lastFetch = {};
    }

    /**
     * Mock Projects Data
     */
    getMockProjects() {
        return [
            {
                id: 1,
                title: 'E-Commerce Platform',
                description: 'Full-stack e-commerce platform built with ASP.NET Core and Angular. Features include product catalog, shopping cart, payment integration, and admin dashboard.',
                technologies: ['.NET Core', 'Angular', 'SQL Server', 'Azure'],
                image: 'E-Commerce',
                links: {
                    demo: 'https://demo.example.com',
                    github: 'https://github.com/example/ecommerce',
                    live: 'https://ecommerce.example.com'
                }
            },
            {
                id: 2,
                title: 'Mobile Health App',
                description: 'Cross-platform mobile application for health tracking built with Xamarin. Includes real-time data sync, offline mode, and cloud integration with Azure.',
                technologies: ['Xamarin', 'C#', 'Azure', 'REST APIs'],
                image: 'Health App',
                links: {
                    demo: '#',
                    github: 'https://github.com/example/healthapp',
                    live: '#'
                }
            },
            {
                id: 3,
                title: 'Real-Time Chat Application',
                description: 'Real-time messaging platform using SignalR and WebSockets. Features include user authentication, message history, and typing indicators.',
                technologies: ['ASP.NET Core', 'SignalR', 'React', 'PostgreSQL'],
                image: 'Chat App',
                links: {
                    demo: 'https://demo.example.com/chat',
                    github: 'https://github.com/example/chatapp',
                    live: 'https://chat.example.com'
                }
            },
            {
                id: 4,
                title: 'Task Management System',
                description: 'Enterprise task management system with Clean Architecture principles. Implements CQRS pattern, unit testing, and comprehensive documentation.',
                technologies: ['Clean Architecture', 'CQRS', 'Entity Framework', 'Docker'],
                image: 'Task System',
                links: {
                    demo: '#',
                    github: 'https://github.com/example/tasksystem',
                    live: 'https://tasks.example.com'
                }
            },
            {
                id: 5,
                title: 'Weather Dashboard',
                description: 'Interactive weather dashboard with real-time data updates and forecasting. Built with vanilla JavaScript, HTML5, and CSS3.',
                technologies: ['JavaScript', 'HTML5', 'CSS3', 'REST API'],
                image: 'Weather Dashboard',
                links: {
                    demo: 'https://demo.example.com/weather',
                    github: 'https://github.com/example/weather',
                    live: 'https://weather.example.com'
                }
            },
            {
                id: 6,
                title: 'Microservices Architecture',
                description: 'Scalable microservices architecture demonstration with .NET Core. Includes service discovery, API gateway, and containerized deployment.',
                technologies: ['Microservices', '.NET Core', 'Docker', 'Kubernetes'],
                image: 'Microservices',
                links: {
                    demo: '#',
                    github: 'https://github.com/example/microservices',
                    live: '#'
                }
            }
        ];
    }

    /**
     * Mock Skills Data
     */
    getMockSkills() {
        return [
            { category: 'Backend', name: '.NET Core', proficiency: 'expert' },
            { category: 'Backend', name: 'ASP.NET', proficiency: 'expert' },
            { category: 'Backend', name: 'Entity Framework', proficiency: 'advanced' },
            { category: 'Backend', name: 'SQL Server', proficiency: 'advanced' },
            { category: 'Mobile', name: 'Xamarin', proficiency: 'advanced' },
            { category: 'Mobile', name: 'Flutter', proficiency: 'intermediate' },
            { category: 'Frontend', name: 'HTML5', proficiency: 'expert' },
            { category: 'Frontend', name: 'CSS3', proficiency: 'expert' },
            { category: 'Frontend', name: 'JavaScript', proficiency: 'expert' },
            { category: 'Frontend', name: 'Angular', proficiency: 'advanced' },
            { category: 'Frontend', name: 'React', proficiency: 'advanced' },
            { category: 'Architecture', name: 'Clean Architecture', proficiency: 'expert' },
            { category: 'Architecture', name: 'SOLID Principles', proficiency: 'advanced' },
            { category: 'Tools', name: 'Git', proficiency: 'expert' },
            { category: 'Tools', name: 'Docker', proficiency: 'advanced' }
        ];
    }

    /**
     * Mock Profile Data
     */
    getMockProfile() {
        return {
            name: 'Your Name',
            title: 'Full Stack Developer',
            bio: 'Passionate about building scalable applications with clean architecture',
            email: 'your.email@example.com',
            location: 'Your Location',
            socialLinks: {
                github: 'https://github.com/yourprofile',
                linkedin: 'https://linkedin.com/in/yourprofile',
                twitter: 'https://twitter.com/yourprofile'
            }
        };
    }
}

/**
 * Contact Service
 * Handles contact form submissions
 */
class ContactRepository {
    constructor(apiClient = null) {
        this.apiClient = apiClient || new ApiClient();
    }

    /**
     * Submit contact message
     */
    async submitMessage(contactMessage) {
        try {
            const response = await this.apiClient.post('/api/contact/submit', contactMessage.toJSON());
            return response;
        } catch (error) {
            console.error('Failed to submit contact message:', error);
            throw error;
        }
    }

    /**
     * Send email notification (mock implementation)
     */
    async sendEmailNotification(contactMessage) {
        try {
            const response = await this.apiClient.post('/api/email/send', {
                to: 'your-email@example.com',
                subject: `New Portfolio Contact: ${contactMessage.subject}`,
                body: `
                    From: ${contactMessage.name} (${contactMessage.email})
                    Subject: ${contactMessage.subject}
                    
                    Message:
                    ${contactMessage.message}
                `
            });
            return response;
        } catch (error) {
            console.error('Failed to send email notification:', error);
            // Don't throw - email failure shouldn't block the form submission
            return { success: false };
        }
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        ApiClient,
        PortfolioRepository,
        ContactRepository
    };
}
