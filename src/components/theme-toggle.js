/**
 * Theme Toggle Component
 * Provides UI control for switching between light and dark themes
 * Validates: Requirements 9.2, 9.3
 */

import { getTheme, toggleTheme, initTheme, THEME_DARK } from '../utils/theme.js';

/**
 * Initialize theme toggle on page load
 */
export function initThemeToggle() {
  // Get DOM elements
  const toggleButton = document.getElementById('theme-toggle');
  
  if (!toggleButton) {
    console.error('Theme toggle button not found!');
    return;
  }

  const sunIcon = toggleButton.querySelector('.sun-icon');
  const moonIcon = toggleButton.querySelector('.moon-icon');

  // Initialize theme on page load
  initTheme();
  
  // Update icon based on current theme
  updateIcon();

  // Add click event listener
  toggleButton.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    const newTheme = toggleTheme();
    updateIcon();
    
    // Dispatch custom event for other components to react to theme change
    window.dispatchEvent(new CustomEvent('themeChanged', { detail: { theme: newTheme } }));
  });

  /**
   * Update the icon display based on current theme
   */
  function updateIcon() {
    const currentTheme = getTheme();
    
    if (!sunIcon || !moonIcon) {
      console.error('Icons not found!');
      return;
    }

    if (currentTheme === THEME_DARK) {
      // In dark mode, show sun icon (to switch to light)
      sunIcon.classList.remove('hidden');
      moonIcon.classList.add('hidden');
    } else {
      // In light mode, show moon icon (to switch to dark)
      moonIcon.classList.remove('hidden');
      sunIcon.classList.add('hidden');
    }
  }
}
