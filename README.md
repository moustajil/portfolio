# Full Stack Developer Portfolio

A modern, professional portfolio website built with **Clean Architecture** principles, featuring a Full Stack .NET and Mobile Developer showcase.

## 🏗️ Architecture Overview

This portfolio follows **Clean Architecture** principles with a clear separation of concerns:

```
src/
├── domain/                 # Domain Layer (Business Models)
│   └── models.js          # Core entities: Project, ContactMessage, Skill, etc.
├── infrastructure/         # Infrastructure Layer (External Services)
│   └── api.js             # API client, repositories, data access
├── application/           # Application Layer (Business Logic)
│   └── services/
│       ├── projectService.js    # Project business logic
│       └── contactService.js    # Contact form business logic
└── presentation/          # Presentation Layer (UI)
    ├── pages/
    │   └── index.html     # Main HTML file
    ├── styles/
    │   ├── base.css       # CSS variables, resets, utilities
    │   ├── layout.css     # Grid, flexbox, layout patterns
    │   ├── components.css # UI components (buttons, cards, forms)
    │   └── responsive.css # Media queries, responsive design
    └── scripts/
        ├── app.js         # Application entry point
        └── ui/
            ├── navigationController.js
            ├── projectController.js
            └── contactController.js
```

### Layer Responsibilities

**Domain Layer** - Core business entities with no dependencies
- `Project` - Portfolio project model
- `ContactMessage` - Contact form submission model
- `Skill` - Technical skill model
- `DeveloperProfile` - Developer information
- `Result` - Operation result wrapper

**Infrastructure Layer** - External services and data access
- `ApiClient` - HTTP request handling
- `PortfolioRepository` - Project data access
- `ContactRepository` - Contact form submission

**Application Layer** - Business logic and orchestration
- `ProjectService` - Project management logic
- `ContactService` - Contact form processing
- `EmailService` - Email notifications

**Presentation Layer** - User interface and interactions
- HTML markup with semantic structure
- CSS with BEM-inspired methodology
- JavaScript controllers for user interactions
- Form validation and error handling

## 🚀 Features

### Core Features
- ✅ Responsive design (mobile-first approach)
- ✅ Smooth scrolling navigation
- ✅ Project showcase with filtering
- ✅ Contact form with validation
- ✅ Skill categories display
- ✅ Dark mode support (CSS media query ready)
- ✅ Accessibility features
- ✅ Performance optimizations

### Technical Highlights
- Clean Architecture implementation
- SOLID principles
- Dependency injection pattern
- Repository pattern for data access
- Service layer for business logic
- Form validation and error handling
- Responsive CSS Grid and Flexbox
- Mobile navigation with hamburger menu
- Smooth animations and transitions

## 📋 File Structure Explained

### Domain Models (`src/domain/models.js`)
Core business entities with validation and utility methods:
```javascript
// Create a project
const project = new Project(1, "Title", "Description", ["Tech1", "Tech2"], "Image");

// Validate
const validation = project.validate();

// Create a contact message
const message = new ContactMessage("Name", "email@example.com", "Subject", "Message");
const messageValidation = message.validate();
```

### Services (`src/application/services/`)

**ProjectService** - Project operations:
```javascript
// Get all projects
const result = await projectService.getAllProjects();

// Search projects
const searchResult = await projectService.searchProjects("react");

// Get statistics
const stats = await projectService.getProjectStats();
```

**ContactService** - Contact form handling:
```javascript
// Submit message
const result = await contactService.submitContactMessage(name, email, subject, message);

// Get message history
const history = contactService.getMessageHistory();
```

### Controllers (`src/presentation/scripts/ui/`)

**NavigationController** - Menu and navigation:
- Hamburger menu toggle
- Smooth scrolling
- Active link highlighting
- Scroll spying

**ProjectController** - Project display:
- Load and render projects
- Filter by technology
- Search functionality
- Dynamic card creation

**ContactController** - Form handling:
- Form validation
- Real-time field validation
- Error/success messaging
- Submission handling

## 🎨 Styling System

### CSS Variables
Located in `src/presentation/styles/base.css`:
```css
:root {
    --primary-color: #2563eb;
    --secondary-color: #1e40af;
    --accent-color: #f59e0b;
    --text-primary: #1f2937;
    --text-secondary: #6b7280;
    /* ... more variables */
}
```

