import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { createServer } from 'vite';

const root = process.cwd();
const server = await createServer({
  configFile: resolve(root, 'vite.config.ts'),
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error',
});

try {
  const { render } = await server.ssrLoadModule('/src/entry-server.tsx');
  const rendered = render();
  const template = await readFile(resolve(root, 'dist/index.html'), 'utf8');
  if (!template.includes('<div id="root"></div>')) {
    throw new Error('The expected app root was not found in dist/index.html.');
  }
  const output = template.replace('<div id="root"></div>', `<div id="root">${rendered}</div>`);
  await writeFile(resolve(root, 'dist/index.html'), output);
  console.log('Prerendered portfolio sections into dist/index.html.');
} finally {
  await server.close();
}
