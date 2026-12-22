import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';

const output = 'dist';
await build({ build: { outDir: output } });
await mkdir('dist-ssr', { recursive: true });
const server = await mkdtemp('dist-ssr/render-');

try {
  await build({
    publicDir: false,
    build: {
      ssr: 'src/portfolio/prerender.tsx',
      outDir: server,
    },
  });

  const { publicPaths, renderPage, sitemap, robots } = await import(pathToFileURL(join(server, 'prerender.js')).href);
  const template = await readFile(join(output, 'index.html'), 'utf8');
  for (const path of publicPaths) {
    const { title, head, body } = await renderPage(path);
    const file = join(output, path.slice(1), 'index.html');
    const html = template
      .replace(/<title>[^<]*<\/title>/, () => `<title>${title}</title>`)
      .replace('</head>', () => `  ${head}\n  </head>`)
      .replace('<div id="work-index-root"></div>', () => `<div id="work-index-root">${body}</div>`);
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, html);
  }

  await Promise.all([
    writeFile(join(output, 'sitemap.xml'), sitemap),
    writeFile(join(output, 'robots.txt'), robots),
    writeFile(join(output, '404.html'), `<!doctype html>
<html lang="en">
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <title>Page not found · Hardik Monga</title>
  <main style="font-family: system-ui, sans-serif; max-width: 38rem; margin: 12vh auto; padding: 0 1.25rem">
    <h1>Page not found</h1>
    <p><a href="/">View Hardik Monga’s portfolio</a></p>
  </main>
</html>
`),
  ]);
  console.log(`Rendered ${publicPaths.length} public pages, a sitemap, and a 404 page.`);
} finally {
  await rm(server, { recursive: true, force: true });
}
