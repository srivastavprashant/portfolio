/**
 * Unit tests for theme management utility
 * Tests specific examples and edge cases
 */

import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { getTheme, setTheme, toggleTheme, initTheme, THEME_DARK, THEME_LIGHT, DEFAULT_THEME } from '../../../src/utils/theme.js';

describe('Theme Management Utility', () => {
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
  
  describe('getTheme', () => {
    it('should return default dark theme when no theme is saved', () => {
      expect(getTheme()).toBe(THEME_DARK);
    });
    
    it('should return saved light theme from localStorage', () => {
      localStorage.setItem('portfolio-theme', THEME_LIGHT);
      expect(getTheme()).toBe(THEME_LIGHT);
    });
    
    it('should return saved dark theme from localStorage', () => {
      localStorage.setItem('portfolio-theme', THEME_DARK);
      expect(getTheme()).toBe(THEME_DARK);
    });
    
    it('should return default theme for invalid saved value', () => {
      localStorage.setItem('portfolio-theme', 'invalid');
      expect(getTheme()).toBe(DEFAULT_THEME);
    });
    
    it('should handle localStorage unavailable gracefully', () => {
      // Mock localStorage to throw error
      const originalGetItem = localStorage.getItem;
      localStorage.getItem = () => {
        throw new Error('localStorage not available');
      };
      
      expect(getTheme()).toBe(DEFAULT_THEME);
      
      // Restore
      localStorage.getItem = originalGetItem;
    });
  });
  
  describe('setTheme', () => {
    it('should set dark theme and add dark class to document', () => {
      setTheme(THEME_DARK);
      expect(document.documentElement.classList.contains('dark')).toBe(true);
      expect(localStorage.getItem('portfolio-theme')).toBe(THEME_DARK);
    });
    
    it('should set light theme and remove dark class from document', () => {
      // First set dark
      document.documentElement.classList.add('dark');
      
      setTheme(THEME_LIGHT);
      expect(document.documentElement.classList.contains('dark')).toBe(false);
      expect(localStorage.getItem('portfolio-theme')).toBe(THEME_LIGHT);
    });
    
    it('should default to dark theme for invalid input', () => {
      setTheme('invalid');
      expect(document.documentElement.classList.contains('dark')).toBe(true);
      expect(localStorage.getItem('portfolio-theme')).toBe(THEME_DARK);
    });
    
    it('should handle localStorage unavailable gracefully', () => {
      // Mock localStorage to throw error
      const originalSetItem = localStorage.setItem;
      localStorage.setItem = () => {
        throw new Error('localStorage not available');
      };
      
      const result = setTheme(THEME_LIGHT);
      expect(result).toBe(false);
      expect(document.documentElement.classList.contains('dark')).toBe(false);
      
      // Restore
      localStorage.setItem = originalSetItem;
    });
    
    it('should return true when theme is successfully saved', () => {
      const result = setTheme(THEME_DARK);
      expect(result).toBe(true);
    });
    
    it('should return false when localStorage is not available', () => {
      // Mock localStorage check to fail
      const originalSetItem = localStorage.setItem;
      const originalGetItem = localStorage.getItem;
      
      localStorage.setItem = () => {
        throw new Error('QuotaExceededError');
      };
      localStorage.getItem = () => {
        throw new Error('QuotaExceededError');
      };
      
      const result = setTheme(THEME_DARK);
      expect(result).toBe(false);
      
      // Restore
      localStorage.setItem = originalSetItem;
      localStorage.getItem = originalGetItem;
    });
  });
  
  describe('toggleTheme', () => {
    it('should toggle from dark to light', () => {
      localStorage.setItem('portfolio-theme', THEME_DARK);
      const newTheme = toggleTheme();
      expect(newTheme).toBe(THEME_LIGHT);
      expect(localStorage.getItem('portfolio-theme')).toBe(THEME_LIGHT);
    });
    
    it('should toggle from light to dark', () => {
      localStorage.setItem('portfolio-theme', THEME_LIGHT);
      const newTheme = toggleTheme();
      expect(newTheme).toBe(THEME_DARK);
      expect(localStorage.getItem('portfolio-theme')).toBe(THEME_DARK);
    });
    
    it('should toggle from default dark to light', () => {
      const newTheme = toggleTheme();
      expect(newTheme).toBe(THEME_LIGHT);
    });
    
    it('should update document classes when toggling', () => {
      // Start with dark
      setTheme(THEME_DARK);
      expect(document.documentElement.classList.contains('dark')).toBe(true);
      
      // Toggle to light
      toggleTheme();
      expect(document.documentElement.classList.contains('dark')).toBe(false);
      
      // Toggle back to dark
      toggleTheme();
      expect(document.documentElement.classList.contains('dark')).toBe(true);
    });
  });
  
  describe('initTheme', () => {
    it('should initialize with default dark theme when no preference saved', () => {
      initTheme();
      expect(document.documentElement.classList.contains('dark')).toBe(true);
    });
    
    it('should initialize with saved light theme', () => {
      localStorage.setItem('portfolio-theme', THEME_LIGHT);
      initTheme();
      expect(document.documentElement.classList.contains('dark')).toBe(false);
    });
    
    it('should initialize with saved dark theme', () => {
      localStorage.setItem('portfolio-theme', THEME_DARK);
      initTheme();
      expect(document.documentElement.classList.contains('dark')).toBe(true);
    });
  });
  
  describe('Constants', () => {
    it('should export correct theme constants', () => {
      expect(THEME_DARK).toBe('dark');
      expect(THEME_LIGHT).toBe('light');
      expect(DEFAULT_THEME).toBe('dark');
    });
  });

  describe('Edge Cases - Requirements 9.1, 9.4', () => {
    describe('localStorage unavailable fallback', () => {
      it('should fallback to default dark theme when localStorage is completely unavailable', () => {
        // Simulate localStorage being completely unavailable (e.g., private browsing)
        const originalLocalStorage = global.localStorage;
        delete global.localStorage;
        
        // Should return default theme without throwing
        expect(getTheme()).toBe(DEFAULT_THEME);
        
        // Restore
        global.localStorage = originalLocalStorage;
      });
      
      it('should still apply theme to document when localStorage is unavailable', () => {
        // Mock localStorage to throw on both get and set
        const originalSetItem = localStorage.setItem;
        const originalGetItem = localStorage.getItem;
        
        localStorage.setItem = () => {
          throw new Error('localStorage disabled');
        };
        localStorage.getItem = () => {
          throw new Error('localStorage disabled');
        };
        
        // Should still apply theme to document
        setTheme(THEME_LIGHT);
        expect(document.documentElement.classList.contains('dark')).toBe(false);
        
        setTheme(THEME_DARK);
        expect(document.documentElement.classList.contains('dark')).toBe(true);
        
        // Restore
        localStorage.setItem = originalSetItem;
        localStorage.getItem = originalGetItem;
      });
      
      it('should handle QuotaExceededError gracefully', () => {
        const originalSetItem = localStorage.setItem;
        
        localStorage.setItem = () => {
          const error = new Error('QuotaExceededError');
          error.name = 'QuotaExceededError';
          throw error;
        };
        
        // Should not throw and should return false
        const result = setTheme(THEME_LIGHT);
        expect(result).toBe(false);
        
        // But theme should still be applied to document
        expect(document.documentElement.classList.contains('dark')).toBe(false);
        
        // Restore
        localStorage.setItem = originalSetItem;
      });
      
      it('should handle SecurityError when accessing localStorage', () => {
        const originalGetItem = localStorage.getItem;
        
        localStorage.getItem = () => {
          const error = new Error('SecurityError');
          error.name = 'SecurityError';
          throw error;
        };
        
        // Should fallback to default theme
        expect(getTheme()).toBe(DEFAULT_THEME);
        
        // Restore
        localStorage.getItem = originalGetItem;
      });
    });
    
    describe('default dark mode on first visit', () => {
      it('should use dark mode when no theme preference exists (first visit)', () => {
        // Clear any existing theme
        localStorage.clear();
        
        // Get theme should return dark
        expect(getTheme()).toBe(THEME_DARK);
      });
      
      it('should apply dark mode to document on first initialization', () => {
        // Clear any existing theme
        localStorage.clear();
        document.documentElement.classList.classes.clear();
        
        // Initialize theme
        initTheme();
        
        // Should have dark class
        expect(document.documentElement.classList.contains('dark')).toBe(true);
        
        // Should save dark theme to localStorage
        expect(localStorage.getItem('portfolio-theme')).toBe(THEME_DARK);
      });
      
      it('should default to dark mode even with invalid localStorage value', () => {
        localStorage.setItem('portfolio-theme', 'invalid-theme');
        
        expect(getTheme()).toBe(THEME_DARK);
      });
      
      it('should default to dark mode with empty string in localStorage', () => {
        localStorage.setItem('portfolio-theme', '');
        
        expect(getTheme()).toBe(THEME_DARK);
      });
      
      it('should default to dark mode with null in localStorage', () => {
        localStorage.setItem('portfolio-theme', 'null');
        
        expect(getTheme()).toBe(THEME_DARK);
      });
    });
    
    describe('theme persistence across page reloads', () => {
      it('should persist light theme across simulated page reload', () => {
        // Set light theme
        setTheme(THEME_LIGHT);
        expect(localStorage.getItem('portfolio-theme')).toBe(THEME_LIGHT);
        
        // Simulate page reload by clearing document classes
        document.documentElement.classList.classes.clear();
        
        // Re-initialize theme (simulating page load)
        initTheme();
        
        // Should restore light theme
        expect(document.documentElement.classList.contains('dark')).toBe(false);
        expect(getTheme()).toBe(THEME_LIGHT);
      });
      
      it('should persist dark theme across simulated page reload', () => {
        // Set dark theme
        setTheme(THEME_DARK);
        expect(localStorage.getItem('portfolio-theme')).toBe(THEME_DARK);
        
        // Simulate page reload by clearing document classes
        document.documentElement.classList.classes.clear();
        
        // Re-initialize theme (simulating page load)
        initTheme();
        
        // Should restore dark theme
        expect(document.documentElement.classList.contains('dark')).toBe(true);
        expect(getTheme()).toBe(THEME_DARK);
      });
      
      it('should maintain theme after multiple toggles and reload', () => {
        // Start with dark
        setTheme(THEME_DARK);
        
        // Toggle to light
        toggleTheme();
        expect(localStorage.getItem('portfolio-theme')).toBe(THEME_LIGHT);
        
        // Toggle back to dark
        toggleTheme();
        expect(localStorage.getItem('portfolio-theme')).toBe(THEME_DARK);
        
        // Toggle to light again
        toggleTheme();
        expect(localStorage.getItem('portfolio-theme')).toBe(THEME_LIGHT);
        
        // Simulate page reload
        document.documentElement.classList.classes.clear();
        initTheme();
        
        // Should still be light
        expect(document.documentElement.classList.contains('dark')).toBe(false);
        expect(getTheme()).toBe(THEME_LIGHT);
      });
      
      it('should persist theme even after localStorage is temporarily unavailable', () => {
        // Set theme successfully
        setTheme(THEME_LIGHT);
        expect(localStorage.getItem('portfolio-theme')).toBe(THEME_LIGHT);
        
        // Simulate localStorage temporarily unavailable
        const originalSetItem = localStorage.setItem;
        localStorage.setItem = () => {
          throw new Error('Temporarily unavailable');
        };
        
        // Try to set theme (will fail to persist but apply to document)
        setTheme(THEME_DARK);
        
        // Restore localStorage
        localStorage.setItem = originalSetItem;
        
        // The theme in localStorage should still be light (from before)
        // because the setItem failed
        expect(localStorage.getItem('portfolio-theme')).toBe(THEME_LIGHT);
        
        // But document should have dark theme applied
        expect(document.documentElement.classList.contains('dark')).toBe(true);
      });
      
      it('should handle rapid theme changes and persist final state', () => {
        // Rapidly toggle theme multiple times
        setTheme(THEME_DARK);
        setTheme(THEME_LIGHT);
        setTheme(THEME_DARK);
        setTheme(THEME_LIGHT);
        setTheme(THEME_DARK);
        
        // Final state should be dark
        expect(localStorage.getItem('portfolio-theme')).toBe(THEME_DARK);
        expect(document.documentElement.classList.contains('dark')).toBe(true);
        
        // Simulate reload
        document.documentElement.classList.classes.clear();
        initTheme();
        
        // Should restore dark theme
        expect(document.documentElement.classList.contains('dark')).toBe(true);
      });
    });
  });
});
