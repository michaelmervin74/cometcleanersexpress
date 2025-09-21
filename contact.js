/**
 * Contact Page Functionality
 * Modern contact form handling with validation and animations
 */

class ContactForm {
    constructor() {
        this.form = document.getElementById('contact-form');
        this.init();
    }

    init() {
        if (this.form) {
            this.setupFormValidation();
            this.setupFormSubmission();
            this.setupAnimations();
        }
    }

    setupFormValidation() {
        const inputs = this.form.querySelectorAll('input, textarea, select');
        
        inputs.forEach(input => {
            // Real-time validation
            input.addEventListener('blur', () => this.validateField(input));
            input.addEventListener('input', () => this.clearFieldError(input));
            
            // Add floating label effect
            this.setupFloatingLabels(input);
        });
    }

    setupFloatingLabels(input) {
        const label = this.form.querySelector(`label[for="${input.id}"]`);
        if (label && input.type !== 'checkbox') {
            input.addEventListener('focus', () => {
                label.classList.add('focused');
            });
            
            input.addEventListener('blur', () => {
                if (!input.value) {
                    label.classList.remove('focused');
                }
            });
            
            // Check if field has value on load
            if (input.value) {
                label.classList.add('focused');
            }
        }
    }

    validateField(field) {
        const value = field.value.trim();
        const fieldName = field.name;
        const errorElement = document.getElementById(`${fieldName}-error`);
        
        let isValid = true;
        let errorMessage = '';

        // Required field validation
        if (field.hasAttribute('required') && !value) {
            isValid = false;
            errorMessage = `${this.getFieldLabel(field)} is required.`;
        }

        // Email validation
        if (fieldName === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                errorMessage = 'Please enter a valid email address.';
            }
        }

        // Phone validation
        if (fieldName === 'phone' && value) {
            const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
            if (!phoneRegex.test(value.replace(/[\s\-\(\)]/g, ''))) {
                isValid = false;
                errorMessage = 'Please enter a valid phone number.';
            }
        }

        // Message length validation
        if (fieldName === 'message' && value && value.length < 10) {
            isValid = false;
            errorMessage = 'Message must be at least 10 characters long.';
        }

        this.showFieldError(field, errorElement, isValid, errorMessage);
        return isValid;
    }

    getFieldLabel(field) {
        const label = this.form.querySelector(`label[for="${field.id}"]`);
        return label ? label.textContent.replace('*', '').trim() : field.name;
    }

    showFieldError(field, errorElement, isValid, errorMessage) {
        if (isValid) {
            field.classList.remove('error');
            if (errorElement) errorElement.textContent = '';
        } else {
            field.classList.add('error');
            if (errorElement) errorElement.textContent = errorMessage;
        }
    }

    clearFieldError(field) {
        field.classList.remove('error');
        const errorElement = document.getElementById(`${field.name}-error`);
        if (errorElement) errorElement.textContent = '';
    }

    setupFormSubmission() {
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleFormSubmission();
        });
    }

    async handleFormSubmission() {
        // Validate all fields
        const inputs = this.form.querySelectorAll('input[required], textarea[required]');
        let isFormValid = true;

        inputs.forEach(input => {
            if (!this.validateField(input)) {
                isFormValid = false;
            }
        });

        if (!isFormValid) {
            this.showNotification('Please fix the errors above.', 'error');
            return;
        }

        // Show loading state
        const submitBtn = this.form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;

        try {
            // Simulate form submission (replace with actual API call)
            await this.simulateFormSubmission();
            
            this.showNotification('Thank you! Your message has been sent successfully.', 'success');
            this.form.reset();
            this.resetFloatingLabels();
            
        } catch (error) {
            this.showNotification('Sorry, there was an error sending your message. Please try again.', 'error');
        } finally {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }
    }

    async simulateFormSubmission() {
        // Simulate API delay
        return new Promise((resolve) => {
            setTimeout(resolve, 2000);
        });
    }

    resetFloatingLabels() {
        const labels = this.form.querySelectorAll('label');
        labels.forEach(label => {
            label.classList.remove('focused');
        });
    }

    setupAnimations() {
        // Animate form elements on scroll
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, { threshold: 0.1 });

        const animatedElements = this.form.querySelectorAll('.form-group, .form-row');
        animatedElements.forEach(el => observer.observe(el));
    }

    showNotification(message, type) {
        // Remove existing notifications
        const existingNotification = document.querySelector('.form-notification');
        if (existingNotification) {
            existingNotification.remove();
        }

        // Create notification element
        const notification = document.createElement('div');
        notification.className = `form-notification ${type}`;
        notification.textContent = message;
        
        // Add to form
        this.form.insertBefore(notification, this.form.firstChild);
        
        // Animate in
        setTimeout(() => notification.classList.add('show'), 100);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 5000);
    }
}

