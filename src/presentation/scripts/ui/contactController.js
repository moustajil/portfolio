/**
 * Presentation Layer - Contact Controller
 * ======================================
 * Handles contact form interactions and validation
 */

/**
 * Contact Controller
 * Manages contact form submission and validation
 */
class ContactController {
    constructor(contactService) {
        this.contactService = contactService;
        this.contactForm = document.getElementById('contactForm');
        this.nameInput = document.getElementById('name');
        this.emailInput = document.getElementById('email');
        this.subjectInput = document.getElementById('subject');
        this.messageInput = document.getElementById('message');
        this.submitButton = null;
        this.isSubmitting = false;
        
        this.init();
    }

    /**
     * Initialize contact controller
     */
    init() {
        if (!this.contactForm) return;

        this.attachEventListeners();
        this.setupFormValidation();
        this.submitButton = this.contactForm.querySelector('button[type="submit"]');
    }

    /**
     * Attach event listeners
     */
    attachEventListeners() {
        if (this.contactForm) {
            this.contactForm.addEventListener('submit', (e) => this.handleFormSubmit(e));
        }

        // Real-time validation
        if (this.nameInput) this.nameInput.addEventListener('blur', () => this.validateField('name'));
        if (this.emailInput) this.emailInput.addEventListener('blur', () => this.validateField('email'));
        if (this.subjectInput) this.subjectInput.addEventListener('blur', () => this.validateField('subject'));
        if (this.messageInput) this.messageInput.addEventListener('blur', () => this.validateField('message'));
    }

    /**
     * Setup form validation
     */
    setupFormValidation() {
        // Add validation attributes
        if (this.nameInput) {
            this.nameInput.setAttribute('required', 'required');
            this.nameInput.setAttribute('minlength', '2');
        }

        if (this.emailInput) {
            this.emailInput.setAttribute('required', 'required');
            this.emailInput.setAttribute('type', 'email');
        }

        if (this.subjectInput) {
            this.subjectInput.setAttribute('required', 'required');
            this.subjectInput.setAttribute('minlength', '3');
        }

        if (this.messageInput) {
            this.messageInput.setAttribute('required', 'required');
            this.messageInput.setAttribute('minlength', '10');
        }
    }

    /**
     * Handle form submission
     */
    async handleFormSubmit(e) {
        e.preventDefault();

        if (this.isSubmitting) return;

        // Validate form
        if (!this.validateForm()) {
            return;
        }

        this.isSubmitting = true;
        this.setSubmitButtonState(true);

        try {
            const name = this.nameInput.value.trim();
            const email = this.emailInput.value.trim();
            const subject = this.subjectInput.value.trim();
            const message = this.messageInput.value.trim();

            const result = await this.contactService.submitContactMessage(
                name, email, subject, message
            );

            if (result.isSuccess) {
                this.displaySuccess(result.message);
                this.resetForm();
            } else {
                this.displayError(result.message, result.errors);
            }
        } catch (error) {
            console.error('ContactController: Error submitting form', error);
            this.displayError('An error occurred. Please try again later.');
        } finally {
            this.isSubmitting = false;
            this.setSubmitButtonState(false);
        }
    }

    /**
     * Validate entire form
     */
    validateForm() {
        const fields = ['name', 'email', 'subject', 'message'];
        let isValid = true;

        fields.forEach(field => {
            if (!this.validateField(field)) {
                isValid = false;
            }
        });

        return isValid;
    }

