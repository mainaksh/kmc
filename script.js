// ============================================
// KANPUR MENTHOL CRYSTALS - MAIN JAVASCRIPT
// ============================================

'use strict';

// ====================================
// GLOBAL VARIABLES & CONFIGURATION
// ====================================
const CONFIG = {
    animationDuration: 300,
    scrollOffset: 80,
    formSubmitDelay: 2000,
    emailRegex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    phoneRegex: /^[\d\s\-\+\(\)]+$/,
    apiEndpoint: '/api/submit-form', // Update with actual endpoint
};

// ====================================
// MOBILE NAVIGATION TOGGLE
// ====================================
class MobileNav {
    constructor() {
        this.hamburger = document.getElementById('hamburger');
        this.navMenu = document.getElementById('navMenu');
        this.navLinks = document.querySelectorAll('.nav-menu a');
        
        this.init();
    }

    init() {
        if (!this.hamburger || !this.navMenu) return;

        // Toggle menu on hamburger click
        this.hamburger.addEventListener('click', () => this.toggleMenu());

        // Close menu when clicking nav links
        this.navLinks.forEach(link => {
            link.addEventListener('click', () => this.closeMenu());
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!this.navMenu.contains(e.target) && !this.hamburger.contains(e.target)) {
                this.closeMenu();
            }
        });

        // Close menu on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') this.closeMenu();
        });
    }

    toggleMenu() {
        this.hamburger.classList.toggle('active');
        this.navMenu.classList.toggle('active');
        
        // Prevent body scroll when menu is open
        document.body.style.overflow = this.navMenu.classList.contains('active') ? 'hidden' : '';
    }

    closeMenu() {
        this.hamburger.classList.remove('active');
        this.navMenu.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// ====================================
// STICKY HEADER
// ====================================
class StickyHeader {
    constructor() {
        this.header = document.querySelector('header');
        this.scrollThreshold = 100;
        this.lastScroll = 0;
        
        this.init();
    }

    init() {
        if (!this.header) return;

        window.addEventListener('scroll', () => this.handleScroll());
    }

    handleScroll() {
        const currentScroll = window.pageYOffset;

        // Add shadow when scrolled
        if (currentScroll > this.scrollThreshold) {
            this.header.style.boxShadow = 'var(--shadow-lg)';
        } else {
            this.header.style.boxShadow = 'var(--shadow-md)';
        }

        this.lastScroll = currentScroll;
    }
}

// ====================================
// SMOOTH SCROLL TO ANCHOR LINKS
// ====================================
class SmoothScroll {
    constructor() {
        this.links = document.querySelectorAll('a[href^="#"]');
        this.init();
    }

    init() {
        this.links.forEach(link => {
            link.addEventListener('click', (e) => this.handleClick(e));
        });
    }

    handleClick(e) {
        const href = e.currentTarget.getAttribute('href');
        
        if (href === '#') return;

        const target = document.querySelector(href);
        
        if (target) {
            e.preventDefault();
            
            const offsetTop = target.offsetTop - CONFIG.scrollOffset;
            
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });

            // Update URL without jumping
            history.pushState(null, null, href);
        }
    }
}

// ====================================
// ACCORDION FUNCTIONALITY
// ====================================
class Accordion {
    constructor(selector) {
        this.accordions = document.querySelectorAll(selector);
        this.init();
    }

    init() {
        this.accordions.forEach(accordion => {
            const header = accordion.querySelector('.accordion-header');
            
            if (header) {
                header.addEventListener('click', () => this.toggle(accordion));
            }
        });
    }

    toggle(accordion) {
        const isActive = accordion.classList.contains('active');
        
        // Close all accordions
        this.accordions.forEach(item => {
            item.classList.remove('active');
            const content = item.querySelector('.accordion-content');
            if (content) {
                content.style.maxHeight = null;
            }
        });

        // Open clicked accordion if it wasn't active
        if (!isActive) {
            accordion.classList.add('active');
            const content = accordion.querySelector('.accordion-content');
            if (content) {
                content.style.maxHeight = content.scrollHeight + 'px';
            }
        }
    }
}

// ====================================
// FORM VALIDATION
// ====================================
class FormValidator {
    constructor() {
        this.errors = [];
    }

    validateEmail(email) {
        if (!email) {
            return { valid: false, message: 'Email is required' };
        }
        if (!CONFIG.emailRegex.test(email)) {
            return { valid: false, message: 'Please enter a valid email address' };
        }
        return { valid: true };
    }

