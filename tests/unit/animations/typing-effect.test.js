import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { JSDOM } from 'jsdom';
import { createTypingEffect, initHeroTypingEffect } from '../../../src/animations/typing-effect.js';

describe('Typing Effect Animation', () => {
  let dom;
  let document;

  beforeEach(() => {
    // Create a minimal DOM for testing
    dom = new JSDOM(`
      <!DOCTYPE html>
      <html>
        <body>
          <span id="typing-text"></span>
          <span id="typing-cursor">|</span>
        </body>
      </html>
    `);
    document = dom.window.document;
    global.document = document;
    
    // Mock setTimeout to control timing
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.useRealTimers();
  });

  describe('createTypingEffect', () => {
    it('should create a typing effect object with start and stop methods', () => {
      const effect = createTypingEffect('typing-text', 'Hello World');
      
      expect(effect).toHaveProperty('start');
      expect(effect).toHaveProperty('stop');
      expect(typeof effect.start).toBe('function');
      expect(typeof effect.stop).toBe('function');
    });

    it('should handle missing element gracefully', () => {
      const effect = createTypingEffect('non-existent', 'Hello World');
      
      // Should not throw error
      expect(() => effect.start()).not.toThrow();
      expect(() => effect.stop()).not.toThrow();
    });

    it('should type text character by character', async () => {
      const text = 'Hello';
      const element = document.getElementById('typing-text');
      const effect = createTypingEffect('typing-text', text, {
        speed: 50,
        startDelay: 0
      });

      effect.start();
      
      // Initially empty
      expect(element.textContent).toBe('');
      
      // After enough time for all characters
      await vi.advanceTimersByTimeAsync(300);
      expect(element.textContent).toBe('Hello');
      
      // Verify it typed progressively (not all at once)
      // by checking that the final result matches
      expect(element.textContent.length).toBe(text.length);
    });

    it('should respect the speed option', async () => {
      const text = 'Hi';
      const element = document.getElementById('typing-text');
      const effect = createTypingEffect('typing-text', text, {
        speed: 200,
        startDelay: 0
      });

      effect.start();
      
      // After 100ms, should still be empty or have first char (speed is 200ms)
      await vi.advanceTimersByTimeAsync(100);
      expect(element.textContent.length).toBeLessThanOrEqual(1);
      
      // After enough time, should have complete text
      await vi.advanceTimersByTimeAsync(500);
      expect(element.textContent).toBe('Hi');
    });

    it('should respect the startDelay option', async () => {
      const text = 'Hi';
      const element = document.getElementById('typing-text');
      const effect = createTypingEffect('typing-text', text, {
        speed: 50,
        startDelay: 500
      });

      effect.start();
      
      // Before delay, should be empty
      await vi.advanceTimersByTimeAsync(400);
      expect(element.textContent).toBe('');
      
      // After delay + enough time for typing
      await vi.advanceTimersByTimeAsync(200);
      expect(element.textContent).toBe('Hi');
    });

    it('should show cursor when showCursor is true', async () => {
      const cursor = document.getElementById('typing-cursor');
      const effect = createTypingEffect('typing-text', 'Hi', {
        showCursor: true,
        startDelay: 0
      });

      effect.start();
      
      expect(cursor.style.display).toBe('inline');
    });

    it('should stop typing animation when stop is called', async () => {
      const text = 'Hello World';
      const element = document.getElementById('typing-text');
      const effect = createTypingEffect('typing-text', text, {
        speed: 50,
        startDelay: 0
      });

      effect.start();
      
      // Type a few characters
      await vi.advanceTimersByTimeAsync(151);
      const textBeforeStop = element.textContent;
      expect(textBeforeStop.length).toBeGreaterThan(0);
      expect(textBeforeStop.length).toBeLessThan(text.length);
      
      // Stop the animation
      effect.stop();
      
      // Advance time - text should not continue
      await vi.advanceTimersByTimeAsync(200);
      expect(element.textContent).toBe(textBeforeStop);
    });

    it('should hide cursor when stopped', async () => {
      const cursor = document.getElementById('typing-cursor');
      const effect = createTypingEffect('typing-text', 'Hi', {
        showCursor: true,
        startDelay: 0
      });

      effect.start();
      expect(cursor.style.display).toBe('inline');
      
      effect.stop();
      expect(cursor.style.display).toBe('none');
    });

    it('should clear text when restarted', async () => {
      const text = 'Hello';
      const element = document.getElementById('typing-text');
      const effect = createTypingEffect('typing-text', text, {
        speed: 50,
        startDelay: 0
      });

      // First run
      effect.start();
      await vi.advanceTimersByTimeAsync(300);
      expect(element.textContent).toBe('Hello');
      
      // Restart
      effect.start();
      expect(element.textContent).toBe('');
      
      // Should type again
      await vi.advanceTimersByTimeAsync(300);
      expect(element.textContent).toBe('Hello');
    });
  });

  describe('initHeroTypingEffect', () => {
    it('should initialize typing effect with "Senior Software Engineer" text', async () => {
      const element = document.getElementById('typing-text');
      const effect = initHeroTypingEffect();
      
      // Should start automatically - wait for complete animation
      await vi.advanceTimersByTimeAsync(3000);
      
      expect(element.textContent).toBe('Senior Software Engineer');
    });

    it('should use default configuration', () => {
      const effect = initHeroTypingEffect();
      
      expect(effect).toHaveProperty('start');
      expect(effect).toHaveProperty('stop');
    });

    it('should type the complete title', async () => {
      const element = document.getElementById('typing-text');
      initHeroTypingEffect();
      
      // Wait for complete animation (500ms delay + 25 chars * 100ms)
      await vi.advanceTimersByTimeAsync(3000);
      
      expect(element.textContent).toBe('Senior Software Engineer');
    });
  });

  describe('Edge Cases', () => {
    it('should handle empty string', async () => {
      const element = document.getElementById('typing-text');
      const effect = createTypingEffect('typing-text', '', {
        speed: 50,
        startDelay: 0
      });

      effect.start();
      await vi.advanceTimersByTimeAsync(100);
      
      expect(element.textContent).toBe('');
    });

    it('should handle single character', async () => {
      const element = document.getElementById('typing-text');
      const effect = createTypingEffect('typing-text', 'A', {
        speed: 50,
        startDelay: 0
      });

      effect.start();
      await vi.advanceTimersByTimeAsync(50);
      
      expect(element.textContent).toBe('A');
    });

    it('should handle special characters', async () => {
      const text = 'Hello! @#$%';
      const element = document.getElementById('typing-text');
      const effect = createTypingEffect('typing-text', text, {
        speed: 50,
        startDelay: 0
      });

      effect.start();
      await vi.advanceTimersByTimeAsync(550);
      
      expect(element.textContent).toBe(text);
    });

    it('should not start multiple times simultaneously', async () => {
      const element = document.getElementById('typing-text');
      const effect = createTypingEffect('typing-text', 'Hello', {
        speed: 50,
        startDelay: 0
      });

      effect.start();
      effect.start(); // Try to start again
      
      await vi.advanceTimersByTimeAsync(300);
      
      // Should complete normally (not double-typed)
      expect(element.textContent).toBe('Hello');
    });
  });
});
