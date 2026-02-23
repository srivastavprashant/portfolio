/**
 * Unit Tests for Skills Component
 * Tests specific content and functionality of skill badges
 * Validates: Requirements 5.1, 5.4, 5.5, 5.6
 */

import { describe, it, expect } from 'vitest';
import { createSkillBadge, createSkillCategory, renderSkillsSection } from '../../../src/components/skills.js';
import { skillsData, getSkillCategories, getSkillsByCategory, getAllSkills } from '../../../src/data/skills.js';

describe('Skills Component', () => {
  describe('Skills Categories Display - Requirements 5.1', () => {
    it('should display all seven skill categories', () => {
      /**
       * **Validates: Requirements 5.1**
       * 
       * Test that all seven categories are present:
       * - Languages & Core
       * - Architecture & Design
       * - Frameworks
       * - Databases
       * - Infrastructure
       * - Tools & DevOps
       * - Methodologies
       */
      const categories = getSkillCategories();
      
      expect(categories).toContain('Languages & Core');
      expect(categories).toContain('Architecture & Design');
      expect(categories).toContain('Frameworks');
      expect(categories).toContain('Databases');
      expect(categories).toContain('Infrastructure');
      expect(categories).toContain('Tools & DevOps');
      expect(categories).toContain('Methodologies');
      
      expect(categories.length).toBe(7);
    });

    it('should render all categories in the skills section', () => {
      /**
       * **Validates: Requirements 5.1**
       * 
       * Test that all categories are rendered
       */
      const container = document.createElement('div');
      renderSkillsSection(skillsData, container);
      
      const categoryElements = container.querySelectorAll('.skill-category');
      expect(categoryElements.length).toBe(7);
      
      // Verify each category has a title
      categoryElements.forEach(category => {
        const title = category.querySelector('h3');
        expect(title).toBeTruthy();
        expect(title.textContent.length).toBeGreaterThan(0);
      });
    });
  });

  describe('Specific Skills Display - Requirements 5.4', () => {
    it('should display Java in Languages & Core', () => {
      /**
       * **Validates: Requirements 5.4**
       * 
       * Test that Java is displayed
       */
      const languageSkills = getSkillsByCategory('Languages & Core');
      const javaSkill = languageSkills.find(skill => skill.name === 'Java');
      
      expect(javaSkill).toBeTruthy();
      
      const badge = createSkillBadge(javaSkill);
      expect(badge.textContent).toContain('Java');
    });

    it('should display Spring Boot in Frameworks', () => {
      /**
       * **Validates: Requirements 5.4**
       * 
       * Test that Spring Boot is displayed
       */
      const frameworkSkills = getSkillsByCategory('Frameworks');
      const springBootSkill = frameworkSkills.find(skill => skill.name === 'Spring Boot');
      
      expect(springBootSkill).toBeTruthy();
      
      const badge = createSkillBadge(springBootSkill);
      expect(badge.textContent).toContain('Spring Boot');
    });

    it('should display Microservices in Architecture & Design', () => {
      /**
       * **Validates: Requirements 5.4**
       * 
       * Test that Microservices is displayed
       */
      const architectureSkills = getSkillsByCategory('Architecture & Design');
      const microservicesSkill = architectureSkills.find(skill => skill.name === 'Microservices');
      
      expect(microservicesSkill).toBeTruthy();
      
      const badge = createSkillBadge(microservicesSkill);
      expect(badge.textContent).toContain('Microservices');
    });

    it('should display AWS in Infrastructure', () => {
      /**
       * **Validates: Requirements 5.4**
       * 
       * Test that AWS is displayed
       */
      const infrastructureSkills = getSkillsByCategory('Infrastructure');
      const awsSkill = infrastructureSkills.find(skill => skill.name === 'AWS');
      
      expect(awsSkill).toBeTruthy();
      
      const badge = createSkillBadge(awsSkill);
      expect(badge.textContent).toContain('AWS');
    });

    it('should display Docker in Infrastructure', () => {
      /**
       * **Validates: Requirements 5.4**
       * 
       * Test that Docker is displayed
       */
      const infrastructureSkills = getSkillsByCategory('Infrastructure');
      const dockerSkill = infrastructureSkills.find(skill => skill.name === 'Docker');
      
      expect(dockerSkill).toBeTruthy();
      
      const badge = createSkillBadge(dockerSkill);
      expect(badge.textContent).toContain('Docker');
    });

    it('should display Kubernetes in Infrastructure', () => {
      /**
       * **Validates: Requirements 5.4**
       * 
       * Test that Kubernetes is displayed
       */
      const infrastructureSkills = getSkillsByCategory('Infrastructure');
      const k8sSkill = infrastructureSkills.find(skill => skill.name === 'Kubernetes');
      
      expect(k8sSkill).toBeTruthy();
      
      const badge = createSkillBadge(k8sSkill);
      expect(badge.textContent).toContain('Kubernetes');
    });

    it('should display Angular in Frameworks', () => {
      /**
       * **Validates: Requirements 5.4**
       * 
       * Test that Angular is displayed
       */
      const frameworkSkills = getSkillsByCategory('Frameworks');
      const angularSkill = frameworkSkills.find(skill => skill.name === 'Angular');
      
      expect(angularSkill).toBeTruthy();
      
      const badge = createSkillBadge(angularSkill);
      expect(badge.textContent).toContain('Angular');
    });

    it('should display Python in Languages & Core', () => {
      /**
       * **Validates: Requirements 5.4**
       * 
       * Test that Python is displayed
       */
      const languageSkills = getSkillsByCategory('Languages & Core');
      const pythonSkill = languageSkills.find(skill => skill.name === 'Python');
      
      expect(pythonSkill).toBeTruthy();
      
      const badge = createSkillBadge(pythonSkill);
      expect(badge.textContent).toContain('Python');
    });
  });

  describe('Technology Animations - Requirements 5.5, 5.6', () => {
    it('should have Kafka with pipe animation', () => {
      /**
       * **Validates: Requirements 5.5**
       * 
       * Test that Kafka has animation type set to kafka
       */
      const devopsSkills = getSkillsByCategory('Tools & DevOps');
      const kafkaSkill = devopsSkills.find(skill => skill.name === 'Kafka');
      
      expect(kafkaSkill).toBeTruthy();
      expect(kafkaSkill.animation).toBe('kafka');
      
      // Verify badge is created with animation
      const badge = createSkillBadge(kafkaSkill);
      expect(badge).toBeTruthy();
      
      const iconContainer = badge.querySelector('.skill-icon-container');
      expect(iconContainer).toBeTruthy();
    });

    it('should have Redis with sparkle animation', () => {
      /**
       * **Validates: Requirements 5.6**
       * 
       * Test that Redis has animation type set to redis
       */
      const databaseSkills = getSkillsByCategory('Databases');
      const redisSkill = databaseSkills.find(skill => skill.name === 'Redis');
      
      expect(redisSkill).toBeTruthy();
      expect(redisSkill.animation).toBe('redis');
      
      // Verify badge is created with animation
      const badge = createSkillBadge(redisSkill);
      expect(badge).toBeTruthy();
      
      const iconContainer = badge.querySelector('.skill-icon-container');
      expect(iconContainer).toBeTruthy();
    });

    it('should have Docker with container animation', () => {
      /**
       * **Validates: Requirements 5.6**
       * 
       * Test that Docker has animation type
       */
      const infrastructureSkills = getSkillsByCategory('Infrastructure');
      const dockerSkill = infrastructureSkills.find(skill => skill.name === 'Docker');
      
      expect(dockerSkill).toBeTruthy();
      expect(dockerSkill.animation).toBe('docker');
    });

    it('should have Kubernetes with pods animation', () => {
      /**
       * **Validates: Requirements 5.6**
       * 
       * Test that Kubernetes has animation type
       */
      const infrastructureSkills = getSkillsByCategory('Infrastructure');
      const k8sSkill = infrastructureSkills.find(skill => skill.name === 'Kubernetes');
      
      expect(k8sSkill).toBeTruthy();
      expect(k8sSkill.animation).toBe('kubernetes');
    });

    it('should have AWS with cloud animation', () => {
      /**
       * **Validates: Requirements 5.6**
       * 
       * Test that AWS has animation type
       */
      const infrastructureSkills = getSkillsByCategory('Infrastructure');
      const awsSkill = infrastructureSkills.find(skill => skill.name === 'AWS');
      
      expect(awsSkill).toBeTruthy();
      expect(awsSkill.animation).toBe('aws');
    });

    it('should have MongoDB with database animation', () => {
      /**
       * **Validates: Requirements 5.6**
       * 
       * Test that MongoDB has animation type
       */
      const databaseSkills = getSkillsByCategory('Databases');
      const mongoSkill = databaseSkills.find(skill => skill.name === 'MongoDB');
      
      expect(mongoSkill).toBeTruthy();
      expect(mongoSkill.animation).toBe('mongodb');
    });
  });

  describe('Skills Section Structure - Requirements 5.1', () => {
    it('should render skills in a grid layout', () => {
      /**
       * **Validates: Requirements 5.1**
       * 
       * Test that skills are rendered in a grid
       */
      const container = document.createElement('div');
      renderSkillsSection(skillsData, container);
      
      const grids = container.querySelectorAll('.skills-grid');
      expect(grids.length).toBeGreaterThan(0);
      
      // Each grid should have the grid class
      grids.forEach(grid => {
        expect(grid.classList.contains('grid')).toBe(true);
      });
    });

    it('should have responsive grid classes', () => {
      /**
       * **Validates: Requirements 5.1**
       * 
       * Test that grids have responsive classes
       */
      const container = document.createElement('div');
      renderSkillsSection(skillsData, container);
      
      const grids = container.querySelectorAll('.skills-grid');
      
      grids.forEach(grid => {
        // Should have responsive column classes
        const hasResponsiveClasses = 
          grid.className.includes('grid-cols-') ||
          grid.className.includes('sm:grid-cols-') ||
          grid.className.includes('md:grid-cols-') ||
          grid.className.includes('lg:grid-cols-');
        
        expect(hasResponsiveClasses).toBe(true);
      });
    });

    it('should handle missing container gracefully', () => {
      /**
       * **Validates: Requirements 5.1**
       * 
       * Test that renderSkillsSection handles missing container
       */
      // Should not throw error
      expect(() => {
        renderSkillsSection(skillsData, null);
      }).not.toThrow();
    });

    it('should render all skills from data', () => {
      /**
       * **Validates: Requirements 5.1, 5.4**
       * 
       * Test that all skills are rendered
       */
      const container = document.createElement('div');
      renderSkillsSection(skillsData, container);
      
      const allSkills = getAllSkills();
      const badges = container.querySelectorAll('.skill-badge');
      
      expect(badges.length).toBe(allSkills.length);
    });
  });
});
