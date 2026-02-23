/**
 * Property-Based Tests for Technology Icons Display
 * Feature: portfolio-website, Property 4: Technology Icons Display
 * 
 * Tests that any experience with technologies displays icons for each
 * Validates: Requirements 3.6, 5.2, 5.7
 */

import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import { createExperienceCard } from '../../src/components/experience.js';

describe('Property 4: Technology Icons Display', () => {
  /**
   * Generator for experience data with technologies
   */
  const experienceWithTechArbitrary = fc.record({
    id: fc.string({ minLength: 1, maxLength: 20 }),
    company: fc.string({ minLength: 1, maxLength: 100 }),
    role: fc.string({ minLength: 1, maxLength: 100 }),
    duration: fc.string({ minLength: 1, maxLength: 50 }),
    location: fc.string({ minLength: 1, maxLength: 100 }),
    achievements: fc.array(fc.string({ minLength: 1, maxLength: 200 }), { minLength: 1, maxLength: 10 }),
    technologies: fc.array(fc.string({ minLength: 1, maxLength: 30 }), { minLength: 1, maxLength: 15 })
  });

  it('should display an icon for each technology in experience', () => {
    /**
     * **Validates: Requirements 3.6, 5.2**
     * 
     * Property: For any experience with technologies,
     * each technology should have a corresponding icon/badge displayed
     */
    fc.assert(
      fc.property(experienceWithTechArbitrary, (experienceData) => {
        const card = createExperienceCard(experienceData);
        
        // Verify technology badges exist for all technologies
        const techBadges = card.querySelectorAll('[data-tech]');
        expect(techBadges.length).toBe(experienceData.technologies.length);
        
        // Verify each technology has a badge with an icon container
        experienceData.technologies.forEach(tech => {
          const badge = Array.from(techBadges).find(
            badge => badge.getAttribute('data-tech') === tech
          );
          expect(badge).toBeTruthy();
          
          // Verify the badge has an icon container
          const iconContainer = badge.querySelector('.tech-icon-container');
          expect(iconContainer).toBeTruthy();
        });
        
        return true;
      }),
      { numRuns: 100 }
    );
  });

  it('should display technology name alongside icon', () => {
    /**
     * **Validates: Requirements 5.7**
     * 
     * Property: For any technology icon,
     * the technology name should be displayed alongside the icon
     */
    fc.assert(
      fc.property(experienceWithTechArbitrary, (experienceData) => {
        const card = createExperienceCard(experienceData);
        
        const techBadges = card.querySelectorAll('[data-tech]');
        
        // Verify each badge displays the technology name
        experienceData.technologies.forEach(tech => {
          const badge = Array.from(techBadges).find(
            badge => badge.getAttribute('data-tech') === tech
          );
          expect(badge).toBeTruthy();
          expect(badge.textContent).toContain(tech);
        });
        
        return true;
      }),
      { numRuns: 100 }
    );
  });

  it('should maintain icon display consistency across different technology sets', () => {
    /**
     * **Validates: Requirements 3.6, 5.2, 5.7**
     * 
     * Property: For any two experiences with different technology sets,
     * both should display icons consistently (same structure, same attributes)
     */
    fc.assert(
      fc.property(
        experienceWithTechArbitrary,
        experienceWithTechArbitrary,
        (exp1, exp2) => {
          const card1 = createExperienceCard(exp1);
          const card2 = createExperienceCard(exp2);
          
          const badges1 = card1.querySelectorAll('[data-tech]');
          const badges2 = card2.querySelectorAll('[data-tech]');
          
          // Both should have correct number of badges
          expect(badges1.length).toBe(exp1.technologies.length);
          expect(badges2.length).toBe(exp2.technologies.length);
          
          // All badges should have the same structure
          badges1.forEach(badge => {
            expect(badge.classList.contains('tech-badge')).toBe(true);
            expect(badge.querySelector('.tech-icon-container')).toBeTruthy();
          });
          
          badges2.forEach(badge => {
            expect(badge.classList.contains('tech-badge')).toBe(true);
            expect(badge.querySelector('.tech-icon-container')).toBeTruthy();
          });
          
          return true;
        }
      ),
      { numRuns: 50 }
    );
  });

  it('should handle empty technology arrays gracefully', () => {
    /**
     * **Validates: Requirements 3.6**
     * 
     * Property: For any experience with no technologies,
     * the card should still render without errors
     */
    const experienceWithoutTech = fc.record({
      id: fc.string({ minLength: 1, maxLength: 20 }),
      company: fc.string({ minLength: 1, maxLength: 100 }),
      role: fc.string({ minLength: 1, maxLength: 100 }),
      duration: fc.string({ minLength: 1, maxLength: 50 }),
      location: fc.string({ minLength: 1, maxLength: 100 }),
      achievements: fc.array(fc.string({ minLength: 1, maxLength: 200 }), { minLength: 1, maxLength: 10 }),
      technologies: fc.constant([])
    });

    fc.assert(
      fc.property(experienceWithoutTech, (experienceData) => {
        const card = createExperienceCard(experienceData);
        
        // Card should exist
        expect(card).toBeTruthy();
        
        // No technology badges should be present
        const techBadges = card.querySelectorAll('[data-tech]');
        expect(techBadges.length).toBe(0);
        
        // Technologies section should still exist
        const techSection = card.querySelector('.flex.flex-wrap.gap-2');
        expect(techSection).toBeTruthy();
        
        return true;
      }),
      { numRuns: 100 }
    );
  });

  it('should display icons for all technologies regardless of count', () => {
    /**
     * **Validates: Requirements 3.6, 5.2**
     * 
     * Property: For any number of technologies (1 to many),
     * all should have icons displayed
     */
    const experienceWithVariableTech = fc.record({
      id: fc.string({ minLength: 1, maxLength: 20 }),
      company: fc.string({ minLength: 1, maxLength: 100 }),
      role: fc.string({ minLength: 1, maxLength: 100 }),
      duration: fc.string({ minLength: 1, maxLength: 50 }),
      location: fc.string({ minLength: 1, maxLength: 100 }),
      achievements: fc.array(fc.string({ minLength: 1, maxLength: 200 }), { minLength: 1, maxLength: 10 }),
      technologies: fc.array(fc.string({ minLength: 1, maxLength: 30 }), { minLength: 1, maxLength: 20 })
    });

    fc.assert(
      fc.property(experienceWithVariableTech, (experienceData) => {
        const card = createExperienceCard(experienceData);
        
        const techBadges = card.querySelectorAll('[data-tech]');
        
        // Number of badges should match number of technologies
        expect(techBadges.length).toBe(experienceData.technologies.length);
        
        // Each badge should have an icon
        techBadges.forEach(badge => {
          const iconContainer = badge.querySelector('.tech-icon-container');
          expect(iconContainer).toBeTruthy();
          
          // Icon container should have content (either SVG or animation)
          expect(iconContainer.children.length).toBeGreaterThan(0);
        });
        
        return true;
      }),
      { numRuns: 100 }
    );
  });
});
