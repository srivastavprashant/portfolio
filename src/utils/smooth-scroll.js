/**
 * Smooth Scroll Utility
 * Handles smooth scrolling to sections and URL hash updates
 * Validates: Requirements 11.2
 */

/**
 * Smooth scroll to a section by ID
 * @param {string} sectionId - ID of the section to scroll to (without #)
 * @param {number} offset - Optional offset from top (default: 80px for fixed nav)
 */
export function scrollToSection(sectionId, offset = 80) {
  const section = document.getElementById(sectionId);
  
  if (!section) {
    console.warn(`Section with id "${sectionId}" not found`);
    return;
  }
  
  const sectionTop = section.getBoundingClientRect().top + window.pageYOffset;
  const scrollPosition = sectionTop - offset;
  
  window.scrollTo({
    top: scrollPosition,
    behavior: 'smooth'
  });
  
  // Update URL hash without jumping
  updateHash(sectionId);
}

/**
 * Update URL hash without triggering scroll
 * @param {string} hash - Hash to set (without #)
 */
export function updateHash(hash) {
  if (history.pushState) {
    history.pushState(null, null, `#${hash}`);
  } else {
    // Fallback for older browsers
    window.location.hash = hash;
  }
}

/**
 * Initialize smooth scroll for all navigation links
 */
export function initSmoothScroll() {
  // Get all navigation links (both desktop and mobile)
  const navLinks = document.querySelectorAll('a[href^="#"]');
  
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      
      // Skip if href is just "#"
      if (href === '#') {
        return;
      }
      
      e.preventDefault();
      
      // Extract section ID from href (remove #)
      const sectionId = href.substring(1);
      
      // Scroll to section
      scrollToSection(sectionId);
    });
  });
  
  // Handle initial hash on page load
  if (window.location.hash) {
    const initialHash = window.location.hash.substring(1);
    // Small delay to ensure page is fully loaded
    setTimeout(() => {
      scrollToSection(initialHash);
    }, 100);
  }
}
