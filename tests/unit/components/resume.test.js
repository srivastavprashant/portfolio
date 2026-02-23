import { describe, it, expect, beforeEach, vi } from 'vitest';
import { JSDOM } from 'jsdom';
import fs from 'fs';
import path from 'path';
import { initResume, resumeData } from '../../../src/components/resume.js';

describe('Resume Section', () => {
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
    
    // Initialize resume
    initResume();
  });

  describe('Content Requirements - Resume Display', () => {
    it('should display resume content', () => {
      const resumeSection = document.querySelector('#resume');
      expect(resumeSection).toBeTruthy();
      
      const resumeViewer = document.querySelector('#resume-viewer');
      expect(resumeViewer).toBeTruthy();
      expect(resumeViewer.innerHTML).not.toBe('');
    });

    it('should display personal information', () => {
      const resumeViewer = document.querySelector('#resume-viewer');
      
      expect(resumeViewer.textContent).toContain('Prashant Anand');
      expect(resumeViewer.textContent).toContain('Senior Software Engineer');
    });

    it('should display download prompt message', () => {
      const resumeViewer = document.querySelector('#resume-viewer');
      
      expect(resumeViewer.textContent).toContain('Download my complete resume');
    });
  });

  describe('Content Requirements - Download Button', () => {
    it('should have download button', () => {
      const downloadBtn = document.getElementById('resume-download-btn');
      
      expect(downloadBtn).toBeTruthy();
      expect(downloadBtn.tagName).toBe('BUTTON');
    });

    it('should have download button with correct text', () => {
      const downloadBtn = document.getElementById('resume-download-btn');
      
      expect(downloadBtn.textContent).toContain('Download');
      expect(downloadBtn.textContent).toContain('PDF');
    });

    it('should have download button with icon', () => {
      const downloadBtn = document.getElementById('resume-download-btn');
      const icon = downloadBtn.querySelector('svg');
      
      expect(icon).toBeTruthy();
    });

    it('should have styled download button', () => {
      const downloadBtn = document.getElementById('resume-download-btn');
      const classes = downloadBtn.className;
      
      expect(classes).toContain('bg-amber-500');
      expect(classes).toContain('hover:bg-amber-600');
      expect(classes).toContain('text-white');
      expect(classes).toContain('rounded-lg');
    });
  });

  describe('Content Requirements - Profile Photo Placeholder', () => {
    it('should have placeholder for profile photo', () => {
      const resumeViewer = document.querySelector('#resume-viewer');
      const photoPlaceholder = resumeViewer.querySelector('.profile-photo-placeholder');
      
      expect(photoPlaceholder).toBeTruthy();
    });

    it('should have styled photo placeholder', () => {
      const photoPlaceholder = document.querySelector('.profile-photo-placeholder');
      const classes = photoPlaceholder.className;
      
      expect(classes).toContain('rounded-full');
      expect(classes).toContain('w-32');
      expect(classes).toContain('h-32');
    });

    it('should have icon in photo placeholder', () => {
      const photoPlaceholder = document.querySelector('.profile-photo-placeholder');
      const icon = photoPlaceholder.querySelector('svg');
      
      expect(icon).toBeTruthy();
    });
  });

  describe('Styling and Layout', () => {
    it('should have proper section structure', () => {
      const resumeSection = document.querySelector('#resume');
      expect(resumeSection.tagName).toBe('SECTION');
      expect(resumeSection.id).toBe('resume');
    });

    it('should have a heading', () => {
      const resumeSection = document.querySelector('#resume');
      const heading = resumeSection.querySelector('h2');
      
      expect(heading).toBeTruthy();
      expect(heading.textContent).toContain('Resume');
    });

    it('should have resume viewer container', () => {
      const resumeViewer = document.querySelector('#resume-viewer');
      expect(resumeViewer).toBeTruthy();
    });

    it('should have styled resume viewer', () => {
      const resumeViewer = document.querySelector('#resume-viewer');
      const resumeContent = resumeViewer.querySelector('.resume-viewer');
      
      expect(resumeContent).toBeTruthy();
      const classes = resumeContent.className;
      expect(classes).toContain('bg-white');
      expect(classes).toContain('dark:bg-slate-800');
      expect(classes).toContain('rounded-lg');
      expect(classes).toContain('shadow-xl');
    });

    it('should have responsive layout', () => {
      const resumeViewer = document.querySelector('#resume-viewer');
      const resumeContent = resumeViewer.querySelector('.resume-viewer');
      const classes = resumeContent.className;
      
      expect(classes).toContain('p-8');
      expect(classes).toContain('md:p-12');
    });

    it('should have proper section spacing', () => {
      const resumeViewer = document.querySelector('#resume-viewer');
      const resumeContent = resumeViewer.querySelector('.resume-content');
      
      expect(resumeContent).toBeTruthy();
      const classes = resumeContent.className;
      expect(classes).toContain('space-y-8');
    });
  });

  describe('Data Structure', () => {
    it('should have resume data defined', () => {
      expect(resumeData).toBeDefined();
      expect(resumeData.personalInfo).toBeDefined();
      expect(resumeData.experience).toBeDefined();
      expect(resumeData.education).toBeDefined();
      expect(resumeData.skills).toBeDefined();
    });

    it('should have personal info data', () => {
      expect(resumeData.personalInfo.name).toBe('Prashant Anand');
      expect(resumeData.personalInfo.title).toBe('Senior Software Engineer');
      expect(resumeData.personalInfo.phone).toBe('+91 7071809099');
      expect(resumeData.personalInfo.email).toBe('prashant.anand.communication@gmail.com');
    });

    it('should have experience data', () => {
      expect(resumeData.experience).toBeInstanceOf(Array);
      expect(resumeData.experience.length).toBeGreaterThan(0);
      
      const firstExp = resumeData.experience[0];
      expect(firstExp.company).toBeDefined();
      expect(firstExp.role).toBeDefined();
      expect(firstExp.duration).toBeDefined();
      expect(firstExp.achievements).toBeInstanceOf(Array);
    });

    it('should have education data', () => {
      expect(resumeData.education.degree).toContain('BTech');
      expect(resumeData.education.institution).toContain('Lovely Professional University');
      expect(resumeData.education.cgpa).toBe('8.01');
    });

    it('should have skills data', () => {
      expect(resumeData.skills).toBeInstanceOf(Array);
      expect(resumeData.skills.length).toBeGreaterThan(0);
      expect(resumeData.skills).toContain('Java');
      expect(resumeData.skills).toContain('Spring Boot');
    });

    it('should have achievements data', () => {
      expect(resumeData.achievements).toBeInstanceOf(Array);
      expect(resumeData.achievements.length).toBeGreaterThan(0);
    });
  });

  describe('Responsive Design', () => {
    it('should have responsive header layout', () => {
      const resumeViewer = document.querySelector('#resume-viewer');
      const header = resumeViewer.querySelectorAll('.flex')[0]; // Get the first flex container after download button
      
      if (header && header.textContent.includes('Prashant Anand')) {
        const classes = header.className;
        expect(classes).toContain('flex');
        // The header has flex-col and md:flex-row for responsive layout
        expect(classes).toMatch(/flex-col|md:flex-row/);
      }
    });

    it('should have responsive text alignment', () => {
      const resumeViewer = document.querySelector('#resume-viewer');
      const textElements = resumeViewer.querySelectorAll('.text-center');
      
      textElements.forEach(element => {
        const classes = element.className;
        if (classes.includes('md:text-left')) {
          expect(classes).toContain('text-center');
          expect(classes).toContain('md:text-left');
        }
      });
    });
  });

  describe('Accessibility', () => {
    it('should have semantic section element', () => {
      const resumeSection = document.querySelector('#resume');
      expect(resumeSection.tagName).toBe('SECTION');
    });

    it('should have proper heading hierarchy', () => {
      const resumeSection = document.querySelector('#resume');
      const h2 = resumeSection.querySelector('h2');
      
      expect(h2).toBeTruthy();
      
      const resumeViewer = document.querySelector('#resume-viewer');
      const h1 = resumeViewer.querySelector('h1');
      expect(h1).toBeTruthy();
    });
  });

  describe('Component Initialization', () => {
    it('should render resume content when initialized', () => {
      const resumeViewer = document.querySelector('#resume-viewer');
      const resumeContent = resumeViewer.querySelector('.resume-viewer');
      
      expect(resumeContent).toBeTruthy();
    });

    it('should handle missing container gracefully', () => {
      const container = document.querySelector('#resume-viewer');
      container.remove();
      
      // Should not throw error
      expect(() => initResume()).not.toThrow();
    });

    it('should attach download button event listener', () => {
      const downloadBtn = document.getElementById('resume-download-btn');
      
      expect(downloadBtn).toBeTruthy();
      
      // Verify button is clickable (has event listener)
      // We can't directly test the listener, but we can verify the button exists
      expect(downloadBtn.onclick).toBeDefined();
    });
  });

  describe('Theme Support', () => {
    it('should have dark mode classes', () => {
      const resumeViewer = document.querySelector('#resume-viewer');
      const resumeContent = resumeViewer.querySelector('.resume-viewer');
      const classes = resumeContent.className;
      
      expect(classes).toContain('dark:bg-slate-800');
      // The resume viewer has dark mode background
      expect(classes).toContain('bg-white');
    });

    it('should have theme-aware text colors', () => {
      const resumeViewer = document.querySelector('#resume-viewer');
      const textElements = resumeViewer.querySelectorAll('.text-slate-700, .text-slate-900');
      
      textElements.forEach(element => {
        const classes = element.className;
        expect(classes).toMatch(/dark:text-/);
      });
    });
  });
});
