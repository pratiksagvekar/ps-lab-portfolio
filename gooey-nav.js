/**
 * Gooey Navigation Effect
 * Morphing blob that follows active/hovered menu items
 */

(function () {
    'use strict';

    const navMenu = document.querySelector('.nav-menu');
    const navBlob = document.querySelector('.nav-blob');
    const navLinks = document.querySelectorAll('.nav-menu a');

    if (!navMenu || !navBlob || navLinks.length === 0) {
        console.warn('Gooey nav elements not found');
        return;
    }

    /**
     * Update blob position and size to match target link
     */
    function updateBlob(link) {
        const linkRect = link.getBoundingClientRect();
        const menuRect = navMenu.getBoundingClientRect();

        // Calculate position relative to nav-menu
        const left = linkRect.left - menuRect.left;
        const width = linkRect.width;

        // Update blob
        navBlob.style.left = `${left}px`;
        navBlob.style.width = `${width}px`;
    }

    /**
     * Initialize blob position on active link
     */
    function initBlob() {
        const activeLink = document.querySelector('.nav-menu a.active');
        if (activeLink) {
            updateBlob(activeLink);
        } else if (navLinks.length > 0) {
            // Default to first link if no active link
            updateBlob(navLinks[0]);
        }
    }

    /**
     * Handle link hover
     */
    navLinks.forEach(link => {
        link.addEventListener('mouseenter', () => {
            updateBlob(link);
        });
    });

    /**
     * Return to active link when mouse leaves menu
     */
    navMenu.addEventListener('mouseleave', () => {
        const activeLink = document.querySelector('.nav-menu a.active');
        if (activeLink) {
            updateBlob(activeLink);
        }
    });

    /**
     * Update active state on click
     */
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            // Add active class to clicked link
            link.classList.add('active');
            updateBlob(link);
        });
    });

    /**
     * Update blob position on window resize
     */
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            const activeLink = document.querySelector('.nav-menu a.active');
            if (activeLink) {
                updateBlob(activeLink);
            }
        }, 100);
    });

    // Initialize on load
    window.addEventListener('load', initBlob);
    // Also initialize immediately in case load event already fired
    if (document.readyState === 'complete') {
        initBlob();
    }

    console.log('Gooey navigation initialized');
})();
