/**
 * Main JavaScript - Scroll animations and interactions
 */

class PortfolioApp {
    constructor() {
        this.navbar = document.querySelector('.navbar');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.sections = document.querySelectorAll('.section');

        this.init();
    }

    init() {
        this.setupScrollAnimations();
        this.setupNavbar();
        this.setupSmoothScroll();
    }

    /**
     * Setup Intersection Observer for scroll-triggered animations
     */
    setupScrollAnimations() {
        const observerOptions = {
            // Higher threshold for better detection
            threshold: 0.15,
            // Negative top margin triggers animations BEFORE entering viewport
            // This eliminates the delayed appearance issue
            rootMargin: '-150px 0px 0px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                // Add active class when entering viewport
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                } else {
                    // Remove active class when scrolling back up
                    // This allows re-animation for better UX
                    entry.target.classList.remove('active');
                }
            });
        }, observerOptions);

        // Observe all elements with 'reveal' class
        document.querySelectorAll('.reveal').forEach(el => {
            observer.observe(el);
        });
    }

    /**
     * Setup navbar background change on scroll
     */
    setupNavbar() {
        let lastScroll = 0;

        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;

            // Add background when scrolled down
            if (currentScroll > 100) {
                this.navbar?.classList.add('scrolled');
            } else {
                this.navbar?.classList.remove('scrolled');
            }

            lastScroll = currentScroll;
        });
    }

    /**
     * Setup smooth scrolling for navigation links
     */
    setupSmoothScroll() {
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();

                const targetId = link.getAttribute('href');
                const targetSection = document.querySelector(targetId);

                if (targetSection) {
                    const offsetTop = targetSection.offsetTop - 80; // Account for navbar height

                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
}

/**
 * Utility: Debounce function for performance
 */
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

/**
 * Initialize app when DOM is ready
 */
document.addEventListener('DOMContentLoaded', () => {
    new PortfolioApp();

    // Removed stagger delays to eliminate perceived lag
    // Animations now trigger immediately when threshold is met
});

/**
 * Performance optimization: Reduce animations on low-end devices
 */
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.style.setProperty('--transition-base', '0ms');
    document.documentElement.style.setProperty('--transition-slow', '0ms');
}
