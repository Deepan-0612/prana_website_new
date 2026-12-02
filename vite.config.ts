import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import {compile as compileTailwind} from '@tailwindcss/node';
import {Scanner} from '@tailwindcss/oxide';
import esbuild from 'esbuild';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';
import {defineConfig} from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function buildStaticRootBundle(): Promise<void> {
  const cssInputPath = path.resolve(__dirname, 'src/index.css');
  const cssOutputPath = path.resolve(__dirname, 'styles.css');
  const jsEntryPath = path.resolve(__dirname, 'src/main.tsx');
  const jsOutputPath = path.resolve(__dirname, 'app.js');

  const cssInput = fs.readFileSync(cssInputPath, 'utf8');
  const scanner = new Scanner({
    sources: [
      {base: path.resolve(__dirname, 'src'), pattern: '**/*.{ts,tsx}', negated: false},
      {base: __dirname, pattern: 'index.html', negated: false},
    ],
  });
  const candidates = scanner.scan();
  const compiler = await compileTailwind(cssInput, {
    base: path.resolve(__dirname, 'src'),
    onDependency: () => {},
  });
  const compiledCss = compiler.build(candidates);
  fs.writeFileSync(cssOutputPath, compiledCss, 'utf8');

  await esbuild.build({
    entryPoints: [jsEntryPath],
    bundle: true,
    minify: true,
    format: 'iife',
    target: ['es2020'],
    jsx: 'automatic',
    outfile: jsOutputPath,
    define: {
      'process.env.NODE_ENV': '"production"',
      'import.meta': '{"env":{}}',
    },
    loader: {
      '.css': 'empty',
    },
  });

  const indexHtml = path.resolve(__dirname, 'index.html');
  const rootNotFound = path.resolve(__dirname, '404.html');
  if (fs.existsSync(indexHtml)) {
    fs.copyFileSync(indexHtml, rootNotFound);
  }
}

export default defineConfig(() => {
  return {
    base: './',
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'prana-static-bundle',
        apply: 'build',
        async buildStart(): Promise<void> {
          await buildStaticRootBundle();
        },
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          if (!fs.existsSync(distDir)) {
            return;
          }

          for (const fileName of [
            'styles.css',
            'app.js',
            '.nojekyll',
            'shop.html',
            'customize.html',
            'about.html',
            'reviews.html',
            'contact.html',
          ]) {
            const srcFile = path.resolve(__dirname, fileName);
            if (fs.existsSync(srcFile)) {
              fs.copyFileSync(srcFile, path.resolve(distDir, fileName));
            }
          }

          const rootAssets = path.resolve(__dirname, 'assets');
          const distAssets = path.resolve(distDir, 'assets');
          if (fs.existsSync(rootAssets)) {
            fs.cpSync(rootAssets, distAssets, {recursive: true, force: true});
          }

          const distIndex = path.resolve(distDir, 'index.html');
          const distNotFound = path.resolve(distDir, '404.html');
          if (fs.existsSync(distIndex)) {
            fs.copyFileSync(distIndex, distNotFound);
          }
        },
      },
    ],
    resolve: {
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
