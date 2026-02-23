/**
 * Property-based tests for project page completeness
 * Feature: portfolio-website, Property 3: Project Page Completeness
 * 
 * Validates: Requirements 4.4, 4.5, 4.6
 */

import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import { JSDOM } from 'jsdom';
import { readFileSync } from 'fs';
import { join } from 'path';
import { getProjects } from '../../src/data/projects.js';

describe('Property 3: Project Page Completeness', () => {
  /**
   * Property: For any project page, it should contain all required sections:
   * - Project overview
   * - Technologies used
   * - Key features
   * - Challenges solved
   * - Implementation details
   * - Back link to main portfolio
   * 
   * This ensures every project page has complete information.
   */
  it('should contain all required sections for any project page', () => {
    const projects = getProjects();
    
    fc.assert(
      fc.property(
        fc.constantFrom(...projects),
        (project) => {
          // Read the project HTML file
          const projectPath = join(process.cwd(), 'projects', `${project.id}.html`);
          const htmlContent = readFileSync(projectPath, 'utf-8');
          
          // Parse HTML
          const dom = new JSDOM(htmlContent);
          const document = dom.window.document;
          
          // Check for project title (h1)
          const title = document.querySelector('h1');
          expect(title).toBeTruthy();
          expect(title.textContent.trim()).toBe(project.title);
          
          // Check for overview section
          const overviewHeading = Array.from(document.querySelectorAll('h2'))
            .find(h2 => h2.textContent.includes('Overview'));
          expect(overviewHeading).toBeTruthy();
          
          // Check for technologies section (tech stack badges)
          const techBadges = document.querySelectorAll('.px-3.py-1');
          expect(techBadges.length).toBeGreaterThan(0);
          
          // Verify all project technologies are displayed
          project.technologies.forEach(tech => {
            const techFound = Array.from(techBadges).some(badge => 
              badge.textContent.trim() === tech
            );
            expect(techFound).toBe(true);
          });
          
          // Check for key features section
          const featuresHeading = Array.from(document.querySelectorAll('h2'))
            .find(h2 => h2.textContent.includes('Key Features'));
          expect(featuresHeading).toBeTruthy();
          
          // Check for challenges section
          const challengesHeading = Array.from(document.querySelectorAll('h2'))
            .find(h2 => h2.textContent.includes('Challenges'));
          expect(challengesHeading).toBeTruthy();
          
          // Check for implementation section
          const implementationHeading = Array.from(document.querySelectorAll('h2'))
            .find(h2 => h2.textContent.includes('Implementation'));
          expect(implementationHeading).toBeTruthy();
          
          // Check for back link to portfolio
          const backLinks = document.querySelectorAll('a[href="/"]');
          expect(backLinks.length).toBeGreaterThan(0);
          
          // Find the back link (not the logo)
          const backLink = Array.from(backLinks).find(link => 
            link.textContent.toLowerCase().includes('back')
          );
          expect(backLink).toBeTruthy();
          expect(backLink.textContent).toContain('Back to Portfolio');
          
          return true;
        }
      ),
      { numRuns: projects.length }
    );
  });

  /**
   * Property: For any project page, the overview section should contain
   * the full description from the project data
   */
  it('should display project overview for any project page', () => {
    const projects = getProjects();
    
    fc.assert(
      fc.property(
        fc.constantFrom(...projects),
        (project) => {
          const projectPath = join(process.cwd(), 'projects', `${project.id}.html`);
          const htmlContent = readFileSync(projectPath, 'utf-8');
          const dom = new JSDOM(htmlContent);
          const document = dom.window.document;
          
          // Find overview section
          const overviewSection = Array.from(document.querySelectorAll('section'))
            .find(section => {
              const heading = section.querySelector('h2');
              return heading && heading.textContent.includes('Overview');
            });
          
          expect(overviewSection).toBeTruthy();
          
          // Check that overview contains meaningful content
          const overviewText = overviewSection.textContent;
          expect(overviewText.length).toBeGreaterThan(50);
          
          return true;
        }
      ),
      { numRuns: projects.length }
    );
  });

  /**
   * Property: For any project page, it should have proper navigation structure
   */
  it('should have proper navigation with back link for any project page', () => {
    const projects = getProjects();
    
    fc.assert(
      fc.property(
        fc.constantFrom(...projects),
        (project) => {
          const projectPath = join(process.cwd(), 'projects', `${project.id}.html`);
          const htmlContent = readFileSync(projectPath, 'utf-8');
          const dom = new JSDOM(htmlContent);
          const document = dom.window.document;
          
          // Check for navigation element
          const nav = document.querySelector('nav');
          expect(nav).toBeTruthy();
          
          // Check for back link in navigation
          const backLinks = nav.querySelectorAll('a[href="/"]');
          expect(backLinks.length).toBeGreaterThan(0);
          
          // Find the back link (not the logo)
          const backLink = Array.from(backLinks).find(link => 
            link.textContent.toLowerCase().includes('back')
          );
          expect(backLink).toBeTruthy();
          
          // Verify back link text
          const backLinkText = backLink.textContent.toLowerCase();
          expect(backLinkText).toContain('back');
          expect(backLinkText).toContain('portfolio');
          
          return true;
        }
      ),
      { numRuns: projects.length }
    );
  });

  /**
   * Property: For any project page, it should display key features
   */
  it('should display key features for any project page', () => {
    const projects = getProjects();
    
    fc.assert(
      fc.property(
        fc.constantFrom(...projects),
        (project) => {
          const projectPath = join(process.cwd(), 'projects', `${project.id}.html`);
          const htmlContent = readFileSync(projectPath, 'utf-8');
          const dom = new JSDOM(htmlContent);
          const document = dom.window.document;
          
          // Find features section
          const featuresSection = Array.from(document.querySelectorAll('section'))
            .find(section => {
              const heading = section.querySelector('h2');
              return heading && heading.textContent.includes('Key Features');
            });
          
          expect(featuresSection).toBeTruthy();
          
          // Check that features section has feature items
          const featureItems = featuresSection.querySelectorAll('.bg-slate-800\\/50');
          expect(featureItems.length).toBeGreaterThan(0);
          
          // Each feature should have a title and description
          featureItems.forEach(item => {
            const title = item.querySelector('h3');
            const description = item.querySelector('p');
            expect(title).toBeTruthy();
            expect(description).toBeTruthy();
            expect(title.textContent.trim().length).toBeGreaterThan(0);
            expect(description.textContent.trim().length).toBeGreaterThan(0);
          });
          
          return true;
        }
      ),
      { numRuns: projects.length }
    );
  });

  /**
   * Property: For any project page, it should display challenges solved
   */
  it('should display challenges solved for any project page', () => {
    const projects = getProjects();
    
    fc.assert(
      fc.property(
        fc.constantFrom(...projects),
        (project) => {
          const projectPath = join(process.cwd(), 'projects', `${project.id}.html`);
          const htmlContent = readFileSync(projectPath, 'utf-8');
          const dom = new JSDOM(htmlContent);
          const document = dom.window.document;
          
          // Find challenges section
          const challengesSection = Array.from(document.querySelectorAll('section'))
            .find(section => {
              const heading = section.querySelector('h2');
              return heading && heading.textContent.includes('Challenges');
            });
          
          expect(challengesSection).toBeTruthy();
          
          // Check that challenges section has challenge items
          const challengeItems = challengesSection.querySelectorAll('.bg-slate-800\\/50');
          expect(challengeItems.length).toBeGreaterThan(0);
          
          // Each challenge should have a title and description
          challengeItems.forEach(item => {
            const title = item.querySelector('h3');
            const description = item.querySelector('p');
            expect(title).toBeTruthy();
            expect(description).toBeTruthy();
          });
          
          return true;
        }
      ),
      { numRuns: projects.length }
    );
  });

  /**
   * Property: For any project page, it should have proper HTML structure
   */
  it('should have proper HTML structure for any project page', () => {
    const projects = getProjects();
    
    fc.assert(
      fc.property(
        fc.constantFrom(...projects),
        (project) => {
          const projectPath = join(process.cwd(), 'projects', `${project.id}.html`);
          const htmlContent = readFileSync(projectPath, 'utf-8');
          const dom = new JSDOM(htmlContent);
          const document = dom.window.document;
          
          // Check for essential HTML elements
          expect(document.querySelector('html')).toBeTruthy();
          expect(document.querySelector('head')).toBeTruthy();
          expect(document.querySelector('body')).toBeTruthy();
          expect(document.querySelector('title')).toBeTruthy();
          
          // Check for meta tags
          const metaViewport = document.querySelector('meta[name="viewport"]');
          expect(metaViewport).toBeTruthy();
          
          // Check for main content area
          const main = document.querySelector('main');
          expect(main).toBeTruthy();
          
          // Check for footer
          const footer = document.querySelector('footer');
          expect(footer).toBeTruthy();
          
          return true;
        }
      ),
      { numRuns: projects.length }
    );
  });
});