    /**
     * Validate individual field
     */
    validateField(fieldName) {
        let input, errorContainer;

        switch (fieldName) {
            case 'name':
                input = this.nameInput;
                break;
            case 'email':
                input = this.emailInput;
                break;
            case 'subject':
                input = this.subjectInput;
                break;
            case 'message':
                input = this.messageInput;
                break;
            default:
                return true;
        }

        if (!input) return true;

        const formGroup = input.closest('.form-group');
        errorContainer = formGroup.querySelector('.form-error-message');

        const value = input.value.trim();
        const errors = [];

        // Validation rules
        switch (fieldName) {
            case 'name':
                if (!value) errors.push('Name is required');
                else if (value.length < 2) errors.push('Name must be at least 2 characters');
                break;

            case 'email':
                if (!value) errors.push('Email is required');
                else if (!this.isValidEmail(value)) errors.push('Please enter a valid email');
                break;

            case 'subject':
                if (!value) errors.push('Subject is required');
                else if (value.length < 3) errors.push('Subject must be at least 3 characters');
                break;

            case 'message':
                if (!value) errors.push('Message is required');
                else if (value.length < 10) errors.push('Message must be at least 10 characters');
                break;
        }

        // Update UI
        if (errors.length > 0) {
            this.showFieldError(input, errors[0]);
            return false;
        } else {
            this.clearFieldError(input);
            return true;
        }
    }

    /**
     * Show field error
     */
    showFieldError(input, error) {
        input.classList.add('form-error');
        
        const formGroup = input.closest('.form-group');
        let errorElement = formGroup.querySelector('.form-error-message');

        if (!errorElement) {
            errorElement = document.createElement('span');
            errorElement.className = 'form-error-message';
            formGroup.appendChild(errorElement);
        }

        errorElement.textContent = error;
    }

    /**
     * Clear field error
     */
    clearFieldError(input) {
        input.classList.remove('form-error');
        
        const formGroup = input.closest('.form-group');
        const errorElement = formGroup.querySelector('.form-error-message');

        if (errorElement) {
            errorElement.remove();
        }
    }

    /**
     * Display success message
     */
    displaySuccess(message) {
        const alert = document.createElement('div');
        alert.className = 'alert alert-success';
        alert.textContent = message;

        this.contactForm.insertBefore(alert, this.contactForm.firstChild);

        // Remove after 5 seconds
        setTimeout(() => {
            alert.remove();
        }, 5000);
    }

    /**
     * Display error message
     */
    displayError(message, errors = []) {
        const errorMessage = errors.length > 0 ? errors[0] : message;
        
        const alert = document.createElement('div');
        alert.className = 'alert alert-error';
        alert.innerHTML = `
            <strong>Error:</strong> ${errorMessage}
            ${errors.length > 1 ? `<ul style="margin-top: 10px;">
                ${errors.map(e => `<li>${e}</li>`).join('')}
            </ul>` : ''}
        `;

        this.contactForm.insertBefore(alert, this.contactForm.firstChild);

        // Remove after 5 seconds
        setTimeout(() => {
            alert.remove();
        }, 5000);
    }

    /**
     * Reset form
     */
    resetForm() {
        if (this.contactForm) {
            this.contactForm.reset();
        }

        // Clear errors
        this.contactForm.querySelectorAll('.form-error').forEach(input => {
            this.clearFieldError(input);
        });
    }

    /**
     * Set submit button state
     */
    setSubmitButtonState(isLoading) {
        if (!this.submitButton) return;

        if (isLoading) {
            this.submitButton.disabled = true;
            this.submitButton.innerHTML = '<span class="spinner"></span> Sending...';
        } else {
            this.submitButton.disabled = false;
            this.submitButton.textContent = 'Send Message';
        }
    }

    /**
     * Validate email format
     */
    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    /**
     * Get form data
     */
    getFormData() {
        return {
            name: this.nameInput ? this.nameInput.value.trim() : '',
            email: this.emailInput ? this.emailInput.value.trim() : '',
            subject: this.subjectInput ? this.subjectInput.value.trim() : '',
            message: this.messageInput ? this.messageInput.value.trim() : ''
        };
    }

    /**
     * Populate form
     */
    populateForm(data) {
        if (data.name && this.nameInput) this.nameInput.value = data.name;
        if (data.email && this.emailInput) this.emailInput.value = data.email;
        if (data.subject && this.subjectInput) this.subjectInput.value = data.subject;
        if (data.message && this.messageInput) this.messageInput.value = data.message;
    }
}

// Create and export singleton instance
const contactController = new ContactController(contactService);

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { ContactController, contactController };
}
