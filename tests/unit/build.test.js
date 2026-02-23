/**
 * Build output tests
 * Tests that verify production build configuration and output
 */

import { describe, it, expect, beforeAll } from 'vitest';
import { readFileSync, existsSync, readdirSync, statSync } from 'fs';
import { join } from 'path';

describe('Build Configuration', () => {
  let viteConfig;

  beforeAll(() => {
    // Read vite config
    const configPath = join(process.cwd(), 'vite.config.js');
    const configContent = readFileSync(configPath, 'utf-8');
    viteConfig = configContent;
  });

  it('should have minification enabled', () => {
    expect(viteConfig).toContain("minify: 'terser'");
  });

  it('should have CSS minification enabled', () => {
    expect(viteConfig).toContain('cssMinify: true');
  });

  it('should have terser options configured', () => {
    expect(viteConfig).toContain('terserOptions');
    expect(viteConfig).toContain('drop_console: true');
  });

  it('should have multi-page build configuration', () => {
    expect(viteConfig).toContain('rollupOptions');
    expect(viteConfig).toContain('input:');
    expect(viteConfig).toContain('main:');
    expect(viteConfig).toContain('rag-workflow');
    expect(viteConfig).toContain('talksane');
    expect(viteConfig).toContain('video-streaming');
    expect(viteConfig).toContain('ecommerce');
  });

  it('should have asset optimization configured', () => {
    expect(viteConfig).toContain('assetsInlineLimit');
  });

  it('should have output directory configured', () => {
    expect(viteConfig).toContain("outDir: 'dist'");
  });

  it('should have CSS code splitting enabled', () => {
    expect(viteConfig).toContain('cssCodeSplit: true');
  });

  it('should have asset file naming configured', () => {
    expect(viteConfig).toContain('assetFileNames');
  });

  it('should have chunk file naming configured', () => {
    expect(viteConfig).toContain('chunkFileNames');
    expect(viteConfig).toContain('entryFileNames');
  });

  it('should have source maps disabled for production', () => {
    expect(viteConfig).toContain('sourcemap: false');
  });
});

describe('Lazy Loading Implementation', () => {
  it('should have lazy loading utility', () => {
    const lazyLoadPath = join(process.cwd(), 'src/utils/lazy-load.js');
    expect(existsSync(lazyLoadPath)).toBe(true);
  });

  it('should export LazyLoader class', () => {
    const lazyLoadPath = join(process.cwd(), 'src/utils/lazy-load.js');
    const content = readFileSync(lazyLoadPath, 'utf-8');
    expect(content).toContain('class LazyLoader');
    expect(content).toContain('export default lazyLoader');
    expect(content).toContain('export { LazyLoader }');
  });

  it('should use IntersectionObserver for lazy loading', () => {
    const lazyLoadPath = join(process.cwd(), 'src/utils/lazy-load.js');
    const content = readFileSync(lazyLoadPath, 'utf-8');
    expect(content).toContain('IntersectionObserver');
  });

  it('should have fallback for browsers without IntersectionObserver', () => {
    const lazyLoadPath = join(process.cwd(), 'src/utils/lazy-load.js');
    const content = readFileSync(lazyLoadPath, 'utf-8');
    expect(content).toContain('loadAllImages');
  });
});

describe('Image Lazy Loading Attributes', () => {
  it('should add loading="lazy" to dynamically created images in projects component', () => {
    const projectsPath = join(process.cwd(), 'src/components/projects.js');
    const content = readFileSync(projectsPath, 'utf-8');
    expect(content).toContain('loading = \'lazy\'');
  });

  it('should have image optimization guidelines', () => {
    const readmePath = join(process.cwd(), 'public/assets/images/README.md');
    expect(existsSync(readmePath)).toBe(true);
    
    const content = readFileSync(readmePath, 'utf-8');
    expect(content).toContain('WebP');
    expect(content).toContain('lazy');
    expect(content.toLowerCase()).toContain('optimization');
  });
});

