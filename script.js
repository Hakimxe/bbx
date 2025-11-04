// Scroll Animation with Intersection Observer API
class ScrollAnimator {
    constructor(options = {}) {
        this.options = {
            threshold: options.threshold || 0.15,
            rootMargin: options.rootMargin || '0px 0px -100px 0px',
            animateOnce: options.animateOnce !== undefined ? options.animateOnce : true
        };
        
        this.observer = null;
        this.init();
    }

    init() {
        // Check if Intersection Observer is supported
        if (!('IntersectionObserver' in window)) {
            this.fallback();
            return;
        }

        // Create the observer
        this.observer = new IntersectionObserver(
            this.handleIntersection.bind(this),
            {
                threshold: this.options.threshold,
                rootMargin: this.options.rootMargin
            }
        );

        // Observe all elements with the animate-on-scroll class
        this.observeElements();
    }

    observeElements() {
        const elements = document.querySelectorAll('.animate-on-scroll');
        elements.forEach(element => {
            this.observer.observe(element);
        });
    }

    handleIntersection(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.dataset.delay || 0;
                
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, delay);

                // Stop observing if animateOnce is true
                if (this.options.animateOnce) {
                    this.observer.unobserve(entry.target);
                }
            } else if (!this.options.animateOnce) {
                // Remove visible class if element leaves viewport and animateOnce is false
                entry.target.classList.remove('visible');
            }
        });
    }

    fallback() {
        // Fallback for browsers that don't support Intersection Observer
        const elements = document.querySelectorAll('.animate-on-scroll');
        elements.forEach(element => {
            element.classList.add('visible');
        });
    }

    destroy() {
        if (this.observer) {
            this.observer.disconnect();
        }
    }
}

// Initialize the scroll animator when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    const scrollAnimator = new ScrollAnimator({
        threshold: 0.15,
        rootMargin: '0px 0px -100px 0px',
        animateOnce: true
    });

    // Optional: Add smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});
