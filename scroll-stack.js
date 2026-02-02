/**
 * Scroll Stack Effect for Experience Section
 * Based on ReactBits implementation - exact port from React to vanilla JS
 */

(function () {
    'use strict';

    // Configuration (matching ReactBits defaults)
    const CONFIG = {
        itemDistance: 100,           // Margin between cards
        itemScale: 0.03,             // 3% scale difference between stacked items
        itemStackDistance: 30,       // 30px offset between stacked items
        stackPosition: '20%',        // Pin position from top
        scaleEndPosition: '10%',     // Where scaling completes
        baseScale: 0.85,             // Base scale for first stacked item
    };

    // Get all stack cards
    const stackContainer = document.getElementById('experienceStack');

    if (!stackContainer) {
        console.warn('Scroll stack container not found');
        return;
    }

    const stackCards = Array.from(stackContainer.querySelectorAll('.stack-card'));

    if (stackCards.length === 0) {
        console.warn('No stack cards found');
        return;
    }

    // Cache for card data
    const cardData = [];
    const lastTransforms = new Map();
    let isUpdating = false;

    /**
     * Parse percentage values
     */
    function parsePercentage(value, containerHeight) {
        if (typeof value === 'string' && value.includes('%')) {
            return (parseFloat(value) / 100) * containerHeight;
        }
        return parseFloat(value);
    }

    /**
     * Calculate progress between two points
     */
    function calculateProgress(scrollTop, start, end) {
        if (scrollTop < start) return 0;
        if (scrollTop > end) return 1;
        return (scrollTop - start) / (end - start);
    }

    /**
     * Get element offset from top of document
     */
    function getElementOffset(element) {
        const rect = element.getBoundingClientRect();
        return rect.top + window.scrollY;
    }

    /**
     * Initialize card data
     */
    function initializeCards() {
        stackCards.forEach((card, i) => {
            // Set card spacing
            if (i < stackCards.length - 1) {
                card.style.marginBottom = `${CONFIG.itemDistance}px`;
            }

            // Set transform properties
            card.style.willChange = 'transform, filter';
            card.style.transformOrigin = 'top center';
            card.style.backfaceVisibility = 'hidden';
            card.style.transform = 'translateZ(0)';

            // Store card data
            cardData.push({
                element: card,
                index: i,
                offsetTop: getElementOffset(card)
            });
        });
    }

    /**
     * Update card transforms based on scroll position
     */
    function updateCardTransforms() {
        if (isUpdating) return;
        isUpdating = true;

        const scrollTop = window.scrollY;
        const containerHeight = window.innerHeight;
        const stackPositionPx = parsePercentage(CONFIG.stackPosition, containerHeight);
        const scaleEndPositionPx = parsePercentage(CONFIG.scaleEndPosition, containerHeight);

        // Get end element for pin release
        const endElement = document.querySelector('.scroll-stack-end');
        const endElementTop = endElement ? getElementOffset(endElement) : Infinity;

        cardData.forEach((data, i) => {
            const card = data.element;
            const cardTop = data.offsetTop;

            // Calculate trigger points
            const triggerStart = cardTop - stackPositionPx - CONFIG.itemStackDistance * i;
            const triggerEnd = cardTop - scaleEndPositionPx;
            const pinStart = cardTop - stackPositionPx - CONFIG.itemStackDistance * i;
            const pinEnd = endElementTop - containerHeight / 2;

            // Calculate scale based on scroll progress
            const scaleProgress = calculateProgress(scrollTop, triggerStart, triggerEnd);
            const targetScale = CONFIG.baseScale + i * CONFIG.itemScale;
            const scale = 1 - scaleProgress * (1 - targetScale);

            // Calculate translateY for pinning
            let translateY = 0;
            const isPinned = scrollTop >= pinStart && scrollTop <= pinEnd;

            if (isPinned) {
                // Card is pinned - follow scroll
                translateY = scrollTop - cardTop + stackPositionPx + CONFIG.itemStackDistance * i;
            } else if (scrollTop > pinEnd) {
                // Card has passed pin end - stay at final position
                translateY = pinEnd - cardTop + stackPositionPx + CONFIG.itemStackDistance * i;
            }
            // else: card hasn't reached pin start - translateY stays 0

            // Round values for performance
            const newTransform = {
                translateY: Math.round(translateY * 100) / 100,
                scale: Math.round(scale * 1000) / 1000
            };

            // Only update if changed significantly
            const lastTransform = lastTransforms.get(i);
            const hasChanged = !lastTransform ||
                Math.abs(lastTransform.translateY - newTransform.translateY) > 0.1 ||
                Math.abs(lastTransform.scale - newTransform.scale) > 0.001;

            if (hasChanged) {
                const transform = `translate3d(0, ${newTransform.translateY}px, 0) scale(${newTransform.scale})`;
                card.style.transform = transform;
                lastTransforms.set(i, newTransform);
            }
        });

        isUpdating = false;
    }

    /**
     * Recalculate card positions on resize
     */
    function handleResize() {
        cardData.forEach((data) => {
            data.offsetTop = getElementOffset(data.element);
        });
        requestUpdate();
    }

    /**
     * Request animation frame update
     */
    let ticking = false;

    function requestUpdate() {
        if (!ticking) {
            requestAnimationFrame(() => {
                updateCardTransforms();
                ticking = false;
            });
            ticking = true;
        }
    }

    // Initialize
    initializeCards();

    // Attach event listeners
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', handleResize);

    // Initial update
    updateCardTransforms();

    console.log('Scroll stack effect initialized with', stackCards.length, 'cards');
})();