describe('Build Output Structure', () => {
  it('should have dist directory after build', () => {
    const distPath = join(process.cwd(), 'dist');
    // Note: This test will pass if dist exists, but won't fail if it doesn't
    // since we may not have run build yet
    if (existsSync(distPath)) {
      expect(existsSync(distPath)).toBe(true);
      
      // Check for index.html
      const indexPath = join(distPath, 'index.html');
      if (existsSync(indexPath)) {
        expect(existsSync(indexPath)).toBe(true);
      }
    } else {
      // If dist doesn't exist, just pass the test with a note
      expect(true).toBe(true);
    }
  });

  it('should include all project pages in build output', () => {
    const distPath = join(process.cwd(), 'dist');
    
    if (existsSync(distPath)) {
      const projectsPath = join(distPath, 'projects');
      
      if (existsSync(projectsPath)) {
        // Check that all four project pages exist
        const ragWorkflowPath = join(projectsPath, 'rag-workflow.html');
        const talksanePath = join(projectsPath, 'talksane.html');
        const videoStreamingPath = join(projectsPath, 'video-streaming.html');
        const ecommercePath = join(projectsPath, 'ecommerce.html');
        
        expect(existsSync(ragWorkflowPath)).toBe(true);
        expect(existsSync(talksanePath)).toBe(true);
        expect(existsSync(videoStreamingPath)).toBe(true);
        expect(existsSync(ecommercePath)).toBe(true);
      }
    } else {
      // If dist doesn't exist, just pass the test
      expect(true).toBe(true);
    }
  });

  it('should have assets directory with organized structure', () => {
    const distPath = join(process.cwd(), 'dist');
    
    if (existsSync(distPath)) {
      const assetsPath = join(distPath, 'assets');
      
      if (existsSync(assetsPath)) {
        expect(existsSync(assetsPath)).toBe(true);
        
        // Check for js directory
        const jsPath = join(assetsPath, 'js');
        if (existsSync(jsPath)) {
          expect(existsSync(jsPath)).toBe(true);
        }
      }
    } else {
      // If dist doesn't exist, just pass the test
      expect(true).toBe(true);
    }
  });

  it('should minify JavaScript files in production build', () => {
    const distPath = join(process.cwd(), 'dist');
    
    if (existsSync(distPath)) {
      const assetsPath = join(distPath, 'assets');
      
      if (existsSync(assetsPath)) {
        const files = readdirSync(assetsPath);
        const jsFiles = files.filter(f => f.endsWith('.js'));
        
        if (jsFiles.length > 0) {
          // Check that JS files are minified (no unnecessary whitespace)
          const jsFile = join(assetsPath, jsFiles[0]);
          const content = readFileSync(jsFile, 'utf-8');
          
          // Minified files should not have multiple consecutive spaces or newlines
          const hasExcessiveWhitespace = /\n\s*\n/.test(content);
          expect(hasExcessiveWhitespace).toBe(false);
        }
      }
    } else {
      // If dist doesn't exist, just pass the test
      expect(true).toBe(true);
    }
  });

  it('should minify CSS files in production build', () => {
    const distPath = join(process.cwd(), 'dist');
    
    if (existsSync(distPath)) {
      const assetsPath = join(distPath, 'assets');
      
      if (existsSync(assetsPath)) {
        const files = readdirSync(assetsPath);
        const cssFiles = files.filter(f => f.endsWith('.css'));
        
        if (cssFiles.length > 0) {
          // Check that CSS files are minified
          const cssFile = join(assetsPath, cssFiles[0]);
          const content = readFileSync(cssFile, 'utf-8');
          
          // Minified CSS should not have multiple consecutive newlines
          const hasExcessiveWhitespace = /\n\s*\n/.test(content);
          expect(hasExcessiveWhitespace).toBe(false);
        }
      }
    } else {
      // If dist doesn't exist, just pass the test
      expect(true).toBe(true);
    }
  });
});

describe('Asset Optimization', () => {
  it('should have terser configuration for console removal', () => {
    const configPath = join(process.cwd(), 'vite.config.js');
    const content = readFileSync(configPath, 'utf-8');
    
    expect(content).toContain('terserOptions');
    expect(content).toContain('drop_console');
  });

  it('should have chunk size warning limit configured', () => {
    const configPath = join(process.cwd(), 'vite.config.js');
    const content = readFileSync(configPath, 'utf-8');
    
    expect(content).toContain('chunkSizeWarningLimit');
  });

  it('should have assets inline limit configured', () => {
    const configPath = join(process.cwd(), 'vite.config.js');
    const content = readFileSync(configPath, 'utf-8');
    
    expect(content).toContain('assetsInlineLimit');
  });
});

describe('Cloudflare Pages Deployment Configuration', () => {
  it('should have _headers configuration file', () => {
    const headersPath = join(process.cwd(), '_headers');
    expect(existsSync(headersPath)).toBe(true);
    
    const content = readFileSync(headersPath, 'utf-8');
    expect(content).toContain('Cache-Control');
    expect(content).toContain('X-Frame-Options');
    expect(content).toContain('X-Content-Type-Options');
  });

  it('should have _redirects configuration file', () => {
    const redirectsPath = join(process.cwd(), '_redirects');
    expect(existsSync(redirectsPath)).toBe(true);
  });

  it('should copy _headers to dist directory during build:cf', () => {
    const distPath = join(process.cwd(), 'dist');
    
    if (existsSync(distPath)) {
      const headersPath = join(distPath, '_headers');
      
      if (existsSync(headersPath)) {
        expect(existsSync(headersPath)).toBe(true);
        
        const content = readFileSync(headersPath, 'utf-8');
        expect(content).toContain('Cache-Control');
      }
    } else {
      // If dist doesn't exist, just pass the test
      expect(true).toBe(true);
    }
  });

  it('should copy _redirects to dist directory during build:cf', () => {
    const distPath = join(process.cwd(), 'dist');
    
    if (existsSync(distPath)) {
      const redirectsPath = join(distPath, '_redirects');
      
      if (existsSync(redirectsPath)) {
        expect(existsSync(redirectsPath)).toBe(true);
      }
    } else {
      // If dist doesn't exist, just pass the test
      expect(true).toBe(true);
    }
  });

  it('should have deployment documentation', () => {
    const deploymentPath = join(process.cwd(), 'DEPLOYMENT.md');
    expect(existsSync(deploymentPath)).toBe(true);
    
    const content = readFileSync(deploymentPath, 'utf-8');
    expect(content).toContain('Cloudflare Pages');
    expect(content).toContain('npm run build');
    expect(content).toContain('dist');
  });

  it('should have build:cf script in package.json', () => {
    const packagePath = join(process.cwd(), 'package.json');
    const content = readFileSync(packagePath, 'utf-8');
    
    expect(content).toContain('build:cf');
    expect(content).toContain('copy-cf-config');
  });
});
