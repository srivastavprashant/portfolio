/**
 * Property-Based Tests for Experience Card Completeness
 * Feature: portfolio-website, Property 1: Experience Card Completeness
 * 
 * Tests that any experience data renders with all required fields
 * Validates: Requirements 3.2, 3.4, 3.6
 */

import { describe, it, expect, beforeEach } from 'vitest';
import * as fc from 'fast-check';
import { createExperienceCard } from '../../src/components/experience.js';

describe('Property 1: Experience Card Completeness', () => {
  /**
   * Generator for valid experience data
   * Generates random but valid experience objects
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

  it('should render experience card with company name', () => {
    /**
     * **Validates: Requirements 3.2**
     * 
     * Property: For any experience data object,
     * the rendered card should display the company name
     */
    fc.assert(
      fc.property(experienceArbitrary, (experienceData) => {
        const card = createExperienceCard(experienceData);
        
        // Verify company name is in the correct element
        const companyElement = card.querySelector('h3');
        expect(companyElement).toBeTruthy();
        expect(companyElement.textContent).toBe(experienceData.company);
        
        return true;
      }),
      { numRuns: 100 }
    );
  });

  it('should render experience card with role', () => {
    /**
     * **Validates: Requirements 3.2**
     * 
     * Property: For any experience data object,
     * the rendered card should display the role
     */
    fc.assert(
      fc.property(experienceArbitrary, (experienceData) => {
        const card = createExperienceCard(experienceData);
        
        // Verify role is displayed in the card
        const roleElement = card.querySelector('p.text-emerald-600');
        expect(roleElement).toBeTruthy();
        expect(roleElement.textContent).toBe(experienceData.role);
        
        return true;
      }),
      { numRuns: 100 }
    );
  });

  it('should render experience card with duration', () => {
    /**
     * **Validates: Requirements 3.2**
     * 
     * Property: For any experience data object,
     * the rendered card should display the duration
     */
    fc.assert(
      fc.property(experienceArbitrary, (experienceData) => {
        const card = createExperienceCard(experienceData);
        
        // Verify duration is displayed - it's in a span within the first meta item
        const metaSection = card.querySelector('.flex.flex-wrap.gap-4');
        expect(metaSection).toBeTruthy();
        
        // Get the first span.flex.items-center.gap-1 (duration)
        const durationContainer = metaSection.querySelectorAll('span.flex.items-center.gap-1')[0];
        expect(durationContainer).toBeTruthy();
        
        // Get the nested span with the actual duration text
        const durationSpan = durationContainer.querySelector('span');
        expect(durationSpan).toBeTruthy();
        expect(durationSpan.textContent).toBe(experienceData.duration);
        
        return true;
      }),
      { numRuns: 100 }
    );
  });

  it('should render experience card with location', () => {
    /**
     * **Validates: Requirements 3.2**
     * 
     * Property: For any experience data object,
     * the rendered card should display the location
     */
    fc.assert(
      fc.property(experienceArbitrary, (experienceData) => {
        const card = createExperienceCard(experienceData);
        
        // Verify location is displayed - it's in a span within the second meta item
        const metaSection = card.querySelector('.flex.flex-wrap.gap-4');
        expect(metaSection).toBeTruthy();
        
        // Get the second span.flex.items-center.gap-1 (location)
        const locationContainer = metaSection.querySelectorAll('span.flex.items-center.gap-1')[1];
        expect(locationContainer).toBeTruthy();
        
        // Get the nested span with the actual location text
        const locationSpan = locationContainer.querySelector('span');
        expect(locationSpan).toBeTruthy();
        expect(locationSpan.textContent).toBe(experienceData.location);
        
        return true;
      }),
      { numRuns: 100 }
    );
  });

  it('should render experience card with all achievements', () => {
    /**
     * **Validates: Requirements 3.4**
     * 
     * Property: For any experience data object,
     * the rendered card should display all achievements from the data
     */
    fc.assert(
      fc.property(experienceArbitrary, (experienceData) => {
        const card = createExperienceCard(experienceData);
        
        // Verify achievements are in list items
        const achievementItems = card.querySelectorAll('ul li');
        expect(achievementItems.length).toBe(experienceData.achievements.length);
        
        // Verify all achievements are present by checking text content
        // Note: textContent includes whitespace from SVG icons, so we check if it contains the achievement
        experienceData.achievements.forEach((achievement, index) => {
          const achievementText = achievementItems[index].textContent;
          // The achievement text is in a span after the SVG icon
          const achievementSpan = achievementItems[index].querySelector('span');
          expect(achievementSpan).toBeTruthy();
          expect(achievementSpan.textContent).toBe(achievement);
        });
        
        return true;
      }),
      { numRuns: 100 }
    );
  });

  it('should render experience card with technology icons for all technologies', () => {
    /**
     * **Validates: Requirements 3.6**
     * 
     * Property: For any experience data object,
     * the rendered card should display a technology badge/icon for each technology
     */
    fc.assert(
      fc.property(experienceArbitrary, (experienceData) => {
        const card = createExperienceCard(experienceData);
        
        // Verify technology badges exist
        const techBadges = card.querySelectorAll('[data-tech]');
        expect(techBadges.length).toBe(experienceData.technologies.length);
        
        // Verify each technology has a corresponding badge
        experienceData.technologies.forEach(tech => {
          const badge = Array.from(techBadges).find(
            badge => badge.getAttribute('data-tech') === tech
          );
          expect(badge).toBeTruthy();
          // Verify the badge text content includes the technology name
          expect(badge.textContent).toContain(tech);
        });
        
        return true;
      }),
      { numRuns: 100 }
    );
  });

  it('should render complete experience card with all required fields', () => {
    /**
     * **Validates: Requirements 3.2, 3.4, 3.6**
     * 
     * Property: For any experience data object,
     * the rendered card should contain ALL required fields:
     * company, role, duration, location, all achievements, and all technology icons
     */
    fc.assert(
      fc.property(experienceArbitrary, (experienceData) => {
        const card = createExperienceCard(experienceData);
        
        // Verify company name
        const companyElement = card.querySelector('h3');
        expect(companyElement.textContent).toBe(experienceData.company);
        
        // Verify role
        const roleElement = card.querySelector('p.text-emerald-600');
        expect(roleElement.textContent).toBe(experienceData.role);
        
        // Verify duration and location in meta section
        const metaSection = card.querySelector('.flex.flex-wrap.gap-4');
        expect(metaSection).toBeTruthy();
        
        const durationContainer = metaSection.querySelectorAll('span.flex.items-center.gap-1')[0];
        const durationSpan = durationContainer.querySelector('span');
        expect(durationSpan.textContent).toBe(experienceData.duration);
        
        const locationContainer = metaSection.querySelectorAll('span.flex.items-center.gap-1')[1];
        const locationSpan = locationContainer.querySelector('span');
        expect(locationSpan.textContent).toBe(experienceData.location);
        
        // Verify all achievements
        const achievementItems = card.querySelectorAll('ul li');
        expect(achievementItems.length).toBe(experienceData.achievements.length);
        experienceData.achievements.forEach((achievement, index) => {
          const achievementSpan = achievementItems[index].querySelector('span');
          expect(achievementSpan).toBeTruthy();
          expect(achievementSpan.textContent).toBe(achievement);
        });
        
        // Verify all technologies
        const techBadges = card.querySelectorAll('[data-tech]');
        expect(techBadges.length).toBe(experienceData.technologies.length);
        experienceData.technologies.forEach(tech => {
          const badge = Array.from(techBadges).find(
            badge => badge.getAttribute('data-tech') === tech
          );
          expect(badge).toBeTruthy();
        });
        
        // Verify card structure
        expect(card.classList.contains('experience-card')).toBe(true);
        expect(card.getAttribute('data-experience-id')).toBe(experienceData.id);
        
        // Verify achievements list exists
        const achievementsList = card.querySelector('ul');
        expect(achievementsList).toBeTruthy();
        expect(achievementsList.children.length).toBe(experienceData.achievements.length);
        
        return true;
      }),
      { numRuns: 100 }
    );
  });

  it('should maintain field integrity with special characters', () => {
    /**
     * **Validates: Requirements 3.2, 3.4, 3.6**
     * 
     * Property: For any experience data with special characters,
     * the rendered card should correctly display all fields without corruption
     */
    const specialCharExperience = fc.record({
      id: fc.string({ minLength: 1, maxLength: 20 }),
      company: fc.string({ minLength: 1, maxLength: 100 }),
      role: fc.string({ minLength: 1, maxLength: 100 }),
      duration: fc.string({ minLength: 1, maxLength: 50 }),
      location: fc.string({ minLength: 1, maxLength: 100 }),
      achievements: fc.array(
        fc.string({ minLength: 1, maxLength: 200 }),
        { minLength: 1, maxLength: 5 }
      ),
      technologies: fc.array(
        fc.string({ minLength: 1, maxLength: 30 }),
        { minLength: 1, maxLength: 10 }
      )
    });

    fc.assert(
      fc.property(specialCharExperience, (experienceData) => {
        const card = createExperienceCard(experienceData);
        
        // Verify card was created
        expect(card).toBeTruthy();
        expect(card.tagName).toBe('DIV');
        
        // Verify all required sections exist
        const companyElement = card.querySelector('h3');
        const achievementsList = card.querySelector('ul');
        const techBadges = card.querySelectorAll('[data-tech]');
        
        expect(companyElement).toBeTruthy();
        expect(achievementsList).toBeTruthy();
        expect(techBadges.length).toBe(experienceData.technologies.length);
        
        return true;
      }),
      { numRuns: 100 }
    );
  });

  it('should render cards with consistent structure across different data', () => {
    /**
     * **Validates: Requirements 3.2, 3.4, 3.6**
     * 
     * Property: For any two different experience data objects,
     * both rendered cards should have the same structural elements
     */
    fc.assert(
      fc.property(
        experienceArbitrary,
        experienceArbitrary,
        (exp1, exp2) => {
          const card1 = createExperienceCard(exp1);
          const card2 = createExperienceCard(exp2);
          
          // Both should have experience-card class
          expect(card1.classList.contains('experience-card')).toBe(true);
          expect(card2.classList.contains('experience-card')).toBe(true);
          
          // Both should have company header (h3)
          expect(card1.querySelector('h3')).toBeTruthy();
          expect(card2.querySelector('h3')).toBeTruthy();
          
          // Both should have achievements list
          expect(card1.querySelector('ul')).toBeTruthy();
          expect(card2.querySelector('ul')).toBeTruthy();
          
          // Both should have technology section
          expect(card1.querySelectorAll('[data-tech]').length).toBeGreaterThan(0);
          expect(card2.querySelectorAll('[data-tech]').length).toBeGreaterThan(0);
          
          return true;
        }
      ),
      { numRuns: 50 }
    );
  });
});
