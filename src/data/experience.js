/**
 * Experience data for portfolio
 * Contains work history with achievements and technologies
 */

export const experiences = [
  {
    id: 'ibdic',
    company: 'IBDIC Pvt Ltd- Consortium of 18 Indian Banks',
    role: 'Software Engineer',
    duration: 'Feb 2025 - Oct 2025',
    location: 'Mumbai',
    achievements: [
      'Led development of microservices architecture using Spring Boot and Kafka using Hexagonal Architecture',
      'Designed and implemented scalable distributed systems handling 10M+ daily transactions',
      'Increased TPS from 0.5 to over 550+',
      'Implemented Bloom filter reducing query calls',
      'Optimized database queries reducing response time by 60%',
      'Mentored junior developers and conducted code reviews',
      'Implemented CI/CD pipelines using Jenkins and Docker'
    ],
    technologies: ['Java', 'Spring Boot', 'Kafka', 'PostgreSQL', 'Redis', 'AWS', 'Docker', 'Kubernetes', 'Microservices']
  },
  {
    id: 'xirgosoft',
    company: 'Freelance - Xirgosoft Technologies',
    role: 'Freelance',
    duration: 'Jan 2024 - Dec 2024',
    location: 'Hybrid',
    achievements: [
      'Implemented real-time data processing using Apache Kafka',
      'Built video streaming platform with HLS/DASH support',
      'Integrated payment gateways and third-party APIs',
      'Improved application performance through caching strategies with Redis'
    ],
    technologies: ['Java', 'Spring Boot', 'Angular', 'MySQL', 'MongoDB', 'Kafka', 'Redis', 'Docker', 'AWS', 'WebSockets','Python','FASTApi']
  },
  {
    id: 'ugro',
    company: 'UGRO Capital',
    role: 'Software Engineer',
    duration: 'Dec 2021 - Dec 2023',
    location: 'On-site',
    achievements: [
      'Built a loan journey from scratch, first user facing application of UGRO',
      'Developed external wrapper service using Spring Boot and spring flux',
      'Developed Sync/Async APIs for SCF Project',
      'Produced 2 new programs and their journey',
      'Created responsive web applications with Angular',
      'Implemented secure authentication and authorization mechanisms',
      'Collaborated with cross-functional teams in Agile environment',
      'Wrote comprehensive unit and integration tests'
    ],
    technologies: ['Java', 'Spring Boot', 'Angular', 'PostgreSQL', 'Git', 'Jenkins']
  }
];

/**
 * Get all experiences
 * @returns {Array} Array of experience objects
 */
export function getExperiences() {
  return experiences;
}

/**
 * Get experience by ID
 * @param {string} id - Experience ID
 * @returns {Object|null} Experience object or null if not found
 */
export function getExperienceById(id) {
  return experiences.find(exp => exp.id === id) || null;
}
