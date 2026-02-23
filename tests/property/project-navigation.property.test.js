/**
 * Property-based tests for project navigation
 * Feature: portfolio-website, Property 2: Project Link Navigation
 * 
 * Validates: Requirements 4.2, 4.3
 */

import { describe, it, expect, beforeEach } from 'vitest';
import * as fc from 'fast-check';
import { JSDOM } from 'jsdom';
import { createProjectCard } from '../../src/components/projects.js';
import { getProjects } from '../../src/data/projects.js';

describe('Property 2: Project Link Navigation', () => {
  let dom;
  let document;

  beforeEach(() => {
    dom = new JSDOM('<!DOCTYPE html><html><body></body></html>', {
      url: 'http://localhost',
      pretendToBeVisual: true
    });
    document = dom.window.document;
    global.document = document;
    global.window = dom.window;
  });

  /**
   * Property: For any project in the projects section, clicking its link should 
   * navigate to the corresponding dedicated project page URL.
   * 
   * This property ensures that:
   * 1. Every project card has a link element
   * 2. The link points to the correct project page URL
   * 3. The link has the correct data attribute for identification
   */
  it('should have correct navigation link for any project', () => {
    const projects = getProjects();
    
    fc.assert(
      fc.property(
        fc.constantFrom(...projects),
        (project) => {
          // Render the project card
          const card = createProjectCard(project);
          
          // Find the link element
          const link = card.querySelector(`a[data-project-link="${project.id}"]`);
          
          // Verify link exists
          expect(link).toBeTruthy();
          
          // Verify link has correct href
          expect(link.getAttribute('href')).toBe(project.link);
          
          // Verify link points to correct project page
          const expectedPath = `/projects/${project.id}.html`;
          expect(link.getAttribute('href')).toBe(expectedPath);
          
          // Verify link is clickable (has href attribute)
          expect(link.hasAttribute('href')).toBe(true);
          
          return true;
        }
      ),
      { numRuns: projects.length } // Test all projects
    );
  });

  /**
   * Property: For any project, the link should be properly structured
   * and accessible.
   */
  it('should have accessible and properly structured links for any project', () => {
    const projects = getProjects();
    
    fc.assert(
      fc.property(
        fc.constantFrom(...projects),
        (project) => {
          const card = createProjectCard(project);
          const link = card.querySelector(`a[data-project-link="${project.id}"]`);
          
          // Link should exist
          expect(link).toBeTruthy();
          
          // Link should have text content
          expect(link.textContent.trim().length).toBeGreaterThan(0);
          
          // Link should be a valid anchor element
          expect(link.tagName.toLowerCase()).toBe('a');
          
          // Link should have the project ID in data attribute
          expect(link.getAttribute('data-project-link')).toBe(project.id);
          
          return true;
        }
      ),
      { numRuns: projects.length }
    );
  });

  /**
   * Property: For any project, the card should contain exactly one navigation link
   */
  it('should have exactly one navigation link per project card', () => {
    const projects = getProjects();
    
    fc.assert(
      fc.property(
        fc.constantFrom(...projects),
        (project) => {
          const card = createProjectCard(project);
          const links = card.querySelectorAll(`a[data-project-link="${project.id}"]`);
          
          // Should have exactly one link with the project ID
          expect(links.length).toBe(1);
          
          return true;
        }
      ),
      { numRuns: projects.length }
    );
  });

  /**
   * Property: For any project, the link URL should match the expected pattern
   */
  it('should have link URL matching the expected pattern for any project', () => {
    const projects = getProjects();
    
    fc.assert(
      fc.property(
        fc.constantFrom(...projects),
        (project) => {
          const card = createProjectCard(project);
          const link = card.querySelector(`a[data-project-link="${project.id}"]`);
          
          const href = link.getAttribute('href');
          
          // URL should start with /projects/
          expect(href.startsWith('/projects/')).toBe(true);
          
          // URL should end with .html
          expect(href.endsWith('.html')).toBe(true);
          
          // URL should contain the project ID
          expect(href.includes(project.id)).toBe(true);
          
          return true;
        }
      ),
      { numRuns: projects.length }
    );
  });
});
