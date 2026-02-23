import { describe, it, expect, beforeEach, vi } from 'vitest';
import { JSDOM } from 'jsdom';
import fs from 'fs';
import path from 'path';
import { initAchievements, achievementsData } from '../../../src/components/achievements.js';

describe('Achievements Section', () => {
  let dom;
  let document;

  beforeEach(() => {
    // Load the actual index.html file
    const html = fs.readFileSync(
      path.resolve(__dirname, '../../../index.html'),
      'utf-8'
    );
    dom = new JSDOM(html, { runScripts: 'dangerously' });
    document = dom.window.document;
    global.document = document;
    global.window = dom.window;
    
    // Initialize achievements
    initAchievements();
  });

  describe('Content Requirements - CodeChef Achievement', () => {
    it('should display 4-Star CodeChef achievement', () => {
      const achievementsSection = document.querySelector('#achievements');
      expect(achievementsSection).toBeTruthy();
      
      const achievementCards = achievementsSection.querySelectorAll('.achievement-card');
      const codechefCard = Array.from(achievementCards).find(card => 
        card.textContent.includes('4-Star CodeChef')
      );
      
      expect(codechefCard).toBeTruthy();
      expect(codechefCard.textContent).toContain('CodeChef');
    });

    it('should have CodeChef achievement with proper description', () => {
      const achievementsSection = document.querySelector('#achievements');
      const codechefCard = Array.from(achievementsSection.querySelectorAll('.achievement-card')).find(card => 
        card.textContent.includes('4-Star CodeChef')
      );
      
      expect(codechefCard.textContent).toContain('competitive programming');
    });
  });

  describe('Content Requirements - LeetCode Achievement', () => {
    it('should display "440+ LeetCode problems solved" achievement', () => {
      const achievementsSection = document.querySelector('#achievements');
      const achievementCards = achievementsSection.querySelectorAll('.achievement-card');
      const leetcodeCard = Array.from(achievementCards).find(card => 
        card.textContent.includes('440+') && card.textContent.includes('LeetCode')
      );
      
      expect(leetcodeCard).toBeTruthy();
      expect(leetcodeCard.textContent).toContain('440+');
      expect(leetcodeCard.textContent).toContain('LeetCode');
    });

    it('should have LeetCode achievement with proper description', () => {
      const achievementsSection = document.querySelector('#achievements');
      const leetcodeCard = Array.from(achievementsSection.querySelectorAll('.achievement-card')).find(card => 
        card.textContent.includes('LeetCode')
      );
      
      expect(leetcodeCard.textContent).toContain('algorithmic problems');
    });
  });

  describe('Content Requirements - Education', () => {
    it('should display education information with BTech CS', () => {
      const achievementsSection = document.querySelector('#achievements');
      const achievementCards = achievementsSection.querySelectorAll('.achievement-card');
      const educationCard = Array.from(achievementCards).find(card => 
        card.textContent.includes('BTech') && card.textContent.includes('Computer Science')
      );
      
      expect(educationCard).toBeTruthy();
      expect(educationCard.textContent).toContain('BTech Computer Science');
    });

    it('should display Lovely Professional University (LPU)', () => {
      const achievementsSection = document.querySelector('#achievements');
      const educationCard = Array.from(achievementsSection.querySelectorAll('.achievement-card')).find(card => 
        card.textContent.includes('BTech')
      );
      
      expect(educationCard.textContent).toContain('Lovely Professional University');
    });

    it('should display CGPA 8.01', () => {
      const achievementsSection = document.querySelector('#achievements');
      const educationCard = Array.from(achievementsSection.querySelectorAll('.achievement-card')).find(card => 
        card.textContent.includes('BTech')
      );
      
      expect(educationCard.textContent).toContain('8.01');
      expect(educationCard.textContent).toContain('CGPA');
    });
  });

  describe('Styling and Layout', () => {
    it('should have proper section structure', () => {
      const achievementsSection = document.querySelector('#achievements');
      expect(achievementsSection.tagName).toBe('SECTION');
      expect(achievementsSection.id).toBe('achievements');
    });

    it('should have a heading', () => {
      const achievementsSection = document.querySelector('#achievements');
      const heading = achievementsSection.querySelector('h2');
      
      expect(heading).toBeTruthy();
      expect(heading.textContent).toContain('Achievements');
    });

    it('should have grid layout for cards', () => {
      const achievementsGrid = document.querySelector('#achievements-grid');
      expect(achievementsGrid).toBeTruthy();
      
      const classes = achievementsGrid.className;
      expect(classes).toContain('grid');
    });

    it('should have responsive grid columns', () => {
      const achievementsGrid = document.querySelector('#achievements-grid');
      const classes = achievementsGrid.className;
      
      // Should have 1 column on mobile, 2 on medium screens
      expect(classes).toContain('grid-cols-1');
      expect(classes).toContain('md:grid-cols-2');
    });

    it('should have styled achievement cards', () => {
      const achievementCards = document.querySelectorAll('.achievement-card');
      
      expect(achievementCards.length).toBeGreaterThan(0);
      
      achievementCards.forEach(card => {
        const classes = card.className;
        expect(classes).toContain('bg-slate-800');
        expect(classes).toContain('rounded-lg');
        expect(classes).toContain('p-6');
      });
    });

    it('should have hover effects on cards', () => {
      const achievementCards = document.querySelectorAll('.achievement-card');
      
      achievementCards.forEach(card => {
        const classes = card.className;
        expect(classes).toContain('hover:bg-slate-700');
        expect(classes).toContain('hover:scale-105');
      });
    });

    it('should have icons for each achievement', () => {
      const achievementCards = document.querySelectorAll('.achievement-card');
      
      achievementCards.forEach(card => {
        const icon = card.querySelector('svg');
        expect(icon).toBeTruthy();
      });
    });
  });

  describe('Data Structure', () => {
    it('should have all three achievements in data', () => {
      expect(achievementsData).toBeDefined();
      expect(achievementsData.length).toBe(3);
    });

    it('should have CodeChef data', () => {
      const codechef = achievementsData.find(a => a.id === 'codechef');
      expect(codechef).toBeDefined();
      expect(codechef.title).toContain('CodeChef');
    });

    it('should have LeetCode data', () => {
      const leetcode = achievementsData.find(a => a.id === 'leetcode');
      expect(leetcode).toBeDefined();
      expect(leetcode.title).toContain('LeetCode');
      expect(leetcode.title).toContain('440+');
    });

    it('should have education data', () => {
      const education = achievementsData.find(a => a.id === 'education');
      expect(education).toBeDefined();
      expect(education.title).toContain('BTech');
    });
  });

  describe('Accessibility', () => {
    it('should have semantic section element', () => {
      const achievementsSection = document.querySelector('#achievements');
      expect(achievementsSection.tagName).toBe('SECTION');
    });

    it('should have proper heading hierarchy', () => {
      const achievementsSection = document.querySelector('#achievements');
      const h2 = achievementsSection.querySelector('h2');
      const h3s = achievementsSection.querySelectorAll('h3');
      
      expect(h2).toBeTruthy();
      expect(h3s.length).toBeGreaterThan(0);
    });

    it('should have accessible links with target and rel attributes', () => {
      const achievementCards = document.querySelectorAll('.achievement-card');
      const links = Array.from(achievementCards).flatMap(card => 
        Array.from(card.querySelectorAll('a'))
      );
      
      links.forEach(link => {
        if (link.hasAttribute('target')) {
          expect(link.getAttribute('target')).toBe('_blank');
          expect(link.getAttribute('rel')).toContain('noopener');
          expect(link.getAttribute('rel')).toContain('noreferrer');
        }
      });
    });
  });

  describe('Component Initialization', () => {
    it('should render all achievement cards when initialized', () => {
      const achievementCards = document.querySelectorAll('.achievement-card');
      expect(achievementCards.length).toBe(3);
    });

    it('should handle missing container gracefully', () => {
      const container = document.querySelector('#achievements-grid');
      container.remove();
      
      // Should not throw error
      expect(() => initAchievements()).not.toThrow();
    });
  });
});
