/**
 * Typing Effect Animation
 * Provides character-by-character reveal animation for text
 * Respects prefers-reduced-motion accessibility preference
 */

/**
 * Check if user prefers reduced motion
 * @returns {boolean} - True if user prefers reduced motion
 */
function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Creates a typing animation effect for the specified element
 * @param {string} elementId - The ID of the element to apply typing effect to
 * @param {string} text - The text to type out
 * @param {Object} options - Configuration options
 * @param {number} options.speed - Typing speed in milliseconds per character (default: 100)
 * @param {boolean} options.showCursor - Whether to show the blinking cursor (default: true)
 * @param {string} options.cursorId - The ID of the cursor element (default: 'typing-cursor')
 * @param {number} options.startDelay - Delay before starting animation in ms (default: 500)
 * @param {boolean} options.loop - Whether to loop the animation (default: false)
 * @param {number} options.loopDelay - Delay before restarting loop in ms (default: 2000)
 * @returns {Object} - Object with start and stop methods
 */
export function createTypingEffect(elementId, text, options = {}) {
  const {
    speed = 100,
    showCursor = true,
    cursorId = 'typing-cursor',
    startDelay = 500,
    loop = false,
    loopDelay = 2000
  } = options;

  const element = document.getElementById(elementId);
  const cursorElement = document.getElementById(cursorId);
  
  if (!element) {
    console.error(`Element with id "${elementId}" not found`);
    return { start: () => {}, stop: () => {} };
  }

  let currentIndex = 0;
  let timeoutId = null;
  let isRunning = false;
  let shouldLoop = loop;

  /**
   * Types the next character
   */
  function typeNextCharacter() {
    if (currentIndex < text.length) {
      element.textContent = text.substring(0, currentIndex + 1);
      currentIndex++;
      timeoutId = setTimeout(typeNextCharacter, speed);
    } else {
      isRunning = false;
      // Keep cursor visible after typing completes
      if (cursorElement && showCursor) {
        cursorElement.style.display = 'inline';
      }
      
      // If looping is enabled, restart after delay
      if (shouldLoop) {
        timeoutId = setTimeout(() => {
          start();
        }, loopDelay);
      }
    }
  }

  /**
   * Starts the typing animation
   */
  function start() {
    if (isRunning) return;
    
    // If user prefers reduced motion, show text immediately without animation
    if (prefersReducedMotion()) {
      element.textContent = text;
      if (cursorElement) {
        cursorElement.style.display = 'none';
      }
      return;
    }
    
    isRunning = true;
    currentIndex = 0;
    element.textContent = '';
    
    // Show cursor if enabled
    if (cursorElement && showCursor) {
      cursorElement.style.display = 'inline';
    }

    // Start typing after delay
    timeoutId = setTimeout(typeNextCharacter, startDelay);
  }

  /**
   * Stops the typing animation
   */
  function stop() {
    shouldLoop = false;
    if (timeoutId) {
      clearTimeout(timeoutId);
      timeoutId = null;
    }
    isRunning = false;
    
    // Hide cursor when stopped
    if (cursorElement) {
      cursorElement.style.display = 'none';
    }
  }

  return {
    start,
    stop
  };
}

/**
 * Initializes the typing effect for the hero section
 * Applies typing animation to "Senior Software Engineer" title with looping
 */
export function initHeroTypingEffect() {
  const text = 'Senior Software Engineer';
  
  const typingEffect = createTypingEffect('typing-text', text, {
    speed: 100,
    showCursor: true,
    cursorId: 'typing-cursor',
    startDelay: 500,
    loop: true,
    loopDelay: 3000 // Wait 3 seconds before restarting
  });

  // Start typing animation on page load
  typingEffect.start();

  return typingEffect;
}


/**
 * Initializes the hero skills showcase animation
 * Cycles through skills with fade in/out animations and tech-specific animations
 */
export function initHeroSkillsShowcase() {
  // Import the tech animations dynamically
  import('../animations/tech-animations.js').then(({ applyTechAnimation }) => {
    // Include all major skills with animations
    const skills = [
      { name: 'Java' },
      { name: 'Spring Boot' },
      { name: 'Kafka' },
      { name: 'Microservices' },
      { name: 'Python' },
      { name: 'Django' },
      { name: 'Redis' },
      { name: 'Docker' },
      { name: 'Kubernetes' },
      { name: 'PostgreSQL' },
      { name: 'MongoDB' },
      { name: 'AWS' },
      { name: 'WebSockets' },
      { name: 'Angular' },
      { name: 'Jenkins' }
    ];

    const container = document.getElementById('hero-skill-showcase');
    if (!container) {
      console.error('Hero skill showcase container not found');
      return;
    }

    let currentIndex = 0;
    let animationInterval = null;

    /**
     * Creates a skill badge element with tech animation
     */
    function createSkillBadge(skill) {
      const badge = document.createElement('div');
      badge.className = 'flex items-center gap-4 sm:gap-6 md:gap-8 lg:gap-10 px-6 sm:px-10 md:px-14 lg:px-16 py-5 sm:py-7 md:py-9 lg:py-10 bg-slate-700/50 rounded-xl border-2 border-slate-600';
      
      // Icon container - keep large on mobile, even larger on desktop
      const iconContainer = document.createElement('div');
      iconContainer.className = 'w-16 h-16 sm:w-24 sm:h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 flex items-center justify-center text-emerald-400';
      
      // Apply tech-specific animation
      const hasAnimation = applyTechAnimation(iconContainer, skill.name);
      
      // If no animation was applied, add a generic icon
      if (!hasAnimation) {
        iconContainer.innerHTML = `
          <svg class="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 lg:w-24 lg:h-24" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z" clip-rule="evenodd"></path>
          </svg>
        `;
      }
      
      // Skill name - keep large on mobile
      const skillName = document.createElement('span');
      skillName.className = 'text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white';
      skillName.textContent = skill.name;
      
      badge.appendChild(iconContainer);
      badge.appendChild(skillName);
      
      return badge;
    }

    /**
     * Shows the next skill with animation
     */
    function showNextSkill() {
      // Fade out current skill
      container.style.opacity = '0';
      container.style.transform = 'translateY(10px)';
      
      setTimeout(() => {
        // Clear container
        container.innerHTML = '';
        
        // Create and add new skill badge
        const skill = skills[currentIndex];
        const badge = createSkillBadge(skill);
        container.appendChild(badge);
        
        // Fade in new skill
        setTimeout(() => {
          container.style.opacity = '1';
          container.style.transform = 'translateY(0)';
        }, 50);
        
        // Move to next skill
        currentIndex = (currentIndex + 1) % skills.length;
      }, 600);
    }

    /**
     * Starts the skills showcase animation
     */
    function start() {
      // Set initial transition - much slower and smoother
      container.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      
      // Show first skill immediately
      showNextSkill();
      
      // Then cycle through skills every 5 seconds (much slower)
      animationInterval = setInterval(showNextSkill, 5000);
    }

    /**
     * Stops the skills showcase animation
     */
    function stop() {
      if (animationInterval) {
        clearInterval(animationInterval);
        animationInterval = null;
      }
    }

    // Start the animation
    start();

    return {
      start,
      stop
    };
  });
}
