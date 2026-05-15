/**
 * Infrastructure Layer - Data & Mock Data
 * ======================================
 * Contains all mock data for the portfolio
 * No API calls - works as a static portfolio
 */

/**
 * Portfolio Data
 * Contains all portfolio information
 */
const PortfolioData = {
    /**
     * Profile Information
     */
    profile: {
        name: 'Your Name',
        title: 'Full Stack Developer',
        bio: 'Passionate about building scalable applications with clean architecture. Experienced in .NET, mobile development, and modern web technologies.',
        email: 'your.email@example.com',
        location: 'Your City, Country',
        socialLinks: {
            github: 'https://github.com/yourprofile',
            linkedin: 'https://linkedin.com/in/yourprofile',
            twitter: 'https://twitter.com/yourprofile'
        }
    },

    /**
     * Projects List
     */
    projects: [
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
        }
    ],

    /**
     * Skills List
     */
    skills: [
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
    ]
};

/**
 * Data Service
 * Provides access to portfolio data
 */
class DataService {
    /**
     * Get all projects
     */
    static getProjects() {
        return PortfolioData.projects;
    }

    /**
     * Get project by ID
     */
    static getProject(projectId) {
        return PortfolioData.projects.find(p => p.id === projectId) || null;
    }

    /**
     * Get all skills
     */
    static getSkills() {
        return PortfolioData.skills;
    }

    /**
     * Get profile
     */
    static getProfile() {
        return PortfolioData.profile;
    }

    /**
     * Update profile (for future use)
     */
    static updateProfile(updates) {
        PortfolioData.profile = { ...PortfolioData.profile, ...updates };
    }

    /**
     * Add project (for future use)
     */
    static addProject(project) {
        PortfolioData.projects.push(project);
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        PortfolioData,
        DataService
    };
}