    validatePhone(phone) {
        if (!phone) {
            return { valid: false, message: 'Phone number is required' };
        }
        const cleaned = phone.replace(/\s/g, '');
        if (cleaned.length < 10) {
            return { valid: false, message: 'Phone number must be at least 10 digits' };
        }
        if (!CONFIG.phoneRegex.test(phone)) {
            return { valid: false, message: 'Please enter a valid phone number' };
        }
        return { valid: true };
    }

    validateRequired(value, fieldName) {
        if (!value || value.trim() === '') {
            return { valid: false, message: `${fieldName} is required` };
        }
        return { valid: true };
    }

    validateCheckboxGroup(name, formElement) {
        const checkboxes = formElement.querySelectorAll(`input[name="${name}"]:checked`);
        if (checkboxes.length === 0) {
            return { valid: false, message: 'Please select at least one option' };
        }
        return { valid: true };
    }

    showError(input, message) {
        // Remove existing error
        this.clearError(input);

        // Add error class
        input.classList.add('error');
        input.style.borderColor = 'var(--error)';

        // Create error message element
        const errorDiv = document.createElement('div');
        errorDiv.className = 'field-error';
        errorDiv.style.color = 'var(--error)';
        errorDiv.style.fontSize = 'var(--font-size-small)';
        errorDiv.style.marginTop = 'var(--spacing-xs)';
        errorDiv.textContent = message;

        // Insert after input
        input.parentNode.insertBefore(errorDiv, input.nextSibling);
    }

    clearError(input) {
        input.classList.remove('error');
        input.style.borderColor = '';
        
        const existingError = input.parentNode.querySelector('.field-error');
        if (existingError) {
            existingError.remove();
        }
    }

    clearAllErrors(form) {
        const inputs = form.querySelectorAll('input, select, textarea');
        inputs.forEach(input => this.clearError(input));
    }
}

// ====================================
// QUOTE FORM HANDLER
// ====================================
class QuoteForm {
    constructor() {
        this.form = document.getElementById('quoteForm');
        this.validator = new FormValidator();
        this.init();
    }

