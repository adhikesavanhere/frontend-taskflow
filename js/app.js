/**
 * TaskFlow Landing Page Core JS
 * Handles Theme Toggle, Mobile Navigation, Form Validation, and Blog API Fetching
 */

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initMobileMenu();
    initFormValidation();
    fetchBlogPosts();
});

/* ==========================================
   Theme Management (Light/Dark Mode)
   ========================================== */
function initTheme() {
    const themeToggleBtn = document.getElementById('theme-toggle');
    if (!themeToggleBtn) return;

    // Check localStorage or system preference
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    // Set initial theme
    if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
        document.documentElement.setAttribute('data-theme', 'dark');
        updateThemeToggleIcon(themeToggleBtn, 'dark');
    } else {
        document.documentElement.setAttribute('data-theme', 'light');
        updateThemeToggleIcon(themeToggleBtn, 'light');
    }

    // Toggle theme on button click
    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeToggleIcon(themeToggleBtn, newTheme);
    });
}

function updateThemeToggleIcon(btn, theme) {
    const sunIcon = btn.querySelector('.sun-icon');
    const moonIcon = btn.querySelector('.moon-icon');
    
    if (theme === 'dark') {
        if (sunIcon) sunIcon.style.display = 'block';
        if (moonIcon) moonIcon.style.display = 'none';
        btn.setAttribute('aria-label', 'Switch to light mode');
    } else {
        if (sunIcon) sunIcon.style.display = 'none';
        if (moonIcon) moonIcon.style.display = 'block';
        btn.setAttribute('aria-label', 'Switch to dark mode');
    }
}

/* ==========================================
   Mobile Navigation Menu
   ========================================== */
function initMobileMenu() {
    const menuToggle = document.getElementById('mobile-menu-toggle');
    const navLinks = document.getElementById('nav-links');
    const navItems = navLinks ? navLinks.querySelectorAll('a') : [];

    if (!menuToggle || !navLinks) return;

    // Toggle nav active state
    menuToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
        toggleMenu(!expanded);
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (navLinks.classList.contains('active') && !navLinks.contains(e.target) && !menuToggle.contains(e.target)) {
            toggleMenu(false);
        }
    });

    // Close menu on navigation link clicks (helpful for single-page jumps)
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            toggleMenu(false);
        });
    });

    function toggleMenu(isOpen) {
        menuToggle.setAttribute('aria-expanded', isOpen);
        navLinks.classList.toggle('active', isOpen);
        menuToggle.classList.toggle('active', isOpen);
        
        // Prevent body scroll when menu is active on mobile
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    }
}

/* ==========================================
   Contact Form Validation
   ========================================== */
function initFormValidation() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const fields = [
        { id: 'name', name: 'Name', validator: val => val.trim().length > 0, errorMsg: 'Name is required.' },
        { id: 'email', name: 'Email', validator: validateEmail, errorMsg: 'Please enter a valid email address.' },
        { id: 'message', name: 'Message', validator: val => val.trim().length > 0, errorMsg: 'Message is required.' }
    ];

    // Add input event listeners for real-time validation clearing
    fields.forEach(field => {
        const input = document.getElementById(field.id);
        if (!input) return;

        input.addEventListener('input', () => {
            clearFieldError(input);
        });
        
        input.addEventListener('blur', () => {
            validateField(field, input);
        });
    });

    // Form submit listener
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let isFormValid = true;

        fields.forEach(field => {
            const input = document.getElementById(field.id);
            if (input) {
                const isValid = validateField(field, input);
                if (!isValid) isFormValid = false;
            }
        });

        if (isFormValid) {
            // Simulated submission success
            showFormSuccess(form);
        }
    });
}

function validateField(field, input) {
    const value = input.value;
    const isValid = field.validator(value);
    
    if (!isValid) {
        showFieldError(input, field.errorMsg);
        return false;
    } else {
        clearFieldError(input);
        return true;
    }
}

function showFieldError(input, msg) {
    const formGroup = input.closest('.form-group');
    if (!formGroup) return;

    formGroup.classList.add('error');
    let errorEl = formGroup.querySelector('.error-message');
    if (!errorEl) {
        errorEl = document.createElement('span');
        errorEl.className = 'error-message';
        errorEl.setAttribute('role', 'alert');
        formGroup.appendChild(errorEl);
    }
    errorEl.textContent = msg;
    input.setAttribute('aria-invalid', 'true');
}

function clearFieldError(input) {
    const formGroup = input.closest('.form-group');
    if (!formGroup) return;

    formGroup.classList.remove('error');
    const errorEl = formGroup.querySelector('.error-message');
    if (errorEl) {
        errorEl.remove();
    }
    input.setAttribute('aria-invalid', 'false');
}

