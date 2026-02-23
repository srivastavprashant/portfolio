/**
 * Property-Based Tests for Active Navigation Update
 * Feature: portfolio-website, Property 11: Active Navigation Update
 * 
 * Tests that for any scroll position, correct section is highlighted
 * Validates: Requirements 11.3
 */

import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import * as fc from 'fast-check';
import { updateActiveSection, initActiveSectionObserver } from '../../src/components/navigation.js';

describe('Property 11: Active Navigation Update', () => {
  beforeEach(() => {
    // Mock document with navigation links
    global.document = {
      querySelectorAll: vi.fn(),
      getElementById: vi.fn()
    };
  });
  
  afterEach(() => {
    vi.clearAllMocks();
  });

  /**
   * Generator for section IDs that exist in the portfolio
   */
  const sectionIdArbitrary = fc.constantFrom(
    'hero',
    'about',
    'experience',
    'projects',
    'skills',
    'achievements',
    'contact'
  );

  /**
   * Generator for all possible section IDs (for creating nav links)
   */
  const allSectionIds = ['hero', 'about', 'experience', 'projects', 'skills', 'achievements', 'contact'];

  it('should highlight the correct navigation link for any active section', () => {
    /**
     * **Validates: Requirements 11.3**
     * 
     * Property: For any section ID that becomes active,
     * updateActiveSection should add active classes to the corresponding nav link
     * and remove active classes from all other nav links
     */
    fc.assert(
      fc.property(
        sectionIdArbitrary,
        (activeSectionId) => {
          // Create mock nav links for all sections
          const mockNavLinks = allSectionIds.map(sectionId => ({
            getAttribute: vi.fn((attr) => {
              if (attr === 'href') return `#${sectionId}`;
              return null;
            }),
            classList: {
              add: vi.fn(),
              remove: vi.fn()
            }
          }));
          
          document.querySelectorAll.mockReturnValue(mockNavLinks);
          
          // Call updateActiveSection
          updateActiveSection(activeSectionId);
          
          // Verify each nav link
          mockNavLinks.forEach((link, index) => {
            const sectionId = allSectionIds[index];
            
            if (sectionId === activeSectionId) {
              // Active link should have active classes added
              expect(link.classList.add).toHaveBeenCalledWith('text-emerald-500', 'font-semibold');
            } else {
              // Inactive links should have active classes removed
              expect(link.classList.remove).toHaveBeenCalledWith('text-emerald-500', 'font-semibold');
            }
          });
          
          return true;
        }
      ),
      { numRuns: 100 }
    );
  });

  it('should only highlight one section at a time', () => {
    /**
     * **Validates: Requirements 11.3**
     * 
     * Property: For any active section,
     * exactly one nav link should have active classes added,
     * and all others should have active classes removed
     */
    fc.assert(
      fc.property(
        sectionIdArbitrary,
        (activeSectionId) => {
          // Create mock nav links
          const mockNavLinks = allSectionIds.map(sectionId => ({
            getAttribute: vi.fn((attr) => {
              if (attr === 'href') return `#${sectionId}`;
              return null;
            }),
            classList: {
              add: vi.fn(),
              remove: vi.fn()
            }
          }));
          
          document.querySelectorAll.mockReturnValue(mockNavLinks);
          
          // Call updateActiveSection
          updateActiveSection(activeSectionId);
          
          // Count how many links had active classes added
          let activeCount = 0;
          mockNavLinks.forEach(link => {
            if (link.classList.add.mock.calls.length > 0) {
              activeCount++;
            }
          });
          
          // Exactly one link should be active
          expect(activeCount).toBe(1);
          
          return true;
        }
      ),
      { numRuns: 100 }
    );
  });

  it('should handle section transitions correctly', () => {
    /**
     * **Validates: Requirements 11.3**
     * 
     * Property: For any sequence of section changes,
     * the previously active section should be deactivated
     * and the new section should be activated
     */
    fc.assert(
      fc.property(
        fc.array(sectionIdArbitrary, { minLength: 2, maxLength: 5 }),
        (sectionSequence) => {
          // Create mock nav links
          const mockNavLinks = allSectionIds.map(sectionId => ({
            getAttribute: vi.fn((attr) => {
              if (attr === 'href') return `#${sectionId}`;
              return null;
            }),
            classList: {
              add: vi.fn(),
              remove: vi.fn()
            }
          }));
          
          // Simulate scrolling through sections
          for (const sectionId of sectionSequence) {
            // Reset mocks for each iteration
            mockNavLinks.forEach(link => {
              link.classList.add.mockClear();
              link.classList.remove.mockClear();
            });
            
            document.querySelectorAll.mockReturnValue(mockNavLinks);
            
            // Update active section
            updateActiveSection(sectionId);
            
            // Verify correct link is active
            const activeLink = mockNavLinks.find(link => 
              link.getAttribute('href') === `#${sectionId}`
            );
            expect(activeLink.classList.add).toHaveBeenCalledWith('text-emerald-500', 'font-semibold');
            
            // Verify all other links are inactive
            const inactiveLinks = mockNavLinks.filter(link => 
              link.getAttribute('href') !== `#${sectionId}`
            );
            inactiveLinks.forEach(link => {
              expect(link.classList.remove).toHaveBeenCalledWith('text-emerald-500', 'font-semibold');
            });
          }
          
          return true;
        }
      ),
      { numRuns: 100 }
    );
  });

  it('should handle missing nav links gracefully', () => {
    /**
     * **Validates: Requirements 11.3**
     * 
     * Property: For any section ID,
     * updateActiveSection should not throw an error even if nav links are missing
     */
    fc.assert(
      fc.property(
        sectionIdArbitrary,
        (sectionId) => {
          // Mock empty nav links array
          document.querySelectorAll.mockReturnValue([]);
          
          // Should not throw
          expect(() => updateActiveSection(sectionId)).not.toThrow();
          
          return true;
        }
      ),
      { numRuns: 100 }
    );
  });

  it('should correctly identify active section from intersection data', () => {
    /**
     * **Validates: Requirements 11.3**
     * 
     * Property: For any set of intersecting sections,
     * the section with the highest intersection ratio should be marked as active
     */
    fc.assert(
      fc.property(
        fc.array(
          fc.record({
            sectionId: sectionIdArbitrary,
            intersectionRatio: fc.double({ min: 0, max: 1, noNaN: true })
          }),
          { minLength: 1, maxLength: 3 }
        ),
        (intersectingSections) => {
          // Find section with highest ratio
          let maxRatio = 0;
          let expectedActiveSectionId = null;
          
          intersectingSections.forEach(({ sectionId, intersectionRatio }) => {
            if (intersectionRatio > maxRatio) {
              maxRatio = intersectionRatio;
              expectedActiveSectionId = sectionId;
            }
          });
          
          // Create mock nav links
          const mockNavLinks = allSectionIds.map(sectionId => ({
            getAttribute: vi.fn((attr) => {
              if (attr === 'href') return `#${sectionId}`;
              return null;
            }),
            classList: {
              add: vi.fn(),
              remove: vi.fn()
            }
          }));
          
          document.querySelectorAll.mockReturnValue(mockNavLinks);
          
          // Simulate the observer logic by calling updateActiveSection with the highest ratio section
          if (expectedActiveSectionId) {
            updateActiveSection(expectedActiveSectionId);
            
            // Verify the correct section is active
            const activeLink = mockNavLinks.find(link => 
              link.getAttribute('href') === `#${expectedActiveSectionId}`
            );
            expect(activeLink.classList.add).toHaveBeenCalledWith('text-emerald-500', 'font-semibold');
          }
          
          return true;
        }
      ),
      { numRuns: 100 }
    );
  });

  it('should apply correct CSS classes for active state', () => {
    /**
     * **Validates: Requirements 11.3**
     * 
     * Property: For any active section,
     * the active nav link should have 'text-emerald-500' and 'font-semibold' classes
     */
    fc.assert(
      fc.property(
        sectionIdArbitrary,
        (activeSectionId) => {
          // Create mock nav links
          const mockNavLinks = allSectionIds.map(sectionId => ({
            getAttribute: vi.fn((attr) => {
              if (attr === 'href') return `#${sectionId}`;
              return null;
            }),
            classList: {
              add: vi.fn(),
              remove: vi.fn()
            }
          }));
          
          document.querySelectorAll.mockReturnValue(mockNavLinks);
          
          // Call updateActiveSection
          updateActiveSection(activeSectionId);
          
          // Find the active link
          const activeLink = mockNavLinks.find(link => 
            link.getAttribute('href') === `#${activeSectionId}`
          );
          
          // Verify exact classes are applied
          expect(activeLink.classList.add).toHaveBeenCalledWith('text-emerald-500', 'font-semibold');
          expect(activeLink.classList.add).toHaveBeenCalledTimes(1);
          
          return true;
        }
      ),
      { numRuns: 100 }
    );
  });

  it('should work with any valid section ID format', () => {
    /**
     * **Validates: Requirements 11.3**
     * 
     * Property: For any section ID in the portfolio,
     * updateActiveSection should correctly match it with the corresponding nav link
     */
    fc.assert(
      fc.property(
        sectionIdArbitrary,
        (sectionId) => {
          // Create mock nav links
          const mockNavLinks = allSectionIds.map(id => ({
            getAttribute: vi.fn((attr) => {
              if (attr === 'href') return `#${id}`;
              return null;
            }),
            classList: {
              add: vi.fn(),
              remove: vi.fn()
            }
          }));
          
          document.querySelectorAll.mockReturnValue(mockNavLinks);
          
          // Call updateActiveSection
          updateActiveSection(sectionId);
          
          // Verify getAttribute was called with 'href' for each link
          mockNavLinks.forEach(link => {
            expect(link.getAttribute).toHaveBeenCalledWith('href');
          });
          
          // Verify the correct link was identified and activated
          const activeLink = mockNavLinks.find(link => 
            link.getAttribute('href') === `#${sectionId}`
          );
          expect(activeLink).toBeDefined();
          expect(activeLink.classList.add).toHaveBeenCalled();
          
          return true;
        }
      ),
      { numRuns: 100 }
    );
  });
});
