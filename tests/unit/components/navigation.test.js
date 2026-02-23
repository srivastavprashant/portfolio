/**
 * Unit tests for Navigation Component
 * Tests navigation menu functionality including mobile menu toggle
 * Validates: Requirements 11.1, 11.4
 */

import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { JSDOM } from 'jsdom';
import { 
  initNavigation, 
  toggleMobileMenu, 
  openMobileMenu, 
  closeMobileMenu,
  updateActiveSection,
  initActiveSectionObserver
} from '../../../src/components/navigation.js';

describe('Navigation Component', () => {
  let dom;
  let document;

  beforeEach(() => {
    // Create a minimal DOM structure for testing
    dom = new JSDOM(`
      <!DOCTYPE html>
      <html>
        <body>
          <nav id="navigation">
            <button id="mobile-menu-toggle" aria-expanded="false">
              <svg>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
              </svg>
            </button>
            <ul id="mobile-menu" class="hidden">
              <li><a href="#hero" class="nav-link">Home</a></li>
              <li><a href="#about" class="nav-link">About</a></li>
              <li><a href="#experience" class="nav-link">Experience</a></li>
            </ul>
          </nav>
        </body>
      </html>
    `);
    
    document = dom.window.document;
    global.document = document;
    global.window = dom.window;
  });

  afterEach(() => {
    delete global.document;
    delete global.window;
  });

  describe('Mobile Menu Toggle', () => {
    it('should toggle mobile menu visibility', () => {
      const mobileMenu = document.getElementById('mobile-menu');
      
      expect(mobileMenu.classList.contains('hidden')).toBe(true);
      
      toggleMobileMenu();
      expect(mobileMenu.classList.contains('hidden')).toBe(false);
      
      toggleMobileMenu();
      expect(mobileMenu.classList.contains('hidden')).toBe(true);
    });

    it('should open mobile menu', () => {
      const mobileMenu = document.getElementById('mobile-menu');
      const toggle = document.getElementById('mobile-menu-toggle');
      
      openMobileMenu();
      
      expect(mobileMenu.classList.contains('hidden')).toBe(false);
      expect(toggle.getAttribute('aria-expanded')).toBe('true');
    });

    it('should close mobile menu', () => {
      const mobileMenu = document.getElementById('mobile-menu');
      const toggle = document.getElementById('mobile-menu-toggle');
      
      // First open it
      openMobileMenu();
      expect(mobileMenu.classList.contains('hidden')).toBe(false);
      
      // Then close it
      closeMobileMenu();
      expect(mobileMenu.classList.contains('hidden')).toBe(true);
      expect(toggle.getAttribute('aria-expanded')).toBe('false');
    });

    it('should update toggle icon when opening menu', () => {
      const toggle = document.getElementById('mobile-menu-toggle');
      const svg = toggle.querySelector('svg');
      
      openMobileMenu();
      
      // Check that icon changed to close icon (X)
      expect(svg.innerHTML).toContain('M6 18L18 6M6 6l12 12');
    });

    it('should update toggle icon when closing menu', () => {
      const toggle = document.getElementById('mobile-menu-toggle');
      const svg = toggle.querySelector('svg');
      
      openMobileMenu();
      closeMobileMenu();
      
      // Check that icon changed back to hamburger icon
      expect(svg.innerHTML).toContain('M4 6h16M4 12h16M4 18h16');
    });
  });

  describe('Navigation Initialization', () => {
    it('should initialize navigation without errors', () => {
      expect(() => initNavigation()).not.toThrow();
    });

    it('should handle missing elements gracefully', () => {
      // Remove navigation elements
      const nav = document.getElementById('navigation');
      nav.remove();
      
      // Should not throw error
      expect(() => initNavigation()).not.toThrow();
    });

    it('should close mobile menu when clicking a link', () => {
      initNavigation();
      
      const mobileMenu = document.getElementById('mobile-menu');
      const link = mobileMenu.querySelector('a');
      
      openMobileMenu();
      expect(mobileMenu.classList.contains('hidden')).toBe(false);
      
      // Simulate click on link
      link.click();
      
      expect(mobileMenu.classList.contains('hidden')).toBe(true);
    });
  });

  describe('Active Section Highlighting', () => {
    it('should highlight active navigation link', () => {
      const links = document.querySelectorAll('.nav-link');
      
      updateActiveSection('about');
      
      links.forEach(link => {
        const href = link.getAttribute('href');
        if (href === '#about') {
          expect(link.classList.contains('text-emerald-500')).toBe(true);
          expect(link.classList.contains('font-semibold')).toBe(true);
        } else {
          expect(link.classList.contains('text-emerald-500')).toBe(false);
          expect(link.classList.contains('font-semibold')).toBe(false);
        }
      });
    });

    it('should update active link when section changes', () => {
      const aboutLink = document.querySelector('a[href="#about"]');
      const heroLink = document.querySelector('a[href="#hero"]');
      
      updateActiveSection('about');
      expect(aboutLink.classList.contains('text-emerald-500')).toBe(true);
      expect(heroLink.classList.contains('text-emerald-500')).toBe(false);
      
      updateActiveSection('hero');
      expect(aboutLink.classList.contains('text-emerald-500')).toBe(false);
      expect(heroLink.classList.contains('text-emerald-500')).toBe(true);
    });
  });

  describe('Navigation Structure', () => {
    it('should have links to all major sections', () => {
      const fullDom = new JSDOM(`
        <!DOCTYPE html>
        <html>
          <body>
            <nav id="navigation">
              <ul>
                <li><a href="#hero" class="nav-link">Home</a></li>
                <li><a href="#about" class="nav-link">About</a></li>
                <li><a href="#experience" class="nav-link">Experience</a></li>
                <li><a href="#projects" class="nav-link">Projects</a></li>
                <li><a href="#skills" class="nav-link">Skills</a></li>
                <li><a href="#achievements" class="nav-link">Achievements</a></li>
                <li><a href="#contact" class="nav-link">Contact</a></li>
              </ul>
            </nav>
          </body>
        </html>
      `);
      
      global.document = fullDom.window.document;
      
      const navLinks = fullDom.window.document.querySelectorAll('.nav-link');
      const expectedSections = ['#hero', '#about', '#experience', '#projects', '#skills', '#achievements', '#contact'];
      
      const actualHrefs = Array.from(navLinks).map(link => link.getAttribute('href'));
      
      expectedSections.forEach(section => {
        expect(actualHrefs).toContain(section);
      });
      
      expect(navLinks.length).toBe(7);
    });
  });

  describe('Responsive Behavior', () => {
    it('should have mobile menu toggle button', () => {
      const toggle = document.getElementById('mobile-menu-toggle');
      expect(toggle).not.toBeNull();
    });

    it('should have mobile menu element', () => {
      const mobileMenu = document.getElementById('mobile-menu');
      expect(mobileMenu).not.toBeNull();
    });

    it('should hide mobile menu by default', () => {
      const mobileMenu = document.getElementById('mobile-menu');
      expect(mobileMenu.classList.contains('hidden')).toBe(true);
    });
  });

  describe('Intersection Observer for Active Section', () => {
    it('should initialize Intersection Observer without errors', () => {
      // Create DOM with sections
      const fullDom = new JSDOM(`
        <!DOCTYPE html>
        <html>
          <body>
            <nav id="navigation">
              <a href="#hero" class="nav-link">Home</a>
              <a href="#about" class="nav-link">About</a>
              <a href="#experience" class="nav-link">Experience</a>
            </nav>
            <section id="hero"></section>
            <section id="about"></section>
            <section id="experience"></section>
          </body>
        </html>
      `);
      
      global.document = fullDom.window.document;
      global.window = fullDom.window;
      
      // Mock IntersectionObserver as a constructor
      global.IntersectionObserver = class IntersectionObserver {
        constructor(callback, options) {
          this.callback = callback;
          this.options = options;
        }
        observe() {}
        unobserve() {}
        disconnect() {}
      };
      
      expect(() => initActiveSectionObserver()).not.toThrow();
    });

    it('should observe all sections with IDs', () => {
      const fullDom = new JSDOM(`
        <!DOCTYPE html>
        <html>
          <body>
            <nav id="navigation">
              <a href="#hero" class="nav-link">Home</a>
              <a href="#about" class="nav-link">About</a>
            </nav>
            <section id="hero"></section>
            <section id="about"></section>
            <section id="experience"></section>
          </body>
        </html>
      `);
      
      global.document = fullDom.window.document;
      global.window = fullDom.window;
      
      const observeMock = vi.fn();
      global.IntersectionObserver = class IntersectionObserver {
        constructor(callback, options) {
          this.callback = callback;
          this.options = options;
        }
        observe(element) {
          observeMock(element);
        }
        unobserve() {}
        disconnect() {}
      };
      
      initActiveSectionObserver();
      
      // Should observe all 3 sections
      expect(observeMock).toHaveBeenCalledTimes(3);
    });

    it('should handle no sections gracefully', () => {
      const emptyDom = new JSDOM(`
        <!DOCTYPE html>
        <html>
          <body>
            <nav id="navigation">
              <a href="#hero" class="nav-link">Home</a>
            </nav>
          </body>
        </html>
      `);
      
      global.document = emptyDom.window.document;
      global.window = emptyDom.window;
      
      global.IntersectionObserver = class IntersectionObserver {
        constructor(callback, options) {
          this.callback = callback;
          this.options = options;
        }
        observe() {}
        unobserve() {}
        disconnect() {}
      };
      
      expect(() => initActiveSectionObserver()).not.toThrow();
    });

    it('should update active section when intersection occurs', () => {
      const fullDom = new JSDOM(`
        <!DOCTYPE html>
        <html>
          <body>
            <nav id="navigation">
              <a href="#hero" class="nav-link">Home</a>
              <a href="#about" class="nav-link">About</a>
            </nav>
            <section id="hero"></section>
            <section id="about"></section>
          </body>
        </html>
      `);
      
      global.document = fullDom.window.document;
      global.window = fullDom.window;
      
      let observerCallback;
      global.IntersectionObserver = class IntersectionObserver {
        constructor(callback, options) {
          observerCallback = callback;
          this.callback = callback;
          this.options = options;
        }
        observe() {}
        unobserve() {}
        disconnect() {}
      };
      
      initActiveSectionObserver();
      
      // Simulate intersection with 'about' section
      const aboutSection = fullDom.window.document.getElementById('about');
      observerCallback([
        {
          target: aboutSection,
          isIntersecting: true,
          intersectionRatio: 0.5
        }
      ]);
      
      const aboutLink = fullDom.window.document.querySelector('a[href="#about"]');
      expect(aboutLink.classList.contains('text-emerald-500')).toBe(true);
    });
  });
});
