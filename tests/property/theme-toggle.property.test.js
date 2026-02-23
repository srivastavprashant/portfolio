/**
 * Property-Based Tests for Theme Toggle
 * Feature: portfolio-website, Property 8: Theme Toggle and Persistence
 * 
 * Tests that toggling from any theme state switches to opposite and persists
 * Validates: Requirements 9.3, 9.4
 */

import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import * as fc from 'fast-check';
import { getTheme, setTheme, toggleTheme, THEME_DARK, THEME_LIGHT } from '../../src/utils/theme.js';

describe('Property 8: Theme Toggle and Persistence', () => {
  let localStorageMock;
  
  beforeEach(() => {
    // Mock localStorage
    localStorageMock = {
      store: {},
      getItem(key) {
        return this.store[key] || null;
      },
      setItem(key, value) {
        this.store[key] = value.toString();
      },
      removeItem(key) {
        delete this.store[key];
      },
      clear() {
        this.store = {};
      }
    };
    
    global.localStorage = localStorageMock;
    
    // Mock document.documentElement
    global.document = {
      documentElement: {
        classList: {
          classes: new Set(),
          add(className) {
            this.classes.add(className);
          },
          remove(className) {
            this.classes.delete(className);
          },
          contains(className) {
            return this.classes.has(className);
          }
        }
      }
    };
  });
  
  afterEach(() => {
    localStorageMock.clear();
    global.document.documentElement.classList.classes.clear();
  });

  /**
   * Generator for theme states
   * Generates either 'dark' or 'light' theme
   */
  const themeArbitrary = fc.constantFrom(THEME_DARK, THEME_LIGHT);

  it('should toggle from any theme state to opposite theme', () => {
    /**
     * **Validates: Requirements 9.3**
     * 
     * Property: For any initial theme state (light or dark),
     * calling toggleTheme() should switch to the opposite theme
     */
    fc.assert(
      fc.property(themeArbitrary, (initialTheme) => {
        // Set initial theme
        setTheme(initialTheme);
        
        // Verify initial state
        const currentTheme = getTheme();
        expect(currentTheme).toBe(initialTheme);
        
        // Toggle theme
        const newTheme = toggleTheme();
        
        // Verify toggle switched to opposite
        const expectedTheme = initialTheme === THEME_DARK ? THEME_LIGHT : THEME_DARK;
        expect(newTheme).toBe(expectedTheme);
        
        // Verify the new theme is actually applied
        const appliedTheme = getTheme();
        expect(appliedTheme).toBe(expectedTheme);
        
        return true;
      }),
      { numRuns: 100 }
    );
  });

  it('should persist theme to localStorage after toggle', () => {
    /**
     * **Validates: Requirements 9.4**
     * 
     * Property: For any initial theme state (light or dark),
     * after toggling, the new theme should be persisted to localStorage
     */
    fc.assert(
      fc.property(themeArbitrary, (initialTheme) => {
        // Set initial theme
        setTheme(initialTheme);
        
        // Toggle theme
        const newTheme = toggleTheme();
        
        // Verify persistence in localStorage
        const persistedTheme = localStorage.getItem('portfolio-theme');
        expect(persistedTheme).toBe(newTheme);
        
        // Verify the persisted theme matches the expected opposite
        const expectedTheme = initialTheme === THEME_DARK ? THEME_LIGHT : THEME_DARK;
        expect(persistedTheme).toBe(expectedTheme);
        
        return true;
      }),
      { numRuns: 100 }
    );
  });

  it('should apply correct CSS class to document after toggle', () => {
    /**
     * **Validates: Requirements 9.3**
     * 
     * Property: For any initial theme state (light or dark),
     * after toggling, the document should have the correct 'dark' class
     * (present for dark theme, absent for light theme)
     */
    fc.assert(
      fc.property(themeArbitrary, (initialTheme) => {
        // Set initial theme
        setTheme(initialTheme);
        
        // Toggle theme
        const newTheme = toggleTheme();
        
        // Verify CSS class application
        const hasDarkClass = document.documentElement.classList.contains('dark');
        
        if (newTheme === THEME_DARK) {
          expect(hasDarkClass).toBe(true);
        } else {
          expect(hasDarkClass).toBe(false);
        }
        
        return true;
      }),
      { numRuns: 100 }
    );
  });

  it('should maintain toggle consistency across multiple toggles', () => {
    /**
     * **Validates: Requirements 9.3, 9.4**
     * 
     * Property: For any initial theme state and any number of toggles,
     * the theme should alternate correctly and remain consistent
     * with localStorage and document classes
     */
    fc.assert(
      fc.property(
        themeArbitrary,
        fc.integer({ min: 1, max: 10 }),
        (initialTheme, numToggles) => {
          // Set initial theme
          setTheme(initialTheme);
          
          let expectedTheme = initialTheme;
          
          // Perform multiple toggles
          for (let i = 0; i < numToggles; i++) {
            const newTheme = toggleTheme();
            
            // Calculate expected theme after toggle
            expectedTheme = expectedTheme === THEME_DARK ? THEME_LIGHT : THEME_DARK;
            
            // Verify toggle result
            expect(newTheme).toBe(expectedTheme);
            
            // Verify getTheme returns correct value
            expect(getTheme()).toBe(expectedTheme);
            
            // Verify localStorage persistence
            expect(localStorage.getItem('portfolio-theme')).toBe(expectedTheme);
            
            // Verify document class
            const hasDarkClass = document.documentElement.classList.contains('dark');
            expect(hasDarkClass).toBe(expectedTheme === THEME_DARK);
          }
          
          return true;
        }
      ),
      { numRuns: 100 }
    );
  });

  it('should restore persisted theme after page reload simulation', () => {
    /**
     * **Validates: Requirements 9.4**
     * 
     * Property: For any theme state, after toggling and persisting,
     * a simulated page reload (re-reading from localStorage) should
     * restore the correct theme
     */
    fc.assert(
      fc.property(themeArbitrary, (initialTheme) => {
        // Set initial theme
        setTheme(initialTheme);
        
        // Toggle theme
        const newTheme = toggleTheme();
        
        // Simulate page reload by clearing document classes
        // and re-reading from localStorage
        document.documentElement.classList.classes.clear();
        
        // Get theme should read from localStorage
        const restoredTheme = getTheme();
        expect(restoredTheme).toBe(newTheme);
        
        // Re-apply theme (simulating initTheme on page load)
        setTheme(restoredTheme);
        
        // Verify document class is correctly applied
        const hasDarkClass = document.documentElement.classList.contains('dark');
        expect(hasDarkClass).toBe(restoredTheme === THEME_DARK);
        
        return true;
      }),
      { numRuns: 100 }
    );
  });
});
