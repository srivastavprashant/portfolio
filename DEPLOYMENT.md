# Deployment Guide - Cloudflare Pages

This document provides instructions for deploying the portfolio website to Cloudflare Pages.

## Prerequisites

- A Cloudflare account
- Git repository connected to Cloudflare Pages
- Node.js 18+ installed locally for testing

## Build Configuration

The project is configured to build with Vite and deploy to Cloudflare Pages.

### Build Settings for Cloudflare Pages

When setting up your project in Cloudflare Pages, use these settings:

- **Framework preset**: None (or Vite if available)
- **Build command**: `npm run build`
- **Build output directory**: `dist`
- **Root directory**: `/` (leave empty)
- **Node version**: 18 or higher

### Environment Variables

No environment variables are required for this static site.

## Local Testing

Before deploying, test the production build locally:

```bash
# Install dependencies
npm install

# Build for production
npm run build

# Preview the production build
npm run preview
```

The preview server will start at `http://localhost:4173` by default.

## Deployment Process

### Automatic Deployment (Recommended)

1. Connect your Git repository to Cloudflare Pages
2. Configure the build settings as specified above
3. Push to your main branch
4. Cloudflare Pages will automatically build and deploy

### Manual Deployment

If you prefer to deploy manually:

1. Build the project locally:
   ```bash
   npm run build
   ```

2. Install Wrangler CLI (Cloudflare's CLI tool):
   ```bash
   npm install -g wrangler
   ```

3. Deploy using Wrangler:
   ```bash
   wrangler pages deploy dist
   ```

## Build Output Structure

The build process generates the following structure in the `dist` directory:

```
dist/
├── index.html                 # Main portfolio page
├── projects/
│   ├── rag-workflow.html      # Project detail pages
│   ├── talksane.html
│   ├── video-streaming.html
│   └── ecommerce.html
├── assets/
│   ├── js/                    # Minified JavaScript bundles
│   ├── images/                # Optimized images
│   ├── pdf/                   # Resume PDF
│   └── *.css                  # Minified CSS files
└── vite.svg                   # Favicon
```

## Configuration Files

- `_headers`: HTTP headers configuration for Cloudflare Pages
- `_redirects`: URL redirects and rewrites configuration
- `vite.config.js`: Build configuration

## Performance Optimizations

The build is optimized for production with:

- JavaScript minification with Terser
- CSS minification
- Asset optimization (images < 4KB are inlined)
- Code splitting for better caching
- Console statements removed in production
- Gzip compression (handled by Cloudflare)

## Custom Domain

To use a custom domain:

1. Go to your Cloudflare Pages project settings
2. Navigate to "Custom domains"
3. Add your domain
4. Update your DNS settings as instructed

## Troubleshooting

### Build Fails

- Ensure Node.js version is 18 or higher
- Clear `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Check build logs in Cloudflare Pages dashboard

### Assets Not Loading

- Verify the `base` path in `vite.config.js` matches your deployment URL
- Check browser console for 404 errors
- Ensure `_headers` file is in the root of the `dist` directory

### Pages Not Found

- Verify all HTML files are in the `dist` directory after build
- Check `_redirects` file for any conflicting rules

## Support

For Cloudflare Pages specific issues, refer to:
- [Cloudflare Pages Documentation](https://developers.cloudflare.com/pages/)
- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html)
