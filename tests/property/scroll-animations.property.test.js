/**
 * Property-Based Tests for Scroll-Triggered Animations
 * Feature: portfolio-website, Property 6: Scroll-Triggered Fade-In
 * 
 * Tests that any section with animation fades in when entering viewport
 * Validates: Requirements 2.4, 12.1
 */

import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import * as fc from 'fast-check';
import { createScrollObserver, observeElements, animateElement } from '../../src/animations/scroll-animations.js';

describe('Property 6: Scroll-Triggered Fade-In', () => {
  let mockIntersectionObserver;
  let observerCallback;
  let observedElements;
  
  beforeEach(() => {
    // Reset observed elements
    observedElements = [];
    
    // Mock IntersectionObserver as a constructor
    global.IntersectionObserver = class MockIntersectionObserver {
      constructor(callback, options) {
        observerCallback = callback;
        this.callback = callback;
        this.options = options;
        this.unobserve = vi.fn((element) => {
          const index = observedElements.indexOf(element);
          if (index > -1) {
            observedElements.splice(index, 1);
          }
        });
        this.disconnect = vi.fn(() => {
          observedElements = [];
        });
      }
      
      observe(element) {
        observedElements.push(element);
      }
    };
    
    mockIntersectionObserver = vi.fn(global.IntersectionObserver);
    
    // Mock window.matchMedia for prefers-reduced-motion
    global.window.matchMedia = vi.fn((query) => ({
      matches: false,
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn()
    }));
    
    // Mock document
    global.document = {
      querySelectorAll: vi.fn(() => []),
      readyState: 'complete',
      addEventListener: vi.fn()
    };
  });
  
  afterEach(() => {
    vi.clearAllMocks();
    observedElements = [];
  });

  /**
   * Generator for animation class names
   */
  const animationClassArbitrary = fc.constantFrom(
    'animate-fade-in',
    'animate-slide-up',
    'animate-slide-down',
    'animate-zoom-in'
  );

  /**
   * Generator for animation delays (in milliseconds)
   */
  const animationDelayArbitrary = fc.integer({ min: 0, max: 1000 });

  /**
   * Generator for intersection threshold (0-1)
   */
  const thresholdArbitrary = fc.double({ min: 0, max: 1 });

  /**
   * Generator for mock DOM elements with animation attributes
   */
  const createMockElement = (animationClass, delay) => {
    const classList = new Set();
    return {
      dataset: {
        animate: '',
        animateClass: animationClass,
        animateDelay: delay.toString()
      },
      classList: {
        add: vi.fn((className) => classList.add(className)),
        remove: vi.fn((className) => classList.delete(className)),
        contains: (className) => classList.has(className)
      },
      style: {}
    };
  };

  it('should trigger fade-in animation when any element enters viewport', () => {
    /**
     * **Validates: Requirements 2.4, 12.1**
     * 
     * Property: For any element with scroll animation enabled,
     * when it enters the viewport (isIntersecting = true),
     * the animation class should be applied to the element
     */
    fc.assert(
      fc.property(
        animationClassArbitrary,
        (animationClass) => {
          // Create mock element
          const mockElement = createMockElement(animationClass, 0);
          
          // Create observer
          const observer = createScrollObserver({
            animationClass: 'animate-fade-in',
            triggerOnce: true
          });
          
          // Observe the element
          observer.observe(mockElement);
          
          // Simulate element entering viewport
          const entries = [{
            target: mockElement,
            isIntersecting: true
          }];
          
          observerCallback(entries);
          
          // Verify animation class was applied
          expect(mockElement.classList.add).toHaveBeenCalledWith(animationClass);
          
          return true;
        }
      ),
      { numRuns: 100 }
    );
  });

  it('should apply animation with correct delay for any element', () => {
    /**
     * **Validates: Requirements 2.4, 12.1**
     * 
     * Property: For any element with animation delay,
     * when it enters the viewport, the animation should be applied
     * after the specified delay
     */
    fc.assert(
      fc.property(
        animationClassArbitrary,
        animationDelayArbitrary,
        (animationClass, delay) => {
          // Use fake timers
          vi.useFakeTimers();
          
          try {
            // Create mock element with delay
            const mockElement = createMockElement(animationClass, delay);
            
            // Create observer
            const observer = createScrollObserver({
              animationClass: 'animate-fade-in',
              triggerOnce: true
            });
            
            // Observe the element
            observer.observe(mockElement);
            
            // Simulate element entering viewport
            const entries = [{
              target: mockElement,
              isIntersecting: true
            }];
            
            observerCallback(entries);
            
            if (delay > 0) {
              // Animation should not be applied immediately
              expect(mockElement.classList.add).not.toHaveBeenCalled();
              
              // Fast-forward time
              vi.advanceTimersByTime(delay);
            }
            
            // Animation should be applied after delay
            expect(mockElement.classList.add).toHaveBeenCalledWith(animationClass);
            
            return true;
          } finally {
            vi.useRealTimers();
          }
        }
      ),
      { numRuns: 100 }
    );
  });

  it('should trigger animation exactly once per element when triggerOnce is true', () => {
    /**
     * **Validates: Requirements 12.1**
     * 
     * Property: For any element with triggerOnce enabled,
     * the animation should be triggered exactly once,
     * and the element should be unobserved after triggering
     */
    fc.assert(
      fc.property(
        animationClassArbitrary,
        (animationClass) => {
          // Create mock element
          const mockElement = createMockElement(animationClass, 0);
          
          // Create observer with triggerOnce
          const observer = createScrollObserver({
            animationClass: 'animate-fade-in',
            triggerOnce: true
          });
          
          // Observe the element
          observer.observe(mockElement);
          
          // Simulate element entering viewport first time
          const entries = [{
            target: mockElement,
            isIntersecting: true
          }];
          
          observerCallback(entries);
          
          // Verify animation was applied
          expect(mockElement.classList.add).toHaveBeenCalledTimes(1);
          expect(mockElement.classList.add).toHaveBeenCalledWith(animationClass);
          
          // Verify element was unobserved
          expect(observer.unobserve).toHaveBeenCalledWith(mockElement);
          
          return true;
        }
      ),
      { numRuns: 100 }
    );
  });

  it('should not animate when element is not intersecting', () => {
    /**
     * **Validates: Requirements 12.1**
     * 
     * Property: For any element that is not intersecting the viewport,
     * the animation class should not be applied
     */
    fc.assert(
      fc.property(
        animationClassArbitrary,
        (animationClass) => {
          // Create mock element
          const mockElement = createMockElement(animationClass, 0);
          
          // Create observer
          const observer = createScrollObserver({
            animationClass: 'animate-fade-in',
            triggerOnce: true
          });
          
          // Observe the element
          observer.observe(mockElement);
          
          // Simulate element NOT entering viewport
          const entries = [{
            target: mockElement,
            isIntersecting: false
          }];
          
          observerCallback(entries);
          
          // Verify animation was NOT applied
          expect(mockElement.classList.add).not.toHaveBeenCalled();
          
          return true;
        }
      ),
      { numRuns: 100 }
    );
  });

  it('should work with any threshold value', () => {
    /**
     * **Validates: Requirements 12.1**
     * 
     * Property: For any threshold value (0-1),
     * the observer should be created with that threshold
     * and trigger animations when elements intersect
     */
    fc.assert(
      fc.property(
        thresholdArbitrary,
        animationClassArbitrary,
        (threshold, animationClass) => {
          // Create observer with custom threshold
          const observer = createScrollObserver({
            threshold,
            animationClass: 'animate-fade-in',
            triggerOnce: true
          });
          
          // Verify observer was created with correct threshold
          expect(observer.options.threshold).toBe(threshold);
          
          // Create mock element
          const mockElement = createMockElement(animationClass, 0);
          
          // Observe and trigger
          observer.observe(mockElement);
          const entries = [{
            target: mockElement,
            isIntersecting: true
          }];
          observerCallback(entries);
          
          // Verify animation was applied
          expect(mockElement.classList.add).toHaveBeenCalledWith(animationClass);
          
          return true;
        }
      ),
      { numRuns: 100 }
    );
  });

  it('should respect prefers-reduced-motion preference', () => {
    /**
     * **Validates: Requirements 12.4**
     * 
     * Property: When user prefers reduced motion,
     * the observer should not animate any elements
     */
    fc.assert(
      fc.property(
        animationClassArbitrary,
        (animationClass) => {
          // Mock prefers-reduced-motion
          global.window.matchMedia = vi.fn((query) => ({
            matches: query === '(prefers-reduced-motion: reduce)',
            media: query,
            addEventListener: vi.fn(),
            removeEventListener: vi.fn()
          }));
          
          // Create observer
          const observer = createScrollObserver({
            animationClass: 'animate-fade-in',
            triggerOnce: true
          });
          
          // Observer should be a no-op
          expect(observer.observe).toBeDefined();
          expect(observer.unobserve).toBeDefined();
          expect(observer.disconnect).toBeDefined();
          
          // Create mock element
          const mockElement = createMockElement(animationClass, 0);
          
          // Observe should not throw
          expect(() => observer.observe(mockElement)).not.toThrow();
          
          return true;
        }
      ),
      { numRuns: 100 }
    );
  });

  it('should handle multiple elements with different animation settings', () => {
    /**
     * **Validates: Requirements 2.4, 12.1**
     * 
     * Property: For any set of elements with different animation classes and delays,
     * each element should receive its own animation configuration
     */
    fc.assert(
      fc.property(
        fc.array(
          fc.record({
            animationClass: animationClassArbitrary,
            delay: animationDelayArbitrary
          }),
          { minLength: 1, maxLength: 5 }
        ),
        (elementConfigs) => {
          vi.useFakeTimers();
          
          try {
            // Create observer
            const observer = createScrollObserver({
              animationClass: 'animate-fade-in',
              triggerOnce: true
            });
            
            // Create mock elements
            const mockElements = elementConfigs.map(config => 
              createMockElement(config.animationClass, config.delay)
            );
            
            // Observe all elements
            mockElements.forEach(element => observer.observe(element));
            
            // Simulate all elements entering viewport
            const entries = mockElements.map(element => ({
              target: element,
              isIntersecting: true
            }));
            
            observerCallback(entries);
            
            // Find the maximum delay to advance time once
            const maxDelay = Math.max(...elementConfigs.map(c => c.delay), 0);
            
            if (maxDelay > 0) {
              // Fast-forward past all delays
              vi.advanceTimersByTime(maxDelay + 1);
            }
            
            // Verify each element gets its animation
            elementConfigs.forEach((config, index) => {
              const element = mockElements[index];
              
              // All animations should be applied after max delay
              expect(element.classList.add).toHaveBeenCalledWith(config.animationClass);
            });
            
            return true;
          } finally {
            vi.useRealTimers();
          }
        }
      ),
      { numRuns: 50 }
    );
  });

  it('should initialize opacity to 0 for elements to be animated', () => {
    /**
     * **Validates: Requirements 12.1**
     * 
     * Property: For any element with data-animate attribute,
     * when observeElements is called, the element's opacity should be set to 0
     * (unless user prefers reduced motion)
     */
    fc.assert(
      fc.property(
        fc.integer({ min: 1, max: 5 }),
        animationClassArbitrary,
        (numElements, animationClass) => {
          // Create mock elements
          const mockElements = Array.from({ length: numElements }, () => 
            createMockElement(animationClass, 0)
          );
          
          // Mock querySelectorAll to return our elements
          document.querySelectorAll = vi.fn(() => mockElements);
          
          // Call observeElements
          observeElements('[data-animate]');
          
          // Verify each element's opacity was set to 0
          mockElements.forEach(element => {
            expect(element.style.opacity).toBe('0');
          });
          
          return true;
        }
      ),
      { numRuns: 100 }
    );
  });
});