function validateEmail(email) {
    // Standard robust email regex
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(String(email).toLowerCase().trim());
}

function showFormSuccess(form) {
    const formContainer = form.parentElement;
    const originalContent = formContainer.innerHTML;
    
    // Create clean, beautiful animated success block
    formContainer.innerHTML = `
        <div class="form-success-state" style="text-align: center; padding: 3rem 1.5rem; animation: fadeIn 0.5s ease-out;">
            <div class="success-icon-wrapper" style="margin-bottom: 1.5rem;">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="success-checkmark" style="color: var(--color-success);">
                    <circle cx="12" cy="12" r="10"></circle>
                    <path d="m9 12 2 2 4-4"></path>
                </svg>
            </div>
            <h3 style="font-size: 1.5rem; margin-bottom: 0.5rem; color: var(--color-text-primary);">Message Sent Successfully!</h3>
            <p style="color: var(--color-text-secondary); margin-bottom: 2rem;">Thank you for contacting TaskFlow. Our team will get back to you within 24 hours.</p>
            <button id="reset-form-btn" class="btn btn-secondary">Send Another Message</button>
        </div>
    `;

    document.getElementById('reset-form-btn').addEventListener('click', () => {
        formContainer.innerHTML = originalContent;
        // Re-initialize validation since inputs were replaced
        initFormValidation();
    });
}

/* ==========================================
   Blog API Fetching
   ========================================== */
async function fetchBlogPosts() {
    const container = document.getElementById('blog-posts-grid');
    if (!container) return;

    // Show skeletons
    renderSkeletons(container, 6);

    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const posts = await response.json();
        // Get the latest 6 posts (since jsonplaceholder has 100 posts, let's take the first 6)
        const latestPosts = posts.slice(0, 6);
        
        // Wait a slight fraction for visual smoother transition
        setTimeout(() => {
            renderBlogPosts(container, latestPosts);
        }, 600);
        
    } catch (error) {
        console.error('Error fetching blog posts:', error);
        renderErrorState(container);
    }
}

function renderSkeletons(container, count) {
    container.innerHTML = '';
    for (let i = 0; i < count; i++) {
        const skeleton = document.createElement('div');
        skeleton.className = 'blog-card skeleton-card';
        skeleton.innerHTML = `
            <div class="skeleton skeleton-img"></div>
            <div class="blog-card-content">
                <div class="skeleton skeleton-tag"></div>
                <div class="skeleton skeleton-title"></div>
                <div class="skeleton skeleton-text"></div>
                <div class="skeleton skeleton-text short"></div>
                <div class="skeleton skeleton-link"></div>
            </div>
        `;
        container.appendChild(skeleton);
    }
}

function renderBlogPosts(container, posts) {
    container.innerHTML = '';
    
    // Aesthetic tags to simulate a realistic blog categories
    const categories = ['Productivity', 'Collaboration', 'Engineering', 'Company News', 'Design', 'Customer Success'];
    
    posts.forEach((post, index) => {
        const card = document.createElement('article');
        card.className = 'blog-card';
        card.innerHTML = `
            <div class="blog-image-placeholder">
                <div class="gradient-overlay"></div>
                <span class="blog-category">${categories[index % categories.length]}</span>
            </div>
            <div class="blog-card-content">
                <h3 class="blog-post-title">${capitalizeFirstLetter(post.title)}</h3>
                <p class="blog-post-excerpt">${capitalizeFirstLetter(post.body).substring(0, 110)}...</p>
                <a href="#blog" class="blog-read-more" aria-label="Read more about ${post.title}">
                    Read Article 
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                </a>
            </div>
        `;
        container.appendChild(card);
    });
}

function renderErrorState(container) {
    container.innerHTML = `
        <div class="blog-error-state" style="grid-column: 1 / -1; text-align: center; padding: 4rem 1.5rem; background: var(--color-card-bg); border: 1px solid var(--color-border); border-radius: 1rem;">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--color-danger); margin-bottom: 1rem;">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="8" x2="12" y2="12"></line>
                <line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
            <h4 style="font-size: 1.25rem; margin-bottom: 0.5rem; color: var(--color-text-primary);">Failed to Load Blog Posts</h4>
            <p style="color: var(--color-text-secondary); margin-bottom: 1.5rem;">There was a problem fetching the latest articles. Please check your connection.</p>
            <button id="retry-blog-btn" class="btn btn-secondary btn-sm">Try Again</button>
        </div>
    `;
    
    const retryBtn = document.getElementById('retry-blog-btn');
    if (retryBtn) {
        retryBtn.addEventListener('click', fetchBlogPosts);
    }
}

function capitalizeFirstLetter(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
}
