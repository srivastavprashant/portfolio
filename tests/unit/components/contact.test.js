import { describe, it, expect, beforeEach } from 'vitest';
import { JSDOM } from 'jsdom';
import fs from 'fs';
import path from 'path';

describe('Contact Section', () => {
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

  describe('Content Requirements - Phone Number', () => {
    it('should display phone number +91 7071809099', () => {
      const contactSection = document.querySelector('#contact');
      expect(contactSection).toBeTruthy();
      
      expect(contactSection.textContent).toContain('+91 7071809099');
    });

    it('should have clickable phone link', () => {
      const contactSection = document.querySelector('#contact');
      const phoneLink = contactSection.querySelector('a[href^="tel:"]');
      
      expect(phoneLink).toBeTruthy();
      expect(phoneLink.getAttribute('href')).toBe('tel:+917071809099');
    });

    it('should have phone icon', () => {
      const contactSection = document.querySelector('#contact');
      const phoneLink = contactSection.querySelector('a[href^="tel:"]');
      
      expect(phoneLink).toBeTruthy();
      
      // Should have an SVG icon in the parent's sibling or ancestor container
      // The structure is: <div class="flex items-center space-x-..."><div><svg/></div><div><a/></div></div>
      const parentDiv = phoneLink.parentElement;
      const grandparentDiv = parentDiv?.parentElement;
      const icon = grandparentDiv?.querySelector('svg');
      expect(icon).toBeTruthy();
    });
  });

  describe('Content Requirements - Email', () => {
    it('should display email prashant.anand.communication@gmail.com', () => {
      const contactSection = document.querySelector('#contact');
      expect(contactSection.textContent).toContain('prashant.anand.communication@gmail.com');
    });

    it('should have clickable email link', () => {
      const contactSection = document.querySelector('#contact');
      const emailLink = contactSection.querySelector('a[href^="mailto:"]');
      
      expect(emailLink).toBeTruthy();
      expect(emailLink.getAttribute('href')).toBe('mailto:prashant.anand.communication@gmail.com');
    });

    it('should have email icon', () => {
      const contactSection = document.querySelector('#contact');
      const emailLink = contactSection.querySelector('a[href^="mailto:"]');
      
      expect(emailLink).toBeTruthy();
      
      // Should have an SVG icon in the parent's sibling or ancestor container
      // The structure is: <div class="flex items-center space-x-..."><div><svg/></div><div><a/></div></div>
      const parentDiv = emailLink.parentElement;
      const grandparentDiv = parentDiv?.parentElement;
      const icon = grandparentDiv?.querySelector('svg');
      expect(icon).toBeTruthy();
    });
  });

  describe('Content Requirements - Social Links', () => {
    it('should have LinkedIn link', () => {
      const contactSection = document.querySelector('#contact');
      const linkedinLink = contactSection.querySelector('a[href*="linkedin.com"]');
      
      expect(linkedinLink).toBeTruthy();
      expect(linkedinLink.getAttribute('href')).toContain('srivastavaprashants');
    });

    it('should have GitHub link', () => {
      const contactSection = document.querySelector('#contact');
      const githubLink = contactSection.querySelector('a[href*="github.com"]');
      
      expect(githubLink).toBeTruthy();
      expect(githubLink.getAttribute('href')).toContain('srivastavprashant');
    });

    it('should have LeetCode link', () => {
      const contactSection = document.querySelector('#contact');
      const leetcodeLink = contactSection.querySelector('a[href*="leetcode.com"]');
      
      expect(leetcodeLink).toBeTruthy();
      expect(leetcodeLink.getAttribute('href')).toContain('prashant_srivastav');
    });

    it('should have all social links clickable', () => {
      const contactSection = document.querySelector('#contact');
      const socialLinks = contactSection.querySelectorAll('a[target="_blank"]');
      
      // Should have at least 3 social links (LinkedIn, GitHub, LeetCode)
      expect(socialLinks.length).toBeGreaterThanOrEqual(3);
      
      socialLinks.forEach(link => {
        expect(link.hasAttribute('href')).toBe(true);
        expect(link.getAttribute('href')).toBeTruthy();
      });
    });

    it('should display social media usernames', () => {
      const contactSection = document.querySelector('#contact');
      
      expect(contactSection.textContent).toContain('srivastavaprashants'); // LinkedIn
      expect(contactSection.textContent).toContain('srivastavprashant'); // GitHub
      expect(contactSection.textContent).toContain('prashant_srivastav'); // LeetCode
    });
  });

  describe('Social Media Icons', () => {
    it('should have LinkedIn icon', () => {
      const contactSection = document.querySelector('#contact');
      const linkedinLink = contactSection.querySelector('a[href*="linkedin.com"]');
      const icon = linkedinLink?.querySelector('svg');
      
      expect(icon).toBeTruthy();
    });

    it('should have GitHub icon', () => {
      const contactSection = document.querySelector('#contact');
      const githubLink = contactSection.querySelector('a[href*="github.com"]');
      const icon = githubLink?.querySelector('svg');
      
      expect(icon).toBeTruthy();
    });

    it('should have LeetCode icon', () => {
      const contactSection = document.querySelector('#contact');
      const leetcodeLink = contactSection.querySelector('a[href*="leetcode.com"]');
      const icon = leetcodeLink?.querySelector('svg');
      
      expect(icon).toBeTruthy();
    });

    it('should have styled icon containers', () => {
      const contactSection = document.querySelector('#contact');
      const socialLinks = contactSection.querySelectorAll('a[target="_blank"]');
      
      socialLinks.forEach(link => {
        const iconContainer = link.querySelector('div');
        if (iconContainer) {
          const classes = iconContainer.className;
          expect(classes).toMatch(/w-\d+/); // Width class
          expect(classes).toMatch(/h-\d+/); // Height class
          expect(classes).toContain('rounded-lg');
        }
      });
    });
  });

  describe('Styling and Layout', () => {
    it('should have proper section structure', () => {
      const contactSection = document.querySelector('#contact');
      expect(contactSection.tagName).toBe('SECTION');
      expect(contactSection.id).toBe('contact');
    });

    it('should have a heading', () => {
      const contactSection = document.querySelector('#contact');
      const heading = contactSection.querySelector('h2');
      
      expect(heading).toBeTruthy();
      expect(heading.textContent).toContain('Get In Touch');
    });

    it('should have grid layout', () => {
      const contactSection = document.querySelector('#contact');
      const grid = contactSection.querySelector('.grid');
      
      expect(grid).toBeTruthy();
      const classes = grid.className;
      expect(classes).toContain('grid');
    });

    it('should have responsive grid columns', () => {
      const contactSection = document.querySelector('#contact');
      const grid = contactSection.querySelector('.grid');
      const classes = grid.className;
      
      // Should have 1 column on mobile, 2 on medium screens
      expect(classes).toContain('grid-cols-1');
      expect(classes).toContain('md:grid-cols-2');
    });

    it('should have styled contact information containers', () => {
      const contactSection = document.querySelector('#contact');
      const contactItems = contactSection.querySelectorAll('.flex.items-center');
      
      expect(contactItems.length).toBeGreaterThan(0);
      
      contactItems.forEach(item => {
        const classes = item.className;
        expect(classes).toContain('flex');
        expect(classes).toContain('items-center');
      });
    });

    it('should have hover effects on social links', () => {
      const contactSection = document.querySelector('#contact');
      const socialLinks = contactSection.querySelectorAll('a[target="_blank"]');
      
      socialLinks.forEach(link => {
        const classes = link.className;
        expect(classes).toMatch(/hover:/);
      });
    });
  });

  describe('Accessibility', () => {
    it('should have semantic section element', () => {
      const contactSection = document.querySelector('#contact');
      expect(contactSection.tagName).toBe('SECTION');
    });

    it('should have proper heading hierarchy', () => {
      const contactSection = document.querySelector('#contact');
      const h2 = contactSection.querySelector('h2');
      const h3 = contactSection.querySelector('h3');
      
      expect(h2).toBeTruthy();
      expect(h3).toBeTruthy();
    });

    it('should have external links with proper security attributes', () => {
      const contactSection = document.querySelector('#contact');
      const externalLinks = contactSection.querySelectorAll('a[target="_blank"]');
      
      externalLinks.forEach(link => {
        expect(link.getAttribute('target')).toBe('_blank');
        expect(link.getAttribute('rel')).toContain('noopener');
        expect(link.getAttribute('rel')).toContain('noreferrer');
      });
    });

    it('should have accessible phone and email links', () => {
      const contactSection = document.querySelector('#contact');
      const phoneLink = contactSection.querySelector('a[href^="tel:"]');
      const emailLink = contactSection.querySelector('a[href^="mailto:"]');
      
      expect(phoneLink).toBeTruthy();
      expect(emailLink).toBeTruthy();
      
      // Should have visible text
      expect(phoneLink.textContent.trim().length).toBeGreaterThan(0);
      expect(emailLink.textContent.trim().length).toBeGreaterThan(0);
    });

    it('should have descriptive labels for contact methods', () => {
      const contactSection = document.querySelector('#contact');
      
      expect(contactSection.textContent).toContain('Phone');
      expect(contactSection.textContent).toContain('Email');
    });
  });

  describe('Responsive Design', () => {
    it('should have responsive padding', () => {
      const contactSection = document.querySelector('#contact');
      const classes = contactSection.className;
      
      expect(classes).toContain('py-20');
      expect(classes).toContain('px-4');
    });

    it('should have responsive container', () => {
      const contactSection = document.querySelector('#contact');
      const container = contactSection.querySelector('.container');
      
      expect(container).toBeTruthy();
      const classes = container.className;
      expect(classes).toContain('mx-auto');
    });

    it('should have responsive spacing', () => {
      const contactSection = document.querySelector('#contact');
      const spacedElements = contactSection.querySelectorAll('[class*="space-y"], [class*="space-x"]');
      
      expect(spacedElements.length).toBeGreaterThan(0);
    });
  });

  describe('Visual Design', () => {
    it('should have icon backgrounds with emerald color', () => {
      const contactSection = document.querySelector('#contact');
      const iconContainers = contactSection.querySelectorAll('div[class*="bg-emerald"]');
      
      expect(iconContainers.length).toBeGreaterThan(0);
    });

    it('should have proper text colors', () => {
      const contactSection = document.querySelector('#contact');
      const labels = contactSection.querySelectorAll('.text-slate-400');
      const values = contactSection.querySelectorAll('.text-white');
      
      expect(labels.length).toBeGreaterThan(0);
      expect(values.length).toBeGreaterThan(0);
    });

    it('should have styled social link cards', () => {
      const contactSection = document.querySelector('#contact');
      const socialLinks = contactSection.querySelectorAll('a[target="_blank"]');
      
      socialLinks.forEach(link => {
        const classes = link.className;
        expect(classes).toContain('bg-slate-800');
        expect(classes).toContain('rounded-lg');
        expect(classes).toContain('p-4');
      });
    });
  });
});
