# Design Document: Portfolio Website

## Overview

The portfolio website is a static, single-page application (SPA) with multiple dedicated project pages. It will be built using vanilla HTML, CSS, and JavaScript with Vite as the build tool and Tailwind CSS for styling. The architecture follows a component-based approach where each section is modular and reusable. The site will feature creative technology visualizations, smooth animations, and a responsive design that works across all device sizes.

The primary goal is to showcase Prashant Anand's professional experience, technical projects, and skills in an engaging, modern interface that demonstrates both technical competence and creative design sensibility.

## Architecture

### High-Level Structure

```
portfolio-website/
├── index.html              # Main portfolio page
├── projects/
│   ├── rag-workflow.html   # RAG & Agentic Workflow project page
│   ├── talksane.html       # TalkSane Chat project page
│   ├── video-streaming.html # Video Streaming project page
│   └── ecommerce.html      # E-commerce project page
├── src/
│   ├── main.js             # Main JavaScript entry point
│   ├── styles/
│   │   ├── main.css        # Main stylesheet (Tailwind imports)
│   │   └── animations.css  # Custom animation definitions
│   ├── components/
│   │   ├── navigation.js   # Navigation menu component
│   │   ├── hero.js         # Hero section component
│   │   ├── about.js        # About section component
│   │   ├── experience.js   # Experience cards component
│   │   ├── projects.js     # Projects section component
│   │   ├── skills.js       # Skills section with animations
│   │   ├── achievements.js # Certifications & achievements
│   │   ├── contact.js      # Contact section component
│   │   ├── resume.js       # Resume viewer component
│   │   └── theme-toggle.js # Theme switcher component
│   ├── animations/
│   │   ├── tech-animations.js  # Technology-specific animations
│   │   ├── scroll-animations.js # Scroll-triggered animations
│   │   └── typing-effect.js    # Typing animation for hero
│   └── utils/
│       ├── theme.js        # Theme management utilities
│       ├── smooth-scroll.js # Smooth scrolling utilities
│       └── lazy-load.js    # Image lazy loading
├── public/
│   ├── assets/
│   │   ├── images/         # Images and screenshots
│   │   ├── icons/          # Technology icons
│   │   └── resume.pdf      # Downloadable resume PDF
│   └── favicon.ico
├── vite.config.js          # Vite configuration
├── tailwind.config.js      # Tailwind CSS configuration
├── postcss.config.js       # PostCSS configuration
└── package.json            # Project dependencies
```

### Technology Stack

- **Build Tool**: Vite (fast development server, optimized production builds)
- **Styling**: Tailwind CSS (utility-first CSS framework)
- **JavaScript**: Vanilla ES6+ (no framework dependencies)
- **Deployment**: Cloudflare Pages (static hosting with CDN)
- **Icons**: SVG icons for technologies (can use Simple Icons or custom SVGs)

### Design Patterns

1. **Component-Based Architecture**: Each section is encapsulated in its own JavaScript module
2. **Observer Pattern**: For scroll animations and intersection observers
3. **State Management**: Simple state object for theme preferences
4. **Lazy Loading**: Images and heavy content loaded on demand
5. **Progressive Enhancement**: Core content accessible without JavaScript

## Components and Interfaces

### Navigation Component

**Purpose**: Provides site navigation with smooth scrolling and active section highlighting.

**Interface**:
```javascript
class Navigation {
  constructor(sections)
  init()
  updateActiveSection(sectionId)
  scrollToSection(sectionId)
  toggleMobileMenu()
}
```

**Behavior**:
- Fixed/sticky positioning at top of viewport
- Highlights current section based on scroll position
- Smooth scroll to sections on click
- Responsive hamburger menu for mobile
- Includes theme toggle button

### Hero Component

**Purpose**: Landing section with animated introduction.

**Interface**:
```javascript
class Hero {
  constructor(config)
  init()
  startTypingAnimation()
  stopTypingAnimation()
}
```

**Behavior**:
- Displays name, title, and brief introduction
- Typing animation for the title "Senior Software Engineer"
- Call-to-action buttons (View Projects, Contact Me)
- Fade-in animation on page load

### Experience Component

**Purpose**: Displays work history in card-based layout with technology visualizations.

**Interface**:
```javascript
class ExperienceCard {
  constructor(data)
  render()
  addTechIcons(technologies)
  addAnimations()
}

class ExperienceSection {
  constructor(experiences)
  init()
  renderCards()
}
```

**Data Structure**:
```javascript
{
  company: "IBDIC Pvt Ltd",
  role: "Senior Software Engineer",
  duration: "Feb 2025 - Oct 2025",
  location: "Location",
  achievements: [
    "Achievement 1",
    "Achievement 2"
  ],
  technologies: ["Java", "Spring Boot", "Kafka", "AWS"]
}
```

