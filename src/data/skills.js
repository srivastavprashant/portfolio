/**
 * Skills data for portfolio
 * Organized by categories with animation types
 */

export const skillsData = {
  'Languages & Core': [
    { name: 'Java', animation: null },
    { name: 'Python', animation: null },
    { name: 'JavaScript', animation: null },
    { name: 'TypeScript', animation: null },
    { name: 'SQL', animation: null }
  ],
  
  'Architecture & Design': [
    { name: 'Microservices', animation: 'microservices' },
    { name: 'System Design', animation: null },
    { name: 'HLD/LLD', animation: null },
    { name: 'RESTful APIs', animation: null },
    { name: 'Event-Driven Architecture', animation: null }
  ],
  
  'Frameworks': [
    { name: 'Spring Boot', animation: null },
    { name: 'Angular', animation: 'angular' },
    { name: 'LangChain', animation: null },
    { name: 'Hibernate', animation: null },
    { name: 'JUnit', animation: null }
  ],
  
  'Databases': [
    { name: 'PostgreSQL', animation: 'database' },
    { name: 'MySQL', animation: 'database' },
    { name: 'MongoDB', animation: 'mongodb' },
    { name: 'Redis', animation: 'redis' },
    { name: 'Elasticsearch', animation: null }
  ],
  
  'Infrastructure': [
    { name: 'AWS', animation: 'aws' },
    { name: 'Docker', animation: 'docker' },
    { name: 'Kubernetes', animation: 'kubernetes' },
    { name: 'Linux', animation: null },
    { name: 'Nginx', animation: null }
  ],
  
  'Tools & DevOps': [
    { name: 'Jenkins', animation: 'cicd' },
    { name: 'Git', animation: null },
    { name: 'Kafka', animation: 'kafka' },
    { name: 'Maven', animation: null },
    { name: 'Postman', animation: null }
  ],
  
  'Methodologies': [
    { name: 'Agile', animation: null },
    { name: 'Scrum', animation: null },
    { name: 'TDD', animation: null },
    { name: 'CI/CD', animation: 'cicd' },
    { name: 'Code Review', animation: null }
  ]
};

/**
 * Get all skill categories
 * @returns {Array<string>} Array of category names
 */
export function getSkillCategories() {
  return Object.keys(skillsData);
}

/**
 * Get skills for a specific category
 * @param {string} category - Category name
 * @returns {Array<Object>} Array of skill objects
 */
export function getSkillsByCategory(category) {
  return skillsData[category] || [];
}

/**
 * Get all skills flattened
 * @returns {Array<Object>} Array of all skill objects with category
 */
export function getAllSkills() {
  const allSkills = [];
  
  Object.entries(skillsData).forEach(([category, skills]) => {
    skills.forEach(skill => {
      allSkills.push({
        ...skill,
        category
      });
    });
  });
  
  return allSkills;
}

/**
 * Get skills count by category
 * @returns {Object} Object with category names as keys and counts as values
 */
export function getSkillsCountByCategory() {
  const counts = {};
  
  Object.entries(skillsData).forEach(([category, skills]) => {
    counts[category] = skills.length;
  });
  
  return counts;
}

/**
 * Search skills by name
 * @param {string} searchTerm - Search term
 * @returns {Array<Object>} Array of matching skill objects with category
 */
export function searchSkills(searchTerm) {
  const term = searchTerm.toLowerCase();
  const results = [];
  
  Object.entries(skillsData).forEach(([category, skills]) => {
    skills.forEach(skill => {
      if (skill.name.toLowerCase().includes(term)) {
        results.push({
          ...skill,
          category
        });
      }
    });
  });
  
  return results;
}
