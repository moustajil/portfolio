# Architecture & Developer Guide

## 🏛️ Clean Architecture Overview

This portfolio implements **Clean Architecture** with explicit separation of concerns:

```
┌─────────────────────────────────────────────────────────┐
│              PRESENTATION LAYER (UI)                     │
│  Controllers, Views, HTML, CSS, User Interactions       │
├─────────────────────────────────────────────────────────┤
│              APPLICATION LAYER (Use Cases)              │
│  Services, Business Logic, Validation, Orchestration    │
├─────────────────────────────────────────────────────────┤
│              INFRASTRUCTURE LAYER (Details)             │
│  API Client, Repositories, External Services            │
├─────────────────────────────────────────────────────────┤
│               DOMAIN LAYER (Core Logic)                 │
│  Entities, Value Objects, Business Rules (Framework Free)
└─────────────────────────────────────────────────────────┘
```

## 📦 Domain Layer (Core Business)

### Models

#### Project Entity
```javascript
class Project {
    constructor(id, title, description, technologies, image, links) {
        this.id;                    // Unique identifier
        this.title;                 // Project name
        this.description;           // Project description
        this.technologies;          // Array of tech used
        this.image;                 // Display name/image
        this.links = {
            demo: '',               // Demo link
            github: '',             // GitHub repository
            live: ''                // Live deployment
        };
        this.createdAt;            // Creation timestamp
    }

    // Methods
    hasDemo() { }                   // Check if demo exists
    hasGitHub() { }                 // Check if GitHub exists
    hasLive() { }                   // Check if live version exists
    validate() { }                  // Validate data
    toJSON() { }                    // Convert to JSON
}
```

#### ContactMessage Entity
```javascript
class ContactMessage {
    constructor(name, email, subject, message) {
        this.id;                    // Generated ID
        this.name;                  // Sender name
        this.email;                 // Sender email
        this.subject;               // Message subject
        this.message;               // Message content
        this.createdAt;            // Submission time
    }

    // Methods
    validate() { }                  // Validate form data
    isValidEmail(email) { }         // Email validation
    toJSON() { }                    // Convert to JSON
}
```

#### Result Object
```javascript
class Result {
    constructor(isSuccess, data, message, errors) {
        this.isSuccess;             // Success flag
        this.data;                  // Result data
        this.message;               // Result message
        this.errors;                // Error array
    }

    // Static methods
    Result.success(data, message) { }
    Result.failure(message, errors) { }

    // Methods
    isSuccessful() { }              // Check success
    hasErrors() { }                 // Check for errors
    getFirstError() { }             // Get first error
}
```

### Usage Example
```javascript
// Create entity
const project = new Project(
    1, 
    'E-Commerce Platform',
    'Full-stack ecommerce site',
    ['.NET Core', 'Angular', 'SQL Server'],
    'Ecommerce',
    { demo: 'https://...', github: 'https://...', live: 'https://...' }
);

// Validate
const validation = project.validate();
if (validation.isValid) {
    console.log('Project is valid');
} else {
    console.log('Errors:', validation.errors);
}

// Convert
const json = project.toJSON();
```

## 🔧 Infrastructure Layer (External Services)

### API Client
```javascript
class ApiClient {
    constructor(baseUrl = '') {
        this.baseUrl;               // API base URL
        this.defaultHeaders;        // Default headers
        this.timeout;               // Request timeout
    }

    // HTTP Methods
    async get(endpoint) { }
    async post(endpoint, data) { }
    async put(endpoint, data) { }
    async delete(endpoint) { }
    async patch(endpoint, data) { }

    // Utilities
    setAuthToken(token) { }         // Set auth header
    clearAuthToken() { }            // Remove auth
    setHeader(key, value) { }       // Set custom header
}
```

### Repositories
```javascript
class PortfolioRepository {
    constructor(apiClient) {
        this.apiClient;             // API client instance
        this.cache;                 // Cache storage
        this.cacheExpiry;          // Cache TTL
    }

    // Data Methods
    async getProjects() { }         // Get all projects
    async getProject(id) { }        // Get single project
    async getSkills() { }           // Get skills
    async getProfile() { }          // Get profile

    // Cache Management
    isCacheValid(key) { }           // Check cache
    clearCache() { }                // Clear cache
}
```

