/**
 * Domain Layer - Core Business Models
 * ===================================
 * This layer contains domain entities and value objects
 * with no dependencies on infrastructure or presentation layers.
 */

/**
 * Project Domain Model
 * Represents a portfolio project
 */
class Project {
    constructor(id, title, description, technologies, image, links = {}) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.technologies = technologies || [];
        this.image = image;
        this.links = {
            demo: links.demo || '#',
            github: links.github || '#',
            live: links.live || '#'
        };
        this.createdAt = new Date();
    }

    /**
     * Get project display name
     */
    getDisplayName() {
        return `${this.title}`;
    }

    /**
     * Check if project has a demo link
     */
    hasDemo() {
        return this.links.demo && this.links.demo !== '#';
    }

    /**
     * Check if project has a GitHub link
     */
    hasGitHub() {
        return this.links.github && this.links.github !== '#';
    }

    /**
     * Check if project has a live link
     */
    hasLive() {
        return this.links.live && this.links.live !== '#';
    }

    /**
     * Validate project data
     */
    validate() {
        const errors = [];
        
        if (!this.title || this.title.trim().length === 0) {
            errors.push('Title is required');
        }
        
        if (!this.description || this.description.trim().length === 0) {
            errors.push('Description is required');
        }
        
        if (!this.technologies || this.technologies.length === 0) {
            errors.push('At least one technology is required');
        }
        
        return {
            isValid: errors.length === 0,
            errors
        };
    }

    /**
     * Convert to JSON
     */
    toJSON() {
        return {
            id: this.id,
            title: this.title,
            description: this.description,
            technologies: this.technologies,
            image: this.image,
            links: this.links,
            createdAt: this.createdAt.toISOString()
        };
    }
}

/**
 * Contact Message Domain Model
 * Represents a contact form submission
 */
class ContactMessage {
    constructor(name, email, subject, message) {
        this.name = name;
        this.email = email;
        this.subject = subject;
        this.message = message;
        this.createdAt = new Date();
        this.id = this.generateId();
    }