**Behavior**:
- Card-based layout with hover effects
- Technology icons with subtle animations
- Responsive grid (1 column mobile, 2-3 columns desktop)

### Projects Component

**Purpose**: Showcases projects with links to detailed pages.

**Interface**:
```javascript
class ProjectCard {
  constructor(data)
  render()
  addTechStack()
}

class ProjectsSection {
  constructor(projects)
  init()
  renderCards()
}
```

**Data Structure**:
```javascript
{
  title: "Advanced RAG & Agentic Workflow Engine",
  description: "Brief description",
  technologies: ["Python", "LangChain", "PostgreSQL", "Docker"],
  link: "/projects/rag-workflow.html",
  image: "/assets/images/rag-project.png"
}
```

**Behavior**:
- Grid layout with project cards
- Hover effects revealing more information
- Click navigates to dedicated project page
- Technology icons displayed

### Skills Component

**Purpose**: Displays technical skills organized by category with creative animations.

**Interface**:
```javascript
class SkillBadge {
  constructor(skill, category)
  render()
  addAnimation()
}

class SkillsSection {
  constructor(skillsData)
  init()
  renderCategories()
  renderSkills(category)
}
```

**Data Structure**:
```javascript
{
  "Languages & Core": ["Java", "Python", "JavaScript"],
  "Architecture & Design": ["Microservices", "System Design", "HLD/LLD"],
  "Frameworks": ["Spring Boot", "Angular", "LangChain"],
  "Databases": ["PostgreSQL", "MySQL", "MongoDB", "Redis"],
  "Infrastructure": ["AWS", "Docker", "Kubernetes"],
  "Tools & DevOps": ["Jenkins", "Git", "Kafka"],
  "Methodologies": ["Agile", "TDD", "CI/CD"]
}
```

**Behavior**:
- Categorized skill display
- Technology-specific animations (Kafka pipes, Redis sparkles, etc.)
- Hover effects enhance animations
- Responsive grid layout

### Technology Animations Component

**Purpose**: Provides animated visualizations for specific technologies.

**Interface**:
```javascript
class TechAnimations {
  static createKafkaPipe()
  static createRedisCache()
  static createDockerContainer()
  static createKubernetesPods()
  static createWebSocketPulse()
  static createDatabaseRows()
  static createMicroservicesNetwork()
  static createStreamingBuffer()
  static createAngularComponents()
  static createCIPipeline()
}
```

**Animation Specifications**:

1. **Kafka Pipeline**:
   - SVG pipe with flowing data packets
   - CSS animation: translateX with infinite loop
   - Duration: 3-4 seconds per cycle

2. **Redis Cache**:
   - Lightning bolt or sparkle effect
   - CSS animation: opacity and scale pulse
   - Duration: 1-2 seconds

3. **Docker Containers**:
   - Stacking boxes animation
   - CSS animation: translateY and opacity
   - Duration: 2-3 seconds

4. **Kubernetes Pods**:
   - Small boxes organizing into grid
   - CSS animation: position and scale
   - Duration: 3-4 seconds

5. **WebSockets**:
   - Bidirectional pulse/wave
   - CSS animation: opacity and transform
   - Duration: 2 seconds

6. **Databases**:
   - Rows sliding into table
   - CSS animation: translateX and opacity
   - Duration: 2-3 seconds

7. **Microservices**:
   - Connected nodes with pulse
   - CSS animation: stroke-dashoffset for connections
   - Duration: 3 seconds

8. **Video Streaming**:
   - Buffer segments filling
   - CSS animation: width and opacity
   - Duration: 2-3 seconds

9. **Angular Components**:
   - Tree branching animation
   - CSS animation: scale and opacity
   - Duration: 2-3 seconds

10. **CI/CD Pipeline**:
    - Sequential stage lighting
    - CSS animation: background-color transition
    - Duration: 4-5 seconds

### Theme Toggle Component

**Purpose**: Switches between light and dark modes.

**Interface**:
```javascript
class ThemeToggle {
  constructor()
  init()
  toggleTheme()
  applyTheme(theme)
  savePreference(theme)
  loadPreference()
}
```

**Behavior**:
- Toggle button in navigation
- Persists preference to localStorage
- Smooth transition between themes
- Default: dark mode

### Resume Component

**Purpose**: Displays resume content and provides PDF download.

**Interface**:
```javascript
class Resume {
  constructor(data)
  init()
  render()
  downloadPDF()
}
```

**Behavior**:
- Webpage display of resume content
- Download button triggers PDF download
- Responsive layout
- Placeholder for profile photo

### Scroll Animations Component

**Purpose**: Triggers animations when elements enter viewport.

**Interface**:
```javascript
class ScrollAnimations {
  constructor()
  init()
  observeElements()
  animateOnScroll(element)
}
```

