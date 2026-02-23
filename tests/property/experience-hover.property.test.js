/**
 * Property-Based Tests for Experience Card Hover Effects
 * Feature: portfolio-website, Property 7: Interactive Hover Feedback
 * 
 * Tests that hovering over any experience card applies visual effect
 * Validates: Requirements 3.5
 */

import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import { createExperienceCard } from '../../src/components/experience.js';

describe('Property 7: Interactive Hover Feedback - Experience Cards', () => {
  /**
   * Generator for experience data
   */
  const experienceArbitrary = fc.record({
    id: fc.string({ minLength: 1, maxLength: 20 }),
    company: fc.string({ minLength: 1, maxLength: 100 }),
    role: fc.string({ minLength: 1, maxLength: 100 }),
    duration: fc.string({ minLength: 1, maxLength: 50 }),
    location: fc.string({ minLength: 1, maxLength: 100 }),
    achievements: fc.array(fc.string({ minLength: 1, maxLength: 200 }), { minLength: 1, maxLength: 10 }),
    technologies: fc.array(fc.string({ minLength: 1, maxLength: 30 }), { minLength: 1, maxLength: 15 })
  });

  it('should have hover effect class on experience card', () => {
    /**
     * **Validates: Requirements 3.5**
     * 
     * Property: For any experience card,
     * it should have a hover effect class applied
     */
    fc.assert(
      fc.property(experienceArbitrary, (experienceData) => {
        const card = createExperienceCard(experienceData);
        
        // Verify card has hover-lift class for visual effect
        expect(card.classList.contains('hover-lift')).toBe(true);
        
        return true;
      }),
      { numRuns: 100 }
    );
  });

  it('should have transition class for smooth hover effects', () => {
    /**
     * **Validates: Requirements 3.5**
     * 
     * Property: For any experience card,
     * it should have transition classes for smooth visual feedback
     */
    fc.assert(
      fc.property(experienceArbitrary, (experienceData) => {
        const card = createExperienceCard(experienceData);
        
        // Verify card has theme-transition class for smooth effects
        expect(card.classList.contains('theme-transition')).toBe(true);
        
        return true;
      }),
      { numRuns: 100 }
    );
  });

  it('should have hover effect on technology badges', () => {
    /**
     * **Validates: Requirements 3.5**
     * 
     * Property: For any experience card with technologies,
     * each technology badge should have hover effects
     */
    fc.assert(
      fc.property(experienceArbitrary, (experienceData) => {
        const card = createExperienceCard(experienceData);
        
        const techBadges = card.querySelectorAll('[data-tech]');
        
        // Verify each technology badge has hover effect classes
        techBadges.forEach(badge => {
          expect(badge.classList.contains('hover-scale')).toBe(true);
          expect(badge.classList.contains('smooth-transition')).toBe(true);
        });
        
        return true;
      }),
      { numRuns: 100 }
    );
  });

  it('should maintain hover classes across all experience cards', () => {
    /**
     * **Validates: Requirements 3.5**
     * 
     * Property: For any set of experience cards,
     * all should have consistent hover effect classes
     */
    fc.assert(
      fc.property(
        fc.array(experienceArbitrary, { minLength: 1, maxLength: 5 }),
        (experiences) => {
          const cards = experiences.map(exp => createExperienceCard(exp));
          
          // All cards should have hover-lift class
          cards.forEach(card => {
            expect(card.classList.contains('hover-lift')).toBe(true);
            expect(card.classList.contains('theme-transition')).toBe(true);
          });
          
          return true;
        }
      ),
      { numRuns: 50 }
    );
  });

  it('should have interactive cursor indication', () => {
    /**
     * **Validates: Requirements 3.5**
     * 
     * Property: For any experience card,
     * it should be styled to indicate interactivity
     * (verified by presence of hover effect classes)
     */
    fc.assert(
      fc.property(experienceArbitrary, (experienceData) => {
        const card = createExperienceCard(experienceData);
        
        // Verify card has classes that indicate interactivity
        const hasInteractiveClasses = 
          card.classList.contains('hover-lift') ||
          card.classList.contains('hover:shadow-xl') ||
          card.classList.contains('transition');
        
        expect(hasInteractiveClasses).toBe(true);
        
        return true;
      }),
      { numRuns: 100 }
    );
  });

  it('should apply hover effects to nested interactive elements', () => {
    /**
     * **Validates: Requirements 3.5**
     * 
     * Property: For any experience card,
     * nested interactive elements (like tech badges) should have hover effects
     */
    fc.assert(
      fc.property(experienceArbitrary, (experienceData) => {
        const card = createExperienceCard(experienceData);
        
        // Find all elements with hover classes
        const hoverElements = card.querySelectorAll('[class*="hover"]');
        
        // Should have at least the card itself with hover effect
        expect(hoverElements.length).toBeGreaterThan(0);
        
        // If there are tech badges, they should have hover effects too
        const techBadges = card.querySelectorAll('[data-tech]');
        if (techBadges.length > 0) {
          techBadges.forEach(badge => {
            const hasHoverClass = Array.from(badge.classList).some(
              className => className.includes('hover')
            );
            expect(hasHoverClass).toBe(true);
          });
        }
        
        return true;
      }),
      { numRuns: 100 }
    );
  });
});