    init() {
        if (!this.form) return;

        this.form.addEventListener('submit', (e) => this.handleSubmit(e));

        // Real-time validation
        const inputs = this.form.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', () => this.validateField(input));
            input.addEventListener('input', () => {
                if (input.classList.contains('error')) {
                    this.validateField(input);
                }
            });
        });
    }

    validateField(input) {
        const name = input.name;
        const value = input.value;

        // Clear previous error
        this.validator.clearError(input);

        // Skip validation for optional fields
        if (!input.hasAttribute('required') && !value) {
            return true;
        }

        let result;

        switch (name) {
            case 'email':
                result = this.validator.validateEmail(value);
                break;
            case 'phone':
                result = this.validator.validatePhone(value);
                break;
            default:
                if (input.hasAttribute('required')) {
                    result = this.validator.validateRequired(value, input.previousElementSibling?.textContent || 'This field');
                } else {
                    result = { valid: true };
                }
        }

        if (!result.valid) {
            this.validator.showError(input, result.message);
            return false;
        }

        return true;
    }

    async handleSubmit(e) {
        e.preventDefault();

        // Clear all errors
        this.validator.clearAllErrors(this.form);

        // Validate all required fields
        let isValid = true;
        const requiredInputs = this.form.querySelectorAll('[required]');
        
        requiredInputs.forEach(input => {
            if (!this.validateField(input)) {
                isValid = false;
            }
        });

        // Validate product grade checkboxes
        const productGradeResult = this.validator.validateCheckboxGroup('productGrade', this.form);
        if (!productGradeResult.valid) {
            isValid = false;
            const checkboxGroup = this.form.querySelector('.checkbox-group');
            if (checkboxGroup) {
                const errorDiv = document.createElement('div');
                errorDiv.className = 'field-error';
                errorDiv.style.color = 'var(--error)';
                errorDiv.style.marginTop = 'var(--spacing-xs)';
                errorDiv.textContent = productGradeResult.message;
                checkboxGroup.parentNode.insertBefore(errorDiv, checkboxGroup.nextSibling);
            }
        }

        if (!isValid) {
            // Scroll to first error
            const firstError = this.form.querySelector('.error');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            return;
        }

        // Show loading state
        this.setLoadingState(true);

        // Collect form data
        const formData = this.collectFormData();

        try {
            // Simulate API call (replace with actual API endpoint)
            await this.submitToAPI(formData);
            
            // Show success message
            this.showSuccess(formData);
        } catch (error) {
            console.error('Form submission error:', error);
            this.showError();
        } finally {
            this.setLoadingState(false);
        }
    }

    collectFormData() {
        const formData = new FormData(this.form);
        const data = {};

        // Convert FormData to object
        for (let [key, value] of formData.entries()) {
            if (data[key]) {
                // Handle multiple values (checkboxes)
                if (Array.isArray(data[key])) {
                    data[key].push(value);
                } else {
                    data[key] = [data[key], value];
                }
            } else {
                data[key] = value;
            }
        }

        // Collect all checked product grades
        const productGrades = [];
        this.form.querySelectorAll('input[name="productGrade"]:checked').forEach(checkbox => {
            productGrades.push(checkbox.value);
        });
        data.productGrade = productGrades;

        // Collect all checked certifications
        const certifications = [];
        this.form.querySelectorAll('input[name="certifications"]:checked').forEach(checkbox => {
            certifications.push(checkbox.value);
        });
        data.certifications = certifications;

        return data;
    }

    async submitToAPI(data) {
        // Simulate API call
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                console.log('Form data submitted:', data);
                
                // Simulate success (90% success rate)
                if (Math.random() > 0.1) {
                    resolve({ success: true, referenceNumber: this.generateReferenceNumber() });
                } else {
                    reject(new Error('API Error'));
                }
            }, CONFIG.formSubmitDelay);
        });

        // Actual API call would look like:
        /*
        const response = await fetch(CONFIG.apiEndpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });

        if (!response.ok) {
            throw new Error('API request failed');
        }

        return await response.json();
        */
    }

    generateReferenceNumber() {
        const date = new Date();
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
        return `KMC-${year}${month}-${random}`;
    }

    setLoadingState(isLoading) {
        const submitBtn = this.form.querySelector('button[type="submit"]');
        const btnText = submitBtn.querySelector('.btn-text');
        const btnLoading = submitBtn.querySelector('.btn-loading');

        if (isLoading) {
            submitBtn.disabled = true;
            btnText.style.display = 'none';
            btnLoading.style.display = 'flex';
        } else {
            submitBtn.disabled = false;
            btnText.style.display = 'inline';
            btnLoading.style.display = 'none';
        }
    }

    showSuccess(data) {
        const formWrapper = document.querySelector('.quote-form-wrapper');
        const successDiv = document.getElementById('formSuccess');
        const referenceNumberSpan = document.getElementById('referenceNumber');

        if (formWrapper && successDiv) {
            // Hide form
            this.form.style.display = 'none';

            // Set reference number
            if (referenceNumberSpan) {
                referenceNumberSpan.textContent = this.generateReferenceNumber();
            }

            // Show success message
            successDiv.style.display = 'block';

            // Scroll to success message
            successDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });

            // Send confirmation email (in real implementation)
            this.sendConfirmationEmail(data);
        }
    }

    showError() {
        const formWrapper = document.querySelector('.quote-form-wrapper');
        const errorDiv = document.getElementById('formError');

        if (formWrapper && errorDiv) {
            // Hide form
            this.form.style.display = 'none';

            // Show error message
            errorDiv.style.display = 'block';

            // Scroll to error message
            errorDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }

    sendConfirmationEmail(data) {
        // In real implementation, this would trigger an email
        console.log('Sending confirmation email to:', data.email);
    }
}

// ====================================
// GENERAL CONTACT FORM HANDLER
// ====================================
class ContactForm {
    constructor() {
        this.form = document.getElementById('contactForm');
        this.validator = new FormValidator();
        this.init();
    }

