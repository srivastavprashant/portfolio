import { describe, it, expect, beforeEach } from 'vitest';
import { JSDOM } from 'jsdom';
import fs from 'fs';
import path from 'path';

describe('Hero Section', () => {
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
    it('should display the name "Prashant Anand"', () => {
      const heroSection = document.querySelector('#hero');
      expect(heroSection).toBeTruthy();
      expect(heroSection.textContent).toContain('Prashant Anand');
    });

    it('should have a title area for "Senior Software Engineer"', () => {
      const heroSection = document.querySelector('#hero');
      // The typing text will be dynamically inserted, but the container should exist
      const typingContainer = document.querySelector('#typing-text');
      expect(typingContainer).toBeTruthy();
    });

    it('should display a brief introduction', () => {
      const heroSection = document.querySelector('#hero');
      const introText = heroSection.textContent;
      
      // Check for key phrases from the introduction
      expect(introText).toContain('distributed systems');
      expect(introText).toContain('4 years');
    });

    it('should include call-to-action buttons', () => {
      const heroSection = document.querySelector('#hero');
      const ctaButtons = heroSection.querySelectorAll('a[href^="#"]');
      
      // Should have at least 2 CTA buttons
      expect(ctaButtons.length).toBeGreaterThanOrEqual(2);
      
      // Check for specific CTAs
      const buttonTexts = Array.from(ctaButtons).map(btn => btn.textContent.trim());
      expect(buttonTexts).toContain('View Projects');
      expect(buttonTexts).toContain('Contact Me');
    });

    it('should have CTA buttons linking to correct sections', () => {
      const heroSection = document.querySelector('#hero');
      const projectsBtn = Array.from(heroSection.querySelectorAll('a')).find(
        a => a.textContent.trim() === 'View Projects'
      );
      const contactBtn = Array.from(heroSection.querySelectorAll('a')).find(
        a => a.textContent.trim() === 'Contact Me'
      );
      
      expect(projectsBtn?.getAttribute('href')).toBe('#projects');
      expect(contactBtn?.getAttribute('href')).toBe('#contact');
    });
  });

  describe('Styling and Layout', () => {
    it('should have proper Tailwind utility classes for layout', () => {
      const heroSection = document.querySelector('#hero');
      const classes = heroSection.className;
      
      // Check for key layout classes
      expect(classes).toContain('min-h-screen');
      expect(classes).toContain('flex');
      expect(classes).toContain('items-center');
      expect(classes).toContain('justify-center');
    });

    it('should have responsive text sizing', () => {
      const heroSection = document.querySelector('#hero');
      const heading = heroSection.querySelector('h1');
      const classes = heading.className;
      
      // Check for responsive text classes
      expect(classes).toMatch(/text-\d+xl/); // Base size
      expect(classes).toMatch(/md:text-\d+xl/); // Medium breakpoint
    });

    it('should have proper styling for CTA buttons', () => {
      const heroSection = document.querySelector('#hero');
      const ctaButtons = heroSection.querySelectorAll('a[href^="#"]');
      
      ctaButtons.forEach(button => {
        const classes = button.className;
        // Should have padding, background, and transition classes
        expect(classes).toMatch(/px-\d+/);
        expect(classes).toMatch(/py-\d+/);
        expect(classes).toMatch(/bg-/);
        expect(classes).toContain('rounded');
      });
    });

    it('should have amber/orange CTA button', () => {
      const heroSection = document.querySelector('#hero');
      const projectsBtn = Array.from(heroSection.querySelectorAll('a')).find(
        a => a.textContent.trim() === 'View Projects'
      );
      
      expect(projectsBtn?.className).toContain('bg-amber-500');
    });
  });

  describe('Responsive Design', () => {
    it('should have responsive button layout', () => {
      const heroSection = document.querySelector('#hero');
      const buttonContainer = heroSection.querySelector('.flex');
      
      if (buttonContainer) {
        const classes = buttonContainer.className;
        // Should stack on mobile and be horizontal on larger screens
        expect(classes).toMatch(/flex-col|sm:flex-row/);
      }
    });

    it('should have responsive padding', () => {
      const heroSection = document.querySelector('#hero');
      const classes = heroSection.className;
      
      // Should have padding for mobile
      expect(classes).toContain('px-4');
    });

    it('should have responsive introduction text', () => {
      const heroSection = document.querySelector('#hero');
      const intro = heroSection.querySelector('p');
      const classes = intro?.className || '';
      
      // Should have responsive text sizing
      expect(classes).toMatch(/text-lg|md:text-xl/);
    });
  });

  describe('Accessibility', () => {
    it('should have proper heading hierarchy', () => {
      const heroSection = document.querySelector('#hero');
      const h1 = heroSection.querySelector('h1');
      
      expect(h1).toBeTruthy();
      expect(h1.textContent).toContain('Prashant Anand');
    });

    it('should have semantic HTML structure', () => {
      const heroSection = document.querySelector('#hero');
      
      // Should be a section element
      expect(heroSection.tagName).toBe('SECTION');
      
      // Should have an id for navigation
      expect(heroSection.id).toBe('hero');
    });

    it('should have accessible links', () => {
      const heroSection = document.querySelector('#hero');
      const links = heroSection.querySelectorAll('a');
      
      links.forEach(link => {
        // Links should have href attributes
        expect(link.hasAttribute('href')).toBe(true);
        // Links should have visible text content
        expect(link.textContent.trim().length).toBeGreaterThan(0);
      });
    });
  });

  describe('Animation Setup', () => {
    it('should have typing animation elements', () => {
      const typingText = document.querySelector('#typing-text');
      const typingCursor = document.querySelector('#typing-cursor');
      
      expect(typingText).toBeTruthy();
      expect(typingCursor).toBeTruthy();
    });

    it('should have cursor animation class', () => {
      const typingCursor = document.querySelector('#typing-cursor');
      const classes = typingCursor?.className || '';
      
      expect(classes).toContain('animate-pulse');
    });
  });
});
