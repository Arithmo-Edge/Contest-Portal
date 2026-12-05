import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';
import type {Connect, Plugin, ViteDevServer} from 'vite';
import {defineConfig} from 'vite';

const ROOT_DIR = path.dirname(fileURLToPath(import.meta.url));

function multiPageSubfolderPlugin(): Plugin {
  const subfolderRoutes = [
    'contest/general',
    'contest/expert',
    'contest/sunday-mega',
    'contest/ranked-duel',
    'contest/url-rival',
    'contest/shadow-bot',
    'contest/championships',
    'contest/academy-clashes',
    'contest/world-cup',
    'virtual-practice',
    'hacking',
    'problem-setting',
    'governance',
    'version-control',
  ];

  function attachMiddleware(middlewares: Connect.Server, rootDir: string): void {
    middlewares.use((req, res, next) => {
      const rawUrl = req.url || '/';
      const [pathname, query] = rawUrl.split('?');
      const cleanPath = pathname.replace(/^\/Contest-Portal/i, '') || '/';
      const trimmed = cleanPath.replace(/^\/+|\/+$/g, '');

      // Redirect non-trailing-slash subfolder routes cleanly to trailing-slash directory URLs
      // so relative root-path (`../` / `../../`) assets resolve properly in browser.
      if (subfolderRoutes.includes(trimmed) && !cleanPath.endsWith('/')) {
        const redirectTarget = cleanPath + '/' + (query ? '?' + query : '');
        res.statusCode = 302;
        res.setHeader('Location', redirectTarget);
        res.end();
        return;
      }

      // Directly serve the matching subfolder index.html when requested with trailing slash
      if (subfolderRoutes.includes(trimmed) && cleanPath.endsWith('/')) {
        const htmlFile = path.resolve(rootDir, trimmed, 'index.html');
        if (fs.existsSync(htmlFile)) {
          res.statusCode = 200;
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          res.end(fs.readFileSync(htmlFile, 'utf-8'));
          return;
        }
      }

      next();
    });
  }

  return {
    name: 'arithmo-mpa-subfolders',
    configureServer(server: ViteDevServer) {
      attachMiddleware(server.middlewares, ROOT_DIR);
    },
    configurePreviewServer(server) {
      attachMiddleware(server.middlewares, path.resolve(ROOT_DIR, 'dist'));
    },
    closeBundle(error?: Error): void {
      if (error) {
        return;
      }
      const distDir = path.resolve(ROOT_DIR, 'dist');
      if (!fs.existsSync(distDir)) {
        return;
      }

      const staticDirs = [
        'src/assets',
        'assets',
        'contest',
        'virtual-practice',
        'hacking',
        'problem-setting',
        'governance',
        'version-control',
      ];
      for (const dir of staticDirs) {
        const srcDir = path.resolve(ROOT_DIR, dir);
        const targetDir = path.resolve(distDir, dir);
        if (fs.existsSync(srcDir)) {
          fs.cpSync(srcDir, targetDir, {recursive: true, force: true});
        }
      }

      for (const file of ['robots.txt', 'sitemap.xml', 'googlef88d19b67a8f9099.html']) {
        const srcFile = path.resolve(ROOT_DIR, file);
        const targetFile = path.resolve(distDir, file);
        if (fs.existsSync(srcFile) && fs.statSync(srcFile).isFile()) {
          fs.copyFileSync(srcFile, targetFile);
        }
      }

      fs.writeFileSync(path.resolve(distDir, '.nojekyll'), '');
    },
  };
}

export default defineConfig(() => {
  return {
    base: './',
    appType: 'mpa' as const,
    plugins: [react(), tailwindcss(), multiPageSubfolderPlugin()],
    resolve: {
      alias: {
        '@': ROOT_DIR,
      },
    },
    server: {
      port: 3000,
      host: '0.0.0.0',
      allowedHosts: true as const,
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
