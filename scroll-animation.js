/**
 * Scroll Animation Library
 * Adds fade-in and move-up animations when elements enter the viewport
 */

class ScrollAnimation {
  constructor(options = {}) {
    this.options = {
      threshold: options.threshold || 0.1,
      rootMargin: options.rootMargin || '0px 0px -50px 0px',
      animationClass: options.animationClass || 'scroll-animate',
      activeClass: options.activeClass || 'is-visible',
      once: options.once !== undefined ? options.once : true,
      offset: options.offset || 50,
      duration: options.duration || 800,
      delay: options.delay || 0,
      easing: options.easing || 'ease-out'
    };

    this.observer = null;
    this.elements = [];
    this.init();
  }

  init() {
    // Find all elements with the animation class
    this.elements = document.querySelectorAll(`.${this.options.animationClass}`);

    if (this.elements.length === 0) {
      console.warn('No elements found with class:', this.options.animationClass);
      return;
    }

    // Set up Intersection Observer
    this.setupObserver();

    // Apply initial styles to elements
    this.applyInitialStyles();

    // Observe all elements
    this.elements.forEach(element => {
      this.observer.observe(element);
    });
  }

  setupObserver() {
    const observerOptions = {
      threshold: this.options.threshold,
      rootMargin: this.options.rootMargin
    };

    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.animateElement(entry.target);

          if (this.options.once) {
            this.observer.unobserve(entry.target);
          }
        } else if (!this.options.once) {
          this.resetElement(entry.target);
        }
      });
    }, observerOptions);
  }

  applyInitialStyles() {
    this.elements.forEach((element, index) => {
      // Get custom delay from data attribute or use default
      const delay = element.dataset.delay
        ? parseInt(element.dataset.delay)
        : this.options.delay + (index * 100);

      // Get custom offset from data attribute or use default
      const offset = element.dataset.offset
        ? parseInt(element.dataset.offset)
        : this.options.offset;

      // Get custom duration from data attribute or use default
      const duration = element.dataset.duration
        ? parseInt(element.dataset.duration)
        : this.options.duration;

      element.style.opacity = '0';
      element.style.transform = `translateY(${offset}px)`;
      element.style.transition = `opacity ${duration}ms ${this.options.easing} ${delay}ms, transform ${duration}ms ${this.options.easing} ${delay}ms`;
    });
  }

  animateElement(element) {
    // Add the active class
    element.classList.add(this.options.activeClass);

    // Trigger animation
    requestAnimationFrame(() => {
      element.style.opacity = '1';
      element.style.transform = 'translateY(0)';
    });

    // Dispatch custom event
    const event = new CustomEvent('scrollAnimationComplete', {
      detail: { element }
    });
    element.dispatchEvent(event);
  }

  resetElement(element) {
    element.classList.remove(this.options.activeClass);

    const offset = element.dataset.offset
      ? parseInt(element.dataset.offset)
      : this.options.offset;

    element.style.opacity = '0';
    element.style.transform = `translateY(${offset}px)`;
  }

  // Public methods
  refresh() {
    this.destroy();
    this.init();
  }

  destroy() {
    if (this.observer) {
      this.observer.disconnect();
    }
  }

  addElement(element) {
    if (!element.classList.contains(this.options.animationClass)) {
      element.classList.add(this.options.animationClass);
    }

    // Apply initial styles
    const offset = element.dataset.offset
      ? parseInt(element.dataset.offset)
      : this.options.offset;

    const duration = element.dataset.duration
      ? parseInt(element.dataset.duration)
      : this.options.duration;

    const delay = element.dataset.delay
      ? parseInt(element.dataset.delay)
      : this.options.delay;

    element.style.opacity = '0';
    element.style.transform = `translateY(${offset}px)`;
    element.style.transition = `opacity ${duration}ms ${this.options.easing} ${delay}ms, transform ${duration}ms ${this.options.easing} ${delay}ms`;

    // Observe the element
    if (this.observer) {
      this.observer.observe(element);
    }
  }
}

// Export for use in modules or make available globally
if (typeof module !== 'undefined' && module.exports) {
  module.exports = ScrollAnimation;
} else {
  window.ScrollAnimation = ScrollAnimation;
}
