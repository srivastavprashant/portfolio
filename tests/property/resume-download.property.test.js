/**
 * Property-Based Tests for Resume PDF Download
 * Feature: portfolio-website, Property 13: Resume PDF Download
 * 
 * Tests that clicking download button initiates PDF download
 * Validates: Requirements 8.3
 */

import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import * as fc from 'fast-check';
import { JSDOM } from 'jsdom';
import { initResume, downloadResumePDF } from '../../src/components/resume.js';

describe('Property 13: Resume PDF Download', () => {
  let dom;
  let document;
  let container;

  beforeEach(() => {
    // Create a fresh DOM for each test
    dom = new JSDOM(`
      <!DOCTYPE html>
      <html>
        <body>
          <div id="resume-viewer"></div>
        </body>
      </html>
    `, {
      url: 'http://localhost',
      pretendToBeVisual: true
    });

    document = dom.window.document;
    global.document = document;
    global.window = dom.window;
    
    container = document.getElementById('resume-viewer');
  });

  afterEach(() => {
    if (dom) {
      dom.window.close();
    }
    vi.restoreAllMocks();
  });

  /**
   * Generator for click event simulations
   * Generates different ways a user might click the download button
   */
  const clickEventArbitrary = fc.record({
    bubbles: fc.boolean(),
    cancelable: fc.boolean(),
    clientX: fc.integer({ min: 0, max: 1000 }),
    clientY: fc.integer({ min: 0, max: 1000 })
  });

  it('should initiate PDF download when download button is clicked', () => {
    /**
     * **Validates: Requirements 8.3**
     * 
     * Property: For any click event on the download button,
     * a PDF download should be initiated with correct file path and name
     */
    fc.assert(
      fc.property(clickEventArbitrary, (clickConfig) => {
        // Initialize resume component
        initResume();
        
        // Get the download button
        const downloadBtn = document.getElementById('resume-download-btn');
        expect(downloadBtn).toBeTruthy();
        
        // Track link clicks
        let linkClicked = false;
        let linkHref = null;
        let linkDownload = null;
        
        // Store original createElement
        const originalCreateElement = document.createElement;
        
        // Override createElement to intercept anchor creation
        document.createElement = function(tagName) {
          const element = originalCreateElement.call(document, tagName);
          
          if (tagName === 'a') {
            // Override click method to track it
            const originalClick = element.click;
            element.click = function() {
              linkClicked = true;
              linkHref = element.href;
              linkDownload = element.download;
            };
          }
          
          return element;
        };
        
        // Mock appendChild and removeChild
        const appendChildSpy = vi.spyOn(document.body, 'appendChild').mockImplementation(() => {});
        const removeChildSpy = vi.spyOn(document.body, 'removeChild').mockImplementation(() => {});
        
        // Simulate button click
        const clickEvent = new dom.window.MouseEvent('click', clickConfig);
        downloadBtn.dispatchEvent(clickEvent);
        
        // Restore original createElement
        document.createElement = originalCreateElement;
        
        // Verify download was initiated
        expect(linkClicked).toBe(true);
        expect(linkHref).toContain('/assets/pdf/Resume.pdf');
        expect(linkDownload).toBe('Prashant_Anand_Resume.pdf');
        
        // Verify link was added and removed from DOM
        expect(appendChildSpy).toHaveBeenCalled();
        expect(removeChildSpy).toHaveBeenCalled();
        
        return true;
      }),
      { numRuns: 100 }
    );
  });

  it('should create download link with correct attributes', () => {
    /**
     * **Validates: Requirements 8.3**
     * 
     * Property: For any download initiation, the created link element
     * should have correct href, download, and target attributes
     */
    fc.assert(
      fc.property(fc.constant(null), () => {
        // Track created links
        let createdLink = null;
        
        const originalCreateElement = document.createElement;
        document.createElement = function(tagName) {
          const element = originalCreateElement.call(document, tagName);
          
          if (tagName === 'a') {
            createdLink = element;
            // Mock click to prevent actual navigation
            element.click = vi.fn();
          }
          
          return element;
        };
        
        // Mock appendChild and removeChild
        vi.spyOn(document.body, 'appendChild').mockImplementation(() => {});
        vi.spyOn(document.body, 'removeChild').mockImplementation(() => {});
        
        // Call download function directly
        downloadResumePDF();
        
        // Restore
        document.createElement = originalCreateElement;
        
        // Verify link attributes
        expect(createdLink).toBeTruthy();
        expect(createdLink.href).toContain('/assets/pdf/Resume.pdf');
        expect(createdLink.download).toBe('Prashant_Anand_Resume.pdf');
        expect(createdLink.target).toBe('_blank');
        
        return true;
      }),
      { numRuns: 100 }
    );
  });

  it('should clean up temporary link after download', () => {
    /**
     * **Validates: Requirements 8.3**
     * 
     * Property: For any download initiation, the temporary link element
     * should be removed from the DOM after triggering download
     */
    fc.assert(
      fc.property(fc.constant(null), () => {
        let appendedElement = null;
        let removedElement = null;
        
        const originalCreateElement = document.createElement;
        document.createElement = function(tagName) {
          const element = originalCreateElement.call(document, tagName);
          
          if (tagName === 'a') {
            element.click = vi.fn();
          }
          
          return element;
        };
        
        vi.spyOn(document.body, 'appendChild').mockImplementation((element) => {
          appendedElement = element;
        });
        
        vi.spyOn(document.body, 'removeChild').mockImplementation((element) => {
          removedElement = element;
        });
        
        // Call download function
        downloadResumePDF();
        
        // Restore
        document.createElement = originalCreateElement;
        
        // Verify same element was appended and removed
        expect(appendedElement).toBeTruthy();
        expect(removedElement).toBeTruthy();
        expect(appendedElement).toBe(removedElement);
        
        return true;
      }),
      { numRuns: 100 }
    );
  });

  it('should handle multiple download button clicks', () => {
    /**
     * **Validates: Requirements 8.3**
     * 
     * Property: For any number of download button clicks,
     * each click should independently initiate a download
     */
    fc.assert(
      fc.property(
        fc.integer({ min: 1, max: 5 }),
        (numClicks) => {
          // Initialize resume component
          initResume();
          
          const downloadBtn = document.getElementById('resume-download-btn');
          expect(downloadBtn).toBeTruthy();
          
          let clickCount = 0;
          
          const originalCreateElement = document.createElement;
          document.createElement = function(tagName) {
            const element = originalCreateElement.call(document, tagName);
            
            if (tagName === 'a') {
              element.click = function() {
                clickCount++;
              };
            }
            
            return element;
          };
          
          vi.spyOn(document.body, 'appendChild').mockImplementation(() => {});
          vi.spyOn(document.body, 'removeChild').mockImplementation(() => {});
          
          // Click button multiple times
          for (let i = 0; i < numClicks; i++) {
            downloadBtn.click();
          }
          
          // Restore
          document.createElement = originalCreateElement;
          
          // Verify each click triggered a download
          expect(clickCount).toBe(numClicks);
          
          return true;
        }
      ),
      { numRuns: 50 }
    );
  });
});
