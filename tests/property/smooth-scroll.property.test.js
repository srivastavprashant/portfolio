/**
 * Property-Based Tests for Smooth Scroll Navigation
 * Feature: portfolio-website, Property 10: Smooth Scroll Navigation
 * 
 * Tests that clicking any nav link scrolls to corresponding section
 * Validates: Requirements 11.2
 */

import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import * as fc from 'fast-check';
import { scrollToSection, initSmoothScroll } from '../../src/utils/smooth-scroll.js';

describe('Property 10: Smooth Scroll Navigation', () => {
  let mockScrollTo;
  let mockPushState;
  
  beforeEach(() => {
    // Mock window.scrollTo
    mockScrollTo = vi.fn();
    global.window.scrollTo = mockScrollTo;
    
    // Mock window.pageYOffset
    Object.defineProperty(global.window, 'pageYOffset', {
      writable: true,
      value: 0
    });
    
    // Mock history.pushState
    mockPushState = vi.fn();
    global.history.pushState = mockPushState;
    
    // Mock document with sections
    global.document = {
      getElementById: vi.fn(),
      querySelectorAll: vi.fn(() => []),
      addEventListener: vi.fn()
    };
  });
  
  afterEach(() => {
    vi.clearAllMocks();
  });

  /**
   * Generator for section IDs that exist in the portfolio
   * These are the actual sections in index.html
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
   * Generator for section positions (top offset from page top)
   */
  const sectionPositionArbitrary = fc.integer({ min: 0, max: 5000 });

  it('should scroll to any valid section when clicked', () => {
    /**
     * **Validates: Requirements 11.2**
     * 
     * Property: For any valid section ID in the navigation,
     * calling scrollToSection should trigger window.scrollTo with smooth behavior
     */
    fc.assert(
      fc.property(
        sectionIdArbitrary,
        sectionPositionArbitrary,
        (sectionId, sectionTop) => {
          // Clear mocks before each property test iteration
          mockScrollTo.mockClear();
          mockPushState.mockClear();
          
          // Mock the section element
          const mockSection = {
            getBoundingClientRect: () => ({
              top: sectionTop - window.pageYOffset
            })
          };
          
          document.getElementById.mockReturnValue(mockSection);
          
          // Call scrollToSection
          scrollToSection(sectionId);
          
          // Verify window.scrollTo was called
          expect(mockScrollTo).toHaveBeenCalled();
          
          // Verify smooth behavior
          const scrollCall = mockScrollTo.mock.calls[0][0];
          expect(scrollCall.behavior).toBe('smooth');
          
          // Verify scroll position is calculated correctly (section top - offset)
          const expectedScrollPosition = sectionTop - 80; // 80px is default offset
          expect(scrollCall.top).toBe(expectedScrollPosition);
          
          return true;
        }
      ),
      { numRuns: 100 }
    );
  });

  it('should update URL hash for any section scrolled to', () => {
    /**
     * **Validates: Requirements 11.2**
     * 
     * Property: For any valid section ID,
     * scrolling to that section should update the URL hash
     */
    fc.assert(
      fc.property(
        sectionIdArbitrary,
        sectionPositionArbitrary,
        (sectionId, sectionTop) => {
          // Clear mocks before each property test iteration
          mockScrollTo.mockClear();
          mockPushState.mockClear();
          
          // Mock the section element
          const mockSection = {
            getBoundingClientRect: () => ({
              top: sectionTop - window.pageYOffset
            })
          };
          
          document.getElementById.mockReturnValue(mockSection);
          
          // Call scrollToSection
          scrollToSection(sectionId);
          
          // Verify history.pushState was called with correct hash
          expect(mockPushState).toHaveBeenCalled();
          const pushStateCall = mockPushState.mock.calls[0];
          expect(pushStateCall[2]).toBe(`#${sectionId}`);
          
          return true;
        }
      ),
      { numRuns: 100 }
    );
  });

  it('should calculate correct scroll position with custom offset', () => {
    /**
     * **Validates: Requirements 11.2**
     * 
     * Property: For any section and any offset value,
     * the scroll position should be calculated as (section top - offset)
     */
    fc.assert(
      fc.property(
        sectionIdArbitrary,
        sectionPositionArbitrary,
        fc.integer({ min: 0, max: 200 }),
        (sectionId, sectionTop, customOffset) => {
          // Clear mocks before each property test iteration
          mockScrollTo.mockClear();
          mockPushState.mockClear();
          
          // Mock the section element
          const mockSection = {
            getBoundingClientRect: () => ({
              top: sectionTop - window.pageYOffset
            })
          };
          
          document.getElementById.mockReturnValue(mockSection);
          
          // Call scrollToSection with custom offset
          scrollToSection(sectionId, customOffset);
          
          // Verify scroll position calculation
          const scrollCall = mockScrollTo.mock.calls[0][0];
          const expectedScrollPosition = sectionTop - customOffset;
          expect(scrollCall.top).toBe(expectedScrollPosition);
          
          return true;
        }
      ),
      { numRuns: 100 }
    );
  });

  it('should handle non-existent sections gracefully', () => {
    /**
     * **Validates: Requirements 11.2**
     * 
     * Property: For any invalid section ID,
     * scrollToSection should not throw an error and should not call scrollTo
     */
    fc.assert(
      fc.property(
        fc.string({ minLength: 1, maxLength: 20 }),
        (invalidSectionId) => {
          // Assume section doesn't exist
          fc.pre(!['hero', 'about', 'experience', 'projects', 'skills', 'achievements', 'contact'].includes(invalidSectionId));
          
          // Mock getElementById to return null (section not found)
          document.getElementById.mockReturnValue(null);
          
          // Call scrollToSection should not throw
          expect(() => scrollToSection(invalidSectionId)).not.toThrow();
          
          // Verify window.scrollTo was NOT called
          expect(mockScrollTo).not.toHaveBeenCalled();
          
          return true;
        }
      ),
      { numRuns: 100 }
    );
  });

  it('should work correctly with different page scroll positions', () => {
    /**
     * **Validates: Requirements 11.2**
     * 
     * Property: For any current page scroll position,
     * scrollToSection should calculate the correct absolute scroll position
     */
    fc.assert(
      fc.property(
        sectionIdArbitrary,
        fc.integer({ min: 0, max: 3000 }), // current scroll position
        fc.integer({ min: 0, max: 5000 }), // section position
        (sectionId, currentScrollPos, sectionAbsoluteTop) => {
          // Clear mocks before each property test iteration
          mockScrollTo.mockClear();
          mockPushState.mockClear();
          
          // Set current scroll position
          Object.defineProperty(global.window, 'pageYOffset', {
            writable: true,
            value: currentScrollPos
          });
          
          // Mock the section element
          // getBoundingClientRect().top is relative to viewport
          const relativeTop = sectionAbsoluteTop - currentScrollPos;
          const mockSection = {
            getBoundingClientRect: () => ({
              top: relativeTop
            })
          };
          
          document.getElementById.mockReturnValue(mockSection);
          
          // Call scrollToSection
          scrollToSection(sectionId);
          
          // Verify scroll position is calculated correctly
          const scrollCall = mockScrollTo.mock.calls[0][0];
          const expectedScrollPosition = sectionAbsoluteTop - 80; // 80px default offset
          expect(scrollCall.top).toBe(expectedScrollPosition);
          
          return true;
        }
      ),
      { numRuns: 100 }
    );
  });

  it('should maintain smooth behavior across all navigation scenarios', () => {
    /**
     * **Validates: Requirements 11.2**
     * 
     * Property: For any combination of section, offset, and scroll position,
     * the scroll behavior should always be 'smooth'
     */
    fc.assert(
      fc.property(
        sectionIdArbitrary,
        fc.integer({ min: 0, max: 200 }), // offset
        fc.integer({ min: 0, max: 3000 }), // current scroll
        fc.integer({ min: 0, max: 5000 }), // section position
        (sectionId, offset, currentScrollPos, sectionAbsoluteTop) => {
          // Clear mocks before each property test iteration
          mockScrollTo.mockClear();
          mockPushState.mockClear();
          
          // Set current scroll position
          Object.defineProperty(global.window, 'pageYOffset', {
            writable: true,
            value: currentScrollPos
          });
          
          // Mock the section element
          const relativeTop = sectionAbsoluteTop - currentScrollPos;
          const mockSection = {
            getBoundingClientRect: () => ({
              top: relativeTop
            })
          };
          
          document.getElementById.mockReturnValue(mockSection);
          
          // Call scrollToSection
          scrollToSection(sectionId, offset);
          
          // Verify smooth behavior is always set
          const scrollCall = mockScrollTo.mock.calls[0][0];
          expect(scrollCall.behavior).toBe('smooth');
          
          return true;
        }
      ),
      { numRuns: 100 }
    );
  });
});
