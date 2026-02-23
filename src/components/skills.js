/**
 * Skills component
 * Renders skill badges with icons and animations
 */

import { applyTechAnimation } from '../animations/tech-animations.js';

/**
 * Creates a skill badge element
 * @param {Object} skill - Skill object with name and animation type
 * @param {string} skill.name - Name of the skill
 * @param {string|null} skill.animation - Animation type (kafka, redis, etc.) or null
 * @returns {HTMLElement} Skill badge element
 */
export function createSkillBadge(skill) {
  const badge = document.createElement('div');
  badge.className = 'skill-badge flex items-center gap-2 px-4 py-3 bg-white dark:bg-gray-800 rounded-lg shadow-md hover-scale smooth-transition border border-gray-200 dark:border-gray-700';
  badge.setAttribute('data-skill', skill.name);
  
  // Create icon container
  const iconContainer = document.createElement('div');
  iconContainer.className = 'skill-icon-container w-6 h-6 flex items-center justify-center';
  
  // Try to apply animation if specified
  let hasAnimation = false;
  if (skill.animation) {
    hasAnimation = applyTechAnimation(iconContainer, skill.animation);
  }
  
  // If no animation, add a generic icon
  if (!hasAnimation) {
    const genericIcon = document.createElement('svg');
    genericIcon.className = 'w-6 h-6 text-emerald-600 dark:text-emerald-400';
    genericIcon.setAttribute('fill', 'currentColor');
    genericIcon.setAttribute('viewBox', '0 0 20 20');
    genericIcon.innerHTML = '<path fill-rule="evenodd" d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z" clip-rule="evenodd"></path>';
    iconContainer.appendChild(genericIcon);
  }
  
  // Create skill name label
  const skillLabel = document.createElement('span');
  skillLabel.className = 'text-sm font-medium text-gray-800 dark:text-gray-200';
  skillLabel.textContent = skill.name;
  
  badge.appendChild(iconContainer);
  badge.appendChild(skillLabel);
  
  return badge;
}

/**
 * Creates a skill category section
 * @param {string} categoryName - Name of the category
 * @param {Array<Object>} skills - Array of skill objects
 * @returns {HTMLElement} Category section element
 */
export function createSkillCategory(categoryName, skills) {
  const section = document.createElement('div');
  section.className = 'skill-category mb-8';
  section.setAttribute('data-category', categoryName);
  
  // Category title
  const title = document.createElement('h3');
  title.className = 'text-xl font-bold text-gray-900 dark:text-white mb-4';
  title.textContent = categoryName;
  
  // Skills grid
  const grid = document.createElement('div');
  grid.className = 'skills-grid grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3';
  
  // Render skill badges
  skills.forEach(skill => {
    const badge = createSkillBadge(skill);
    grid.appendChild(badge);
  });
  
  section.appendChild(title);
  section.appendChild(grid);
  
  return section;
}

/**
 * Renders all skill categories into a container
 * @param {Object} skillsData - Skills data organized by categories
 * @param {HTMLElement} container - Container element
 */
export function renderSkillsSection(skillsData, container) {
  if (!container) {
    console.error('Skills container not found');
    return;
  }
  
  // Clear existing content
  container.innerHTML = '';
  
  // Create main container
  const mainContainer = document.createElement('div');
  mainContainer.className = 'skills-container';
  
  // Render each category
  Object.entries(skillsData).forEach(([categoryName, skills]) => {
    const categorySection = createSkillCategory(categoryName, skills);
    mainContainer.appendChild(categorySection);
  });
  
  container.appendChild(mainContainer);
}

/**
 * Initializes the skills section
 * @param {Object} skillsData - Skills data organized by categories
 */
export function initSkills(skillsData) {
  const container = document.getElementById('skills-container');
  
  if (!container) {
    console.error('Skills container not found');
    return;
  }
  
  renderSkillsSection(skillsData, container);
}
