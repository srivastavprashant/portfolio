/**
 * Property-Based Tests for Skill Badge Hover Effects
 * Feature: portfolio-website, Property 7: Interactive Hover Feedback (Skills)
 * 
 * Tests that hovering over any skill badge applies effect
 * Validates: Requirements 5.3
 */

import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import { createSkillBadge, createSkillCategory, renderSkillsSection } from '../../src/components/skills.js';

describe('Property 7: Interactive Hover Feedback - Skills', () => {
  /**
   * Generator for skill objects
   */
  const skillArbitrary = fc.record({
    name: fc.string({ minLength: 1, maxLength: 50 }),
    animation: fc.oneof(
      fc.constant(null),
      fc.constantFrom('kafka', 'redis', 'docker', 'kubernetes', 'aws', 'mongodb', 'database', 'microservices', 'angular', 'cicd')
    )
  });

  it('should have hover effect class on skill badge', () => {
    /**
     * **Validates: Requirements 5.3**
     * 
     * Property: For any skill badge,
     * it should have a hover effect class applied
     */
    fc.assert(
      fc.property(skillArbitrary, (skill) => {
        const badge = createSkillBadge(skill);
        
        // Verify badge has hover-scale class for visual effect
        expect(badge.classList.contains('hover-scale')).toBe(true);
        
        return true;
      }),
      { numRuns: 100 }
    );
  });

  it('should have transition class for smooth hover effects', () => {
    /**
     * **Validates: Requirements 5.3**
     * 
     * Property: For any skill badge,
     * it should have transition classes for smooth visual feedback
     */
    fc.assert(
      fc.property(skillArbitrary, (skill) => {
        const badge = createSkillBadge(skill);
        
        // Verify badge has smooth-transition class
        expect(badge.classList.contains('smooth-transition')).toBe(true);
        
        return true;
      }),
      { numRuns: 100 }
    );
  });

  it('should maintain hover classes across all skill badges', () => {
    /**
     * **Validates: Requirements 5.3**
     * 
     * Property: For any set of skill badges,
     * all should have consistent hover effect classes
     */
    fc.assert(
      fc.property(
        fc.array(skillArbitrary, { minLength: 1, maxLength: 10 }),
        (skills) => {
          const badges = skills.map(skill => createSkillBadge(skill));
          
          // All badges should have hover-scale class
          badges.forEach(badge => {
            expect(badge.classList.contains('hover-scale')).toBe(true);
            expect(badge.classList.contains('smooth-transition')).toBe(true);
          });
          
          return true;
        }
      ),
      { numRuns: 50 }
    );
  });

  it('should have interactive cursor indication', () => {
    /**
     * **Validates: Requirements 5.3**
     * 
     * Property: For any skill badge,
     * it should be styled to indicate interactivity
     * (verified by presence of hover effect classes)
     */
    fc.assert(
      fc.property(skillArbitrary, (skill) => {
        const badge = createSkillBadge(skill);
        
        // Verify badge has classes that indicate interactivity
        const hasInteractiveClasses = 
          badge.classList.contains('hover-scale') ||
          badge.classList.contains('hover:shadow-lg') ||
          badge.classList.contains('transition');
        
        expect(hasInteractiveClasses).toBe(true);
        
        return true;
      }),
      { numRuns: 100 }
    );
  });

  it('should apply hover effects to all skills in a category', () => {
    /**
     * **Validates: Requirements 5.3**
     * 
     * Property: For any category with skills,
     * all skill badges should have hover effects
     */
    const categoryArbitrary = fc.record({
      categoryName: fc.string({ minLength: 1, maxLength: 50 }),
      skills: fc.array(skillArbitrary, { minLength: 1, maxLength: 10 })
    });

    fc.assert(
      fc.property(categoryArbitrary, (categoryData) => {
        const section = createSkillCategory(categoryData.categoryName, categoryData.skills);
        
        const badges = section.querySelectorAll('.skill-badge');
        
        // All badges should have hover effects
        badges.forEach(badge => {
          expect(badge.classList.contains('hover-scale')).toBe(true);
          expect(badge.classList.contains('smooth-transition')).toBe(true);
        });
        
        return true;
      }),
      { numRuns: 50 }
    );
  });

  it('should apply hover effects to all skills in full section', () => {
    /**
     * **Validates: Requirements 5.3**
     * 
     * Property: For any skills data structure,
     * all rendered skill badges should have hover effects
     */
    const skillsDataArbitrary = fc.dictionary(
      fc.string({ minLength: 1, maxLength: 50 }),
      fc.array(skillArbitrary, { minLength: 1, maxLength: 10 }),
      { minKeys: 1, maxKeys: 5 }
    );

    fc.assert(
      fc.property(skillsDataArbitrary, (skillsData) => {
        const container = document.createElement('div');
        renderSkillsSection(skillsData, container);
        
        const badges = container.querySelectorAll('.skill-badge');
        
        // All badges should have hover effects
        badges.forEach(badge => {
          expect(badge.classList.contains('hover-scale')).toBe(true);
          expect(badge.classList.contains('smooth-transition')).toBe(true);
        });
        
        return true;
      }),
      { numRuns: 30 }
    );
  });

  it('should have visual styling that indicates hover capability', () => {
    /**
     * **Validates: Requirements 5.3**
     * 
     * Property: For any skill badge,
     * it should have styling (shadow, border, etc.) that suggests interactivity
     */
    fc.assert(
      fc.property(skillArbitrary, (skill) => {
        const badge = createSkillBadge(skill);
        
        // Verify badge has visual styling
        const hasShadow = badge.classList.contains('shadow-md') || 
                         badge.classList.contains('shadow-lg');
        const hasBorder = badge.classList.contains('border');
        const hasRoundedCorners = badge.classList.contains('rounded-lg') || 
                                 badge.classList.contains('rounded');
        
        // Should have at least some visual styling
        expect(hasShadow || hasBorder || hasRoundedCorners).toBe(true);
        
        return true;
      }),
      { numRuns: 100 }
    );
  });
});
