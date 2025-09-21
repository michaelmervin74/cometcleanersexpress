/**
 * CometCleanersExpress.com - Main JavaScript
 * Interactive functionality for the website
 */

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializePromoModal();
    initializeScrollEffects();
    initializeFormValidation();
    initializeAccessibility();
    initializeCounterAnimation();
});

/**
 * Navigation functionality
 */
function initializeNavigation() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    console.log('Initializing navigation...');
    console.log('Nav toggle found:', !!navToggle);
    console.log('Nav menu found:', !!navMenu);
    
    if (navToggle && navMenu) {
        // Ensure menu starts in closed state
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
        
        navToggle.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            console.log('Navigation toggle clicked');
            const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
            
            // Toggle menu state
            navToggle.setAttribute('aria-expanded', !isExpanded);
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
            
            console.log('Menu active class:', navMenu.classList.contains('active'));
            console.log('Menu display style:', window.getComputedStyle(navMenu).display);
            console.log('Menu opacity:', window.getComputedStyle(navMenu).opacity);
            console.log('Menu visibility:', window.getComputedStyle(navMenu).visibility);
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!navToggle.contains(event.target) && !navMenu.contains(event.target)) {
                navToggle.setAttribute('aria-expanded', 'false');
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            }
        });
        
        // Close menu on escape key
        document.addEventListener('keydown', function(event) {
            if (event.key === 'Escape') {
                navToggle.setAttribute('aria-expanded', 'false');
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            }
        });
    }
    
    // Smooth scrolling for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

/**
 * Promo Modal functionality
 */
function initializePromoModal() {
    // Show modal after 3 seconds on first visit
    if (!localStorage.getItem('promoModalShown')) {
        setTimeout(() => {
            openPromoModal();
        }, 3000);
    }
    
    // Handle modal close with escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            closePromoModal();
        }
    });
}

function openPromoModal() {
    const modal = document.getElementById('promo-modal');
    if (modal) {
        modal.classList.add('active');
        modal.setAttribute('aria-hidden', 'false');
        
        // Focus on email input
        const emailInput = document.getElementById('promo-email');
        if (emailInput) {
            setTimeout(() => emailInput.focus(), 100);
        }
        
        // Trap focus within modal
        trapFocus(modal);
    }
}

function closePromoModal() {
    const modal = document.getElementById('promo-modal');
    if (modal) {
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
        
        // Mark as shown
        localStorage.setItem('promoModalShown', 'true');
    }
}

function handlePromoSignup(event) {
    event.preventDefault();
    
    const email = document.getElementById('promo-email').value;
    const modal = document.getElementById('promo-modal');
    
    // Basic email validation
    if (isValidEmail(email)) {
        // Here you would typically send to your backend
        console.log('Promo signup:', email);
        
        // Show success message
        showNotification('Thank you! Check your email for your 20% off coupon code.', 'success');
        
        // Close modal
        closePromoModal();
        
        // Track conversion
        if (typeof gtag !== 'undefined') {
            gtag('event', 'promo_signup', {
                event_category: 'engagement',
                event_label: '20_percent_off'
            });
        }
    } else {
        showNotification('Please enter a valid email address.', 'error');
    }
}

/**
 * Scroll effects
 */
function initializeScrollEffects() {
    // Sticky header background
    const header = document.querySelector('.sticky-header');
    
    if (header) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }
    
    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll('.service-card, .step-item, .testimonial-card');
    animateElements.forEach(el => observer.observe(el));
}

/**
 * Form validation
 */
function initializeFormValidation() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(event) {
            if (!validateForm(this)) {
                event.preventDefault();
            }
        });
        
        // Real-time validation
        const inputs = form.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });
            
            input.addEventListener('input', function() {
                clearFieldError(this);
            });
        });
    });
}

function validateForm(form) {
    let isValid = true;
    const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
    
    inputs.forEach(input => {
        if (!validateField(input)) {
            isValid = false;
        }
    });
    
    return isValid;
}

function validateField(field) {
    const value = field.value.trim();
    const type = field.type;
    let isValid = true;
    let errorMessage = '';
    
    // Required field validation
    if (field.hasAttribute('required') && !value) {
        isValid = false;
        errorMessage = 'This field is required.';
    }
    
    // Email validation
    if (type === 'email' && value && !isValidEmail(value)) {
        isValid = false;
        errorMessage = 'Please enter a valid email address.';
    }
    
    // Phone validation
    if (type === 'tel' && value && !isValidPhone(value)) {
        isValid = false;
        errorMessage = 'Please enter a valid phone number.';
    }
    
    // ZIP code validation
    if (field.name === 'zip' && value && !isValidZip(value)) {
        isValid = false;
        errorMessage = 'Please enter a valid 5-digit ZIP code.';
    }
    
    if (!isValid) {
        showFieldError(field, errorMessage);
    } else {
        clearFieldError(field);
    }
    
    return isValid;
}

function showFieldError(field, message) {
    clearFieldError(field);
    
    const errorElement = document.createElement('div');
    errorElement.className = 'field-error';
    errorElement.textContent = message;
    errorElement.setAttribute('role', 'alert');
    
    field.classList.add('error');
    field.parentNode.appendChild(errorElement);
}

function clearFieldError(field) {
    field.classList.remove('error');
    const errorElement = field.parentNode.querySelector('.field-error');
    if (errorElement) {
        errorElement.remove();
    }
}

/**
 * Accessibility features
 */
