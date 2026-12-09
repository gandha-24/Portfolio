import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const MIME_MAP: Record<string, string> = {
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gltf': 'model/gltf+json',
  '.bin': 'application/octet-stream',
  '.splinecode': 'application/octet-stream',
  '.txt': 'text/plain',
};

function serveStaticProjectAssetsPlugin(): Plugin {
  const rootDir = import.meta.dirname;
  const outputDir = path.resolve(rootDir, 'output');
  const projectDir = path.resolve(rootDir, 'Project');
  const splineDir = path.resolve(rootDir, 'spline');

  const serveMiddleware = (
    req: { url?: string },
    res: { setHeader: (k: string, v: string) => void; end: (b: Buffer) => void },
    next: () => void
  ) => {
    if (!req.url) return next();
    const [rawPath, rawQuery = ''] = req.url.split('?');
    if (/(?:^|&)(import|url|raw|inline)(?:=|&|$)/.test(rawQuery)) {
      return next();
    }
    const cleanUrl = decodeURIComponent(rawPath);

    let baseDir: string | null = null;
    let relPath = '';

    if (cleanUrl.startsWith('/output/')) {
      baseDir = outputDir;
      relPath = cleanUrl.slice('/output/'.length);
    } else if (cleanUrl.startsWith('/Project/')) {
      baseDir = projectDir;
      relPath = cleanUrl.slice('/Project/'.length);
    } else if (cleanUrl.startsWith('/spline/')) {
      baseDir = splineDir;
      relPath = cleanUrl.slice('/spline/'.length);
    }

    if (!baseDir) return next();

    const filePath = path.resolve(baseDir, relPath);
    if (!filePath.startsWith(baseDir) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      return next();
    }

    const ext = path.extname(filePath).toLowerCase();
    res.setHeader('Content-Type', MIME_MAP[ext] ?? 'application/octet-stream');
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    res.end(fs.readFileSync(filePath));
  };

  return {
    name: 'serve-static-project-assets',
    configureServer(server) {
      server.middlewares.use(serveMiddleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use(serveMiddleware);
    },
    writeBundle(options) {
      const outDir = options.dir ? path.resolve(options.dir) : path.resolve(rootDir, 'dist');
      if (fs.existsSync(outputDir)) {
        const destOutput = path.join(outDir, 'output');
        fs.mkdirSync(destOutput, { recursive: true });
        for (const entry of fs.readdirSync(outputDir)) {
          if (entry.toLowerCase().endsWith('.webp')) {
            fs.cpSync(path.join(outputDir, entry), path.join(destOutput, entry));
          }
        }
      }
      if (fs.existsSync(splineDir)) {
        fs.cpSync(splineDir, path.join(outDir, 'spline'), { recursive: true });
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), serveStaticProjectAssetsPlugin()],
  build: {
    rolldownOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react/') || id.includes('node_modules/react-dom/')) {
            return 'vendor-react';
          }
          if (id.includes('node_modules/gsap/')) {
            return 'vendor-gsap';
          }
          if (id.includes('node_modules/motion/') || id.includes('node_modules/framer-motion/')) {
            return 'vendor-motion';
          }
        },
      },
    },
  },
  server: {
    port: 5173,
    strictPort: false,
  },
});