**Behavior**:
- Uses Intersection Observer API
- Fade-in animation for sections
- Triggers once per element
- Configurable threshold and delay

## Data Models

### Experience Data Model

```javascript
interface Experience {
  id: string
  company: string
  role: string
  duration: string
  location: string
  achievements: string[]
  technologies: string[]
  description?: string
}
```

### Project Data Model

```javascript
interface Project {
  id: string
  title: string
  shortDescription: string
  fullDescription: string
  technologies: string[]
  keyFeatures: string[]
  challenges: string[]
  architecture?: string  // Mermaid diagram or description
  screenshots: string[]
  demoLink?: string
  githubLink?: string
  link: string  // Link to dedicated page
}
```

### Skill Data Model

```javascript
interface Skill {
  name: string
  category: string
  icon: string  // Path to icon or icon identifier
  animationType?: string  // Type of animation to apply
  proficiency?: number  // Optional proficiency level
}
```

### Contact Data Model

```javascript
interface Contact {
  phone: string
  email: string
  social: {
    linkedin: string
    github: string
    leetcode: string
  }
}
```

### Achievement Data Model

```javascript
interface Achievement {
  title: string
  description: string
  icon?: string
  link?: string
}
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*


### Property 1: Experience Card Completeness

*For any* experience data object, when rendered as an experience card, the card should display company name, role, duration, location, achievements list, and technology icons for all technologies in the data.

**Validates: Requirements 3.2, 3.4, 3.6**

### Property 2: Project Link Navigation

*For any* project in the projects section, clicking its link should navigate to the corresponding dedicated project page URL.

**Validates: Requirements 4.2, 4.3**

### Property 3: Project Page Completeness

*For any* project page, it should contain all required sections: project overview, technologies used, key features, challenges solved, implementation details, and a back link to the main portfolio.

**Validates: Requirements 4.4, 4.5, 4.6**

### Property 4: Technology Icons Display

*For any* project or experience that includes technologies in its data, the rendered component should display an icon for each technology.

**Validates: Requirements 4.8, 5.2, 5.7**

### Property 5: Technology Animation Assignment

*For any* technology with animation characteristics (Kafka, Redis, WebSockets, Docker, Kubernetes, databases, microservices, streaming, Angular, CI/CD), when displayed, it should have its corresponding animation type applied.

**Validates: Requirements 3.7, 4.9, 13.15**

### Property 6: Scroll-Triggered Fade-In

*For any* content section with scroll animation enabled, when it enters the viewport, the fade-in animation should be triggered exactly once.

**Validates: Requirements 2.4, 12.1**

### Property 7: Interactive Hover Feedback

*For any* interactive element (experience cards, skill badges, buttons, links), hovering over it should apply a visual hover effect or style change.

**Validates: Requirements 3.5, 5.3, 12.2**

### Property 8: Theme Toggle and Persistence

*For any* theme state (light or dark), clicking the theme toggle should switch to the opposite theme and persist the new preference to localStorage.

**Validates: Requirements 9.3, 9.4**

### Property 9: Responsive Layout Adaptation

*For any* screen width (mobile 320-767px, tablet 768-1023px, desktop 1024px+), the layout should adapt appropriately without breaking functionality or accessibility.

**Validates: Requirements 10.1, 10.2, 10.3, 10.4, 10.5**

### Property 10: Smooth Scroll Navigation

*For any* navigation link clicked, the page should smoothly scroll to the corresponding section.

**Validates: Requirements 11.2**

### Property 11: Active Navigation Update

*For any* scroll position, the navigation should highlight the active section that is currently in the viewport.

**Validates: Requirements 11.3**

### Property 12: Typing Animation Execution

*For any* hero section load, the typing animation should execute, progressively revealing the title text character by character.

**Validates: Requirements 1.3**

### Property 13: Resume PDF Download

*For any* click on the resume download button, a PDF download should be initiated.

**Validates: Requirements 8.3**

### Property 14: Smooth State Transitions

*For any* state change (theme switch, navigation, animations), smooth CSS transitions should be applied.

**Validates: Requirements 12.3**

## Error Handling

### Invalid Data Handling

**Missing Required Fields**:
- If experience data is missing required fields (company, role, duration), render with placeholder text or skip the field
- If project data is missing required fields, display "Information not available"
- Log warnings to console for debugging

**Invalid URLs**:
- If social media links are invalid, disable the link but still show the icon
- If project page links are broken, show error message on navigation
- Validate URLs before rendering

**Missing Icons**:
- If a technology icon is not found, display a generic tech icon or the technology name as text
- Maintain layout integrity even without icons

### Animation Failures

**Performance Issues**:
- If animations cause performance degradation, provide option to disable animations
- Use `prefers-reduced-motion` media query to respect user preferences
- Gracefully degrade to static display if animations fail

**Browser Compatibility**:
- Provide fallbacks for browsers that don't support CSS animations
- Use feature detection for Intersection Observer API
- Polyfill or fallback for older browsers

### Theme Persistence Failures

**localStorage Unavailable**:
- If localStorage is blocked or unavailable, fall back to default dark theme
- Don't break functionality if persistence fails
- Show theme toggle even if persistence doesn't work

### Build and Deployment Errors

**Asset Optimization Failures**:
- If image optimization fails, use original images
- If CSS/JS minification fails, use unminified versions
- Log errors but don't block deployment

**Missing Assets**:
- If resume PDF is missing, disable download button
- If images are missing, show placeholder images
- Validate all asset paths during build

### Responsive Layout Issues

**Extreme Screen Sizes**:
- Handle very small screens (< 320px) with horizontal scroll if necessary
- Handle very large screens (> 2560px) with max-width container
- Test on various devices and orientations

## Testing Strategy

### Dual Testing Approach

The testing strategy employs both unit tests and property-based tests to ensure comprehensive coverage:

**Unit Tests**: Focus on specific examples, edge cases, and integration points
- Verify specific content is displayed (hero name, contact info, specific projects)
- Test edge cases (missing data, invalid URLs, localStorage unavailable)
- Test component integration and DOM structure
- Test specific technology animations are correctly assigned

**Property-Based Tests**: Verify universal properties across all inputs
- Test that all experience cards contain required fields
- Test that all projects have proper navigation
- Test that all interactive elements have hover effects
- Test responsive behavior across random screen widths
- Test theme toggling from any initial state

### Property-Based Testing Configuration

**Testing Library**: fast-check (JavaScript property-based testing library)

**Configuration**:
- Minimum 100 iterations per property test
- Each test references its design document property
- Tag format: `Feature: portfolio-website, Property {number}: {property_text}`

**Example Test Structure**:
```javascript
// Feature: portfolio-website, Property 1: Experience Card Completeness
test('experience cards contain all required fields', () => {
  fc.assert(
    fc.property(
      experienceDataGenerator(),
      (experienceData) => {
        const card = renderExperienceCard(experienceData);
        return (
          card.includes(experienceData.company) &&
          card.includes(experienceData.role) &&
          card.includes(experienceData.duration) &&
          card.includes(experienceData.location) &&
          experienceData.achievements.every(a => card.includes(a)) &&
          experienceData.technologies.every(t => card.includes(t))
        );
      }
    ),
    { numRuns: 100 }
  );
});
```

### Unit Testing Focus Areas

1. **Content Verification**:
   - Hero section displays correct name and title
   - All three companies are displayed
   - All four projects are listed
   - Contact information is correct
   - Specific technology animations (Kafka pipe, Redis sparkle, etc.)

2. **Edge Cases**:
   - Empty achievements array
   - Missing optional fields
   - Invalid URLs
   - localStorage blocked
   - Missing technology icons

3. **Integration**:
   - Navigation menu links to correct sections
   - Theme toggle updates all themed elements
   - Project links navigate to correct pages
   - Download button triggers correct file

4. **Build and Deployment**:
   - Vite build produces dist directory
   - Assets are optimized and minified
   - Meta tags and OG tags are present
   - Lazy loading attributes are applied

### Testing Tools

- **Unit Testing**: Vitest (fast Vite-native test runner)
- **Property Testing**: fast-check (property-based testing for JavaScript)
- **DOM Testing**: @testing-library/dom (DOM manipulation and queries)
- **E2E Testing**: Playwright (optional, for full user flow testing)

### Test Organization

```
tests/
├── unit/
│   ├── components/
│   │   ├── hero.test.js
│   │   ├── experience.test.js
│   │   ├── projects.test.js
│   │   ├── skills.test.js
│   │   └── theme-toggle.test.js
│   ├── animations/
│   │   ├── tech-animations.test.js
│   │   └── scroll-animations.test.js
│   └── utils/
│       ├── theme.test.js
│       └── smooth-scroll.test.js
├── property/
│   ├── experience-card.property.test.js
│   ├── project-navigation.property.test.js
│   ├── responsive-layout.property.test.js
│   ├── theme-toggle.property.test.js
│   └── hover-effects.property.test.js
└── integration/
    ├── navigation.test.js
    └── build.test.js
```

### Performance Testing

While not part of automated unit/property tests, performance should be validated:
- Lighthouse CI in deployment pipeline
- Target: Performance score > 90
- Monitor animation frame rates
- Test on various devices and network conditions

### Accessibility Testing

- Keyboard navigation works for all interactive elements
- Screen reader compatibility
- Color contrast meets WCAG AA standards
- Touch targets are appropriately sized (minimum 44x44px)
- Respect `prefers-reduced-motion` for animations