function initializeAccessibility() {
    // Skip link functionality
    const skipLink = document.querySelector('.skip-link');
    if (skipLink) {
        skipLink.addEventListener('click', function(e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.focus();
                target.scrollIntoView();
            }
        });
    }
    
    // Focus management for modals
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        modal.addEventListener('keydown', function(e) {
            if (e.key === 'Tab') {
                trapFocus(this, e);
            }
        });
    });
    
    // High contrast mode detection
    if (window.matchMedia && window.matchMedia('(prefers-contrast: high)').matches) {
        document.body.classList.add('high-contrast');
    }
    
    // Reduced motion detection
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        document.body.classList.add('reduced-motion');
    }
}

/**
 * Utility functions
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidPhone(phone) {
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''));
}

function isValidZip(zip) {
    const zipRegex = /^\d{5}$/;
    return zipRegex.test(zip);
}

function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existing = document.querySelector('.notification');
    if (existing) {
        existing.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.setAttribute('role', 'alert');
    
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Auto-hide after 5 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 5000);
}

function trapFocus(element, event = null) {
    const focusableElements = element.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];
    
    if (event && event.key === 'Tab') {
        if (event.shiftKey) {
            if (document.activeElement === firstElement) {
                lastElement.focus();
                event.preventDefault();
            }
        } else {
            if (document.activeElement === lastElement) {
                firstElement.focus();
                event.preventDefault();
            }
        }
    }
}

function handleNewsletterSignup(event) {
    event.preventDefault();
    
    const email = document.getElementById('newsletter-email').value;
    
    if (isValidEmail(email)) {
        // Here you would typically send to your backend
        console.log('Newsletter signup:', email);
        
        showNotification('Thank you for subscribing!', 'success');
        
        // Clear form
        event.target.reset();
        
        // Track conversion
        if (typeof gtag !== 'undefined') {
            gtag('event', 'newsletter_signup', {
                event_category: 'engagement',
                event_label: 'footer_newsletter'
            });
        }
    } else {
        showNotification('Please enter a valid email address.', 'error');
    }
}

/**
 * Toggle more services visibility
 */
function toggleMoreServices() {
    const alterationsCard = document.getElementById('alterations-card');
    const sneakerCard = document.getElementById('sneaker-cleaning-card');
    const showMoreText = document.getElementById('show-more-text');
    const showLessText = document.getElementById('show-less-text');
    const showMoreBtn = document.getElementById('show-more-btn');
    
    if (alterationsCard && sneakerCard && showMoreText && showLessText) {
        const isHidden = alterationsCard.classList.contains('service-card-hidden');
        
        if (isHidden) {
            // Show the cards
            alterationsCard.classList.remove('service-card-hidden');
            sneakerCard.classList.remove('service-card-hidden');
            
            // Add show class for animation
            setTimeout(() => {
                alterationsCard.classList.add('show');
                sneakerCard.classList.add('show');
            }, 10);
            
            // Update button text
            showMoreText.style.display = 'none';
            showLessText.style.display = 'inline';
            showMoreBtn.setAttribute('aria-expanded', 'true');
            
            // Track event
            if (typeof gtag !== 'undefined') {
                gtag('event', 'show_more_services', {
                    event_category: 'engagement',
                    event_label: 'homepage_services'
                });
            }
        } else {
            // Hide the cards
            alterationsCard.classList.remove('show');
            sneakerCard.classList.remove('show');
            
            // Wait for animation to complete before hiding
            setTimeout(() => {
                alterationsCard.classList.add('service-card-hidden');
                sneakerCard.classList.add('service-card-hidden');
            }, 300);
            
            // Update button text
            showMoreText.style.display = 'inline';
            showLessText.style.display = 'none';
            showMoreBtn.setAttribute('aria-expanded', 'false');
        }
    }
}


/**
 * Counter Animation for Hero Stats
 */
function initializeCounterAnimation() {
    const statItems = document.querySelectorAll('.stat-item[data-count]');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    statItems.forEach(item => {
        observer.observe(item);
    });
}

function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-count'));
    const counterElement = element.querySelector('.stat-number');
    const duration = 2000; // 2 seconds
    const increment = target / (duration / 16); // 60fps
    let current = 0;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        
        // Format number with commas for large numbers
        const displayValue = Math.floor(current);
        if (target >= 1000) {
            counterElement.textContent = displayValue.toLocaleString() + '+';
        } else {
            counterElement.textContent = displayValue + '+';
        }
    }, 16);
}

// Global functions for HTML onclick handlers
window.openPromoModal = openPromoModal;
window.closePromoModal = closePromoModal;
window.handlePromoSignup = handlePromoSignup;
window.handleNewsletterSignup = handleNewsletterSignup;
window.toggleMoreServices = toggleMoreServices;

// Add CSS for notifications and form errors
const additionalCSS = `
.notification {
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 1rem 1.5rem;
    border-radius: 0.5rem;
    color: white;
    font-weight: 500;
    z-index: 1001;
    transform: translateX(100%);
    transition: transform 0.3s ease-in-out;
    max-width: 400px;
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
}

.notification.show {
    transform: translateX(0);
}

.notification-success {
    background: #E6A700; /* Spanish Yellow background */
    color: #000000; /* Black text for contrast */
}

.notification-error {
    background: #ef4444;
}

.notification-info {
    background: #3b82f6;
}

.field-error {
    color: #ef4444;
    font-size: 0.875rem;
    margin-top: 0.25rem;
    display: block;
}

input.error,
select.error,
textarea.error {
    border-color: #ef4444;
}

.animate-in {
    animation: slideInUp 0.6s ease-out forwards;
}

@keyframes slideInUp {
    from {
        opacity: 0;
        transform: translateY(30px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.sticky-header.scrolled {
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(10px);
}

.high-contrast .btn-primary {
    border: 2px solid #000;
}

.reduced-motion * {
    animation: none !important;
    transition: none !important;
}
`;

// Inject additional CSS
const style = document.createElement('style');
style.textContent = additionalCSS;
document.head.appendChild(style);
