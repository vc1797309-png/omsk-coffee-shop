import { createRequire } from 'node:module';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const appRoot = process.cwd();
const require = createRequire(path.join(appRoot, 'package.json'));

process.env.NODE_ENV = 'production';
delete process.env.REPL_ID;

const { createServer } = await import(pathToFileURL(require.resolve('vite')).href);
const React = require('react');
const { renderToString } = require('react-dom/server');

const vite = await createServer({
  configFile: path.join(appRoot, 'vite.config.ts'),
  mode: 'production',
  server: { middlewareMode: true, hmr: false },
  optimizeDeps: { noDiscovery: true, include: [] },
  appType: 'custom',
});

try {
  const [{ default: App }, { ErrorBoundary }] = await Promise.all([
    vite.ssrLoadModule('/src/App.tsx'),
    vite.ssrLoadModule('/src/components/error-boundary.tsx'),
  ]);
  const markup = renderToString(
    React.createElement(ErrorBoundary, null, React.createElement(App)),
  );
  const outputPath = path.join(appRoot, 'dist/public/index.html');
  const html = await readFile(outputPath, 'utf8');
  const rootPattern = /<div id="root">\s*<\/div>/;

  if (!rootPattern.test(html)) {
    throw new Error(`Could not find the empty React root in ${outputPath}`);
  }

  await writeFile(
    outputPath,
    html.replace(rootPattern, `<div id="root">${markup}</div>`),
    'utf8',
  );
  console.log(`Pre-rendered ${markup.length} characters into ${outputPath}`);
} finally {
  await vite.close();
}
