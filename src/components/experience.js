/**
 * Experience card component
 * Renders work experience with achievements and technology icons
 */

import { applyTechAnimation } from '../animations/tech-animations.js';

/**
 * Creates an experience card element
 * @param {Object} experience - Experience data object
 * @returns {HTMLElement} Experience card element
 */
export function createExperienceCard(experience) {
  const card = document.createElement('div');
  card.className = 'experience-card bg-slate-800 rounded-lg p-4 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col h-full';
  card.setAttribute('data-experience-id', experience.id);
  
  // Company and role header
  const header = document.createElement('div');
  header.className = 'mb-4';
  
  const company = document.createElement('h3');
  company.className = 'text-xl sm:text-2xl font-bold text-white mb-1';
  company.textContent = experience.company;
  
  const role = document.createElement('p');
  role.className = 'text-base sm:text-lg text-emerald-400 font-semibold mb-2';
  role.textContent = experience.role;
  
  const meta = document.createElement('div');
  meta.className = 'flex flex-wrap gap-3 sm:gap-4 text-xs sm:text-sm text-slate-400';
  
  const duration = document.createElement('span');
  duration.className = 'flex items-center gap-1';
  
  const durationIcon = document.createElement('svg');
  durationIcon.className = 'w-4 h-4';
  durationIcon.setAttribute('fill', 'none');
  durationIcon.setAttribute('stroke', 'currentColor');
  durationIcon.setAttribute('viewBox', '0 0 24 24');
  durationIcon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>';
  
  const durationText = document.createElement('span');
  durationText.textContent = experience.duration;
  
  duration.appendChild(durationIcon);
  duration.appendChild(durationText);
  
  const location = document.createElement('span');
  location.className = 'flex items-center gap-1';
  
  const locationIcon = document.createElement('svg');
  locationIcon.className = 'w-4 h-4';
  locationIcon.setAttribute('fill', 'none');
  locationIcon.setAttribute('stroke', 'currentColor');
  locationIcon.setAttribute('viewBox', '0 0 24 24');
  locationIcon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>';
  
  const locationText = document.createElement('span');
  locationText.textContent = experience.location;
  
  location.appendChild(locationIcon);
  location.appendChild(locationText);
  
  meta.appendChild(duration);
  meta.appendChild(location);
  
  header.appendChild(company);
  header.appendChild(role);
  header.appendChild(meta);
  
  // Achievements section
  const achievementsSection = document.createElement('div');
  achievementsSection.className = 'mb-4';
  
  const achievementsTitle = document.createElement('h4');
  achievementsTitle.className = 'text-xs sm:text-sm font-semibold text-slate-300 mb-2 uppercase tracking-wide';
  achievementsTitle.textContent = 'Key Achievements';
  
  const achievementsList = document.createElement('ul');
  achievementsList.className = 'space-y-1.5 sm:space-y-2';
  
  experience.achievements.forEach(achievement => {
    const li = document.createElement('li');
    li.className = 'flex items-start gap-2 text-xs sm:text-sm text-slate-300';
    
    const icon = document.createElement('svg');
    icon.className = 'w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5';
    icon.setAttribute('fill', 'currentColor');
    icon.setAttribute('viewBox', '0 0 20 20');
    icon.innerHTML = '<path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>';
    
    const achievementText = document.createElement('span');
    achievementText.textContent = achievement;
    
    li.appendChild(icon);
    li.appendChild(achievementText);
    achievementsList.appendChild(li);
  });
  
  achievementsSection.appendChild(achievementsTitle);
  achievementsSection.appendChild(achievementsList);
  
  // Technologies section
  const techSection = document.createElement('div');
  techSection.className = 'mt-auto pt-4 border-t border-slate-700';
  
  const techTitle = document.createElement('h4');
  techTitle.className = 'text-xs sm:text-sm font-semibold text-slate-300 mb-3 uppercase tracking-wide';
  techTitle.textContent = 'Technologies';
  
  const techGrid = document.createElement('div');
  techGrid.className = 'flex flex-wrap gap-1.5 sm:gap-2';
  
  experience.technologies.forEach(tech => {
    const techBadge = createTechBadge(tech);
    techGrid.appendChild(techBadge);
  });
  
  techSection.appendChild(techTitle);
  techSection.appendChild(techGrid);
  
  // Assemble card
  card.appendChild(header);
  card.appendChild(achievementsSection);
  card.appendChild(techSection);
  
  return card;
}

/**
 * Creates a technology badge with optional animation
 * @param {string} techName - Technology name
 * @returns {HTMLElement} Technology badge element
 */
function createTechBadge(techName) {
  const badge = document.createElement('div');
  badge.className = 'tech-badge flex items-center gap-1.5 px-2 sm:px-3 py-1 sm:py-1.5 bg-slate-700 rounded-md text-xs sm:text-sm text-slate-200 hover:bg-slate-600 transition-colors';
  badge.setAttribute('data-tech', techName);
  
  // Create icon container
  const iconContainer = document.createElement('div');
  iconContainer.className = 'tech-icon-container w-4 h-4 flex items-center justify-center flex-shrink-0';
  
  // Try to apply animation
  const hasAnimation = applyTechAnimation(iconContainer, techName);
  
  // If no animation, add a generic icon
  if (!hasAnimation) {
    iconContainer.innerHTML = `
      <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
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
 * Renders all experience cards into a container
 * @param {Array} experiences - Array of experience objects
 * @param {HTMLElement} container - Container element
 */
export function renderExperienceCards(experiences, container) {
  if (!container) {
    console.error('Experience container not found');
    return;
  }
  
  // Clear existing content
  container.innerHTML = '';
  
  // Render each experience card directly into the container
  // The container already has grid classes applied in the HTML
  experiences.forEach(experience => {
    const card = createExperienceCard(experience);
    container.appendChild(card);
  });
}

/**
 * Initializes the experience section
 * @param {Array} experiences - Array of experience objects
 */
export function initExperience(experiences) {
  const container = document.getElementById('experience-cards');
  
  if (!container) {
    console.error('Experience cards container not found');
    return;
  }
  
  renderExperienceCards(experiences, container);
}
