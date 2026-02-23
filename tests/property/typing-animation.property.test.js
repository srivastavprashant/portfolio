/**
 * Property-Based Tests for Typing Animation
 * Feature: portfolio-website, Property 12: Typing Animation Execution
 * 
 * Tests that hero load triggers typing animation
 * Validates: Requirements 1.3
 */

import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import * as fc from 'fast-check';
import { createTypingEffect, initHeroTypingEffect } from '../../src/animations/typing-effect.js';

describe('Property 12: Typing Animation Execution', () => {
  let mockElement;
  let mockCursorElement;
  
  beforeEach(() => {
    // Clear all timers first
    vi.clearAllTimers();
    
    // Mock DOM elements
    mockElement = {
      textContent: '',
      id: 'typing-text'
    };
    
    mockCursorElement = {
      style: { display: 'none' },
      id: 'typing-cursor'
    };
    
    // Mock document.getElementById
    global.document = {
      getElementById: vi.fn((id) => {
        if (id === 'typing-text') return mockElement;
        if (id === 'typing-cursor') return mockCursorElement;
        return null;
      })
    };
    
    // Use fake timers for testing animations
    vi.useFakeTimers();
  });
  
  afterEach(() => {
    vi.clearAllTimers();
    vi.useRealTimers();
    vi.clearAllMocks();
  });

  /**
   * Generator for typing text strings
   * Generates various text strings that could be typed
   */
  const typingTextArbitrary = fc.string({ minLength: 1, maxLength: 50 });

  /**
   * Generator for typing speed (milliseconds per character)
   */
  const typingSpeedArbitrary = fc.integer({ min: 10, max: 500 });

  /**
   * Generator for start delay (milliseconds)
   */
  const startDelayArbitrary = fc.integer({ min: 0, max: 2000 });

  it('should progressively reveal text character by character', () => {
    /**
     * **Validates: Requirements 1.3**
     * 
     * Property: For any text string, the typing animation should
     * progressively reveal the text character by character
     */
    fc.assert(
      fc.property(
        fc.string({ minLength: 1, maxLength: 20 }).filter(s => s.trim().length > 0), // Non-empty, non-whitespace-only strings
        typingSpeedArbitrary,
        startDelayArbitrary,
        (text, speed, startDelay) => {
          // Reset mock element
          mockElement.textContent = '';
          
          // Create typing effect
          const typingEffect = createTypingEffect('typing-text', text, {
            speed,
            showCursor: false,
            startDelay
          });
          
          // Start the animation
          typingEffect.start();
          
          // The first character is typed after startDelay
          // Each subsequent character is typed after speed milliseconds
          
          // Verify text is revealed character by character
          for (let i = 0; i < text.length; i++) {
            // For first character, advance by startDelay, for others advance by speed
            const delay = i === 0 ? startDelay : speed;
            vi.advanceTimersByTime(delay);
            
            // Verify the text has been revealed up to current character
            const expectedText = text.substring(0, i + 1);
            expect(mockElement.textContent).toBe(expectedText);
          }
          
          // Verify final text matches input
          expect(mockElement.textContent).toBe(text);
          
          return true;
        }
      ),
      { numRuns: 100 }
    );
  });

  it('should start typing animation after specified delay', () => {
    /**
     * **Validates: Requirements 1.3**
     * 
     * Property: For any start delay greater than 0, the typing animation should
     * not begin immediately, and should start after the delay
     */
    fc.assert(
      fc.property(
        fc.string({ minLength: 1, maxLength: 20 }).filter(s => s.trim().length > 0),
        fc.integer({ min: 500, max: 2000 }), // Use larger delays for clear testing
        (text, startDelay) => {
          // Clear any pending timers from previous iterations
          vi.clearAllTimers();
          vi.useFakeTimers();
          
          // Reset mock element
          mockElement.textContent = '';
          
          // Create typing effect
          const typingEffect = createTypingEffect('typing-text', text, {
            speed: 100,
            showCursor: false,
            startDelay
          });
          
          // Start the animation
          typingEffect.start();
          
          // Verify text is empty immediately after start
          expect(mockElement.textContent).toBe('');
          
          // Advance time by a significant amount less than start delay
          vi.advanceTimersByTime(100);
          expect(mockElement.textContent).toBe('');
          
          // Advance to the full start delay
          vi.advanceTimersByTime(startDelay - 100);
          
          // Now first character should be typed
          expect(mockElement.textContent.length).toBe(1);
          expect(mockElement.textContent).toBe(text.substring(0, 1));
          
          return true;
        }
      ),
      { numRuns: 100 }
    );
  });

  it('should show cursor when enabled', () => {
    /**
     * **Validates: Requirements 1.3**
     * 
     * Property: For any text, when showCursor is true,
     * the cursor element should be visible during typing
     */
    fc.assert(
      fc.property(
        typingTextArbitrary,
        (text) => {
          // Reset mock elements
          mockElement.textContent = '';
          mockCursorElement.style.display = 'none';
          
          // Create typing effect with cursor enabled
          const typingEffect = createTypingEffect('typing-text', text, {
            speed: 100,
            showCursor: true,
            cursorId: 'typing-cursor',
            startDelay: 0
          });
          
          // Start the animation
          typingEffect.start();
          
          // Verify cursor is visible
          expect(mockCursorElement.style.display).toBe('inline');
          
          return true;
        }
      ),
      { numRuns: 100 }
    );
  });

  it('should hide cursor when disabled', () => {
    /**
     * **Validates: Requirements 1.3**
     * 
     * Property: For any text, when showCursor is false,
     * the cursor element should not be shown
     */
    fc.assert(
      fc.property(
        typingTextArbitrary,
        (text) => {
          // Reset mock elements
          mockElement.textContent = '';
          mockCursorElement.style.display = 'none';
          
          // Create typing effect with cursor disabled
          const typingEffect = createTypingEffect('typing-text', text, {
            speed: 100,
            showCursor: false,
            startDelay: 0
          });
          
          // Start the animation
          typingEffect.start();
          
          // Cursor should remain hidden
          expect(mockCursorElement.style.display).toBe('none');
          
          return true;
        }
      ),
      { numRuns: 100 }
    );
  });

  it('should respect typing speed for character reveal timing', () => {
    /**
     * **Validates: Requirements 1.3**
     * 
     * Property: For any typing speed, each character should be revealed
     * after exactly that many milliseconds (after the first character)
     */
    fc.assert(
      fc.property(
        fc.string({ minLength: 3, maxLength: 10 }).filter(s => s.trim().length >= 3), // Non-whitespace strings
        fc.integer({ min: 50, max: 500 }), // Reasonable typing speeds
        (text, speed) => {
          // Clear all timers first
          vi.clearAllTimers();
          vi.useFakeTimers();
          
          // Reset mock element
          mockElement.textContent = '';
          
          // Create typing effect with a small startDelay
          const typingEffect = createTypingEffect('typing-text', text, {
            speed,
            showCursor: false,
            startDelay: 10 // Small but non-zero delay
          });
          
          // Start the animation
          typingEffect.start();
          
          // First character is typed after startDelay
          vi.advanceTimersByTime(10);
          expect(mockElement.textContent.length).toBe(1);
          
          // Check that advancing by speed reveals next character
          // Only check first additional character to avoid timing accumulation issues
          if (text.length > 1) {
            vi.advanceTimersByTime(speed);
            expect(mockElement.textContent.length).toBe(2);
          }
          
          return true;
        }
      ),
      { numRuns: 100 }
    );
  });

  it('should stop animation when stop is called', () => {
    /**
     * **Validates: Requirements 1.3**
     * 
     * Property: For any text and any point during typing,
     * calling stop should halt the animation
     */
    fc.assert(
      fc.property(
        fc.string({ minLength: 5, maxLength: 20 }),
        fc.integer({ min: 1, max: 3 }), // Stop after this many characters
        (text, stopAfter) => {
          // Reset mock element
          mockElement.textContent = '';
          mockCursorElement.style.display = 'none';
          
          // Create typing effect
          const typingEffect = createTypingEffect('typing-text', text, {
            speed: 100,
            showCursor: true,
            cursorId: 'typing-cursor',
            startDelay: 0
          });
          
          // Start the animation
          typingEffect.start();
          
          // Type a few characters
          for (let i = 0; i < Math.min(stopAfter, text.length); i++) {
            vi.advanceTimersByTime(100);
          }
          
          const textBeforeStop = mockElement.textContent;
          
          // Stop the animation
          typingEffect.stop();
          
          // Verify cursor is hidden after stop
          expect(mockCursorElement.style.display).toBe('none');
          
          // Advance time significantly
          vi.advanceTimersByTime(10000);
          
          // Text should not have changed after stop
          expect(mockElement.textContent).toBe(textBeforeStop);
          
          return true;
        }
      ),
      { numRuns: 100 }
    );
  });

  it('should handle empty text gracefully', () => {
    /**
     * **Validates: Requirements 1.3**
     * 
     * Property: When text is empty, the animation should complete
     * without errors
     */
    const emptyText = '';
    
    // Reset mock element
    mockElement.textContent = '';
    
    // Create typing effect with empty text
    const typingEffect = createTypingEffect('typing-text', emptyText, {
      speed: 100,
      showCursor: false,
      startDelay: 0
    });
    
    // Should not throw
    expect(() => typingEffect.start()).not.toThrow();
    
    // Advance timers
    vi.advanceTimersByTime(1000);
    
    // Text should remain empty
    expect(mockElement.textContent).toBe('');
  });

  it('should initialize hero typing effect with correct text', () => {
    /**
     * **Validates: Requirements 1.3**
     * 
     * Property: When hero section loads, initHeroTypingEffect should
     * start typing "Senior Software Engineer"
     */
    // Reset mock element
    mockElement.textContent = '';
    mockCursorElement.style.display = 'none';
    
    // Initialize hero typing effect
    const typingEffect = initHeroTypingEffect();
    
    // Verify it returns a typing effect object
    expect(typingEffect).toBeDefined();
    expect(typingEffect.start).toBeDefined();
    expect(typingEffect.stop).toBeDefined();
    
    // Advance past start delay (500ms)
    vi.advanceTimersByTime(500);
    
    // Advance through typing animation (100ms per character)
    const expectedText = 'Senior Software Engineer';
    for (let i = 0; i < expectedText.length; i++) {
      vi.advanceTimersByTime(100);
    }
    
    // Verify the final text
    expect(mockElement.textContent).toBe(expectedText);
  });

  it('should handle missing element gracefully', () => {
    /**
     * **Validates: Requirements 1.3**
     * 
     * Property: When the target element doesn't exist,
     * createTypingEffect should not throw and should return
     * safe no-op functions
     */
    fc.assert(
      fc.property(
        typingTextArbitrary,
        (text) => {
          // Mock getElementById to return null
          document.getElementById = vi.fn(() => null);
          
          // Should not throw
          const typingEffect = createTypingEffect('non-existent', text);
          
          expect(typingEffect).toBeDefined();
          expect(typingEffect.start).toBeDefined();
          expect(typingEffect.stop).toBeDefined();
          
          // Calling start/stop should not throw
          expect(() => typingEffect.start()).not.toThrow();
          expect(() => typingEffect.stop()).not.toThrow();
          
          return true;
        }
      ),
      { numRuns: 100 }
    );
  });

  it('should not restart if already running', () => {
    /**
     * **Validates: Requirements 1.3**
     * 
     * Property: Calling start multiple times should not restart
     * the animation if it's already running
     */
    fc.assert(
      fc.property(
        fc.string({ minLength: 5, maxLength: 20 }),
        (text) => {
          // Reset mock element
          mockElement.textContent = '';
          
          // Create typing effect
          const typingEffect = createTypingEffect('typing-text', text, {
            speed: 100,
            showCursor: false,
            startDelay: 0
          });
          
          // Start the animation
          typingEffect.start();
          
          // Type a few characters
          vi.advanceTimersByTime(300);
          const textAfterSomeTyping = mockElement.textContent;
          
          // Try to start again
          typingEffect.start();
          
          // Text should not have reset
          expect(mockElement.textContent).toBe(textAfterSomeTyping);
          
          return true;
        }
      ),
      { numRuns: 100 }
    );
  });
});
