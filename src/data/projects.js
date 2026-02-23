/**
 * Projects data for portfolio
 * Contains detailed information about key projects
 */

export const projects = [
  {
    id: 'rag-workflow',
    title: 'Advanced RAG & Agentic Workflow Engine',
    shortDescription: 'Intelligent document processing system with multi-agent orchestration and advanced retrieval capabilities',
    fullDescription: 'A sophisticated Retrieval-Augmented Generation (RAG) system that combines multiple AI agents to process, analyze, and extract insights from complex documents. The system uses LangChain for orchestration, PostgreSQL with pgvector for semantic search, and implements advanced chunking strategies for optimal retrieval.',
    technologies: ['Python', 'LangChain', 'PostgreSQL', 'Docker', 'Redis', 'FastAPI', 'OpenAI', 'Pinecone'],
    keyFeatures: [
      'Multi-agent orchestration for complex document workflows',
      'Semantic search using vector embeddings with pgvector',
      'Advanced document chunking with overlap and metadata preservation',
      'Real-time streaming responses for better user experience',
      'Caching layer with Redis for improved performance',
      'RESTful API built with FastAPI for easy integration',
      'Support for multiple document formats (PDF, DOCX, TXT, Markdown)',
      'Configurable retrieval strategies (similarity, MMR, threshold-based)'
    ],
    challenges: [
      'Optimizing chunk size and overlap for different document types',
      'Managing context window limitations with large documents',
      'Implementing efficient caching strategies for embeddings',
      'Coordinating multiple agents for complex reasoning tasks',
      'Ensuring consistent performance with varying document sizes'
    ],
    implementation: 'Built using Python with LangChain framework for agent orchestration. PostgreSQL with pgvector extension provides vector similarity search. Docker containerization ensures consistent deployment. Redis caching layer reduces API calls and improves response times. FastAPI provides high-performance REST endpoints.',
    link: '/projects/rag-workflow.html',
    image: '/assets/images/rag-project.png',
    demoLink: null,
    githubLink: null
  },
  {
    id: 'talksane',
    title: 'TalkSane Chat Application',
    shortDescription: 'Real-time chat platform with WebSocket support, message persistence, and modern UI',
    fullDescription: 'A full-featured real-time chat application built with Spring Boot and WebSockets. Supports one-on-one and group conversations with message history, typing indicators, read receipts, and file sharing. Features a responsive Angular frontend with real-time updates.',
    technologies: ['Java', 'Spring Boot', 'WebSockets', 'Angular', 'PostgreSQL', 'Redis', 'Docker', 'Kafka'],
    keyFeatures: [
      'Real-time bidirectional communication using WebSockets',
      'One-on-one and group chat support',
      'Message persistence with PostgreSQL',
      'Typing indicators and read receipts',
      'File sharing with image preview',
      'User presence tracking (online/offline status)',
      'Message search and filtering',
      'Push notifications for new messages',
      'Redis caching for active conversations',
      'Kafka for event streaming and message delivery'
    ],
    challenges: [
      'Managing WebSocket connections at scale',
      'Ensuring message delivery reliability',
      'Implementing efficient message pagination',
      'Handling connection drops and reconnection logic',
      'Synchronizing state across multiple browser tabs'
    ],
    implementation: 'Backend built with Spring Boot using STOMP over WebSockets for real-time communication. PostgreSQL stores message history and user data. Redis caches active conversations and user sessions. Kafka handles event streaming for scalability. Angular frontend with RxJS for reactive state management.',
    link: '/projects/talksane.html',
    image: '/assets/images/talksane-project.png',
    demoLink: null,
    githubLink: null
  },
  {
    id: 'video-streaming',
    title: 'Video Streaming Platform',
    shortDescription: 'Scalable video streaming service with adaptive bitrate streaming and CDN integration',
    fullDescription: 'A Netflix-like video streaming platform supporting HLS and DASH protocols for adaptive bitrate streaming. Features include video transcoding, CDN integration, user authentication, watch history, and recommendations. Built to handle thousands of concurrent streams.',
    technologies: ['Java', 'Spring Boot', 'AWS', 'FFmpeg', 'HLS', 'DASH', 'Angular', 'PostgreSQL', 'Redis', 'Kafka'],
    keyFeatures: [
      'Adaptive bitrate streaming with HLS/DASH protocols',
      'Video transcoding pipeline using FFmpeg',
      'CDN integration for global content delivery',
      'User authentication and authorization',
      'Watch history and resume playback',
      'Video recommendations based on viewing patterns',
      'Subtitle support with multiple languages',
      'Video quality selection (360p, 720p, 1080p, 4K)',
      'Thumbnail generation for video preview',
      'Analytics dashboard for viewing metrics'
    ],
    challenges: [
      'Implementing efficient video transcoding pipeline',
      'Managing large video file storage and delivery',
      'Ensuring smooth playback across different network conditions',
      'Optimizing CDN caching strategies',
      'Handling concurrent video uploads and processing'
    ],
    implementation: 'Spring Boot backend handles video upload, processing, and streaming. FFmpeg transcodes videos into multiple bitrates. AWS S3 stores video segments with CloudFront CDN for delivery. PostgreSQL manages metadata and user data. Redis caches frequently accessed content. Kafka coordinates transcoding jobs.',
    link: '/projects/video-streaming.html',
    image: '/assets/images/video-streaming-project.png',
    demoLink: null,
    githubLink: null
  },
  {
    id: 'ecommerce',
    title: 'E-commerce Website',
    shortDescription: 'Full-featured online shopping platform with payment integration and order management',
    fullDescription: 'A comprehensive e-commerce platform with product catalog, shopping cart, payment processing, order management, and admin dashboard. Features include product search, filtering, user reviews, inventory management, and email notifications.',
    technologies: ['Java', 'Spring Boot', 'Angular', 'MySQL', 'Redis', 'Docker', 'Stripe', 'AWS'],
    keyFeatures: [
      'Product catalog with categories and search',
      'Advanced filtering and sorting options',
      'Shopping cart with session persistence',
      'Secure payment processing with Stripe integration',
      'Order tracking and history',
      'User reviews and ratings',
      'Inventory management system',
      'Admin dashboard for product and order management',
      'Email notifications for order updates',
      'Wishlist and product recommendations',
      'Responsive design for mobile shopping'
    ],
    challenges: [
      'Implementing secure payment processing',
      'Managing inventory across concurrent orders',
      'Ensuring cart persistence across sessions',
      'Optimizing product search performance',
      'Handling high traffic during sales events'
    ],
    implementation: 'Spring Boot REST API with MySQL for data persistence. Redis caches product data and user sessions. Stripe handles payment processing. Angular SPA provides responsive user interface. Docker containerization for easy deployment. AWS hosts the application with auto-scaling.',
    link: '/projects/ecommerce.html',
    image: '/assets/images/ecommerce-project.png',
    demoLink: null,
    githubLink: null
  }
];

/**
 * Get all projects
 * @returns {Array} Array of project objects
 */
export function getProjects() {
  return projects;
}

/**
 * Get project by ID
 * @param {string} id - Project ID
 * @returns {Object|null} Project object or null if not found
 */
export function getProjectById(id) {
  return projects.find(project => project.id === id) || null;
}

/**
 * Get projects by technology
 * @param {string} technology - Technology name
 * @returns {Array} Array of projects using the specified technology
 */
export function getProjectsByTechnology(technology) {
  return projects.filter(project => 
    project.technologies.some(tech => 
      tech.toLowerCase() === technology.toLowerCase()
    )
  );
}

/**
 * Get all unique technologies used across projects
 * @returns {Array<string>} Array of unique technology names
 */
export function getAllTechnologies() {
  const techSet = new Set();
  
  projects.forEach(project => {
    project.technologies.forEach(tech => techSet.add(tech));
  });
  
  return Array.from(techSet).sort();
}
