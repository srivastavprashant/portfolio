/**
 * Property-Based Tests for Skill Badge Display
 * Feature: portfolio-website, Property 4: Technology Icons Display (Skills)
 * 
 * Tests that any skill displays with icon
 * Validates: Requirements 5.2, 5.7
 */

import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import { createSkillBadge, createSkillCategory, renderSkillsSection } from '../../src/components/skills.js';

describe('Property 4: Technology Icons Display - Skills', () => {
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

  it('should display an icon for any skill', () => {
    /**
     * **Validates: Requirements 5.2**
     * 
     * Property: For any skill,
     * a badge should be created with an icon container
     */
    fc.assert(
      fc.property(skillArbitrary, (skill) => {
        const badge = createSkillBadge(skill);
        
        // Verify badge exists
        expect(badge).toBeTruthy();
        expect(badge.classList.contains('skill-badge')).toBe(true);
        
        // Verify icon container exists
        const iconContainer = badge.querySelector('.skill-icon-container');
        expect(iconContainer).toBeTruthy();
        
        // Icon container should have content (either animation or generic icon)
        expect(iconContainer.children.length).toBeGreaterThan(0);
        
        return true;
      }),
      { numRuns: 100 }
    );
  });

  it('should display skill name alongside icon', () => {
    /**
     * **Validates: Requirements 5.7**
     * 
     * Property: For any skill,
     * the skill name should be displayed alongside the icon
     */
    fc.assert(
      fc.property(skillArbitrary, (skill) => {
        const badge = createSkillBadge(skill);
        
        // Verify skill name is displayed
        expect(badge.textContent).toContain(skill.name);
        
        // Verify skill name is in a span element
        const skillLabel = badge.querySelector('span');
        expect(skillLabel).toBeTruthy();
        expect(skillLabel.textContent).toBe(skill.name);
        
        return true;
      }),
      { numRuns: 100 }
    );
  });

  it('should have data attribute with skill name', () => {
    /**
     * **Validates: Requirements 5.2, 5.7**
     * 
     * Property: For any skill,
     * the badge should have a data-skill attribute with the skill name
     */
    fc.assert(
      fc.property(skillArbitrary, (skill) => {
        const badge = createSkillBadge(skill);
        
        // Verify data-skill attribute
        expect(badge.getAttribute('data-skill')).toBe(skill.name);
        
        return true;
      }),
      { numRuns: 100 }
    );
  });

  it('should maintain consistent structure across different skills', () => {
    /**
     * **Validates: Requirements 5.2, 5.7**
     * 
     * Property: For any two different skills,
     * both badges should have the same structural elements
     */
    fc.assert(
      fc.property(
        skillArbitrary,
        skillArbitrary,
        (skill1, skill2) => {
          const badge1 = createSkillBadge(skill1);
          const badge2 = createSkillBadge(skill2);
          
          // Both should have skill-badge class
          expect(badge1.classList.contains('skill-badge')).toBe(true);
          expect(badge2.classList.contains('skill-badge')).toBe(true);
          
          // Both should have icon container
          expect(badge1.querySelector('.skill-icon-container')).toBeTruthy();
          expect(badge2.querySelector('.skill-icon-container')).toBeTruthy();
          
          // Both should have skill label
          expect(badge1.querySelector('span')).toBeTruthy();
          expect(badge2.querySelector('span')).toBeTruthy();
          
          return true;
        }
      ),
      { numRuns: 50 }
    );
  });

  it('should display icons for all skills in a category', () => {
    /**
     * **Validates: Requirements 5.2**
     * 
     * Property: For any category with skills,
     * all skills should have icons displayed
     */
    const categoryArbitrary = fc.record({
      categoryName: fc.string({ minLength: 1, maxLength: 50 }),
      skills: fc.array(skillArbitrary, { minLength: 1, maxLength: 10 })
    });

    fc.assert(
      fc.property(categoryArbitrary, (categoryData) => {
        const section = createSkillCategory(categoryData.categoryName, categoryData.skills);
        
        // Verify all skills have badges
        const badges = section.querySelectorAll('[data-skill]');
        expect(badges.length).toBe(categoryData.skills.length);
        
        // Verify each badge has an icon
        badges.forEach(badge => {
          const iconContainer = badge.querySelector('.skill-icon-container');
          expect(iconContainer).toBeTruthy();
          expect(iconContainer.children.length).toBeGreaterThan(0);
        });
        
        return true;
      }),
      { numRuns: 50 }
    );
  });

  it('should render all skills with icons in full section', () => {
    /**
     * **Validates: Requirements 5.2, 5.7**
     * 
     * Property: For any skills data structure,
     * all skills should be rendered with icons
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
        
        // Count total skills
        const totalSkills = Object.values(skillsData).reduce(
          (sum, skills) => sum + skills.length,
          0
        );
        
        // Verify all skills are rendered
        const badges = container.querySelectorAll('[data-skill]');
        expect(badges.length).toBe(totalSkills);
        
        // Verify each badge has an icon
        badges.forEach(badge => {
          const iconContainer = badge.querySelector('.skill-icon-container');
          expect(iconContainer).toBeTruthy();
        });
        
        return true;
      }),
      { numRuns: 30 }
    );
  });

  it('should handle skills with and without animations', () => {
    /**
     * **Validates: Requirements 5.2, 5.5, 5.6**
     * 
     * Property: For any skill (with or without animation),
     * an icon should be displayed
     */
    fc.assert(
      fc.property(skillArbitrary, (skill) => {
        const badge = createSkillBadge(skill);
        
        const iconContainer = badge.querySelector('.skill-icon-container');
        expect(iconContainer).toBeTruthy();
        
        // Should have either animation or generic icon
        expect(iconContainer.children.length).toBeGreaterThan(0);
        
        // If animation is specified, it might have been applied
        // If not, generic icon should be present
        const hasSVG = iconContainer.querySelector('svg') !== null;
        expect(hasSVG).toBe(true);
        
        return true;
      }),
      { numRuns: 100 }
    );
  });
});
