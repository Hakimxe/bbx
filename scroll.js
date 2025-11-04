(function () {
  const animatedElements = new Set();

  const observer = new IntersectionObserver(
    (entries, observerInstance) => {
      entries.forEach((entry) => {
        const target = entry.target;
        if (entry.isIntersecting) {
          target.classList.add('is-visible');
          observerInstance.unobserve(target);
        }
      });
    },
    {
      threshold: 0.2,
      rootMargin: '0px 0px -10% 0px',
    }
  );

  const enhanceElement = (element) => {
    if (animatedElements.has(element)) return;

    const delayAttribute = element.getAttribute('data-scroll-delay');
    if (delayAttribute) {
      element.style.setProperty('--scroll-delay', delayAttribute.trim());
    }

    animatedElements.add(element);
    observer.observe(element);
  };

  const initialize = () => {
    document
      .querySelectorAll('[data-scroll="fade-up"]')
      .forEach((element) => enhanceElement(element));
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initialize);
  } else {
    initialize();
  }
})();
