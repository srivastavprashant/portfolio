# Portfolio Website - Prashant Anand

A modern, responsive portfolio website showcasing professional experience, technical projects, and skills with creative animations and technology visualizations.

## Tech Stack

- **Build Tool**: Vite
- **Styling**: Tailwind CSS v4
- **JavaScript**: Vanilla ES6+
- **Testing**: Vitest + fast-check (property-based testing)
- **Deployment**: Cloudflare Pages

## Project Structure

```
portfolio-website/
├── index.html              # Main portfolio page
├── projects/               # Dedicated project pages
│   ├── rag-workflow.html
│   ├── talksane.html
│   ├── video-streaming.html
│   └── ecommerce.html
├── src/
│   ├── main.js            # Main JavaScript entry point
│   ├── styles/
│   │   ├── main.css       # Tailwind imports
│   │   └── animations.css # Custom animations
│   ├── components/        # Component modules
│   ├── animations/        # Animation utilities
│   └── utils/             # Utility functions
├── public/
│   └── assets/
│       ├── images/        # Images and screenshots
│       ├── icons/         # Technology icons
│       └── resume.pdf     # Downloadable resume
└── tests/                 # Test files
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm

### Installation

```bash
# Install dependencies
npm install
```

### Development

```bash
# Start development server
npm run dev

# Run tests
npm run test

# Run tests in watch mode
npm run test

# Run tests once
npm run test:run
```

### Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

## Features

- ✨ Modern, responsive design
- 🎨 Dark/Light theme toggle
- 🚀 Smooth animations and transitions
- 💫 Creative technology visualizations
- 📱 Mobile-first responsive layout
- ⚡ Optimized for performance
- 🧪 Comprehensive test coverage (unit + property-based tests)

## Testing

The project uses a dual testing approach:

- **Unit Tests**: Verify specific examples and edge cases
- **Property-Based Tests**: Verify universal properties across all inputs using fast-check

Run tests with:
```bash
npm run test:run
```

## Deployment

The site is configured for deployment on Cloudflare Pages:

1. Build command: `npm run build`
2. Output directory: `dist`

## License

Private portfolio project
