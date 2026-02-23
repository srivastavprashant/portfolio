/**
 * Project card component
 * Renders project cards with technology icons and links to detailed pages
 */

import { applyTechAnimation } from '../animations/tech-animations.js';

/**
 * Creates a project card element
 * @param {Object} project - Project data object
 * @returns {HTMLElement} Project card element
 */
export function createProjectCard(project) {
  const card = document.createElement('div');
  card.className = 'project-card bg-white dark:bg-slate-800 rounded-lg shadow-lg overflow-hidden hover:scale-[1.02] transition-all duration-300 hover:shadow-xl flex flex-col p-4 sm:p-5 md:p-6';
  card.setAttribute('data-project-id', project.id);
  
  // Title
  const title = document.createElement('h3');
  title.className = 'text-base sm:text-lg md:text-xl font-bold text-slate-900 dark:text-white mb-2';
  title.textContent = project.title;
  
  // Short description
  const description = document.createElement('p');
  description.className = 'text-xs sm:text-sm md:text-base text-slate-600 dark:text-slate-400 mb-3 line-clamp-3';
  description.textContent = project.shortDescription;
  
  // Technologies section
  const techSection = document.createElement('div');
  techSection.className = 'mb-3 sm:mb-4';
  
  const techTitle = document.createElement('h4');
  techTitle.className = 'text-xs font-extrabold text-slate-900 dark:text-white mb-2 uppercase tracking-wide';
  techTitle.textContent = 'Tech Stack';
  
  const techGrid = document.createElement('div');
  techGrid.className = 'flex flex-wrap gap-1.5 sm:gap-2';
  
  // Show all technologies
  project.technologies.forEach(tech => {
    const techBadge = createTechBadge(tech);
    techGrid.appendChild(techBadge);
  });
  
  techSection.appendChild(techTitle);
  techSection.appendChild(techGrid);
  
  // View details link
  const linkContainer = document.createElement('div');
  linkContainer.className = 'mt-auto pt-3 sm:pt-4 border-t border-slate-200 dark:border-slate-700';
  
  const link = document.createElement('a');
  link.href = project.link;
  link.className = 'inline-flex items-center gap-2 text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 font-semibold transition-colors text-sm sm:text-base';
  link.setAttribute('data-project-link', project.id);
  
  const linkText = document.createElement('span');
  linkText.textContent = 'View Details';
  
  const linkIcon = document.createElement('svg');
  linkIcon.className = 'w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:translate-x-1';
  linkIcon.setAttribute('fill', 'none');
  linkIcon.setAttribute('stroke', 'currentColor');
  linkIcon.setAttribute('viewBox', '0 0 24 24');
  linkIcon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>';
  
  link.appendChild(linkText);
  link.appendChild(linkIcon);
  linkContainer.appendChild(link);
  
  // Assemble card
  card.appendChild(title);
  card.appendChild(description);
  card.appendChild(techSection);
  card.appendChild(linkContainer);
  
  return card;
}

/**
 * Creates a technology badge with optional animation
 * @param {string} techName - Technology name
 * @returns {HTMLElement} Technology badge element
 */
function createTechBadge(techName) {
  const badge = document.createElement('div');
  badge.className = 'tech-badge flex items-center gap-1 sm:gap-1.5 px-1.5 sm:px-2 py-0.5 sm:py-1 bg-slate-100 dark:bg-slate-700 rounded text-xs text-slate-800 dark:text-slate-200 hover:scale-105 transition-transform';
  badge.setAttribute('data-tech', techName);
  
  // Create icon container
  const iconContainer = document.createElement('div');
  iconContainer.className = 'tech-icon-container w-3 h-3 sm:w-4 sm:h-4 flex items-center justify-center flex-shrink-0';
  
  // Try to apply animation
  const hasAnimation = applyTechAnimation(iconContainer, techName);
  
  // If no animation, add a generic icon
  if (!hasAnimation) {
    iconContainer.innerHTML = `
      <svg class="w-3 h-3 sm:w-4 sm:h-4" fill="currentColor" viewBox="0 0 20 20">
        <path fill-rule="evenodd" d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z" clip-rule="evenodd"></path>
      </svg>
    `;
  }
  
  const techLabel = document.createElement('span');
  techLabel.className = 'whitespace-nowrap';
  techLabel.textContent = techName;
  
  badge.appendChild(iconContainer);
  badge.appendChild(techLabel);
  
  return badge;
}

/**
 * Renders all project cards into a container
 * @param {Array} projects - Array of project objects
 * @param {HTMLElement} container - Container element
 */
export function renderProjectCards(projects, container) {
  if (!container) {
    console.error('Projects container not found');
    return;
  }
  
  // Clear existing content
  container.innerHTML = '';
  
  // Render each project card directly into the container
  // The container already has grid classes applied in the HTML
  projects.forEach(project => {
    const card = createProjectCard(project);
    container.appendChild(card);
  });
}

/**
 * Initializes the projects section
 * @param {Array} projects - Array of project objects
 */
export function initProjects(projects) {
  const container = document.getElementById('projects-cards');
  
  if (!container) {
    console.error('Projects cards container not found');
    return;
  }
  
  renderProjectCards(projects, container);
}
