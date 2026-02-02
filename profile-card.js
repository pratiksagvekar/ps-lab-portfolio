/**
 * Profile Card 3D Tilt Effect
 * Adds interactive 3D tilt animation based on mouse movement
 */

(function () {
    'use strict';

    // Configuration
    const CONFIG = {
        maxTilt: 15,        // Maximum tilt angle in degrees
        perspective: 1000,  // Perspective value for 3D effect
        scale: 1.05,        // Scale on hover
        speed: 400,         // Transition speed in ms
        easing: 'cubic-bezier(0.03, 0.98, 0.52, 0.99)',
        glare: true,        // Enable glare effect
        glareMaxOpacity: 0.3
    };

    // Get the profile card element
    const profileCard = document.getElementById('profileCard');

    if (!profileCard) {
        console.warn('Profile card element not found');
        return;
    }

    // Add glare element if enabled
    let glareElement;
    if (CONFIG.glare) {
        glareElement = document.createElement('div');
        glareElement.className = 'profile-card-glare';
        glareElement.style.cssText = `
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.3) 0%, transparent 50%);
      opacity: 0;
      pointer-events: none;
      z-index: 10;
      transition: opacity ${CONFIG.speed}ms ${CONFIG.easing};
      mix-blend-mode: overlay;
    `;
        profileCard.appendChild(glareElement);
    }

    // Mouse enter handler
    function handleMouseEnter() {
        profileCard.style.transition = `transform ${CONFIG.speed}ms ${CONFIG.easing}`;
    }

    // Mouse move handler
    function handleMouseMove(e) {
        const rect = profileCard.getBoundingClientRect();
        const cardWidth = rect.width;
        const cardHeight = rect.height;

        // Calculate mouse position relative to card center
        const centerX = rect.left + cardWidth / 2;
        const centerY = rect.top + cardHeight / 2;
        const mouseX = e.clientX - centerX;
        const mouseY = e.clientY - centerY;

        // Calculate rotation angles
        const rotateX = (mouseY / cardHeight) * CONFIG.maxTilt * -1;
        const rotateY = (mouseX / cardWidth) * CONFIG.maxTilt;

        // Apply 3D transform
        profileCard.style.transform = `
      perspective(${CONFIG.perspective}px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      scale3d(${CONFIG.scale}, ${CONFIG.scale}, ${CONFIG.scale})
    `;

        // Update glare effect
        if (CONFIG.glare && glareElement) {
            const glareX = (mouseX / cardWidth) * 100;
            const glareY = (mouseY / cardHeight) * 100;

            glareElement.style.background = `
        radial-gradient(
          circle at ${50 + glareX}% ${50 + glareY}%,
          rgba(255, 255, 255, ${CONFIG.glareMaxOpacity}) 0%,
          transparent 50%
        )
      `;
            glareElement.style.opacity = '1';
        }
    }

    // Mouse leave handler
    function handleMouseLeave() {
        profileCard.style.transition = `transform ${CONFIG.speed}ms ${CONFIG.easing}`;
        profileCard.style.transform = `
      perspective(${CONFIG.perspective}px)
      rotateX(0deg)
      rotateY(0deg)
      scale3d(1, 1, 1)
    `;

        // Hide glare
        if (CONFIG.glare && glareElement) {
            glareElement.style.opacity = '0';
        }
    }

    // Attach event listeners
    profileCard.addEventListener('mouseenter', handleMouseEnter);
    profileCard.addEventListener('mousemove', handleMouseMove);
    profileCard.addEventListener('mouseleave', handleMouseLeave);

    // Initialize card with proper perspective
    profileCard.style.transformStyle = 'preserve-3d';
    profileCard.style.transition = `transform ${CONFIG.speed}ms ${CONFIG.easing}`;

    console.log('Profile card 3D tilt effect initialized');
})();
