/**
 * Magnetic Hover & 3D Tilt Effect for Capability Cards
 * Creates interactive cards that respond to mouse movement
 */

(function () {
    'use strict';

    // Configuration
    const CONFIG = {
        tiltStrength: 15,        // Maximum tilt angle in degrees
        magneticStrength: 0.3,   // Magnetic pull strength (0-1)
        smoothing: 0.15,         // Animation smoothing (lower = smoother)
    };

    // Get all capability cards
    const capabilityCards = document.querySelectorAll('.capability-card');

    if (capabilityCards.length === 0) {
        return;
    }

    // Initialize each card
    capabilityCards.forEach(card => {
        const cardInner = card.querySelector('.capability-card-inner');

        // Store current transform values
        let currentX = 0;
        let currentY = 0;
        let targetX = 0;
        let targetY = 0;
        let isAnimating = false;

        /**
         * Handle mouse move over card
         */
        function handleMouseMove(e) {
            const rect = card.getBoundingClientRect();
            const cardCenterX = rect.left + rect.width / 2;
            const cardCenterY = rect.top + rect.height / 2;

            // Calculate mouse position relative to card center (-1 to 1)
            const mouseX = (e.clientX - cardCenterX) / (rect.width / 2);
            const mouseY = (e.clientY - cardCenterY) / (rect.height / 2);

            // Calculate tilt angles
            targetX = -mouseY * CONFIG.tiltStrength;
            targetY = mouseX * CONFIG.tiltStrength;

            // Calculate magnetic offset
            const magneticX = mouseX * rect.width * CONFIG.magneticStrength;
            const magneticY = mouseY * rect.height * CONFIG.magneticStrength;

            // Apply magnetic offset to card
            card.style.transform = `translate(${magneticX}px, ${magneticY}px)`;

            // Start animation loop if not already running
            if (!isAnimating) {
                isAnimating = true;
                animate();
            }
        }

        /**
         * Handle mouse leave
         */
        function handleMouseLeave() {
            targetX = 0;
            targetY = 0;
            card.style.transform = 'translate(0, 0)';

            if (!isAnimating) {
                isAnimating = true;
                animate();
            }
        }

        /**
         * Smooth animation loop
         */
        function animate() {
            // Lerp (linear interpolation) for smooth transitions
            currentX += (targetX - currentX) * CONFIG.smoothing;
            currentY += (targetY - currentY) * CONFIG.smoothing;

            // Apply 3D transform
            cardInner.style.transform = `
        perspective(1000px)
        rotateX(${currentX}deg)
        rotateY(${currentY}deg)
        scale3d(1.02, 1.02, 1.02)
      `;

            // Continue animation if not at target
            if (Math.abs(targetX - currentX) > 0.1 || Math.abs(targetY - currentY) > 0.1) {
                requestAnimationFrame(animate);
            } else {
                isAnimating = false;
                // Reset to exact target values
                currentX = targetX;
                currentY = targetY;
                if (targetX === 0 && targetY === 0) {
                    cardInner.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
                }
            }
        }

        // Attach event listeners
        card.addEventListener('mousemove', handleMouseMove);
        card.addEventListener('mouseleave', handleMouseLeave);
    });

    console.log('Magnetic hover effect initialized for', capabilityCards.length, 'cards');
})();
