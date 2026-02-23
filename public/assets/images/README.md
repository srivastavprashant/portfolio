# Image Optimization Guidelines

This directory contains optimized images for the portfolio website.

## Optimization Requirements

### Image Formats
- Use **WebP** format for modern browsers (better compression)
- Provide **JPEG/PNG** fallbacks for older browsers
- Use **SVG** for icons and logos when possible

### Compression
- Compress all images before adding them to this directory
- Target quality: 80-85% for JPEG/WebP
- Use tools like:
  - [Squoosh](https://squoosh.app/) - Web-based image optimizer
  - [ImageOptim](https://imageoptim.com/) - Mac app
  - [TinyPNG](https://tinypng.com/) - Online PNG/JPEG compressor

### Responsive Images
- Provide multiple sizes for responsive images:
  - Small: 320px-640px width
  - Medium: 768px-1024px width
  - Large: 1280px+ width
- Use `srcset` attribute for responsive images

### Naming Convention
- Use descriptive, lowercase names with hyphens
- Include size suffix when providing multiple sizes
- Examples:
  - `project-screenshot-small.webp`
  - `project-screenshot-medium.webp`
  - `project-screenshot-large.webp`

### Lazy Loading
- All images use `loading="lazy"` attribute by default
- Critical above-the-fold images should use `loading="eager"`

## Example Usage

```html
<!-- Responsive image with WebP and fallback -->
<picture>
  <source 
    srcset="
      /assets/images/project-small.webp 640w,
      /assets/images/project-medium.webp 1024w,
      /assets/images/project-large.webp 1280w
    "
    type="image/webp"
  >
  <img 
    src="/assets/images/project-medium.jpg"
    srcset="
      /assets/images/project-small.jpg 640w,
      /assets/images/project-medium.jpg 1024w,
      /assets/images/project-large.jpg 1280w
    "
    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
    alt="Project screenshot"
    loading="lazy"
  >
</picture>
```

## Build Process

The Vite build process automatically:
- Minifies CSS and JavaScript
- Inlines small assets (< 4KB) as base64
- Optimizes chunk sizes for better caching
- Removes console.log statements in production
