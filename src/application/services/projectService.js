/**
 * Application Layer - Project Service
 * ====================================
 * Business logic for portfolio project management
 * Acts as intermediary between presentation and infrastructure layers
 */

/**
 * Project Service
 * Handles all project-related business operations
 */
class ProjectService {
    constructor(repository) {
        this.repository = repository;
    }

    /**
     * Get all projects
     */
    async getAllProjects() {
        try {
            const projects = await this.repository.getProjects();
            return Result.success(projects, 'Projects retrieved successfully');
        } catch (error) {
            console.error('ProjectService: Error getting projects', error);
            return Result.failure('Failed to load projects', [error.message]);
        }
    }

    /**
     * Get project by ID
     */
    async getProjectById(projectId) {
        try {
            if (!projectId) {
                return Result.failure('Project ID is required');
            }

            const project = await this.repository.getProject(projectId);
            
            if (!project) {
                return Result.failure(`Project with ID ${projectId} not found`);
            }

            return Result.success(project, 'Project retrieved successfully');
        } catch (error) {
            console.error('ProjectService: Error getting project', error);
            return Result.failure('Failed to load project', [error.message]);
        }
    }

    /**
     * Get projects by technology
     */
    async getProjectsByTechnology(technology) {
        try {
            if (!technology) {
                return Result.failure('Technology name is required');
            }

            const allProjects = await this.repository.getProjects();
            const filtered = allProjects.filter(p => 
                p.technologies && 
                p.technologies.some(t => t.toLowerCase().includes(technology.toLowerCase()))
            );

            return Result.success(filtered, `Found ${filtered.length} projects with ${technology}`);
        } catch (error) {
            console.error('ProjectService: Error filtering projects', error);
            return Result.failure('Failed to filter projects', [error.message]);
        }
    }

    /**
     * Get projects grouped by category
     */
    async getProjectsGrouped() {
        try {
            const projects = await this.repository.getProjects();
            const grouped = this.groupProjectsByTechnology(projects);
            return Result.success(grouped, 'Projects grouped successfully');
        } catch (error) {
            console.error('ProjectService: Error grouping projects', error);
            return Result.failure('Failed to group projects', [error.message]);
        }
    }

    /**
     * Get featured projects (limited number)
     */
    async getFeaturedProjects(limit = 3) {
        try {
            const projects = await this.repository.getProjects();
            const featured = projects.slice(0, Math.min(limit, projects.length));
            return Result.success(featured, `Retrieved ${featured.length} featured projects`);
        } catch (error) {
            console.error('ProjectService: Error getting featured projects', error);
            return Result.failure('Failed to load featured projects', [error.message]);
        }
    }

    /**
     * Search projects by title or description
     */
    async searchProjects(query) {
        try {
            if (!query || query.trim().length === 0) {
                return Result.failure('Search query is required');
            }

            const projects = await this.repository.getProjects();
            const searchTerm = query.toLowerCase();
            
            const results = projects.filter(p => 
                (p.title && p.title.toLowerCase().includes(searchTerm)) ||
                (p.description && p.description.toLowerCase().includes(searchTerm)) ||
                (p.technologies && p.technologies.some(t => t.toLowerCase().includes(searchTerm)))
            );

            return Result.success(results, `Found ${results.length} matching projects`);
        } catch (error) {
            console.error('ProjectService: Error searching projects', error);
            return Result.failure('Failed to search projects', [error.message]);
        }
    }

    /**
     * Get project statistics
     */
    async getProjectStats() {
        try {
            const projects = await this.repository.getProjects();
            
            const stats = {
                total: projects.length,
                withDemo: projects.filter(p => p.links && p.links.demo && p.links.demo !== '#').length,
                withGitHub: projects.filter(p => p.links && p.links.github && p.links.github !== '#').length,
                withLiveLink: projects.filter(p => p.links && p.links.live && p.links.live !== '#').length,
                technologies: this.extractUniqueTechnologies(projects),
                averageTechnologiesPerProject: this.calculateAverageTech(projects)
            };

            return Result.success(stats, 'Project statistics retrieved');
        } catch (error) {
            console.error('ProjectService: Error getting stats', error);
            return Result.failure('Failed to get project statistics', [error.message]);
        }
    }

    /**
     * Group projects by technology
     * @private
     */
    groupProjectsByTechnology(projects) {
        const grouped = {};
        
        projects.forEach(project => {
            if (project.technologies) {
                project.technologies.forEach(tech => {
                    if (!grouped[tech]) {
                        grouped[tech] = [];
                    }
                    grouped[tech].push(project);
                });
            }
        });

        return grouped;
    }

    /**
     * Extract unique technologies
     * @private
     */
    extractUniqueTechnologies(projects) {
        const techs = new Set();
        projects.forEach(p => {
            if (p.technologies) {
                p.technologies.forEach(t => techs.add(t));
            }
        });
        return Array.from(techs).sort();
    }

    /**
     * Calculate average technologies per project
     * @private
     */
    calculateAverageTech(projects) {
        if (projects.length === 0) return 0;
        const total = projects.reduce((sum, p) => sum + (p.technologies ? p.technologies.length : 0), 0);
        return (total / projects.length).toFixed(2);
    }
}

// Create and export singleton instance
const projectRepository = new PortfolioRepository(new ApiClient());
const projectService = new ProjectService(projectRepository);

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        ProjectService,
        projectService
    };
}
