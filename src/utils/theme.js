/**
 * Theme Management Utility
 * Handles theme switching, persistence, and default dark mode
 * Validates: Requirements 9.1, 9.3, 9.4
 */

const THEME_KEY = 'portfolio-theme';
const THEME_DARK = 'dark';
const THEME_LIGHT = 'light';
const DEFAULT_THEME = THEME_LIGHT; // Default light mode

/**
 * Check if localStorage is available
 * @returns {boolean} True if localStorage is available
 */
function isLocalStorageAvailable() {
  try {
    const test = '__localStorage_test__';
    localStorage.setItem(test, test);
    localStorage.removeItem(test);
    return true;
  } catch (e) {
    return false;
  }
}

/**
 * Get the current theme from localStorage or return default
 * @returns {string} Current theme ('dark' or 'light')
 */
export function getTheme() {
  if (!isLocalStorageAvailable()) {
    return DEFAULT_THEME;
  }
  
  try {
    const savedTheme = localStorage.getItem(THEME_KEY);
    // If no saved theme, return default. Otherwise return the saved theme.
    if (!savedTheme) {
      return DEFAULT_THEME;
    }
    return savedTheme === THEME_DARK ? THEME_DARK : THEME_LIGHT;
  } catch (e) {
    console.warn('Failed to get theme from localStorage:', e);
    return DEFAULT_THEME;
  }
}

/**
 * Set the theme and persist to localStorage
 * @param {string} theme - Theme to set ('dark' or 'light')
 * @returns {boolean} True if theme was successfully saved
 */
export function setTheme(theme) {
  const validTheme = theme === THEME_LIGHT ? THEME_LIGHT : THEME_DARK;
  console.log('Setting theme to:', validTheme);
  
  // Apply theme to document
  if (validTheme === THEME_DARK) {
    document.documentElement.classList.add('dark');
    console.log('Added dark class to html element');
  } else {
    document.documentElement.classList.remove('dark');
    console.log('Removed dark class from html element');
  }
  
  // Persist to localStorage if available
  if (!isLocalStorageAvailable()) {
    console.warn('localStorage not available, theme will not persist');
    return false;
  }
  
  try {
    localStorage.setItem(THEME_KEY, validTheme);
    console.log('Theme saved to localStorage:', validTheme);
    return true;
  } catch (e) {
    console.warn('Failed to save theme to localStorage:', e);
    return false;
  }
}

/**
 * Toggle between light and dark themes
 * @returns {string} The new theme after toggling
 */
export function toggleTheme() {
  const currentTheme = getTheme();
  console.log('Current theme:', currentTheme);
  
  const newTheme = currentTheme === THEME_DARK ? THEME_LIGHT : THEME_DARK;
  console.log('Toggling to:', newTheme);
  
  setTheme(newTheme);
  console.log('Theme set successfully');
  
  return newTheme;
}

/**
 * Initialize theme on page load
 * Applies the saved theme or default theme to the document
 */
export function initTheme() {
  const theme = getTheme();
  setTheme(theme);
}

// Export theme constants for use in other modules
export { THEME_DARK, THEME_LIGHT, DEFAULT_THEME };