    init() {
        if (!this.form) return;

        this.form.addEventListener('submit', (e) => this.handleSubmit(e));

        // Real-time validation
        const inputs = this.form.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', () => this.validateField(input));
        });
    }

    validateField(input) {
        const name = input.name;
        const value = input.value;

        this.validator.clearError(input);

        if (!input.hasAttribute('required') && !value) {
            return true;
        }

        let result;

        if (name === 'contactEmail') {
            result = this.validator.validateEmail(value);
        } else if (input.hasAttribute('required')) {
            result = this.validator.validateRequired(value, input.previousElementSibling?.textContent || 'This field');
        } else {
            result = { valid: true };
        }

        if (!result.valid) {
            this.validator.showError(input, result.message);
            return false;
        }

        return true;
    }

    async handleSubmit(e) {
        e.preventDefault();

        this.validator.clearAllErrors(this.form);

        let isValid = true;
        const requiredInputs = this.form.querySelectorAll('[required]');
        
        requiredInputs.forEach(input => {
            if (!this.validateField(input)) {
                isValid = false;
            }
        });

        if (!isValid) {
            const firstError = this.form.querySelector('.error');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            return;
        }

        const submitBtn = this.form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';

        try {
            const formData = new FormData(this.form);
            const data = Object.fromEntries(formData.entries());

            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            console.log('Contact form submitted:', data);

            // Show success message
            this.showSuccessMessage();
            
            // Reset form
            this.form.reset();
        } catch (error) {
            console.error('Contact form error:', error);
            alert('There was an error sending your message. Please try again or contact us directly.');
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
        }
    }

    showSuccessMessage() {
        const successDiv = document.createElement('div');
        successDiv.className = 'alert alert-success';
        successDiv.style.cssText = `
            background: #D4EDDA;
            border: 1px solid #C3E6CB;
            color: #155724;
            padding: 1rem;
            border-radius: 8px;
            margin-bottom: 1rem;
            animation: fadeIn 0.3s ease-in;
        `;
        successDiv.textContent = '✓ Thank you! Your message has been sent successfully. We\'ll get back to you within 24 hours.';

        this.form.parentNode.insertBefore(successDiv, this.form);

        setTimeout(() => {
            successDiv.remove();
        }, 5000);
    }
}

// ====================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ====================================
class ScrollAnimations {
    constructor() {
        this.observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        this.init();
    }

    init() {
        if (!('IntersectionObserver' in window)) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                    observer.unobserve(entry.target);
                }
            });
        }, this.observerOptions);

        // Observe elements
        const animatedElements = document.querySelectorAll(
            '.stat-card, .product-card, .process-step, .qa-card, .equipment-card, .faq-item'
        );

        animatedElements.forEach(el => {
            observer.observe(el);
        });
    }
}

// ====================================
// COUNTER ANIMATION FOR STATS
// ====================================
class CounterAnimation {
    constructor() {
        this.counters = document.querySelectorAll('.stat-number');
        this.init();
    }

    init() {
        if (this.counters.length === 0) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        this.counters.forEach(counter => observer.observe(counter));
    }

    animateCounter(element) {
        const text = element.textContent;
        const hasPlus = text.includes('+');
        const hasPercent = text.includes('%');
        const number = parseInt(text.replace(/[^\d]/g, ''));
        
        if (isNaN(number)) return;

        const duration = 2000;
        const increment = number / (duration / 16);
        let current = 0;

        const timer = setInterval(() => {
            current += increment;
            
            if (current >= number) {
                current = number;
                clearInterval(timer);
            }

            let displayValue = Math.floor(current).toString();
            
            if (hasPlus) displayValue += '+';
            if (hasPercent) displayValue += '%';

            element.textContent = displayValue;
        }, 16);
    }
}

// ====================================
// IMAGE LAZY LOADING
// ====================================
class LazyLoader {
    constructor() {
        this.images = document.querySelectorAll('img[data-src]');
        this.init();
    }

    init() {
        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        this.loadImage(entry.target);
                        observer.unobserve(entry.target);
                    }
                });
            });

            this.images.forEach(img => observer.observe(img));
        } else {
            // Fallback for older browsers
            this.images.forEach(img => this.loadImage(img));
        }
    }

    loadImage(img) {
        const src = img.getAttribute('data-src');
        if (!src) return;

        img.src = src;
        img.removeAttribute('data-src');
        img.classList.add('loaded');
    }
}

// ====================================
// BACK TO TOP BUTTON
// ====================================
class BackToTop {
    constructor() {
        this.createButton();
        this.init();
    }

    createButton() {
        const button = document.createElement('button');
        button.id = 'backToTop';
        button.innerHTML = '↑';
        button.setAttribute('aria-label', 'Back to top');
        button.style.cssText = `
            position: fixed;
            bottom: 100px;
            right: 30px;
            width: 50px;
            height: 50px;
            background: var(--primary-gradient);
            color: white;
            border: none;
            border-radius: 50%;
            font-size: 24px;
            cursor: pointer;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
            z-index: 999;
            box-shadow: var(--shadow-md);
        `;

        document.body.appendChild(button);
        this.button = button;
    }

    init() {
        window.addEventListener('scroll', () => this.toggleVisibility());
        this.button.addEventListener('click', () => this.scrollToTop());
    }

    toggleVisibility() {
        if (window.pageYOffset > 300) {
            this.button.style.opacity = '1';
            this.button.style.visibility = 'visible';
        } else {
            this.button.style.opacity = '0';
            this.button.style.visibility = 'hidden';
        }
    }

    scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
}

// ====================================
// PRODUCT FILTER (for Products Page)
// ====================================
class ProductFilter {
    constructor() {
        this.filterButtons = document.querySelectorAll('[data-filter]');
        this.products = document.querySelectorAll('.product-card');
        this.init();
    }

    init() {
        if (this.filterButtons.length === 0) return;

        this.filterButtons.forEach(button => {
            button.addEventListener('click', () => this.filter(button));
        });
    }

    filter(button) {
        const filterValue = button.getAttribute('data-filter');

        // Update active button
        this.filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        // Filter products
        this.products.forEach(product => {
            if (filterValue === 'all' || product.getAttribute('data-category') === filterValue) {
                product.style.display = 'block';
                setTimeout(() => {
                    product.style.opacity = '1';
                    product.style.transform = 'scale(1)';
                }, 10);
            } else {
                product.style.opacity = '0';
                product.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    product.style.display = 'none';
                }, 300);
            }
        });
    }
}

// ====================================
// PRICE CALCULATOR (Optional)
// ====================================
class PriceCalculator {
    constructor() {
        this.calculator = document.getElementById('priceCalculator');
        this.init();
    }

    init() {
        if (!this.calculator) return;

        const quantityInput = this.calculator.querySelector('#quantity');
        const gradeSelect = this.calculator.querySelector('#grade');
        const resultDiv = this.calculator.querySelector('#calculatedPrice');

        if (!quantityInput || !gradeSelect || !resultDiv) return;

        const calculate = () => {
            const quantity = parseFloat(quantityInput.value) || 0;
            const grade = gradeSelect.value;

            const prices = {
                pharmaceutical: 1200,
                cosmetic: 1000,
                food: 900
            };

            const basePrice = prices[grade] || 1000;
            
            // Volume discount
            let discount = 0;
            if (quantity >= 1000) discount = 0.15;
            else if (quantity >= 500) discount = 0.10;
            else if (quantity >= 100) discount = 0.05;

            const finalPrice = basePrice * (1 - discount);
            const total = finalPrice * quantity;

            resultDiv.innerHTML = `
                <p>Price per kg: ₹${finalPrice.toFixed(2)}</p>
                ${discount > 0 ? `<p>Discount: ${(discount * 100)}%</p>` : ''}
                <p><strong>Total: ₹${total.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</strong></p>
            `;
        };

        quantityInput.addEventListener('input', calculate);
        gradeSelect.addEventListener('change', calculate);
    }
}

// ====================================
// MODAL FUNCTIONALITY
// ====================================
class Modal {
    constructor(modalId) {
        this.modal = document.getElementById(modalId);
        this.init();
    }

    init() {
        if (!this.modal) return;

        const closeBtn = this.modal.querySelector('.modal-close');
        const overlay = this.modal.querySelector('.modal-overlay');

        if (closeBtn) {
            closeBtn.addEventListener('click', () => this.close());
        }

        if (overlay) {
            overlay.addEventListener('click', () => this.close());
        }

        // Close on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.modal.classList.contains('active')) {
                this.close();
            }
        });
    }

    open() {
        this.modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    close() {
        this.modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// ====================================
// FORM DATA PERSISTENCE (LocalStorage)
// ====================================
class FormPersistence {
    constructor(formId) {
        this.form = document.getElementById(formId);
        this.storageKey = `form_data_${formId}`;
        this.init();
    }

    init() {
        if (!this.form) return;

        // Load saved data
        this.loadFormData();

        // Save data on input
        const inputs = this.form.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.addEventListener('input', () => this.saveFormData());
        });

        // Clear data on successful submit
        this.form.addEventListener('submit', () => {
            setTimeout(() => this.clearFormData(), 3000);
        });
    }

    saveFormData() {
        const formData = new FormData(this.form);
        const data = {};

        for (let [key, value] of formData.entries()) {
            data[key] = value;
        }

        localStorage.setItem(this.storageKey, JSON.stringify(data));
    }

    loadFormData() {
        const savedData = localStorage.getItem(this.storageKey);
        
        if (!savedData) return;

        try {
            const data = JSON.parse(savedData);

            Object.keys(data).forEach(key => {
                const input = this.form.querySelector(`[name="${key}"]`);
                if (input) {
                    if (input.type === 'checkbox' || input.type === 'radio') {
                        if (input.value === data[key]) {
                            input.checked = true;
                        }
                    } else {
                        input.value = data[key];
                    }
                }
            });
        } catch (error) {
            console.error('Error loading form data:', error);
        }
    }

    clearFormData() {
        localStorage.removeItem(this.storageKey);
    }
}

