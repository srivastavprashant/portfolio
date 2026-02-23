import './styles/main.css'
import './styles/animations.css'
import { initTheme } from './utils/theme.js'
import { initThemeToggle } from './components/theme-toggle.js'
import { initNavigation, initActiveSectionObserver } from './components/navigation.js'
import { initSmoothScroll } from './utils/smooth-scroll.js'
import { initHeroTypingEffect, initHeroSkillsShowcase } from './animations/typing-effect.js'
import { initExperience } from './components/experience.js'
import { getExperiences } from './data/experience.js'
import { initProjects } from './components/projects.js'
import { getProjects } from './data/projects.js'
import { initAchievements } from './components/achievements.js'
import { initResume } from './components/resume.js'

// Initialize theme immediately (before DOM ready) to prevent flash
initTheme();

// Initialize components on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initNavigation();
  initSmoothScroll();
  initActiveSectionObserver();
  initHeroTypingEffect();
  initHeroSkillsShowcase();
  initExperience(getExperiences());
  initProjects(getProjects());
  initAchievements();
  initResume();
});
