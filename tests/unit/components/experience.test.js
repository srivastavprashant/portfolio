/**
 * Unit Tests for Experience Component
 * Tests specific content and functionality of experience cards
 * Validates: Requirements 3.3
 */

import { describe, it, expect, beforeEach } from 'vitest';
import { createExperienceCard, renderExperienceCards } from '../../../src/components/experience.js';
import { experiences } from '../../../src/data/experience.js';

describe('Experience Component', () => {
  describe('Experience Data Content - Requirements 3.3', () => {
    it('should display all three companies', () => {
      /**
       * **Validates: Requirements 3.3**
       * 
       * Test that all three companies from the data are present:
       * - IBDIC Pvt Ltd
       * - Xirgosoft Technologies
       * - UGRO Capital
       */
      const container = document.createElement('div');
      renderExperienceCards(experiences, container);
      
      const cards = container.querySelectorAll('.experience-card');
      expect(cards.length).toBe(3);
      
      // Verify all three companies are displayed
      const companyNames = Array.from(cards).map(card => 
        card.querySelector('h3').textContent
      );
      
      expect(companyNames).toContain('IBDIC Pvt Ltd');
      expect(companyNames).toContain('Xirgosoft Technologies');
      expect(companyNames).toContain('UGRO Capital');
    });

    it('should display IBDIC Pvt Ltd with correct details', () => {
      /**
       * **Validates: Requirements 3.3**
       * 
       * Test that IBDIC Pvt Ltd experience is displayed with correct information
       */
      const ibdicExperience = experiences.find(exp => exp.id === 'ibdic');
      const card = createExperienceCard(ibdicExperience);
      
      // Verify company name
      const companyElement = card.querySelector('h3');
      expect(companyElement.textContent).toBe('IBDIC Pvt Ltd');
      
      // Verify role
      const roleElement = card.querySelector('p.text-emerald-600');
      expect(roleElement.textContent).toBe('Senior Software Engineer');
      
      // Verify duration
      const metaSection = card.querySelector('.flex.flex-wrap.gap-4');
      expect(metaSection.textContent).toContain('Feb 2025 - Oct 2025');
      
      // Verify location
      expect(metaSection.textContent).toContain('Remote');
    });

    it('should display Xirgosoft Technologies with correct details', () => {
      /**
       * **Validates: Requirements 3.3**
       * 
       * Test that Xirgosoft Technologies experience is displayed with correct information
       */
      const xirgosoftExperience = experiences.find(exp => exp.id === 'xirgosoft');
      const card = createExperienceCard(xirgosoftExperience);
      
      // Verify company name
      const companyElement = card.querySelector('h3');
      expect(companyElement.textContent).toBe('Xirgosoft Technologies');
      
      // Verify role
      const roleElement = card.querySelector('p.text-emerald-600');
      expect(roleElement.textContent).toBe('Software Engineer');
      
      // Verify duration
      const metaSection = card.querySelector('.flex.flex-wrap.gap-4');
      expect(metaSection.textContent).toContain('Jun 2023 - Jan 2025');
      
      // Verify location
      expect(metaSection.textContent).toContain('Hybrid');
    });

    it('should display UGRO Capital with correct details', () => {
      /**
       * **Validates: Requirements 3.3**
       * 
       * Test that UGRO Capital experience is displayed with correct information
       */
      const ugroExperience = experiences.find(exp => exp.id === 'ugro');
      const card = createExperienceCard(ugroExperience);
      
      // Verify company name
      const companyElement = card.querySelector('h3');
      expect(companyElement.textContent).toBe('UGRO Capital');
      
      // Verify role
      const roleElement = card.querySelector('p.text-emerald-600');
      expect(roleElement.textContent).toBe('Software Developer');
      
      // Verify duration
      const metaSection = card.querySelector('.flex.flex-wrap.gap-4');
      expect(metaSection.textContent).toContain('Jul 2021 - May 2023');
      
      // Verify location
      expect(metaSection.textContent).toContain('On-site');
    });
  });

  describe('Specific Achievements Display - Requirements 3.3', () => {
    it('should display specific achievements for IBDIC Pvt Ltd', () => {
      /**
       * **Validates: Requirements 3.3**
       * 
       * Test that specific achievements are shown for IBDIC
       */
      const ibdicExperience = experiences.find(exp => exp.id === 'ibdic');
      const card = createExperienceCard(ibdicExperience);
      
      const achievementItems = card.querySelectorAll('ul li');
      const achievementTexts = Array.from(achievementItems).map(
        item => item.querySelector('span').textContent
      );
      
      // Verify specific achievements
      expect(achievementTexts).toContain('Led development of microservices architecture using Spring Boot and Kafka');
      expect(achievementTexts).toContain('Designed and implemented scalable distributed systems handling 10M+ daily transactions');
      expect(achievementTexts).toContain('Optimized database queries reducing response time by 60%');
    });

    it('should display specific achievements for Xirgosoft Technologies', () => {
      /**
       * **Validates: Requirements 3.3**
       * 
       * Test that specific achievements are shown for Xirgosoft
       */
      const xirgosoftExperience = experiences.find(exp => exp.id === 'xirgosoft');
      const card = createExperienceCard(xirgosoftExperience);
      
      const achievementItems = card.querySelectorAll('ul li');
      const achievementTexts = Array.from(achievementItems).map(
        item => item.querySelector('span').textContent
      );
      
      // Verify specific achievements
      expect(achievementTexts).toContain('Developed RESTful APIs and microservices for e-commerce platform');
      expect(achievementTexts).toContain('Implemented real-time data processing using Apache Kafka');
      expect(achievementTexts).toContain('Built video streaming platform with HLS/DASH support');
    });

    it('should display specific achievements for UGRO Capital', () => {
      /**
       * **Validates: Requirements 3.3**
       * 
       * Test that specific achievements are shown for UGRO Capital
       */
      const ugroExperience = experiences.find(exp => exp.id === 'ugro');
      const card = createExperienceCard(ugroExperience);
      
      const achievementItems = card.querySelectorAll('ul li');
      const achievementTexts = Array.from(achievementItems).map(
        item => item.querySelector('span').textContent
      );
      
      // Verify specific achievements
      expect(achievementTexts).toContain('Developed financial management system using Spring Boot');
      expect(achievementTexts).toContain('Created responsive web applications with Angular');
      expect(achievementTexts).toContain('Implemented secure authentication and authorization mechanisms');
    });
  });

  describe('Technology Icons Display - Requirements 3.3', () => {
    it('should display technology icons for IBDIC Pvt Ltd', () => {
      /**
       * **Validates: Requirements 3.3**
       * 
       * Test that technology icons are present for IBDIC
       */
      const ibdicExperience = experiences.find(exp => exp.id === 'ibdic');
      const card = createExperienceCard(ibdicExperience);
      
      const techBadges = card.querySelectorAll('[data-tech]');
      const techNames = Array.from(techBadges).map(
        badge => badge.getAttribute('data-tech')
      );
      
      // Verify key technologies are present
      expect(techNames).toContain('Java');
      expect(techNames).toContain('Spring Boot');
      expect(techNames).toContain('Kafka');
      expect(techNames).toContain('PostgreSQL');
      expect(techNames).toContain('Redis');
      expect(techNames).toContain('AWS');
      expect(techNames).toContain('Docker');
      expect(techNames).toContain('Kubernetes');
    });

    it('should display technology icons for Xirgosoft Technologies', () => {
      /**
       * **Validates: Requirements 3.3**
       * 
       * Test that technology icons are present for Xirgosoft
       */
      const xirgosoftExperience = experiences.find(exp => exp.id === 'xirgosoft');
      const card = createExperienceCard(xirgosoftExperience);
      
      const techBadges = card.querySelectorAll('[data-tech]');
      const techNames = Array.from(techBadges).map(
        badge => badge.getAttribute('data-tech')
      );
      
      // Verify key technologies are present
      expect(techNames).toContain('Java');
      expect(techNames).toContain('Spring Boot');
      expect(techNames).toContain('Angular');
      expect(techNames).toContain('MySQL');
      expect(techNames).toContain('MongoDB');
      expect(techNames).toContain('Kafka');
      expect(techNames).toContain('WebSockets');
    });

    it('should display technology icons for UGRO Capital', () => {
      /**
       * **Validates: Requirements 3.3**
       * 
       * Test that technology icons are present for UGRO Capital
       */
      const ugroExperience = experiences.find(exp => exp.id === 'ugro');
      const card = createExperienceCard(ugroExperience);
      
      const techBadges = card.querySelectorAll('[data-tech]');
      const techNames = Array.from(techBadges).map(
        badge => badge.getAttribute('data-tech')
      );
      
      // Verify key technologies are present
      expect(techNames).toContain('Java');
      expect(techNames).toContain('Spring Boot');
      expect(techNames).toContain('Angular');
      expect(techNames).toContain('PostgreSQL');
      expect(techNames).toContain('Git');
      expect(techNames).toContain('Jenkins');
    });

    it('should display all technology icons across all experiences', () => {
      /**
       * **Validates: Requirements 3.3**
       * 
       * Test that all experiences have technology icons displayed
       */
      const container = document.createElement('div');
      renderExperienceCards(experiences, container);
      
      const cards = container.querySelectorAll('.experience-card');
      
      // Each card should have technology badges
      cards.forEach(card => {
        const techBadges = card.querySelectorAll('[data-tech]');
        expect(techBadges.length).toBeGreaterThan(0);
        
        // Each badge should have an icon container
        techBadges.forEach(badge => {
          const iconContainer = badge.querySelector('.tech-icon-container');
          expect(iconContainer).toBeTruthy();
        });
      });
    });
  });

  describe('Experience Card Structure - Requirements 3.3', () => {
    it('should render experience cards in a grid layout', () => {
      /**
       * **Validates: Requirements 3.3**
       * 
       * Test that experience cards are rendered in a grid container
       */
      const container = document.createElement('div');
      renderExperienceCards(experiences, container);
      
      const grid = container.querySelector('.experience-grid');
      expect(grid).toBeTruthy();
      expect(grid.classList.contains('grid')).toBe(true);
    });

    it('should have correct data attributes for each experience', () => {
      /**
       * **Validates: Requirements 3.3**
       * 
       * Test that each experience card has the correct data-experience-id
       */
      const container = document.createElement('div');
      renderExperienceCards(experiences, container);
      
      const cards = container.querySelectorAll('.experience-card');
      const experienceIds = Array.from(cards).map(
        card => card.getAttribute('data-experience-id')
      );
      
      expect(experienceIds).toContain('ibdic');
      expect(experienceIds).toContain('xirgosoft');
      expect(experienceIds).toContain('ugro');
    });

    it('should handle missing container gracefully', () => {
      /**
       * **Validates: Requirements 3.3**
       * 
       * Test that renderExperienceCards handles missing container
       */
      // Should not throw error
      expect(() => {
        renderExperienceCards(experiences, null);
      }).not.toThrow();
    });
  });
});
