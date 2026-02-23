/**
 * Unit tests for projects component
 * Tests specific project content and structure
 * 
 * Validates: Requirements 4.1, 4.6, 4.7
 */

import { describe, it, expect, beforeEach } from 'vitest';
import { JSDOM } from 'jsdom';
import { createProjectCard, renderProjectCards } from '../../../src/components/projects.js';
import { getProjects, getProjectById } from '../../../src/data/projects.js';
import { readFileSync } from 'fs';
import { join } from 'path';

describe('Projects Component', () => {
  let dom;
  let document;

  beforeEach(() => {
    dom = new JSDOM('<!DOCTYPE html><html><body><div id="projects-cards"></div></body></html>', {
      url: 'http://localhost',
      pretendToBeVisual: true
    });
    document = dom.window.document;
    global.document = document;
    global.window = dom.window;
  });

  describe('Project Data', () => {
    /**
     * Requirement 4.1: Display all four projects
     */
    it('should have all four projects in data', () => {
      const projects = getProjects();
      
      expect(projects.length).toBe(4);
      
      // Verify all four specific projects exist
      const projectTitles = projects.map(p => p.title);
      expect(projectTitles).toContain('Advanced RAG & Agentic Workflow Engine');
      expect(projectTitles).toContain('TalkSane Chat Application');
      expect(projectTitles).toContain('Video Streaming Platform');
      expect(projectTitles).toContain('E-commerce Website');
    });

    /**
     * Requirement 4.7: Display specific project titles
     */
    it('should display specific project titles', () => {
      const projects = getProjects();
      
      const ragProject = projects.find(p => p.id === 'rag-workflow');
      expect(ragProject).toBeTruthy();
      expect(ragProject.title).toBe('Advanced RAG & Agentic Workflow Engine');
      
      const talksaneProject = projects.find(p => p.id === 'talksane');
      expect(talksaneProject).toBeTruthy();
      expect(talksaneProject.title).toBe('TalkSane Chat Application');
      
      const videoProject = projects.find(p => p.id === 'video-streaming');
      expect(videoProject).toBeTruthy();
      expect(videoProject.title).toBe('Video Streaming Platform');
      
      const ecommerceProject = projects.find(p => p.id === 'ecommerce');
      expect(ecommerceProject).toBeTruthy();
      expect(ecommerceProject.title).toBe('E-commerce Website');
    });
  });

  describe('Project Card Rendering', () => {
    /**
     * Requirement 4.1: Render all four projects
     */
    it('should render all four project cards', () => {
      const projects = getProjects();
      const container = document.getElementById('projects-cards');
      
      renderProjectCards(projects, container);
      
      const cards = container.querySelectorAll('.project-card');
      expect(cards.length).toBe(4);
    });

    it('should display project title in card', () => {
      const project = getProjectById('rag-workflow');
      const card = createProjectCard(project);
      
      const title = card.querySelector('h3');
      expect(title).toBeTruthy();
      expect(title.textContent).toBe(project.title);
    });

    it('should display project short description in card', () => {
      const project = getProjectById('talksane');
      const card = createProjectCard(project);
      
      const description = card.querySelector('p');
      expect(description).toBeTruthy();
      expect(description.textContent).toBe(project.shortDescription);
    });

    it('should display technology badges in card', () => {
      const project = getProjectById('video-streaming');
      const card = createProjectCard(project);
      
      const techBadges = card.querySelectorAll('.tech-badge');
      expect(techBadges.length).toBeGreaterThan(0);
      
      // Should display at least some of the technologies
      const techTexts = Array.from(techBadges).map(badge => badge.textContent.trim());
      expect(techTexts.some(text => project.technologies.includes(text))).toBe(true);
    });

    it('should have project image in card', () => {
      const project = getProjectById('ecommerce');
      const card = createProjectCard(project);
      
      const image = card.querySelector('img');
      expect(image).toBeTruthy();
      expect(image.getAttribute('src')).toBe(project.image);
      expect(image.getAttribute('alt')).toBe(project.title);
    });
  });

  describe('Project Links', () => {
    /**
     * Requirement 4.2: Project links point to correct pages
     */
    it('should have correct link for RAG workflow project', () => {
      const project = getProjectById('rag-workflow');
      const card = createProjectCard(project);
      
      const link = card.querySelector('a[data-project-link="rag-workflow"]');
      expect(link).toBeTruthy();
      expect(link.getAttribute('href')).toBe('/projects/rag-workflow.html');
    });

    it('should have correct link for TalkSane project', () => {
      const project = getProjectById('talksane');
      const card = createProjectCard(project);
      
      const link = card.querySelector('a[data-project-link="talksane"]');
      expect(link).toBeTruthy();
      expect(link.getAttribute('href')).toBe('/projects/talksane.html');
    });

    it('should have correct link for Video Streaming project', () => {
      const project = getProjectById('video-streaming');
      const card = createProjectCard(project);
      
      const link = card.querySelector('a[data-project-link="video-streaming"]');
      expect(link).toBeTruthy();
      expect(link.getAttribute('href')).toBe('/projects/video-streaming.html');
    });

    it('should have correct link for E-commerce project', () => {
      const project = getProjectById('ecommerce');
      const card = createProjectCard(project);
      
      const link = card.querySelector('a[data-project-link="ecommerce"]');
      expect(link).toBeTruthy();
      expect(link.getAttribute('href')).toBe('/projects/ecommerce.html');
    });
  });

  describe('Project Pages', () => {
    /**
     * Requirement 4.6: Back links exist on project pages
     */
    it('should have back link on RAG workflow project page', () => {
      const htmlContent = readFileSync(join(process.cwd(), 'projects/rag-workflow.html'), 'utf-8');
      const pageDom = new JSDOM(htmlContent);
      const pageDoc = pageDom.window.document;
      
      const backLinks = pageDoc.querySelectorAll('a[href="/"]');
      const backLink = Array.from(backLinks).find(link => 
        link.textContent.toLowerCase().includes('back')
      );
      
      expect(backLink).toBeTruthy();
      expect(backLink.textContent).toContain('Back to Portfolio');
    });

    it('should have back link on TalkSane project page', () => {
      const htmlContent = readFileSync(join(process.cwd(), 'projects/talksane.html'), 'utf-8');
      const pageDom = new JSDOM(htmlContent);
      const pageDoc = pageDom.window.document;
      
      const backLinks = pageDoc.querySelectorAll('a[href="/"]');
      const backLink = Array.from(backLinks).find(link => 
        link.textContent.toLowerCase().includes('back')
      );
      
      expect(backLink).toBeTruthy();
      expect(backLink.textContent).toContain('Back to Portfolio');
    });

    it('should have back link on Video Streaming project page', () => {
      const htmlContent = readFileSync(join(process.cwd(), 'projects/video-streaming.html'), 'utf-8');
      const pageDom = new JSDOM(htmlContent);
      const pageDoc = pageDom.window.document;
      
      const backLinks = pageDoc.querySelectorAll('a[href="/"]');
      const backLink = Array.from(backLinks).find(link => 
        link.textContent.toLowerCase().includes('back')
      );
      
      expect(backLink).toBeTruthy();
      expect(backLink.textContent).toContain('Back to Portfolio');
    });

    it('should have back link on E-commerce project page', () => {
      const htmlContent = readFileSync(join(process.cwd(), 'projects/ecommerce.html'), 'utf-8');
      const pageDom = new JSDOM(htmlContent);
      const pageDoc = pageDom.window.document;
      
      const backLinks = pageDoc.querySelectorAll('a[href="/"]');
      const backLink = Array.from(backLinks).find(link => 
        link.textContent.toLowerCase().includes('back')
      );
      
      expect(backLink).toBeTruthy();
      expect(backLink.textContent).toContain('Back to Portfolio');
    });
  });

  describe('Project Card Structure', () => {
    it('should have proper card structure with all elements', () => {
      const project = getProjectById('rag-workflow');
      const card = createProjectCard(project);
      
      // Check for main card element
      expect(card.classList.contains('project-card')).toBe(true);
      
      // Check for image container
      const imageContainer = card.querySelector('.relative');
      expect(imageContainer).toBeTruthy();
      
      // Check for content section
      const content = card.querySelector('.p-6');
      expect(content).toBeTruthy();
      
      // Check for title
      const title = card.querySelector('h3');
      expect(title).toBeTruthy();
      
      // Check for description
      const description = card.querySelector('p');
      expect(description).toBeTruthy();
      
      // Check for tech section
      const techSection = card.querySelector('.mb-4');
      expect(techSection).toBeTruthy();
      
      // Check for link
      const link = card.querySelector('a');
      expect(link).toBeTruthy();
    });

    it('should apply hover effects class to card', () => {
      const project = getProjectById('talksane');
      const card = createProjectCard(project);
      
      expect(card.classList.contains('hover-lift')).toBe(true);
    });

    it('should have data attribute with project ID', () => {
      const project = getProjectById('video-streaming');
      const card = createProjectCard(project);
      
      expect(card.getAttribute('data-project-id')).toBe(project.id);
    });
  });
});
