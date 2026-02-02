/**
 * Custom Cursor - Minimal Dot + Ring (Hero Section Only)
 * Premium portfolios reduce noise, not add it.
 */

class CustomCursor {
    constructor() {
        this.cursor = null;
        this.cursorDot = null;
        this.isActive = false;
        this.mouseX = 0;
        this.mouseY = 0;
        this.cursorX = 0;
        this.cursorY = 0;
        this.dotX = 0;
        this.dotY = 0;
        this.heroSection = null;

        // Check if desktop
        this.isDesktop = window.innerWidth >= 1024 && !('ontouchstart' in window);

        if (this.isDesktop) {
            this.init();
        }
    }

    init() {
        // Get hero section
        this.heroSection = document.getElementById('hero');
        if (!this.heroSection) return;

        // Create cursor elements
        this.createCursorElements();

        // Event listeners
        this.setupEventListeners();

        // Start animation loop
        this.animate();
    }

    createCursorElements() {
        // Main cursor ring (larger, slower)
        this.cursor = document.createElement('div');
        this.cursor.className = 'custom-cursor';
        this.cursor.style.cssText = `
      position: fixed;
      width: 32px;
      height: 32px;
      border: 1px solid rgba(157, 143, 184, 0.5);
      border-radius: 50%;
      pointer-events: none;
      z-index: 9999;
      transition: opacity 0.3s ease, transform 0.2s ease;
      opacity: 0;
      transform: translate(-50%, -50%);
    `;

        // Cursor dot (smaller, faster)
        this.cursorDot = document.createElement('div');
        this.cursorDot.className = 'custom-cursor-dot';
        this.cursorDot.style.cssText = `
      position: fixed;
      width: 4px;
      height: 4px;
      background: rgba(157, 143, 184, 0.9);
      border-radius: 50%;
      pointer-events: none;
      z-index: 10000;
      transition: opacity 0.3s ease;
      opacity: 0;
      transform: translate(-50%, -50%);
    `;

        document.body.appendChild(this.cursor);
        document.body.appendChild(this.cursorDot);
    }

    setupEventListeners() {
        // Mouse move
        document.addEventListener('mousemove', (e) => {
            this.mouseX = e.clientX;
            this.mouseY = e.clientY;

            // Check if mouse is in hero section
            const heroRect = this.heroSection.getBoundingClientRect();
            const isInHero = (
                e.clientY >= heroRect.top &&
                e.clientY <= heroRect.bottom
            );

            if (isInHero && !this.isActive) {
                this.activate();
            } else if (!isInHero && this.isActive) {
                this.deactivate();
            }
        });

        // Interactive element hover (scale ring)
        document.addEventListener('mouseover', (e) => {
            if (e.target.matches('a, button, .btn, .hero-photo-frame')) {
                this.cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
            }
        });

        document.addEventListener('mouseout', (e) => {
            if (e.target.matches('a, button, .btn, .hero-photo-frame')) {
                this.cursor.style.transform = 'translate(-50%, -50%) scale(1)';
            }
        });
    }

    activate() {
        this.isActive = true;
        this.cursor.style.opacity = '1';
        this.cursorDot.style.opacity = '1';
        document.body.style.cursor = 'none';
    }

    deactivate() {
        this.isActive = false;
        this.cursor.style.opacity = '0';
        this.cursorDot.style.opacity = '0';
        document.body.style.cursor = 'auto';
    }

    animate() {
        // Smooth follow with easing
        const ease = 0.12;
        const dotEase = 0.25;

        // Main cursor ring (slower, smooth)
        this.cursorX += (this.mouseX - this.cursorX) * ease;
        this.cursorY += (this.mouseY - this.cursorY) * ease;

        // Dot (faster, more responsive)
        this.dotX += (this.mouseX - this.dotX) * dotEase;
        this.dotY += (this.mouseY - this.dotY) * dotEase;

        // Apply positions
        this.cursor.style.left = `${this.cursorX}px`;
        this.cursor.style.top = `${this.cursorY}px`;
        this.cursorDot.style.left = `${this.dotX}px`;
        this.cursorDot.style.top = `${this.dotY}px`;

        requestAnimationFrame(() => this.animate());
    }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new CustomCursor();
    });
} else {
    new CustomCursor();
}