    /**
     * Generate unique ID
     */
    generateId() {
        return `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    }

    /**
     * Validate contact message
     */
    validate() {
        const errors = [];
        
        if (!this.name || this.name.trim().length === 0) {
            errors.push('Name is required');
        }
        
        if (!this.email || !this.isValidEmail(this.email)) {
            errors.push('Valid email is required');
        }
        
        if (!this.subject || this.subject.trim().length === 0) {
            errors.push('Subject is required');
        }
        
        if (!this.message || this.message.trim().length < 10) {
            errors.push('Message must be at least 10 characters');
        }
        
        return {
            isValid: errors.length === 0,
            errors
        };
    }

    /**
     * Validate email format
     */
    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    /**
     * Convert to JSON
     */
    toJSON() {
        return {
            id: this.id,
            name: this.name,
            email: this.email,
            subject: this.subject,
            message: this.message,
            createdAt: this.createdAt.toISOString()
        };
    }
}

/**
 * Skill Domain Model
 * Represents a technical skill
 */
class Skill {
    constructor(name, category, proficiency = 'intermediate') {
        this.name = name;
        this.category = category;
        this.proficiency = proficiency; // beginner, intermediate, advanced, expert
        this.createdAt = new Date();
    }

    /**
     * Get proficiency level as numeric value
     */
    getProficiencyLevel() {
        const levels = {
            'beginner': 25,
            'intermediate': 50,
            'advanced': 75,
            'expert': 100
        };
        return levels[this.proficiency] || 50;
    }

    /**
     * Check if skill is advanced or expert
     */
    isAdvanced() {
        return this.proficiency === 'advanced' || this.proficiency === 'expert';
    }

    /**
     * Validate skill
     */
    validate() {
        const errors = [];
        const validProficiencies = ['beginner', 'intermediate', 'advanced', 'expert'];
        
        if (!this.name || this.name.trim().length === 0) {
            errors.push('Skill name is required');
        }
        
        if (!this.category || this.category.trim().length === 0) {
            errors.push('Skill category is required');
        }
        
        if (!validProficiencies.includes(this.proficiency)) {
            errors.push('Invalid proficiency level');
        }
        
        return {
            isValid: errors.length === 0,
            errors
        };
    }

    /**
     * Convert to JSON
     */
    toJSON() {
        return {
            name: this.name,
            category: this.category,
            proficiency: this.proficiency,
            proficiencyLevel: this.getProficiencyLevel(),
            createdAt: this.createdAt.toISOString()
        };
    }
}

/**
 * Developer Profile Domain Model
 * Represents the developer's profile information
 */
class DeveloperProfile {
    constructor(name, title, bio, email, location = '') {
        this.name = name;
        this.title = title;
        this.bio = bio;
        this.email = email;
        this.location = location;
        this.socialLinks = {};
        this.skills = [];
        this.projects = [];
        this.createdAt = new Date();
    }

    /**
     * Add social link
     */
    addSocialLink(platform, url) {
        this.socialLinks[platform] = url;
    }

    /**
     * Get social link
     */
    getSocialLink(platform) {
        return this.socialLinks[platform] || null;
    }

    /**
     * Add skill
     */
    addSkill(skill) {
        if (skill instanceof Skill) {
            this.skills.push(skill);
        }
    }

    /**
     * Add project
     */
    addProject(project) {
        if (project instanceof Project) {
            this.projects.push(project);
        }
    }

    /**
     * Get skills by category
     */
    getSkillsByCategory(category) {
        return this.skills.filter(skill => skill.category === category);
    }

    /**
     * Get advanced skills
     */
    getAdvancedSkills() {
        return this.skills.filter(skill => skill.isAdvanced());
    }

    /**
     * Validate profile
     */
    validate() {
        const errors = [];
        
        if (!this.name || this.name.trim().length === 0) {
            errors.push('Name is required');
        }
        
        if (!this.title || this.title.trim().length === 0) {
            errors.push('Title is required');
        }
        
        if (!this.email || !this.isValidEmail(this.email)) {
            errors.push('Valid email is required');
        }
        
        return {
            isValid: errors.length === 0,
            errors
        };
    }

    /**
     * Validate email format
     */
    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    /**
     * Convert to JSON
     */
    toJSON() {
        return {
            name: this.name,
            title: this.title,
            bio: this.bio,
            email: this.email,
            location: this.location,
            socialLinks: this.socialLinks,
            skills: this.skills.map(s => s.toJSON()),
            projects: this.projects.map(p => p.toJSON()),
            createdAt: this.createdAt.toISOString()
        };
    }
}

/**
 * Result Object - For handling operation results
 * Used throughout the application for consistent error handling
 */
class Result {
    constructor(isSuccess = true, data = null, message = '', errors = []) {
        this.isSuccess = isSuccess;
        this.data = data;
        this.message = message;
        this.errors = errors;
    }

    /**
     * Create success result
     */
    static success(data, message = 'Operation successful') {
        return new Result(true, data, message, []);
    }

    /**
     * Create failure result
     */
    static failure(message = 'Operation failed', errors = []) {
        return new Result(false, null, message, errors);
    }

    /**
     * Check if result is successful
     */
    isSuccessful() {
        return this.isSuccess;
    }

    /**
     * Check if result has errors
     */
    hasErrors() {
        return this.errors.length > 0;
    }

    /**
     * Get first error message
     */
    getFirstError() {
        return this.errors.length > 0 ? this.errors[0] : null;
    }

    /**
     * Convert to JSON
     */
    toJSON() {
        return {
            isSuccess: this.isSuccess,
            data: this.data,
            message: this.message,
            errors: this.errors
        };
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        Project,
        ContactMessage,
        Skill,
        DeveloperProfile,
        Result
    };
}
