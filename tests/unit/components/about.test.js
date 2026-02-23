import { describe, it, expect, beforeEach } from 'vitest';
import { JSDOM } from 'jsdom';
import fs from 'fs';
import path from 'path';

describe('About Section', () => {
  let dom;
  let document;

  beforeEach(() => {
    // Load the actual index.html file
    const html = fs.readFileSync(
      path.resolve(__dirname, '../../../index.html'),
      'utf-8'
    );
    dom = new JSDOM(html);
    document = dom.window.document;
  });

  describe('Content Requirements', () => {
    it('should display the About Me section', () => {
      const aboutSection = document.querySelector('#about');
      expect(aboutSection).toBeTruthy();
      expect(aboutSection.textContent).toContain('About Me');
    });

    it('should mention 4 years of experience', () => {
      const aboutSection = document.querySelector('#about');
      const content = aboutSection.textContent;
      
      expect(content).toMatch(/4\s+years/i);
    });

    it('should highlight distributed systems expertise', () => {
      const aboutSection = document.querySelector('#about');
      const content = aboutSection.textContent;
      
      expect(content).toContain('distributed systems');
    });

    it('should highlight microservices expertise', () => {
      const aboutSection = document.querySelector('#about');
      const content = aboutSection.textContent;
      
      expect(content).toContain('microservices');
    });

    it('should list key technical expertise areas', () => {
      const aboutSection = document.querySelector('#about');
      const content = aboutSection.textContent;
      
      // Check for key expertise areas
      const expertiseAreas = [
        'Backend Development',
        'Microservices',
        'Cloud Architecture',
        'System Design'
      ];
      
      expertiseAreas.forEach(area => {
        expect(content).toContain(area);
      });
    });

    it('should mention specific technologies', () => {
      const aboutSection = document.querySelector('#about');
      const content = aboutSection.textContent;
      
      // Check for specific technologies mentioned
      const technologies = ['Java', 'Spring Boot', 'AWS', 'Docker', 'Kubernetes'];
      
      technologies.forEach(tech => {
        expect(content).toContain(tech);
      });
    });

    it('should have professional background content', () => {
      const aboutSection = document.querySelector('#about');
      const paragraphs = aboutSection.querySelectorAll('p');
      
      // Should have multiple paragraphs of content
      expect(paragraphs.length).toBeGreaterThanOrEqual(2);
      
      // Each paragraph should have substantial content
      paragraphs.forEach(p => {
        expect(p.textContent.trim().length).toBeGreaterThan(50);
      });
    });
  });

  describe('Styling and Layout', () => {
    it('should have proper Tailwind utility classes for layout', () => {
      const aboutSection = document.querySelector('#about');
      const classes = aboutSection.className;
      
      // Check for key layout classes
      expect(classes).toContain('py-20');
      expect(classes).toContain('px-4');
    });

    it('should have theme transition classes', () => {
      const aboutSection = document.querySelector('#about');
      const classes = aboutSection.className;
      
      expect(classes).toContain('theme-transition');
    });

    it('should have proper background styling', () => {
      const aboutSection = document.querySelector('#about');
      const classes = aboutSection.className;
      
      // Should have light and dark mode backgrounds
      expect(classes).toMatch(/bg-slate-/);
      expect(classes).toMatch(/dark:bg-slate-/);
    });

    it('should have centered heading', () => {
      const aboutSection = document.querySelector('#about');
      const heading = aboutSection.querySelector('h2');
      const classes = heading?.className || '';
      
      expect(classes).toContain('text-center');
    });

    it('should have proper text styling', () => {
      const aboutSection = document.querySelector('#about');
      const paragraphs = aboutSection.querySelectorAll('p');
      
      paragraphs.forEach(p => {
        const classes = p.className;
        // Should have text size and color classes
        expect(classes).toMatch(/text-/);
      });
    });

    it('should have expertise list with proper styling', () => {
      const aboutSection = document.querySelector('#about');
      const list = aboutSection.querySelector('ul');
      
      expect(list).toBeTruthy();
      
      const classes = list?.className || '';
      // Should have grid layout for expertise items
      expect(classes).toContain('grid');
    });

    it('should have emerald accent colors for highlights', () => {
      const aboutSection = document.querySelector('#about');
      const strongElements = aboutSection.querySelectorAll('strong');
      
      // Should have highlighted text with emerald color
      expect(strongElements.length).toBeGreaterThan(0);
      
      Array.from(strongElements).forEach(strong => {
        const classes = strong.className;
        expect(classes).toContain('text-emerald');
      });
    });
  });

  describe('Responsive Design', () => {
    it('should have responsive container', () => {
      const aboutSection = document.querySelector('#about');
      const container = aboutSection.querySelector('.container');
      
      expect(container).toBeTruthy();
      expect(container.className).toContain('mx-auto');
    });

    it('should have max-width constraint', () => {
      const aboutSection = document.querySelector('#about');
      const container = aboutSection.querySelector('.max-w-4xl');
      
      expect(container).toBeTruthy();
    });

    it('should have responsive grid for expertise list', () => {
      const aboutSection = document.querySelector('#about');
      const list = aboutSection.querySelector('ul');
      const classes = list?.className || '';
      
      // Should have responsive grid columns
      expect(classes).toMatch(/grid-cols-1/);
      expect(classes).toMatch(/md:grid-cols-2/);
    });
  });

  describe('Accessibility', () => {
    it('should have proper heading hierarchy', () => {
      const aboutSection = document.querySelector('#about');
      const h2 = aboutSection.querySelector('h2');
      const h3 = aboutSection.querySelector('h3');
      
      expect(h2).toBeTruthy();
      expect(h2.textContent).toContain('About Me');
      
      // Should have h3 for subsection
      expect(h3).toBeTruthy();
      expect(h3.textContent).toContain('Key Technical Expertise');
    });

    it('should have semantic HTML structure', () => {
      const aboutSection = document.querySelector('#about');
      
      // Should be a section element
      expect(aboutSection.tagName).toBe('SECTION');
      
      // Should have an id for navigation
      expect(aboutSection.id).toBe('about');
    });

    it('should have proper list structure', () => {
      const aboutSection = document.querySelector('#about');
      const list = aboutSection.querySelector('ul');
      const listItems = list?.querySelectorAll('li');
      
      expect(list).toBeTruthy();
      expect(listItems?.length).toBeGreaterThan(0);
      
      // Each list item should have content
      listItems?.forEach(li => {
        expect(li.textContent.trim().length).toBeGreaterThan(0);
      });
    });
  });

  describe('Animation Setup', () => {
    it('should have scroll animation attributes', () => {
      const aboutSection = document.querySelector('#about');
      const animatedElements = aboutSection.querySelectorAll('[data-animate]');
      
      // Should have elements with animation attributes
      expect(animatedElements.length).toBeGreaterThan(0);
    });

    it('should have animation delay attributes', () => {
      const aboutSection = document.querySelector('#about');
      const heading = aboutSection.querySelector('h2[data-animate-delay]');
      
      expect(heading).toBeTruthy();
      expect(heading.getAttribute('data-animate-delay')).toBe('100');
    });

    it('should have fade-in animation class specified', () => {
      const aboutSection = document.querySelector('#about');
      const content = aboutSection.querySelector('[data-animate-class]');
      
      expect(content).toBeTruthy();
      expect(content.getAttribute('data-animate-class')).toContain('fade-in');
    });
  });
});