### Usage Example
```javascript
// Setup
const apiClient = new ApiClient('https://api.example.com');
const repository = new PortfolioRepository(apiClient);

// Fetch data
const projects = await repository.getProjects();
const project = await repository.getProject(1);

// With authentication
apiClient.setAuthToken('your-token');
const data = await apiClient.get('/api/protected');
```

## ⚙️ Application Layer (Business Logic)

### Services
```javascript
class ProjectService {
    constructor(repository) {
        this.repository;            // Data repository
    }

    // Business Methods
    async getAllProjects() { }      // Get all projects
    async getProjectById(id) { }    // Get one project
    async getProjectsByTechnology(tech) { }
    async searchProjects(query) { }
    async getProjectStats() { }     // Statistics

    // Private Methods
    groupProjectsByTechnology(projects) { }
    extractUniqueTechnologies(projects) { }
}
```

### Usage Example
```javascript
// Setup
const repository = new PortfolioRepository(apiClient);
const projectService = new ProjectService(repository);

// Use service
const result = await projectService.getAllProjects();
if (result.isSuccess) {
    const projects = result.data;
    console.log(`Loaded ${projects.length} projects`);
} else {
    console.error('Error:', result.message);
}

// Search
const searchResult = await projectService.searchProjects('react');

// Filter
const filtered = await projectService.getProjectsByTechnology('.NET Core');

// Stats
const stats = await projectService.getProjectStats();
console.log(`Total projects: ${stats.total}`);
console.log(`Technologies used: ${stats.technologies.join(', ')}`);
```

## 🎨 Presentation Layer (User Interface)

### Controllers
```javascript
class NavigationController {
    constructor() {
        this.navMenu;               // Menu element
        this.navLinks;              // Navigation links
        this.currentActiveLink;     // Active link
    }

    // Methods
    toggleMenu() { }                // Toggle mobile menu
    openMenu() { }                  // Open menu
    closeMenu() { }                 // Close menu
    scrollToSection(id) { }         // Scroll to section
    updateActiveLink(link) { }      // Update active link
}

class ProjectController {
    constructor(projectService) {
        this.projectService;        // Injected service
        this.projects;              // All projects
        this.filteredProjects;      // Filtered results
    }

    // Methods
    async loadProjects() { }        // Load from service
    renderProjects() { }            // Render to DOM
    filterByTechnology(tech) { }    // Filter
    async searchProjects(query) { } // Search
    createProjectCard(project) { }  // Create card element
}

class ContactController {
    constructor(contactService) {
        this.contactService;        // Injected service
        this.contactForm;           // Form element
    }

    // Methods
    async handleFormSubmit(e) { }   // Handle submission
    validateForm() { }              // Validate
    validateField(field) { }        // Validate field
    displaySuccess(message) { }     // Show success
    displayError(message, errors) { } // Show error
    resetForm() { }                 // Reset form
}
```

### Usage Example
```javascript
// Setup - dependency injection
const projectService = new ProjectService(repository);
const projectController = new ProjectController(projectService);

// Use controller
projectController.filterByTechnology('.NET Core');
projectController.searchProjects('mobile app');

// Contact form
const contactService = new ContactService(repository);
const contactController = new ContactController(contactService);

const result = await contactController.contactService
    .submitContactMessage(name, email, subject, message);
```

## 📊 Data Flow Example

### Fetching Projects
```
User Action (Click "View Projects")
    ↓
Navigation Controller (Navigate to projects section)
    ↓
Project Controller (Load projects)
    ↓
Project Service (getAllProjects)
    ↓
Portfolio Repository (getProjects)
    ↓
API Client (GET /api/projects)
    ↓
External API / Mock Data
    ↓
Result Object (Return data with status)
    ↓
Project Controller (Render cards to DOM)
    ↓
HTML/CSS/DOM (Display to user)
```

### Submitting Contact Form
```
User Input (Fill form, Click submit)
    ↓
Contact Controller (Validate form)
    ↓
Contact Message Entity (Create entity)
    ↓
Contact Service (submitContactMessage)
    ↓
Contact Repository (submitMessage)
    ↓
API Client (POST /api/contact)
    ↓
External API / Backend
    ↓
Result Object (Return confirmation)
    ↓
Contact Controller (Show success message)
    ↓
User Feedback
```

