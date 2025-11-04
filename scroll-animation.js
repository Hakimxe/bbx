/**
 * Scroll Animation System
 * Uses Intersection Observer API for performance-optimized scroll animations
 */

(function() {
    'use strict';

    // Configuration
    const CONFIG = {
        threshold: 0.15,        // Trigger when 15% of element is visible
        rootMargin: '0px 0px -50px 0px'  // Trigger slightly before element enters viewport
    };

    /**
     * Initialize the scroll animation observer
     */
    function initScrollAnimations() {
        // Check if Intersection Observer is supported
        if (!('IntersectionObserver' in window)) {
            console.warn('Intersection Observer not supported. Animations will be disabled.');
            // Fallback: show all elements immediately
            const elements = document.querySelectorAll('.scroll-animate');
            elements.forEach(el => el.classList.add('active'));
            return;
        }

        // Get all elements with scroll-animate class
        const animatedElements = document.querySelectorAll('.scroll-animate');

        // Create the observer
        const observer = new IntersectionObserver(handleIntersection, {
            threshold: CONFIG.threshold,
            rootMargin: CONFIG.rootMargin
        });

        // Observe each element
        animatedElements.forEach(element => {
            observer.observe(element);
        });
    }

    /**
     * Handle intersection events
     * @param {IntersectionObserverEntry[]} entries - Array of intersection entries
     * @param {IntersectionObserver} observer - The observer instance
     */
    function handleIntersection(entries, observer) {
        entries.forEach(entry => {
            // Check if element is intersecting (visible in viewport)
            if (entry.isIntersecting) {
                const element = entry.target;
                
                // Get custom delay from data attribute (default: 0)
                const delay = parseInt(element.dataset.delay) || 0;
                
                // Apply animation after delay
                setTimeout(() => {
                    element.classList.add('active');
                }, delay);

                // Stop observing this element (animate only once)
                observer.unobserve(element);
            }
        });
    }

    /**
     * Initialize when DOM is ready
     */
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initScrollAnimations);
    } else {
        // DOM is already loaded
        initScrollAnimations();
    }

    /**
     * Optional: Re-initialize for dynamically added elements
     * Call this function after adding new elements with .scroll-animate class
     */
    window.reinitScrollAnimations = function() {
        initScrollAnimations();
    };

})();
