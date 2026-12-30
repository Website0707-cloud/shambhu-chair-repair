import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';
import {LOCATION_PAGES} from './src/data/locations';
import {
  generate404PageHtml,
  generateCorporateAmcHtmlFromTemplate,
  generateLocationPageHtml,
} from './src/utils/seoPages';

const LOCATION_BY_SLUG = new Map(LOCATION_PAGES.map((loc) => [loc.slug, loc]));

function isStaticOrInternalPath(pathname: string): boolean {
  if (
    pathname === '/' ||
    pathname === '/index.html' ||
    pathname.startsWith('/@') ||
    pathname.startsWith('/src/') ||
    pathname.startsWith('/node_modules/') ||
    pathname.startsWith('/assets/') ||
    pathname.startsWith('/api/')
  ) {
    return true;
  }
  const lastSegment = pathname.split('/').pop() || '';
  return lastSegment.includes('.');
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Emit 15 standalone static SEO location pages and a real 404.html page,
      // and serve accurate 200 / 301 / 404 responses during local development.
      {
        name: 'generate-seo-static-pages',
        configureServer(server) {
          server.middlewares.use((req, res, next) => {
            if (!req.url || (req.method !== 'GET' && req.method !== 'HEAD')) {
              return next();
            }
            const urlObj = new URL(req.url, 'http://localhost');
            const pathname = urlObj.pathname;

            if (pathname === '/404.html') {
              const html = generate404PageHtml();
              res.statusCode = 404;
              res.setHeader('Content-Type', 'text/html; charset=utf-8');
              res.setHeader('X-Robots-Tag', 'noindex, follow');
              res.end(req.method === 'HEAD' ? undefined : html);
              return;
            }

            if (pathname === '/corporate-amc' || pathname === '/corporate-amc/') {
              const indexPath = path.resolve(__dirname, 'index.html');
              const rawHtml = fs.readFileSync(indexPath, 'utf-8');
              const seoHtml = generateCorporateAmcHtmlFromTemplate(rawHtml);
              server
                .transformIndexHtml(req.url, seoHtml)
                .then((html) => {
                  res.statusCode = 200;
                  res.setHeader('Content-Type', 'text/html; charset=utf-8');
                  res.end(req.method === 'HEAD' ? undefined : html);
                })
                .catch(next);
              return;
            }

            if (isStaticOrInternalPath(pathname)) {
              return next();
            }

            const bareSlug = pathname.replace(/^\/+|\/+$/g, '');
            const loc = LOCATION_BY_SLUG.get(bareSlug);
            if (loc) {
              if (!pathname.endsWith('/')) {
                res.statusCode = 301;
                res.setHeader('Location', `/${loc.slug}/`);
                res.end();
                return;
              }
              const html = generateLocationPageHtml(loc);
              res.statusCode = 200;
              res.setHeader('Content-Type', 'text/html; charset=utf-8');
              res.end(req.method === 'HEAD' ? undefined : html);
              return;
            }

            const accept = req.headers.accept || '';
            if (accept.includes('text/html') || accept.includes('*/*')) {
              const html = generate404PageHtml();
              res.statusCode = 404;
              res.setHeader('Content-Type', 'text/html; charset=utf-8');
              res.setHeader('X-Robots-Tag', 'noindex, follow');
              res.end(req.method === 'HEAD' ? undefined : html);
              return;
            }

            next();
          });
        },
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          if (!fs.existsSync(distDir)) {
            return;
          }
          for (const loc of LOCATION_PAGES) {
            const outDir = path.join(distDir, loc.slug);
            fs.mkdirSync(outDir, {recursive: true});
            fs.writeFileSync(
              path.join(outDir, 'index.html'),
              generateLocationPageHtml(loc),
              'utf-8',
            );
          }
          const builtIndexPath = path.join(distDir, 'index.html');
          if (fs.existsSync(builtIndexPath)) {
            const builtIndexHtml = fs.readFileSync(builtIndexPath, 'utf-8');
            const amcDir = path.join(distDir, 'corporate-amc');
            fs.mkdirSync(amcDir, {recursive: true});
            fs.writeFileSync(
              path.join(amcDir, 'index.html'),
              generateCorporateAmcHtmlFromTemplate(builtIndexHtml),
              'utf-8',
            );
          }
          fs.writeFileSync(
            path.join(distDir, '404.html'),
            generate404PageHtml(),
            'utf-8',
          );
        },
      },
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