### Responsive Breakpoints
- **xs**: 0px - 320px
- **sm**: 320px - 640px (Mobile)
- **md**: 640px - 768px (Tablet)
- **lg**: 768px - 1024px (Laptop)
- **xl**: 1024px - 1280px (Desktop)
- **2xl**: 1280px+ (Large Desktop)

### CSS Organization
1. **base.css** - Variables, reset, typography, utilities
2. **layout.css** - Grid, flexbox, sections, animations
3. **components.css** - Buttons, cards, forms, navbar
4. **responsive.css** - Media queries, breakpoints

## 🔧 Customization Guide

### Update Personal Information
Edit `src/infrastructure/api.js` - `getMockProfile()` method:
```javascript
getMockProfile() {
    return {
        name: 'Your Name',
        title: 'Your Title',
        bio: 'Your bio',
        email: 'your.email@example.com',
        // ...
    };
}
```

### Add Your Projects
Edit `src/infrastructure/api.js` - `getMockProjects()` method:
```javascript
{
    id: 7,
    title: 'Your Project',
    description: 'Project description',
    technologies: ['Tech1', 'Tech2'],
    image: 'Project Image',
    links: {
        demo: 'https://demo.example.com',
        github: 'https://github.com/user/project',
        live: 'https://live.example.com'
    }
}
```

### Update Skills
Edit `src/infrastructure/api.js` - `getMockSkills()` method:
```javascript
{ category: 'Backend', name: 'Your Skill', proficiency: 'expert' },
```

### Connect to Real API
Replace mock data methods with actual API calls in `PortfolioRepository`:
```javascript
async fetchProjectsFromAPI() {
    return this.apiClient.get('https://your-api.com/api/projects');
}
```

### Customize Colors
Edit CSS variables in `src/presentation/styles/base.css`:
```css
--primary-color: #your-color;
--secondary-color: #your-color;
--accent-color: #your-color;
```

## 🌐 API Integration

### Setting API Base URL
```javascript
const apiClient = new ApiClient('https://your-api.com');
```

### API Endpoints Expected
```
GET  /api/portfolio/projects      - Get all projects
GET  /api/portfolio/skills        - Get all skills
GET  /api/portfolio/profile       - Get profile info
POST /api/contact/submit          - Submit contact message
POST /api/email/send              - Send email
```

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## ♿ Accessibility Features

- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation support
- Focus indicators
- Color contrast compliance
- Reduced motion support

## 🚀 Deployment

### Static Hosting (GitHub Pages, Netlify, Vercel)
1. No build process required
2. Works as-is in any static host
3. Simple drag-and-drop deployment

### Local Development
1. Open `index.html` in a web browser
2. Or use a local server:
   ```bash
   python -m http.server 8000
   # or
   npx http-server
   ```

## 📊 Performance

### Optimization Techniques
- CSS variables for efficient theming
- CSS Grid for efficient layouts
- Minimal JavaScript (vanilla JS)
- Lazy loading images
- CSS animations (hardware accelerated)
- Responsive images and media queries

### Page Load Metrics
- First Contentful Paint (FCP)
- Largest Contentful Paint (LCP)
- Cumulative Layout Shift (CLS)

## 🧪 Testing Recommendations

### Unit Tests
- Test domain models validation
- Test service business logic
- Test controller methods

### Integration Tests
- Test API client requests
- Test data flow through layers

### E2E Tests
- Test navigation
- Test form submission
- Test project filtering

## 📚 Learning Resources

### Clean Architecture
- Martin, Robert C. "Clean Architecture"
- SOLID Principles overview
- Design Patterns

### Web Development
- MDN Web Docs
- CSS Tricks
- JavaScript.info

### Tools
- VS Code - Code editor
- Git - Version control
- Chrome DevTools - Debugging

## 🐛 Troubleshooting

### Projects not loading?
1. Check browser console for errors
2. Verify `projectService` is initialized
3. Check API endpoints if using real API

### Form not submitting?
1. Check browser console errors
2. Verify form validation passes
3. Check API endpoint accessibility

### Styles not applying?
1. Clear browser cache
2. Check CSS file paths
3. Verify CSS imports in HTML

## 📝 License

Feel free to use this portfolio template for your own portfolio. Customize it with your information and projects.

## 🤝 Support

For questions or issues, please check the browser console for error messages and verify all file paths are correct.

---

**Built with Clean Architecture principles for scalability and maintainability**
