import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { JSDOM } from 'jsdom';
import {
  createScrollObserver,
  observeElements,
  animateElement,
  removeAnimation,
  initScrollAnimations
} from '../../../src/animations/scroll-animations.js';

describe('Scroll Animations', () => {
  let dom;
  let document;
  let window;
  let mockIntersectionObserver;
  let observerCallback;
  let observedElements;

  beforeEach(() => {
    // Create a new JSDOM instance
    dom = new JSDOM(`
      <!DOCTYPE html>
      <html>
        <body>
          <div id="test-element" data-animate>Test Content</div>
          <div id="test-element-2" data-animate data-animate-class="animate-fade-in-left">Test Content 2</div>
          <div id="test-element-3">No Animation</div>
        </body>
      </html>
    `, {
      url: 'http://localhost' // Add URL to avoid opaque origin
    });
    
    document = dom.window.document;
    window = dom.window;
    
    // Make document and window available globally
    global.document = document;
    global.window = window;
    
    // Track observed elements
    observedElements = new Set();
    
    // Mock IntersectionObserver as a constructor
    mockIntersectionObserver = vi.fn(function(callback, options) {
      observerCallback = callback;
      this.observe = vi.fn((element) => {
        observedElements.add(element);
      });
      this.unobserve = vi.fn((element) => {
        observedElements.delete(element);
      });
      this.disconnect = vi.fn(() => {
        observedElements.clear();
      });
    });
    
    global.IntersectionObserver = mockIntersectionObserver;
    
    // Mock matchMedia for prefers-reduced-motion
    window.matchMedia = vi.fn((query) => ({
      matches: false,
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn()
    }));
  });

  afterEach(() => {
    vi.clearAllMocks();
    observedElements.clear();
  });

  describe('createScrollObserver', () => {
    it('should create an IntersectionObserver with default config', () => {
      const observer = createScrollObserver();
      
      expect(mockIntersectionObserver).toHaveBeenCalled();
      expect(observer).toBeDefined();
      expect(observer.observe).toBeDefined();
      expect(observer.unobserve).toBeDefined();
      expect(observer.disconnect).toBeDefined();
    });

    it('should create an IntersectionObserver with custom config', () => {
      const customConfig = {
        threshold: 0.5,
        rootMargin: '10px',
        animationClass: 'custom-animation',
        triggerOnce: false
      };
      
      const observer = createScrollObserver(customConfig);
      
      expect(mockIntersectionObserver).toHaveBeenCalledWith(
        expect.any(Function),
        expect.objectContaining({
          threshold: 0.5,
          rootMargin: '10px'
        })
      );
    });

    it('should return a no-op observer when user prefers reduced motion', () => {
      window.matchMedia = vi.fn((query) => ({
        matches: query === '(prefers-reduced-motion: reduce)',
        media: query,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn()
      }));
      
      const observer = createScrollObserver();
      
      expect(mockIntersectionObserver).not.toHaveBeenCalled();
      expect(observer.observe).toBeDefined();
      expect(observer.unobserve).toBeDefined();
      expect(observer.disconnect).toBeDefined();
    });

    it('should apply animation class when element enters viewport', () => {
      const observer = createScrollObserver();
      const element = document.getElementById('test-element');
      
      observer.observe(element);
      
      // Simulate element entering viewport
      observerCallback([{
        target: element,
        isIntersecting: true
      }]);
      
      expect(element.classList.contains('animate-fade-in')).toBe(true);
    });

    it('should apply animation class with delay when data-animate-delay is set', () => {
      vi.useFakeTimers();
      
      const observer = createScrollObserver();
      const element = document.getElementById('test-element');
      element.setAttribute('data-animate-delay', '200');
      
      observer.observe(element);
      
      // Simulate element entering viewport
      observerCallback([{
        target: element,
        isIntersecting: true
      }]);
      
      // Animation should not be applied immediately
      expect(element.classList.contains('animate-fade-in')).toBe(false);
      
      // Fast-forward time by 200ms
      vi.advanceTimersByTime(200);
      
      // Animation should now be applied
      expect(element.classList.contains('animate-fade-in')).toBe(true);
      
      vi.useRealTimers();
    });

    it('should use custom animation class from data attribute', () => {
      const observer = createScrollObserver();
      const element = document.getElementById('test-element-2');
      
      observer.observe(element);
      
      // Simulate element entering viewport
      observerCallback([{
        target: element,
        isIntersecting: true
      }]);
      
      expect(element.classList.contains('animate-fade-in-left')).toBe(true);
    });

    it('should unobserve element after animation when triggerOnce is true', () => {
      const observer = createScrollObserver({ triggerOnce: true });
      const element = document.getElementById('test-element');
      
      observer.observe(element);
      
      // Simulate element entering viewport
      observerCallback([{
        target: element,
        isIntersecting: true
      }]);
      
      expect(observer.unobserve).toHaveBeenCalledWith(element);
    });

    it('should remove animation class when element leaves viewport if triggerOnce is false', () => {
      const observer = createScrollObserver({ triggerOnce: false });
      const element = document.getElementById('test-element');
      
      observer.observe(element);
      
      // Simulate element entering viewport
      observerCallback([{
        target: element,
        isIntersecting: true
      }]);
      
      expect(element.classList.contains('animate-fade-in')).toBe(true);
      
      // Simulate element leaving viewport
      observerCallback([{
        target: element,
        isIntersecting: false
      }]);
      
      expect(element.classList.contains('animate-fade-in')).toBe(false);
    });
  });

  describe('observeElements', () => {
    it('should observe all elements with data-animate attribute', () => {
      const observer = observeElements('[data-animate]');
      
      expect(observedElements.size).toBe(2); // Two elements with data-animate
    });

    it('should set initial opacity to 0 for elements to be animated', () => {
      observeElements('[data-animate]');
      
      const element1 = document.getElementById('test-element');
      const element2 = document.getElementById('test-element-2');
      
      expect(element1.style.opacity).toBe('0');
      expect(element2.style.opacity).toBe('0');
    });

    it('should not set opacity when user prefers reduced motion', () => {
      window.matchMedia = vi.fn((query) => ({
        matches: query === '(prefers-reduced-motion: reduce)',
        media: query,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn()
      }));
      
      observeElements('[data-animate]');
      
      const element1 = document.getElementById('test-element');
      
      expect(element1.style.opacity).toBe('');
    });

    it('should observe elements with custom selector', () => {
      const element3 = document.getElementById('test-element-3');
      element3.setAttribute('data-custom-animate', '');
      
      const observer = observeElements('[data-custom-animate]');
      
      expect(observedElements.has(element3)).toBe(true);
    });
  });

  describe('animateElement', () => {
    it('should add animation class to element', () => {
      const element = document.getElementById('test-element');
      
      animateElement(element);
      
      expect(element.classList.contains('animate-fade-in')).toBe(true);
    });

    it('should add custom animation class to element', () => {
      const element = document.getElementById('test-element');
      
      animateElement(element, 'custom-animation');
      
      expect(element.classList.contains('custom-animation')).toBe(true);
    });

    it('should set opacity to 1 when user prefers reduced motion', () => {
      window.matchMedia = vi.fn((query) => ({
        matches: query === '(prefers-reduced-motion: reduce)',
        media: query,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn()
      }));
      
      const element = document.getElementById('test-element');
      
      animateElement(element);
      
      expect(element.style.opacity).toBe('1');
      expect(element.classList.contains('animate-fade-in')).toBe(false);
    });

    it('should handle null element gracefully', () => {
      const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
      
      animateElement(null);
      
      expect(consoleSpy).toHaveBeenCalledWith('Element not found for animation');
      
      consoleSpy.mockRestore();
    });
  });

  describe('removeAnimation', () => {
    it('should remove animation class from element', () => {
      const element = document.getElementById('test-element');
      element.classList.add('animate-fade-in');
      
      removeAnimation(element);
      
      expect(element.classList.contains('animate-fade-in')).toBe(false);
    });

    it('should remove custom animation class from element', () => {
      const element = document.getElementById('test-element');
      element.classList.add('custom-animation');
      
      removeAnimation(element, 'custom-animation');
      
      expect(element.classList.contains('custom-animation')).toBe(false);
    });

    it('should handle null element gracefully', () => {
      const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
      
      removeAnimation(null);
      
      expect(consoleSpy).toHaveBeenCalledWith('Element not found');
      
      consoleSpy.mockRestore();
    });
  });

  describe('initScrollAnimations', () => {
    it('should initialize scroll animations when DOM is ready', () => {
      // Set readyState to loading
      Object.defineProperty(document, 'readyState', {
        writable: true,
        value: 'loading'
      });
      
      const addEventListenerSpy = vi.spyOn(document, 'addEventListener');
      
      initScrollAnimations();
      
      expect(addEventListenerSpy).toHaveBeenCalledWith('DOMContentLoaded', expect.any(Function));
    });

    it('should initialize scroll animations immediately when DOM is already loaded', () => {
      // Set readyState to complete
      Object.defineProperty(document, 'readyState', {
        writable: true,
        value: 'complete'
      });
      
      const observer = initScrollAnimations();
      
      expect(observer).toBeDefined();
      expect(observedElements.size).toBe(2);
    });
  });

  describe('Accessibility - prefers-reduced-motion', () => {
    it('should respect prefers-reduced-motion preference', () => {
      window.matchMedia = vi.fn((query) => ({
        matches: query === '(prefers-reduced-motion: reduce)',
        media: query,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn()
      }));
      
      const observer = createScrollObserver();
      
      // Should return a no-op observer
      expect(mockIntersectionObserver).not.toHaveBeenCalled();
    });

    it('should not animate when prefers-reduced-motion is set', () => {
      window.matchMedia = vi.fn((query) => ({
        matches: query === '(prefers-reduced-motion: reduce)',
        media: query,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn()
      }));
      
      const element = document.getElementById('test-element');
      
      animateElement(element);
      
      // Should set opacity but not add animation class
      expect(element.style.opacity).toBe('1');
      expect(element.classList.contains('animate-fade-in')).toBe(false);
    });
  });
});
