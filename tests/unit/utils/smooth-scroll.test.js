/**
 * Unit tests for smooth scroll utility
 * Validates: Requirements 11.2
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';
import { scrollToSection, updateHash, initSmoothScroll } from '../../../src/utils/smooth-scroll.js';

describe('Smooth Scroll Utility', () => {
  beforeEach(() => {
    // Reset DOM
    document.body.innerHTML = '';
    
    // Mock window.scrollTo
    window.scrollTo = vi.fn();
    
    // Mock history.pushState
    window.history.pushState = vi.fn();
  });

  describe('scrollToSection', () => {
    it('should scroll to section with correct offset', () => {
      // Create a test section
      const section = document.createElement('section');
      section.id = 'test-section';
      document.body.appendChild(section);
      
      // Mock getBoundingClientRect
      section.getBoundingClientRect = vi.fn(() => ({
        top: 500,
        left: 0,
        right: 0,
        bottom: 0,
        width: 0,
        height: 0
      }));
      
      // Mock window.pageYOffset
      Object.defineProperty(window, 'pageYOffset', {
        writable: true,
        value: 100
      });
      
      scrollToSection('test-section', 80);
      
      expect(window.scrollTo).toHaveBeenCalledWith({
        top: 520, // 500 (top) + 100 (pageYOffset) - 80 (offset)
        behavior: 'smooth'
      });
    });

    it('should use default offset of 80px if not provided', () => {
      const section = document.createElement('section');
      section.id = 'test-section';
      document.body.appendChild(section);
      
      section.getBoundingClientRect = vi.fn(() => ({
        top: 500,
        left: 0,
        right: 0,
        bottom: 0,
        width: 0,
        height: 0
      }));
      
      Object.defineProperty(window, 'pageYOffset', {
        writable: true,
        value: 0
      });
      
      scrollToSection('test-section');
      
      expect(window.scrollTo).toHaveBeenCalledWith({
        top: 420, // 500 - 80 (default offset)
        behavior: 'smooth'
      });
    });

    it('should warn if section does not exist', () => {
      const consoleSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
      
      scrollToSection('non-existent-section');
      
      expect(consoleSpy).toHaveBeenCalledWith('Section with id "non-existent-section" not found');
      expect(window.scrollTo).not.toHaveBeenCalled();
      
      consoleSpy.mockRestore();
    });

    it('should update URL hash after scrolling', () => {
      const section = document.createElement('section');
      section.id = 'about';
      document.body.appendChild(section);
      
      section.getBoundingClientRect = vi.fn(() => ({
        top: 100,
        left: 0,
        right: 0,
        bottom: 0,
        width: 0,
        height: 0
      }));
      
      Object.defineProperty(window, 'pageYOffset', {
        writable: true,
        value: 0
      });
      
      scrollToSection('about');
      
      expect(window.history.pushState).toHaveBeenCalledWith(null, null, '#about');
    });
  });

  describe('updateHash', () => {
    it('should update URL hash using history.pushState', () => {
      updateHash('projects');
      
      expect(window.history.pushState).toHaveBeenCalledWith(null, null, '#projects');
    });

    it('should fallback to window.location.hash if pushState is not available', () => {
      const originalPushState = window.history.pushState;
      window.history.pushState = undefined;
      
      updateHash('skills');
      
      expect(window.location.hash).toBe('#skills');
      
      // Restore
      window.history.pushState = originalPushState;
    });
  });

  describe('initSmoothScroll', () => {
    it('should add click handlers to all navigation links', () => {
      // Create navigation links
      document.body.innerHTML = `
        <nav>
          <a href="#hero" class="nav-link">Home</a>
          <a href="#about" class="nav-link">About</a>
          <a href="#projects" class="nav-link">Projects</a>
        </nav>
        <section id="hero"></section>
        <section id="about"></section>
        <section id="projects"></section>
      `;
      
      // Mock getBoundingClientRect for all sections
      document.querySelectorAll('section').forEach(section => {
        section.getBoundingClientRect = vi.fn(() => ({
          top: 100,
          left: 0,
          right: 0,
          bottom: 0,
          width: 0,
          height: 0
        }));
      });
      
      Object.defineProperty(window, 'pageYOffset', {
        writable: true,
        value: 0
      });
      
      initSmoothScroll();
      
      // Click on a link
      const aboutLink = document.querySelector('a[href="#about"]');
      aboutLink.click();
      
      expect(window.scrollTo).toHaveBeenCalled();
      expect(window.history.pushState).toHaveBeenCalledWith(null, null, '#about');
    });

    it('should prevent default link behavior', () => {
      document.body.innerHTML = `
        <a href="#test" id="test-link">Test</a>
        <section id="test"></section>
      `;
      
      const section = document.getElementById('test');
      section.getBoundingClientRect = vi.fn(() => ({
        top: 100,
        left: 0,
        right: 0,
        bottom: 0,
        width: 0,
        height: 0
      }));
      
      Object.defineProperty(window, 'pageYOffset', {
        writable: true,
        value: 0
      });
      
      initSmoothScroll();
      
      const link = document.getElementById('test-link');
      const event = new MouseEvent('click', { bubbles: true, cancelable: true });
      const preventDefaultSpy = vi.spyOn(event, 'preventDefault');
      
      link.dispatchEvent(event);
      
      expect(preventDefaultSpy).toHaveBeenCalled();
    });

    it('should skip links with href="#"', () => {
      document.body.innerHTML = `
        <a href="#" id="empty-link">Empty</a>
      `;
      
      initSmoothScroll();
      
      const link = document.getElementById('empty-link');
      link.click();
      
      // Should not call scrollTo for empty hash
      expect(window.scrollTo).not.toHaveBeenCalled();
    });

    it('should handle initial hash on page load', () => {
      vi.useFakeTimers();
      
      document.body.innerHTML = `
        <section id="contact"></section>
      `;
      
      const section = document.getElementById('contact');
      section.getBoundingClientRect = vi.fn(() => ({
        top: 100,
        left: 0,
        right: 0,
        bottom: 0,
        width: 0,
        height: 0
      }));
      
      Object.defineProperty(window, 'pageYOffset', {
        writable: true,
        value: 0
      });
      
      // Set initial hash
      window.location.hash = '#contact';
      
      initSmoothScroll();
      
      // Fast-forward timers
      vi.advanceTimersByTime(100);
      
      expect(window.scrollTo).toHaveBeenCalled();
      
      vi.useRealTimers();
    });
  });
});
