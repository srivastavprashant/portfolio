# Implementation Plan: Portfolio Website

## Overview

This implementation plan breaks down the portfolio website development into incremental, testable steps. The site will be built using vanilla JavaScript with Vite as the build tool and Tailwind CSS for styling. Each task builds on previous work, with testing integrated throughout to ensure correctness. The focus is on creating a modern, animated, responsive portfolio with creative technology visualizations.

## Tasks

- [x] 1. Initialize project structure and configuration
  - Create Vite project with vanilla JavaScript template
  - Install and configure Tailwind CSS with PostCSS
  - Set up project directory structure (src/, public/, components/, animations/, utils/)
  - Configure Vite for multi-page build (main portfolio + 4 project pages)
  - Create package.json scripts for dev, build, and preview
  - Set up Vitest for testing with DOM environment
  - Install fast-check for property-based testing
  - _Requirements: 14.1, 14.5_

- [ ] 2. Create base HTML structure and global styles
  - [x] 2.1 Create index.html with semantic HTML structure
    - Add all main sections: hero, about, experience, projects, skills, achievements, contact
    - Include meta tags for SEO and Open Graph tags
    - Add viewport meta tag for responsive design
    - Link Tailwind CSS and main JavaScript entry point
    - _Requirements: 15.1, 15.2, 10.1-10.3_
  
  - [x] 2.2 Configure Tailwind with custom theme
    - Define custom colors: emerald/teal primary (#10b981), slate gray text, orange/amber CTAs (#f59e0b)
    - Configure dark mode with class strategy
    - Add custom animation keyframes
    - Set up responsive breakpoints
    - _Requirements: 9.5, 9.6, 9.7_
  
  - [x] 2.3 Create global CSS for animations
    - Define fade-in animation keyframes
    - Create typing effect animation
    - Add smooth transition utilities
    - Define hover effect styles
    - _Requirements: 12.1, 12.3, 1.3_

- [ ] 3. Implement theme toggle functionality
  - [x] 3.1 Create theme management utility
    - Write theme.js with functions to get, set, and toggle theme
    - Implement localStorage persistence
    - Add default dark mode logic
    - Handle localStorage unavailable gracefully
    - _Requirements: 9.1, 9.3, 9.4_
  
  - [x] 3.2 Create theme toggle component
    - Build toggle button UI with sun/moon icons
    - Wire up click handler to toggle theme
    - Apply theme class to document root
    - Add smooth transition for theme changes
    - _Requirements: 9.2, 9.3_
  
  - [x]  3.3 Write property test for theme toggle
    - **Property 8: Theme Toggle and Persistence**
    - Test that toggling from any theme state switches to opposite and persists
    - **Validates: Requirements 9.3, 9.4**
  
  - [x] 3.4 Write unit tests for theme edge cases
    - Test localStorage unavailable fallback
    - Test default dark mode on first visit
    - Test theme persistence across page reloads
    - _Requirements: 9.1, 9.4_

- [ ] 4. Build navigation component with smooth scrolling
  - [x] 4.1 Create navigation HTML and styling
    - Build fixed/sticky navigation bar
    - Add links to all major sections
    - Create responsive hamburger menu for mobile
    - Style active navigation states
    - _Requirements: 11.1, 11.4_
  
  - [x] 4.2 Implement smooth scroll functionality
    - Write smooth-scroll.js utility
    - Add click handlers to navigation links
    - Implement smooth scrolling to sections
    - Handle URL hash updates
    - _Requirements: 11.2_
  
  - [x] 4.3 Implement active section highlighting
    - Use Intersection Observer to detect visible sections
    - Update active navigation item based on scroll position
    - Add/remove active classes dynamically
    - _Requirements: 11.3_
  
  - [x] 4.4 Write property test for smooth scroll navigation
    - **Property 10: Smooth Scroll Navigation**
    - Test that clicking any nav link scrolls to corresponding section
    - **Validates: Requirements 11.2**
  
  - [x] 4.5 Write property test for active navigation update
    - **Property 11: Active Navigation Update**
    - Test that for any scroll position, correct section is highlighted
    - **Validates: Requirements 11.3**

- [ ] 5. Implement hero section with typing animation
  - [x] 5.1 Create hero section HTML and styling
    - Build hero layout with name, title, and introduction
    - Add call-to-action buttons
    - Style with Tailwind utilities
    - Make responsive for all screen sizes
    - _Requirements: 1.1, 1.2, 1.4, 1.5_
  
  - [x] 5.2 Implement typing animation effect
    - Write typing-effect.js with character-by-character reveal
    - Apply animation to "Senior Software Engineer" title
    - Configure animation speed and cursor effect
    - Trigger on page load
    - _Requirements: 1.3_
  
  - [x] 5.3 Write property test for typing animation
    - **Property 12: Typing Animation Execution**
    - Test that hero load triggers typing animation
    - **Validates: Requirements 1.3**
  
  - [x] 5.4 Write unit tests for hero content
    - Test that hero displays "Prashant Anand"
    - Test that hero displays "Senior Software Engineer"
    - Test that CTA buttons exist and have correct links
    - _Requirements: 1.1, 1.2, 1.5_

- [ ] 6. Create scroll-triggered animations system
  - [x] 6.1 Implement scroll animations utility
    - Write scroll-animations.js using Intersection Observer
    - Detect when elements enter viewport
    - Apply fade-in animation classes
    - Trigger animations once per element
    - Handle prefers-reduced-motion
    - _Requirements: 2.4, 12.1, 12.4_
  
  - [x] 6.2 Apply scroll animations to sections
    - Add data attributes to sections for animation
    - Initialize scroll observer on page load
    - Configure animation thresholds and delays
    - _Requirements: 12.1_
  
  - [x] 6.3 Write property test for scroll-triggered animations
    - **Property 6: Scroll-Triggered Fade-In**
    - Test that any section with animation fades in when entering viewport
    - **Validates: Requirements 2.4, 12.1**

- [ ] 7. Build About Me section
  - [x] 7.1 Create About section HTML and content
    - Write professional background content
    - Highlight 4 years of experience in distributed systems
    - List key technical expertise areas
    - Style with Tailwind utilities
    - _Requirements: 2.1, 2.2, 2.3_
  
  - [x] 7.2 Write unit tests for About content
    - Test that About section exists
    - Test that "4 years" experience is mentioned
    - Test that distributed systems and microservices are highlighted
    - _Requirements: 2.1, 2.2, 2.3_

- [x] 8. Checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [x] 9. Create technology animations library
  - [x] 9.1 Implement Kafka pipeline animation
    - Create SVG pipe with flowing data packets
    - Use CSS animation for translateX movement
    - Configure 3-4 second animation cycle
    - _Requirements: 13.1, 5.5_
  
  - [x] 9.2 Implement Redis cache animation
    - Create sparkle/lightning effect
    - Use CSS animation for opacity and scale pulse
    - Configure 1-2 second animation cycle
    - _Requirements: 13.2, 5.6_
  
  - [x] 9.3 Implement WebSockets pulse animation
    - Create bidirectional pulse effect
    - Use CSS animation for opacity and transform
    - Configure 2 second animation cycle
    - _Requirements: 13.3_
  
  - [x] 9.4 Implement Docker container animation
    - Create stacking boxes effect
    - Use CSS animation for translateY and opacity
    - Configure 2-3 second animation cycle
    - _Requirements: 13.4_
  
  - [x] 9.5 Implement Kubernetes pods animation
    - Create organizing boxes effect
    - Use CSS animation for position and scale
    - Configure 3-4 second animation cycle
    - _Requirements: 13.5_
  
  - [x] 9.6 Implement database animations
    - Create rows organizing into tables (PostgreSQL/MySQL)
    - Create documents stacking (MongoDB)
    - Use CSS animations for translateX and opacity
    - Configure 2-3 second animation cycles
    - _Requirements: 13.6, 13.7_
  
  - [x] 9.7 Implement cloud and infrastructure animations
    - Create floating cloud effect (AWS)
    - Create microservices network with pulses
    - Create video buffer segments (HLS/DASH)
    - Create Angular component tree
    - Create CI/CD pipeline stages
    - _Requirements: 13.8, 13.9, 13.10, 13.11, 13.12_
  
  - [x] 9.8 Create tech-animations.js module
    - Export functions for each animation type
    - Map technology names to animation functions
    - Add hover enhancement logic
    - Ensure animations are performant
    - _Requirements: 13.14, 13.15_
  
  - [x] 9.9 Write unit tests for technology animations
    - Test Kafka displays pipe animation
    - Test Redis displays sparkle animation
    - Test WebSockets displays pulse animation
    - Test Docker displays container animation
    - Test each specific technology has correct animation
    - _Requirements: 13.1-13.12_
  
  - [x] 9.10 Write property test for animation hover enhancement
    - **Property 5: Technology Animation Assignment**
    - Test that hovering over any tech icon with animation enhances it
    - **Validates: Requirements 13.15**

- [ ] 10. Implement Experience section with cards
  - [x] 10.1 Create experience data structure
    - Define experience data for IBDIC Pvt Ltd
    - Define experience data for Xirgosoft Technologies
    - Define experience data for UGRO Capital
    - Include company, role, duration, location, achievements, technologies
    - _Requirements: 3.2, 3.3_
  
  - [x] 10.2 Build experience card component
    - Create experience.js module
    - Implement card rendering function
    - Display company, role, duration, location
    - List achievements
    - Add technology icons with animations
    - Apply hover effects
    - _Requirements: 3.1, 3.2, 3.4, 3.5, 3.6, 3.7_
  
  - [x] 10.3 Render experience section
    - Create card-based layout with CSS Grid
    - Render all three company cards
    - Make responsive (1 column mobile, 2-3 columns desktop)
    - _Requirements: 3.1, 3.3_
  
  - [x] 10.4 Write property test for experience card completeness
    - **Property 1: Experience Card Completeness**
    - Test that any experience data renders with all required fields
    - **Validates: Requirements 3.2, 3.4, 3.6**
  
  - [x] 10.5 Write property test for technology icons
    - **Property 4: Technology Icons Display**
    - Test that any experience with technologies displays icons for each
    - **Validates: Requirements 3.6, 5.2, 5.7**
  
  - [x] 10.6 Write property test for hover effects
    - **Property 7: Interactive Hover Feedback**
    - Test that hovering over any experience card applies visual effect
    - **Validates: Requirements 3.5**
  
  - [x] 10.7 Write unit tests for experience content
    - Test all three companies are displayed
    - Test specific achievements are shown
    - Test technology icons are present
    - _Requirements: 3.3_

- [ ] 11. Build Skills section with animated badges
  - [x] 11.1 Create skills data structure
    - Organize skills by categories: Languages & Core, Architecture & Design, Frameworks, Databases, Infrastructure, Tools & DevOps, Methodologies
    - Include all skills from CV: Java, Spring Boot, Microservices, AWS, Docker, Kubernetes, Angular, Python, etc.
    - Map each skill to its icon and animation type
    - _Requirements: 5.1, 5.4_
  
  - [x] 11.2 Build skill badge component
    - Create skills.js module
    - Implement badge rendering with icon
    - Apply technology-specific animations
    - Add hover effects
    - _Requirements: 5.2, 5.3, 5.5, 5.6, 5.7_
  
  - [x] 11.3 Render skills section
    - Create categorized layout
    - Render skill badges for each category
    - Make responsive grid layout
    - _Requirements: 5.1_
  
  - [x] 11.4 Write property test for skill badge display
    - **Property 4: Technology Icons Display**
    - Test that any skill displays with icon
    - **Validates: Requirements 5.2, 5.7**
  
  - [x] 11.5 Write property test for skill hover effects
    - **Property 7: Interactive Hover Feedback**
    - Test that hovering over any skill badge applies effect
    - **Validates: Requirements 5.3**
  
  - [x] 11.6 Write unit tests for skills content
    - Test all categories are displayed
    - Test specific skills (Java, Spring Boot, etc.) are shown
    - Test Kafka has pipe animation
    - Test Redis has sparkle animation
    - _Requirements: 5.1, 5.4, 5.5, 5.6_

- [x] 12. Create Projects section and project pages
  - [x] 12.1 Create projects data structure
    - Define data for Advanced RAG & Agentic Workflow Engine
    - Define data for TalkSane Chat Application
    - Define data for Video Streaming Platform
    - Define data for E-commerce Website
    - Include title, description, technologies, features, challenges, screenshots
    - _Requirements: 4.1, 4.7_
  
  - [x] 12.2 Build project card component
    - Create projects.js module
    - Implement card rendering with image, title, description
    - Add technology stack icons with animations
    - Add link to dedicated project page
    - Apply hover effects
    - _Requirements: 4.2, 4.8, 4.9_
  
  - [x] 12.3 Render projects section on main page
    - Create grid layout for project cards
    - Render all four projects
    - Make responsive layout
    - _Requirements: 4.1_
  
  - [x] 12.4 Create dedicated project page template
    - Build HTML structure for project pages
    - Include sections: overview, technologies, features, challenges, implementation
    - Add back link to main portfolio
    - Make responsive
    - _Requirements: 4.4, 4.5, 4.6_
  
  - [x] 12.5 Create individual project pages
    - Create rag-workflow.html with full project details
    - Create talksane.html with full project details
    - Create video-streaming.html with full project details
    - Create ecommerce.html with full project details
    - Add technology icons and animations where applicable
    - _Requirements: 4.3, 4.4, 4.5, 4.6, 4.7, 4.8, 4.9_
  
  - [x] 12.6 Write property test for project navigation
    - **Property 2: Project Link Navigation**
    - Test that clicking any project link navigates to correct page
    - **Validates: Requirements 4.2, 4.3**
  
  - [x] 12.7 Write property test for project page completeness
    - **Property 3: Project Page Completeness**
    - Test that any project page contains all required sections
    - **Validates: Requirements 4.4, 4.5, 4.6**
  
  - [x] 12.8 Write unit tests for projects content
    - Test all four projects are listed
    - Test specific project titles are displayed
    - Test project links point to correct pages
    - Test back links exist on project pages
    - _Requirements: 4.1, 4.6, 4.7_

- [x] 13. Checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [x] 14. Build Achievements and Contact sections
  - [x] 14.1 Create achievements section
    - Display certifications and achievements section
    - Show 4-Star CodeChef achievement
    - Show "440+ LeetCode problems solved"
    - Display education: BTech CS from LPU, CGPA 8.01
    - Style with icons and cards
    - _Requirements: 6.1, 6.2, 6.3, 6.4_
  
  - [x] 14.2 Create contact section
    - Display phone number: +91 7071809099
    - Display email: prashant.anand.communication@gmail.com
    - Add clickable links to LinkedIn, GitHub, LeetCode
    - Display social media icons
    - Style contact information
    - _Requirements: 7.1, 7.2, 7.3, 7.4_
  
  - [x] 14.3 Write unit tests for achievements and contact
    - Test CodeChef achievement is displayed
    - Test LeetCode achievement is displayed
    - Test education information is displayed
    - Test contact information is displayed
    - Test social links are present and clickable
    - _Requirements: 6.2, 6.3, 6.4, 7.1, 7.2, 7.3, 7.4_

- [x] 15. Implement Resume viewer and download
  - [x] 15.1 Create resume viewer component
    - Build resume.js module
    - Create webpage display of resume content
    - Include placeholder for profile photo
    - Style resume layout
    - Make responsive
    - _Requirements: 8.1, 8.4_
  
  - [x] 15.2 Implement PDF download functionality
    - Add download button to resume section
    - Link to resume.pdf in public/assets/
    - Implement download trigger on click
    - _Requirements: 8.2, 8.3_
  
  - [x] 15.3 Write property test for resume download
    - **Property 13: Resume PDF Download**
    - Test that clicking download button initiates PDF download
    - **Validates: Requirements 8.3**
  
  - [x] 15.4 Write unit tests for resume viewer
    - Test resume content is displayed
    - Test download button exists
    - Test placeholder for photo exists
    - _Requirements: 8.1, 8.2, 8.4_

- [x] 16. Implement responsive design and testing
  - [x] 16.1 Add responsive styles with Tailwind
    - Configure mobile styles (320-767px)
    - Configure tablet styles (768-1023px)
    - Configure desktop styles (1024px+)
    - Test all sections at different breakpoints
    - Ensure touch targets are 44x44px minimum
    - _Requirements: 10.1, 10.2, 10.3, 10.5_
  
  - [x] 16.2 Test responsive behavior
    - Test navigation menu on mobile (hamburger)
    - Test card layouts at different breakpoints
    - Test images and content reflow
    - Test touch interactions
    - _Requirements: 10.4, 10.5_
  
  - [x] 16.3 Write property test for responsive adaptation
    - **Property 9: Responsive Layout Adaptation**
    - Test that any screen width adapts layout appropriately
    - **Validates: Requirements 10.1, 10.2, 10.3, 10.4, 10.5**

- [x] 17. Add performance optimizations
  - [x] 17.1 Implement lazy loading for images
    - Add loading="lazy" attribute to images
    - Implement lazy-load.js utility for dynamic images
    - Test lazy loading behavior
    - _Requirements: 15.4_
  
  - [x] 17.2 Optimize assets for production
    - Configure Vite to minify CSS and JavaScript
    - Optimize images (compress, convert to WebP where appropriate)
    - Configure code splitting if needed
    - _Requirements: 14.3, 15.5_
  
  - [x] 17.3 Write unit tests for build output
    - Test that build produces dist directory
    - Test that CSS and JS are minified in production
    - Test that images have lazy loading attributes
    - _Requirements: 14.2, 14.5, 15.4, 15.5_

- [x] 18. Configure build and deployment
  - [x] 18.1 Configure Vite for production build
    - Set up multi-page build configuration
    - Configure asset optimization
    - Set up output directory structure
    - Test build command produces correct output
    - _Requirements: 14.1, 14.2, 14.3, 14.4, 14.5_
  
  - [x] 18.2 Prepare for Cloudflare Pages deployment
    - Create build script for Cloudflare Pages
    - Verify dist directory structure is compatible
    - Add deployment configuration file if needed
    - Test that built site works correctly
    - _Requirements: 14.4_
  
  - [x] 18.3 Write unit tests for build configuration
    - Test Vite config is correct
    - Test build produces optimized assets
    - Test all pages are included in build
    - _Requirements: 14.1, 14.2, 14.5_

- [x] 19. Final polish and testing
  - [x] 19.1 Add smooth transitions to all state changes
    - Review all interactive elements for transitions
    - Add transition utilities where missing
    - Test theme switching transitions
    - Test navigation transitions
    - _Requirements: 12.3_
  
  - [x] 19.2 Verify all animations respect prefers-reduced-motion
    - Add media query checks for reduced motion
    - Disable animations when preference is set
    - Test with reduced motion enabled
    - _Requirements: 12.4_
  
  - [x] 19.3 Write property test for smooth transitions
    - **Property 14: Smooth State Transitions**
    - Test that any state change has smooth transitions
    - **Validates: Requirements 12.3**
  
  - [x] 19.4 Accessibility audit
    - Test keyboard navigation for all interactive elements
    - Verify color contrast meets WCAG AA
    - Test with screen reader
    - Ensure all images have alt text
    - Verify touch targets are appropriately sized

- [x] 20. Final checkpoint - Ensure all tests pass
  - Run all unit tests and property tests
  - Fix any failing tests
  - Verify build works correctly
  - Test deployed site on Cloudflare Pages
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- Tasks marked with `*` are optional and can be skipped for faster MVP
- Each task references specific requirements for traceability
- Checkpoints ensure incremental validation throughout development
- Property tests validate universal correctness properties across all inputs
- Unit tests validate specific examples, edge cases, and content
- Focus on vanilla JavaScript with no framework dependencies
- Use Tailwind CSS for all styling
- Ensure all animations are subtle and performant
- Test responsive behavior at all breakpoints
- Respect user preferences (prefers-reduced-motion, theme)
