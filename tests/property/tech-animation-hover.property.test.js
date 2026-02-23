/**
 * Property-Based Tests for Technology Animation Hover Enhancement
 * Feature: portfolio-website, Property 5: Technology Animation Assignment
 * 
 * Tests that hovering over any tech icon with animation enhances it
 * Validates: Requirements 13.15
 */

import { describe, it, expect, beforeEach } from 'vitest';
import * as fc from 'fast-check';
import { 
  applyTechAnimation,
  getAnimationForTech,
  techAnimations
} from '../../src/animations/tech-animations.js';

describe('Property 5: Technology Animation Assignment - Hover Enhancement', () => {
  /**
   * Generator for technology names that have animations
   * Generates any technology name from the techAnimations map
   */
  const techWithAnimationArbitrary = fc.constantFrom(
    ...Object.keys(techAnimations)
  );

  it('should apply animation to any technology with animation support', () => {
    /**
     * **Validates: Requirements 13.15**
     * 
     * Property: For any technology with animation characteristics,
     * when displayed, it should have its corresponding animation applied
     */
    fc.assert(
      fc.property(techWithAnimationArbitrary, (techName) => {
        // Create a container element
        const container = document.createElement('div');
        
        // Apply animation to the technology
        const result = applyTechAnimation(container, techName);
        
        // Verify animation was applied
        expect(result).toBe(true);
        
        // Verify container has child element (the animation SVG)
        expect(container.children.length).toBeGreaterThan(0);
        
        // Verify the child is an SVG element
        const animationElement = container.children[0];
        expect(animationElement.tagName.toLowerCase()).toBe('svg');
        
        return true;
      }),
      { numRuns: 100 }
    );
  });

  it('should have animation class on SVG for any technology', () => {
    /**
     * **Validates: Requirements 13.15**
     * 
     * Property: For any technology with animation,
     * the animation SVG should have a specific animation class
     */
    fc.assert(
      fc.property(techWithAnimationArbitrary, (techName) => {
        // Create a container element
        const container = document.createElement('div');
        
        // Apply animation
        applyTechAnimation(container, techName);
        
        // Get the animation SVG
        const svg = container.querySelector('svg');
        expect(svg).toBeDefined();
        
        // Verify SVG has an animation class (ends with '-animation')
        const className = svg.getAttribute('class');
        expect(className).toBeDefined();
        expect(className).toMatch(/-animation$/);
        
        return true;
      }),
      { numRuns: 100 }
    );
  });

  it('should have animated elements with animation classes for any technology', () => {
    /**
     * **Validates: Requirements 13.15**
     * 
     * Property: For any technology with animation,
     * the animation should contain elements with animation-specific classes
     * that enable CSS animations
     */
    fc.assert(
      fc.property(techWithAnimationArbitrary, (techName) => {
        // Create a container element
        const container = document.createElement('div');
        
        // Apply animation
        applyTechAnimation(container, techName);
        
        // Get the animation SVG
        const svg = container.querySelector('svg');
        
        // Get all elements with class attributes
        const elementsWithClasses = svg.querySelectorAll('[class]');
        
        // Verify at least one element has a class (for animation)
        expect(elementsWithClasses.length).toBeGreaterThan(0);
        
        return true;
      }),
      { numRuns: 100 }
    );
  });

  it('should support hover enhancement through CSS for any technology', () => {
    /**
     * **Validates: Requirements 13.15**
     * 
     * Property: For any technology with animation,
     * the animation container should support hover enhancement
     * through CSS selectors (verified by checking animation class structure)
     */
    fc.assert(
      fc.property(techWithAnimationArbitrary, (techName) => {
        // Create a container element
        const container = document.createElement('div');
        
        // Apply animation
        applyTechAnimation(container, techName);
        
        // Get the animation SVG
        const svg = container.querySelector('svg');
        const animationClass = svg.getAttribute('class');
        
        // Verify the animation class follows the pattern that enables
        // CSS hover selectors like .animation-class:hover .animated-element
        expect(animationClass).toBeDefined();
        expect(animationClass).toMatch(/^[a-z-]+-animation$/);
        
        // Verify there are child elements that can be targeted by hover CSS
        const childElements = svg.querySelectorAll('[class]');
        expect(childElements.length).toBeGreaterThan(0);
        
        return true;
      }),
      { numRuns: 100 }
    );
  });

  it('should map technology names case-insensitively', () => {
    /**
     * **Validates: Requirements 13.15**
     * 
     * Property: For any technology name with animation,
     * the animation should be retrievable regardless of case
     */
    fc.assert(
      fc.property(
        techWithAnimationArbitrary,
        fc.constantFrom('lower', 'upper', 'mixed'),
        (techName, caseType) => {
          // Transform the tech name based on case type
          let transformedName;
          if (caseType === 'lower') {
            transformedName = techName.toLowerCase();
          } else if (caseType === 'upper') {
            transformedName = techName.toUpperCase();
          } else {
            // Mixed case: capitalize first letter
            transformedName = techName.charAt(0).toUpperCase() + techName.slice(1).toLowerCase();
          }
          
          // Get animation function
          const animationFn = getAnimationForTech(transformedName);
          
          // Verify animation function exists
          expect(animationFn).toBeDefined();
          expect(animationFn).not.toBeNull();
          expect(typeof animationFn).toBe('function');
          
          return true;
        }
      ),
      { numRuns: 100 }
    );
  });

  it('should handle whitespace in technology names', () => {
    /**
     * **Validates: Requirements 13.15**
     * 
     * Property: For any technology name with animation,
     * the animation should be retrievable even with leading/trailing whitespace
     */
    fc.assert(
      fc.property(
        techWithAnimationArbitrary,
        fc.integer({ min: 0, max: 5 }),
        fc.integer({ min: 0, max: 5 }),
        (techName, leadingSpaces, trailingSpaces) => {
          // Add whitespace
          const paddedName = ' '.repeat(leadingSpaces) + techName + ' '.repeat(trailingSpaces);
          
          // Get animation function
          const animationFn = getAnimationForTech(paddedName);
          
          // Verify animation function exists
          expect(animationFn).toBeDefined();
          expect(animationFn).not.toBeNull();
          
          return true;
        }
      ),
      { numRuns: 100 }
    );
  });

  it('should create consistent animation structure for same technology', () => {
    /**
     * **Validates: Requirements 13.15**
     * 
     * Property: For any technology, creating the animation multiple times
     * should produce consistent structure (same number of elements, same classes)
     */
    fc.assert(
      fc.property(techWithAnimationArbitrary, (techName) => {
        // Create first animation
        const container1 = document.createElement('div');
        applyTechAnimation(container1, techName);
        const svg1 = container1.querySelector('svg');
        
        // Create second animation
        const container2 = document.createElement('div');
        applyTechAnimation(container2, techName);
        const svg2 = container2.querySelector('svg');
        
        // Verify both have same class
        expect(svg1.getAttribute('class')).toBe(svg2.getAttribute('class'));
        
        // Verify both have same viewBox
        expect(svg1.getAttribute('viewBox')).toBe(svg2.getAttribute('viewBox'));
        
        // Verify both have same number of child elements
        expect(svg1.children.length).toBe(svg2.children.length);
        
        return true;
      }),
      { numRuns: 50 }
    );
  });

  it('should return false for technologies without animations', () => {
    /**
     * **Validates: Requirements 13.15**
     * 
     * Property: For any technology name that does not have animation support,
     * applyTechAnimation should return false and not add elements
     */
    const nonAnimatedTechArbitrary = fc.string({ minLength: 1, maxLength: 20 })
      .filter(name => !Object.keys(techAnimations).includes(name.toLowerCase().trim()));
    
    fc.assert(
      fc.property(nonAnimatedTechArbitrary, (techName) => {
        // Create a container element
        const container = document.createElement('div');
        
        // Try to apply animation
        const result = applyTechAnimation(container, techName);
        
        // Verify animation was not applied
        expect(result).toBe(false);
        
        // Verify container has no children
        expect(container.children.length).toBe(0);
        
        return true;
      }),
      { numRuns: 50 }
    );
  });
});
