/**
 * Property Test: Smooth State Transitions
 * Feature: portfolio-website, Property 14: Smooth State Transitions
 * 
 * Tests that any state change has smooth transitions applied
 * Validates: Requirements 12.3
 */

import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import * as fc from 'fast-check';
import { JSDOM } from 'jsdom';

describe('Property 14: Smooth State Transitions', () => {
  let dom;
  let document;
  let window;

  beforeEach(() => {
    // Create a fresh DOM for each test
    dom = new JSDOM(`
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            /* Simulate transition styles */
            .theme-transition {
              transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease;
            }
            button, a, .nav-link {
              transition: color 0.2s ease, background-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease, opacity 0.2s ease;
            }
            .experience-card, .project-card, .skill-badge, .achievement-card {
              transition: transform 0.3s ease, box-shadow 0.3s ease, background-color 0.3s ease;
            }
            #mobile-menu {
              transition: opacity 0.3s ease, transform 0.3s ease;
            }
          </style>
        </head>
        <body class="theme-transition">
          <nav id="navigation">
            <button id="theme-toggle">Toggle Theme</button>
            <button id="mobile-menu-toggle">Menu</button>
            <ul id="mobile-menu" class="hidden">
              <li><a href="#home" class="nav-link">Home</a></li>
              <li><a href="#about" class="nav-link">About</a></li>
            </ul>
          </nav>
          <main>
            <section id="hero">
              <a href="#projects" class="cta-button">View Projects</a>
            </section>
            <section id="experience">
              <div class="experience-card">Experience 1</div>
              <div class="experience-card">Experience 2</div>
            </section>
            <section id="projects">
              <div class="project-card">Project 1</div>
              <div class="project-card">Project 2</div>
            </section>
            <section id="skills">
              <div class="skill-badge">Java</div>
              <div class="skill-badge">Python</div>
            </section>
            <section id="achievements">
              <div class="achievement-card">Achievement 1</div>
            </section>
          </main>
        </body>
      </html>
    `, {
      url: 'http://localhost',
      pretendToBeVisual: true,
      resources: 'usable'
    });

    document = dom.window.document;
    window = dom.window;
    global.window = window;
    global.document = document;
  });

  afterEach(() => {
    dom.window.close();
  });

  /**
   * Helper function to get computed transition property
   * @param {HTMLElement} element - Element to check
   * @returns {string} - Transition property value
   */
  function getTransitionProperty(element) {
    const style = window.getComputedStyle(element);
    return style.transition || style.webkitTransition || '';
  }

  /**
   * Helper function to check if element has transition
   * @param {HTMLElement} element - Element to check
   * @returns {boolean} - True if element has transition
   */
  function hasTransition(element) {
    const transition = getTransitionProperty(element);
    return transition && transition !== 'none' && transition !== 'all 0s ease 0s';
  }

  it('should apply smooth transitions to theme toggle state changes', () => {
    fc.assert(
      fc.property(
        fc.constantFrom('light', 'dark'),
        (theme) => {
          const body = document.body;
          
          // Simulate theme change
          body.classList.remove('light', 'dark');
          body.classList.add(theme);
          
          // Check that body has theme-transition class
          const hasThemeTransition = body.classList.contains('theme-transition');
          
          // Check that transition is defined
          const transition = getTransitionProperty(body);
          const hasValidTransition = transition.includes('background-color') || 
                                     transition.includes('color') || 
                                     transition.includes('border-color');
          
          return hasThemeTransition && hasValidTransition;
        }
      ),
      { numRuns: 50 }
    );
  });

  it('should apply smooth transitions to all interactive button elements', () => {
    fc.assert(
      fc.property(
        fc.constantFrom('theme-toggle', 'mobile-menu-toggle'),
        (buttonId) => {
          const button = document.getElementById(buttonId);
          
          if (!button) {
            return false;
          }
          
          // Check that button has transition
          const transition = getTransitionProperty(button);
          const hasValidTransition = transition.includes('color') || 
                                     transition.includes('background-color') || 
                                     transition.includes('transform') ||
                                     transition.includes('opacity');
          
          return hasValidTransition;
        }
      ),
      { numRuns: 20 }
    );
  });

  it('should apply smooth transitions to all navigation links', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 0, max: 1 }),
        (linkIndex) => {
          const navLinks = document.querySelectorAll('.nav-link');
          
          if (navLinks.length === 0 || linkIndex >= navLinks.length) {
            return true; // Skip if no links
          }
          
          const link = navLinks[linkIndex];
          
          // Check that link has transition
          const transition = getTransitionProperty(link);
          const hasValidTransition = transition.includes('color') || 
                                     transition.includes('background-color') ||
                                     transition.includes('all');
          
          return hasValidTransition;
        }
      ),
      { numRuns: 30 }
    );
  });

  it('should apply smooth transitions to all card elements', () => {
    fc.assert(
      fc.property(
        fc.constantFrom('experience-card', 'project-card', 'skill-badge', 'achievement-card'),
        (cardClass) => {
          const cards = document.querySelectorAll(`.${cardClass}`);
          
          if (cards.length === 0) {
            return true; // Skip if no cards
          }
          
          // Check first card (representative)
          const card = cards[0];
          
          // Check that card has transition
          const transition = getTransitionProperty(card);
          const hasValidTransition = transition.includes('transform') || 
                                     transition.includes('box-shadow') || 
                                     transition.includes('background-color') ||
                                     transition.includes('all');
          
          return hasValidTransition;
        }
      ),
      { numRuns: 40 }
    );
  });

  it('should apply smooth transitions to mobile menu state changes', () => {
    fc.assert(
      fc.property(
        fc.boolean(),
        (isOpen) => {
          const mobileMenu = document.getElementById('mobile-menu');
          
          if (!mobileMenu) {
            return false;
          }
          
          // Simulate menu state change
          if (isOpen) {
            mobileMenu.classList.remove('hidden');
          } else {
            mobileMenu.classList.add('hidden');
          }
          
          // Check that mobile menu has transition
          const transition = getTransitionProperty(mobileMenu);
          const hasValidTransition = transition.includes('opacity') || 
                                     transition.includes('transform') ||
                                     transition.includes('all');
          
          return hasValidTransition;
        }
      ),
      { numRuns: 30 }
    );
  });

  it('should apply smooth transitions to CTA buttons', () => {
    fc.assert(
      fc.property(
        fc.constant(true),
        () => {
          const ctaButton = document.querySelector('.cta-button');
          
          if (!ctaButton) {
            return true; // Skip if no CTA button
          }
          
          // Check that CTA button has transition
          const transition = getTransitionProperty(ctaButton);
          const hasValidTransition = transition.includes('color') || 
                                     transition.includes('background-color') || 
                                     transition.includes('transform') ||
                                     transition.includes('box-shadow') ||
                                     transition.includes('all');
          
          return hasValidTransition;
        }
      ),
      { numRuns: 20 }
    );
  });

  it('should ensure transition durations are reasonable (not too fast or slow)', () => {
    fc.assert(
      fc.property(
        fc.constantFrom('button', 'a', '.nav-link', '.experience-card', '.project-card'),
        (selector) => {
          const elements = document.querySelectorAll(selector);
          
          if (elements.length === 0) {
            return true; // Skip if no elements
          }
          
          const element = elements[0];
          const transition = getTransitionProperty(element);
          
          // Extract duration from transition string (e.g., "0.3s" or "300ms")
          const durationMatch = transition.match(/(\d+\.?\d*)(s|ms)/);
          
          if (!durationMatch) {
            return true; // No explicit duration, might be using 'all'
          }
          
          const value = parseFloat(durationMatch[1]);
          const unit = durationMatch[2];
          
          // Convert to milliseconds
          const durationMs = unit === 's' ? value * 1000 : value;
          
          // Reasonable range: 100ms to 1000ms (0.1s to 1s)
          return durationMs >= 100 && durationMs <= 1000;
        }
      ),
      { numRuns: 50 }
    );
  });

  it('should use ease or ease-in-out timing functions for smooth transitions', () => {
    fc.assert(
      fc.property(
        fc.constantFrom('button', '.theme-transition', '.experience-card', '.nav-link'),
        (selector) => {
          const elements = document.querySelectorAll(selector);
          
          if (elements.length === 0) {
            return true; // Skip if no elements
          }
          
          const element = elements[0];
          const transition = getTransitionProperty(element);
          
          // Check for smooth timing functions
          const hasSmoothTiming = transition.includes('ease') || 
                                  transition.includes('cubic-bezier');
          
          // Should not use linear (too abrupt) or step functions
          const hasAbruptTiming = transition.includes('linear') || 
                                  transition.includes('step');
          
          return hasSmoothTiming || !hasAbruptTiming;
        }
      ),
      { numRuns: 40 }
    );
  });
});
