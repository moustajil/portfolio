/**
 * Presentation Layer - Project Controller
 * ======================================
 * Handles project display and rendering
 */

/**
 * Project Controller
 * Manages project data display and user interactions
 */
class ProjectController {
    constructor(projectService) {
        this.projectService = projectService;
        this.projectsContainer = document.getElementById('projectsContainer');
        this.projects = [];
        this.filteredProjects = [];
        this.filter = 'all';
        
        this.init();
    }

    /**
     * Initialize project controller
     */
    async init() {
        try {
            await this.loadProjects();
            this.renderProjects();
        } catch (error) {
            console.error('ProjectController: Initialization error', error);
            this.displayError('Failed to load projects');
        }
    }

    /**
     * Load projects from service
     */
    async loadProjects() {
        try {
            const result = await this.projectService.getAllProjects();
            
            if (result.isSuccess) {
                this.projects = result.data;
                this.filteredProjects = this.projects;
                return this.projects;
            } else {
                throw new Error(result.message);
            }
        } catch (error) {
            console.error('ProjectController: Error loading projects', error);
            this.projects = [];
            this.filteredProjects = [];
            throw error;
        }
    }

    /**
     * Render projects to DOM
     */
    renderProjects() {
        if (!this.projectsContainer) return;

        // Clear container
        this.projectsContainer.innerHTML = '';

        if (this.filteredProjects.length === 0) {
            this.projectsContainer.innerHTML = '<p class="text-center">No projects found.</p>';
            return;
        }

        // Create project cards
        this.filteredProjects.forEach((project, index) => {
            const projectCard = this.createProjectCard(project);
            this.projectsContainer.appendChild(projectCard);
            
            // Add animation delay
            setTimeout(() => {
                projectCard.classList.add('animate-slide-in');
            }, index * 100);
        });
    }

    /**
     * Create project card element
     */
    createProjectCard(project) {
        const card = document.createElement('div');
        card.className = 'project-card';
        card.style.opacity = '0';

        const imageDiv = document.createElement('div');
        imageDiv.className = 'project-image';
        imageDiv.textContent = project.image || 'Project';

        const contentDiv = document.createElement('div');
        contentDiv.className = 'project-content';

        const title = document.createElement('h3');
        title.className = 'project-title';
        title.textContent = project.title;

        const description = document.createElement('p');
        description.className = 'project-description';
        description.textContent = project.description;

        const tagsDiv = document.createElement('div');
        tagsDiv.className = 'project-tags';
        
        if (project.technologies && Array.isArray(project.technologies)) {
            project.technologies.forEach(tech => {
                const tag = document.createElement('span');
                tag.className = 'project-tag';
                tag.textContent = tech;
                tagsDiv.appendChild(tag);
            });
        }

        const linksDiv = document.createElement('div');
        linksDiv.className = 'project-links';

        // Demo link
        if (project.links && project.links.demo && project.links.demo !== '#') {
            const demoLink = document.createElement('a');
            demoLink.href = project.links.demo;
            demoLink.className = 'project-link';
            demoLink.textContent = 'Demo';
            demoLink.target = '_blank';
            demoLink.rel = 'noopener noreferrer';
            linksDiv.appendChild(demoLink);
        }

        // GitHub link
        if (project.links && project.links.github && project.links.github !== '#') {
            const githubLink = document.createElement('a');
            githubLink.href = project.links.github;
            githubLink.className = 'project-link';
            githubLink.textContent = 'GitHub';
            githubLink.target = '_blank';
            githubLink.rel = 'noopener noreferrer';
            linksDiv.appendChild(githubLink);
        }

        // Live link
        if (project.links && project.links.live && project.links.live !== '#') {
            const liveLink = document.createElement('a');
            liveLink.href = project.links.live;
            liveLink.className = 'project-link';
            liveLink.textContent = 'Live';
            liveLink.target = '_blank';
            liveLink.rel = 'noopener noreferrer';
            linksDiv.appendChild(liveLink);
        }

        contentDiv.appendChild(title);
        contentDiv.appendChild(description);
        contentDiv.appendChild(tagsDiv);
        contentDiv.appendChild(linksDiv);

        card.appendChild(imageDiv);
        card.appendChild(contentDiv);

        return card;
    }

    /**
     * Filter projects by technology
     */
    filterByTechnology(technology) {
        this.filter = technology;

        if (technology === 'all') {
            this.filteredProjects = this.projects;
        } else {
            this.filteredProjects = this.projects.filter(p => 
                p.technologies && 
                p.technologies.some(t => t.toLowerCase() === technology.toLowerCase())
            );
        }

        this.renderProjects();
    }

    /**
     * Search projects
     */
    async searchProjects(query) {
        try {
            if (!query || query.trim().length === 0) {
                this.filteredProjects = this.projects;
            } else {
                const result = await this.projectService.searchProjects(query);
                if (result.isSuccess) {
                    this.filteredProjects = result.data;
                } else {
                    this.filteredProjects = [];
                }
            }

            this.renderProjects();
        } catch (error) {
            console.error('ProjectController: Search error', error);
            this.displayError('Search failed');
        }
    }

    /**
     * Get featured projects
     */
    async getFeaturedProjects(limit = 3) {
        try {
            const result = await this.projectService.getFeaturedProjects(limit);
            if (result.isSuccess) {
                return result.data;
            }
            return [];
        } catch (error) {
            console.error('ProjectController: Error getting featured projects', error);
            return [];
        }
    }

    /**
     * Display error message
     */
    displayError(message) {
        if (this.projectsContainer) {
            this.projectsContainer.innerHTML = `
                <div class="alert alert-error" style="grid-column: 1 / -1;">
                    ${message}
                </div>
            `;
        }
    }

    /**
     * Get project count
     */
    getProjectCount() {
        return this.projects.length;
    }

    /**
     * Get filtered project count
     */
    getFilteredProjectCount() {
        return this.filteredProjects.length;
    }

    /**
     * Get all technologies used
     */
    getAllTechnologies() {
        const techs = new Set();
        this.projects.forEach(p => {
            if (p.technologies) {
                p.technologies.forEach(t => techs.add(t));
            }
        });
        return Array.from(techs).sort();
    }
}

// Create and export singleton instance
const projectController = new ProjectController(projectService);

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { ProjectController, projectController };
}
