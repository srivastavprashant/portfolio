/**
 * Scroll Animations Utility
 * Uses Intersection Observer API to trigger animations when elements enter viewport
 * Handles prefers-reduced-motion accessibility preference
 */

/**
 * Configuration for scroll animations
 */
const DEFAULT_CONFIG = {
  threshold: 0.15, // Trigger when 15% of element is visible
  rootMargin: '0px 0px -100px 0px', // Trigger slightly before element enters viewport
  animationClass: 'animate-fade-in', // Default animation class to apply
  triggerOnce: true, // Only trigger animation once per element
};

/**
 * Check if user prefers reduced motion
 * @returns {boolean} - True if user prefers reduced motion
 */
function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Creates an Intersection Observer to animate elements on scroll
 * @param {Object} options - Configuration options
 * @param {number} options.threshold - Percentage of element visibility to trigger (0-1)
 * @param {string} options.rootMargin - Margin around root element
 * @param {string} options.animationClass - CSS class to apply for animation
 * @param {boolean} options.triggerOnce - Whether to trigger animation only once
 * @returns {IntersectionObserver} - The created observer instance
 */
export function createScrollObserver(options = {}) {
  const config = { ...DEFAULT_CONFIG, ...options };
  
  // If user prefers reduced motion, don't animate
  if (prefersReducedMotion()) {
    return {
      observe: () => {},
      unobserve: () => {},
      disconnect: () => {}
    };
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Element has entered the viewport
        const element = entry.target;
        
        // Get animation class from data attribute or use default
        const animationClass = element.dataset.animateClass || config.animationClass;
        
        // Get animation delay from data attribute (in milliseconds)
        const delay = element.dataset.animateDelay || 0;
        
        // Apply animation class after delay
        if (delay > 0) {
          setTimeout(() => {
            element.classList.add(animationClass);
          }, parseInt(delay));
        } else {
          element.classList.add(animationClass);
        }
        
        // If triggerOnce is true, stop observing this element
        if (config.triggerOnce) {
          observer.unobserve(element);
        }
      } else if (!config.triggerOnce) {
        // If not triggerOnce, remove animation when element leaves viewport
        const element = entry.target;
        const animationClass = element.dataset.animateClass || config.animationClass;
        element.classList.remove(animationClass);
      }
    });
  }, {
    threshold: config.threshold,
    rootMargin: config.rootMargin
  });

  return observer;
}

/**
 * Observes elements with scroll animation attributes
 * @param {string} selector - CSS selector for elements to observe (default: '[data-animate]')
 * @param {Object} options - Configuration options for the observer
 * @returns {IntersectionObserver} - The created observer instance
 */
export function observeElements(selector = '[data-animate]', options = {}) {
  const observer = createScrollObserver(options);
  
  // Find all elements matching the selector
  const elements = document.querySelectorAll(selector);
  
  // Observe each element
  elements.forEach(element => {
    // Initially hide elements that will be animated (unless they prefer reduced motion)
    if (!prefersReducedMotion()) {
      element.style.opacity = '0';
    }
    observer.observe(element);
  });
  
  // Trigger immediate check for elements already in viewport
  // This ensures elements visible on page load animate in
  setTimeout(() => {
    elements.forEach(element => {
      const rect = element.getBoundingClientRect();
      const isInViewport = rect.top < window.innerHeight && rect.bottom > 0;
      
      if (isInViewport && !prefersReducedMotion()) {
        const animationClass = element.dataset.animateClass || options.animationClass || 'animate-fade-in';
        const delay = element.dataset.animateDelay || 0;
        
        if (delay > 0) {
          setTimeout(() => {
            element.classList.add(animationClass);
          }, parseInt(delay));
        } else {
          element.classList.add(animationClass);
        }
      }
    });
  }, 100);
  
  return observer;
}

/**
 * Initializes scroll animations for the page
 * Automatically observes elements with data-animate attribute
 * @param {Object} options - Configuration options
 * @returns {IntersectionObserver} - The created observer instance
 */
export function initScrollAnimations(options = {}) {
  // Wait for DOM to be ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      return observeElements('[data-animate]', options);
    });
  } else {
    return observeElements('[data-animate]', options);
  }
}

/**
 * Manually trigger animation on a specific element
 * @param {HTMLElement} element - The element to animate
 * @param {string} animationClass - CSS class to apply (default: 'animate-fade-in')
 */
export function animateElement(element, animationClass = 'animate-fade-in') {
  if (!element) {
    console.error('Element not found for animation');
    return;
  }
  
  // Don't animate if user prefers reduced motion
  if (prefersReducedMotion()) {
    element.style.opacity = '1';
    return;
  }
  
  element.classList.add(animationClass);
}

/**
 * Remove animation from an element
 * @param {HTMLElement} element - The element to remove animation from
 * @param {string} animationClass - CSS class to remove (default: 'animate-fade-in')
 */
export function removeAnimation(element, animationClass = 'animate-fade-in') {
  if (!element) {
    console.error('Element not found');
    return;
  }
  
  element.classList.remove(animationClass);
}