/**
 * Contact Map Functionality
 */
class ContactMap {
    constructor() {
        this.mapContainer = document.getElementById('contact-map');
        this.init();
    }

    init() {
        if (this.mapContainer) {
            this.initializeMap();
        }
    }

    initializeMap() {
        // For development, show fallback content
        // In production, this would initialize Google Maps
        this.showFallbackMap();
    }

    showFallbackMap() {
        const fallback = this.mapContainer.querySelector('.map-fallback');
        if (fallback) {
            fallback.style.display = 'flex';
            fallback.style.alignItems = 'center';
            fallback.style.justifyContent = 'center';
            fallback.style.minHeight = '300px';
            fallback.style.background = 'linear-gradient(135deg, #f5f5f5 0%, #e0e0e0 100%)';
            fallback.style.borderRadius = '8px';
            fallback.style.border = '2px dashed #ccc';
        }
    }
}

/**
 * FAQ Accordion Functionality
 */
class FAQAccordion {
    constructor() {
        this.faqItems = document.querySelectorAll('.faq-item');
        this.init();
    }

    init() {
        this.faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            const answer = item.querySelector('.faq-answer');
            
            if (question && answer) {
                // Add click handler
                question.addEventListener('click', () => {
                    this.toggleFAQ(item, answer);
                });
                
                // Add keyboard support
                question.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        this.toggleFAQ(item, answer);
                    }
                });
                
                // Make question focusable
                question.setAttribute('tabindex', '0');
                question.setAttribute('role', 'button');
                question.setAttribute('aria-expanded', 'false');
            }
        });
    }

    toggleFAQ(item, answer) {
        const isOpen = item.classList.contains('open');
        
        // Close all other FAQs
        this.faqItems.forEach(otherItem => {
            if (otherItem !== item) {
                otherItem.classList.remove('open');
                const otherAnswer = otherItem.querySelector('.faq-answer');
                const otherQuestion = otherItem.querySelector('.faq-question');
                if (otherAnswer) otherAnswer.style.maxHeight = null;
                if (otherQuestion) otherQuestion.setAttribute('aria-expanded', 'false');
            }
        });
        
        // Toggle current FAQ
        if (isOpen) {
            item.classList.remove('open');
            answer.style.maxHeight = null;
            item.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
        } else {
            item.classList.add('open');
            answer.style.maxHeight = answer.scrollHeight + 'px';
            item.querySelector('.faq-question').setAttribute('aria-expanded', 'true');
        }
    }
}

/**
 * Contact Page Animations
 */
class ContactAnimations {
    constructor() {
        this.init();
    }

    init() {
        this.setupScrollAnimations();
        this.setupHoverEffects();
        this.setupParallaxEffects();
    }

    setupScrollAnimations() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, { threshold: 0.1 });

        const animatedElements = document.querySelectorAll('.contact-card, .contact-form-container, .map-container, .faq-item');
        animatedElements.forEach(el => observer.observe(el));
    }

    setupHoverEffects() {
        const contactCards = document.querySelectorAll('.contact-card');
        contactCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-5px) scale(1.02)';
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0) scale(1)';
            });
        });
    }

    setupParallaxEffects() {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallaxElements = document.querySelectorAll('.contact-hero');
            
            parallaxElements.forEach(element => {
                const speed = 0.5;
                element.style.transform = `translateY(${scrolled * speed}px)`;
            });
        });
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ContactForm();
    new ContactMap();
    new FAQAccordion();
    new ContactAnimations();
});

// Export for potential use in other modules
window.ContactForm = ContactForm;
window.ContactMap = ContactMap;
window.FAQAccordion = FAQAccordion;
window.ContactAnimations = ContactAnimations;