// ====================================
// COPY TO CLIPBOARD
// ====================================
class CopyToClipboard {
    constructor() {
        this.copyButtons = document.querySelectorAll('[data-copy]');
        this.init();
    }

    init() {
        this.copyButtons.forEach(button => {
            button.addEventListener('click', () => this.copy(button));
        });
    }

    async copy(button) {
        const text = button.getAttribute('data-copy');
        
        try {
            await navigator.clipboard.writeText(text);
            this.showFeedback(button, 'Copied!');
        } catch (error) {
            // Fallback for older browsers
            this.fallbackCopy(text);
            this.showFeedback(button, 'Copied!');
        }
    }

    fallbackCopy(text) {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
    }

    showFeedback(button, message) {
        const originalText = button.textContent;
        button.textContent = message;
        button.disabled = true;

        setTimeout(() => {
            button.textContent = originalText;
            button.disabled = false;
        }, 2000);
    }
}

// ====================================
// PRINT FUNCTIONALITY
// ====================================
class PrintPage {
    constructor() {
        this.printButtons = document.querySelectorAll('[data-print]');
        this.init();
    }

    init() {
        this.printButtons.forEach(button => {
            button.addEventListener('click', () => window.print());
        });
    }
}

// ====================================
// SEARCH FUNCTIONALITY
// ====================================
class Search {
    constructor() {
        this.searchInput = document.getElementById('searchInput');
        this.searchableContent = document.querySelectorAll('[data-searchable]');
        this.init();
    }

    init() {
        if (!this.searchInput) return;

        this.searchInput.addEventListener('input', (e) => this.handleSearch(e.target.value));
    }

    handleSearch(query) {
        const searchTerm = query.toLowerCase().trim();

        if (!searchTerm) {
            this.searchableContent.forEach(item => {
                item.style.display = '';
            });
            return;
        }

        this.searchableContent.forEach(item => {
            const text = item.textContent.toLowerCase();
            
            if (text.includes(searchTerm)) {
                item.style.display = '';
                this.highlightText(item, searchTerm);
            } else {
                item.style.display = 'none';
            }
        });
    }

    highlightText(element, searchTerm) {
        // Simple highlight implementation
        const text = element.textContent;
        const regex = new RegExp(`(${searchTerm})`, 'gi');
        const highlighted = text.replace(regex, '<mark>$1</mark>');
        
        // Note: This is a simplified version. In production, use a proper highlighting library
        // to avoid XSS vulnerabilities
    }
}

// ====================================
// INITIALIZE ALL COMPONENTS
// ====================================
document.addEventListener('DOMContentLoaded', () => {
    // Core functionality
    new MobileNav();
    new StickyHeader();
    new SmoothScroll();
    new Accordion('.accordion-item');
    
    // Forms
    new QuoteForm();
    new ContactForm();
    new FormPersistence('quoteForm');
    
    // Animations
    new ScrollAnimations();
    new CounterAnimation();
    new LazyLoader();
    
    // UI Components
    new BackToTop();
    new ProductFilter();
    new PriceCalculator();
    new CopyToClipboard();
    new PrintPage();
    new Search();

    // Initialize modals if they exist
    const modalIds = ['sampleModal', 'contactModal'];
    modalIds.forEach(id => {
        if (document.getElementById(id)) {
            new Modal(id);
        }
    });

    // Log initialization
    console.log('🌿 Kanpur Menthol Crystals - Website Initialized');
});

// ====================================
// UTILITY FUNCTIONS
// ====================================

// Debounce function
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Format currency
function formatCurrency(amount, currency = 'INR') {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: currency,
        minimumFractionDigits: 0,
        maximumFractionDigits: 2
    }).format(amount);
}

// Format date
function formatDate(date) {
    return new Intl.DateTimeFormat('en-IN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    }).format(new Date(date));
}

// ====================================
// EXPORT FOR MODULE USAGE (if needed)
// ====================================
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        MobileNav,
        StickyHeader,
        SmoothScroll,
        Accordion,
        FormValidator,
        QuoteForm,
        ContactForm,
        ScrollAnimations,
        CounterAnimation,
        LazyLoader,
        BackToTop,
        ProductFilter,
        PriceCalculator,
        Modal,
        FormPersistence,
        CopyToClipboard,
        PrintPage,
        Search
    };
}