## 🔌 Dependency Injection Pattern

The project uses constructor injection for dependencies:

```javascript
// Define dependencies
class ProjectService {
    constructor(repository) {  // Injected dependency
        this.repository = repository;
    }
}

// Create dependencies
const apiClient = new ApiClient('https://api.example.com');
const repository = new PortfolioRepository(apiClient);

// Inject dependencies
const service = new ProjectService(repository);

// Use service
const result = await service.getAllProjects();
```

## 🔄 Data Flow Pattern

### Request → Process → Response Pattern

```javascript
// 1. Request
const result = await service.getProjects();

// 2. Service returns Result object
class Result {
    isSuccess = true;
    data = [];
    message = 'Success';
    errors = [];
}

// 3. Handle response
if (result.isSuccess) {
    // Use result.data
} else {
    // Handle result.errors
}
```

## 🧪 Testing Considerations

### Unit Testing (Domain Layer)
```javascript
// Test entity validation
const project = new Project(...);
const validation = project.validate();
assert(validation.isValid === true);
```

### Integration Testing (Service Layer)
```javascript
// Test service logic
const result = await projectService.getAllProjects();
assert(result.isSuccess === true);
assert(result.data.length > 0);
```

### E2E Testing (Presentation Layer)
```javascript
// Test controller interaction
projectController.filterByTechnology('.NET Core');
assert(projectController.filteredProjects.length > 0);
```

## 🎯 SOLID Principles Implementation

### Single Responsibility
- Each class has one reason to change
- Services handle business logic
- Repositories handle data access
- Controllers handle UI

### Open/Closed
- Easy to extend with new repositories
- Services can be replaced
- Controllers can be reused

### Liskov Substitution
- Repositories implement consistent interface
- Services follow consistent patterns
- Controllers share common structure

### Interface Segregation
- Focused, minimal interfaces
- Repository pattern for data access
- Service pattern for logic

### Dependency Inversion
- Depend on abstractions (services)
- Inject dependencies
- Decouple layers

## 🚀 Extending the Application

### Add New Feature (e.g., Blog Posts)

1. **Domain Layer** - Create entity:
```javascript
class BlogPost {
    constructor(id, title, content, tags, date) { }
    validate() { }
    toJSON() { }
}
```

2. **Infrastructure Layer** - Add repository methods:
```javascript
async getBlogPosts() { }
async getBlogPost(id) { }
```

3. **Application Layer** - Create service:
```javascript
class BlogService {
    constructor(repository) { }
    async getAllPosts() { }
    async getPostsByTag(tag) { }
}
```

4. **Presentation Layer** - Create controller:
```javascript
class BlogController {
    constructor(blogService) { }
    async loadPosts() { }
    renderPosts() { }
}
```

## 📋 File Organization

```
src/
├── domain/              # Business logic (no dependencies)
│   └── models.js       # Entities, value objects
├── infrastructure/      # External services (DB, API, etc)
│   └── api.js          # API client, repositories
├── application/         # Use cases & business rules
│   └── services/       # Service classes
│       ├── projectService.js
│       └── contactService.js
└── presentation/        # User interface
    ├── pages/          # HTML pages
    ├── styles/         # CSS files
    ├── scripts/        # JavaScript
    │   ├── app.js      # Entry point
    │   └── ui/         # Controllers
    └── assets/         # Images, icons, etc
```

## 🔐 Security Considerations

1. **Input Validation** - All forms validated
2. **CSRF Protection** - Consider adding tokens
3. **XSS Prevention** - Sanitize user input
4. **API Security** - Use HTTPS, authentication
5. **Rate Limiting** - On backend API

## ⚡ Performance Optimization

1. **Lazy Loading** - Load data on demand
2. **Caching** - Cache API responses
3. **CSS Optimization** - Use CSS Grid/Flexbox
4. **JavaScript Optimization** - Vanilla JS, no frameworks
5. **Image Optimization** - Compress, use WebP

---

**This architecture enables scalable, maintainable, and testable code!**
