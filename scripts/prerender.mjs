import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const publicDir = path.join(rootDir, 'public');
const ssrOutDir = path.join(rootDir, '.ssr-temp');

function escapeHtmlAttr(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeMetaText(str) {
  return escapeHtmlAttr(str);
}

function applySeoToHtml(template, seo, appHtml, heroPreloadHref) {
  let html = template;

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeMetaText(seo.title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
    `<meta name="description" content="${escapeHtmlAttr(seo.description)}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${escapeHtmlAttr(seo.canonicalUrl)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${escapeHtmlAttr(seo.title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${escapeHtmlAttr(seo.description)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:type" content="${escapeHtmlAttr(seo.ogType)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${escapeHtmlAttr(seo.canonicalUrl)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:image" content="${escapeHtmlAttr(seo.ogImage)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:image:alt" content="${escapeHtmlAttr(seo.ogImageAlt)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${escapeHtmlAttr(seo.title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:description" content="${escapeHtmlAttr(seo.description)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:image" content="${escapeHtmlAttr(seo.ogImage)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:image:alt"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:image:alt" content="${escapeHtmlAttr(seo.ogImageAlt)}" />`
  );

  const preloadTag = heroPreloadHref
    ? `<link rel="preload" as="image" href="${escapeHtmlAttr(heroPreloadHref)}" fetchpriority="high" />`
    : '';
  html = html.replace('<!--SEO_PRELOAD-->', preloadTag);

  const jsonLdStr = JSON.stringify(seo.jsonLd).replace(/<\//g, '<\\/');
  html = html.replace(
    /<script id="seo-json-ld" type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script id="seo-json-ld" type="application/ld+json">${jsonLdStr}</script>`
  );

  // Strip React 19 inline <link rel="preload" as="image".../> from body fragment since <head> holds canonical preload
  const cleanAppHtml = appHtml.replace(/<link\s+rel="preload"\s+as="image"[^>]*\/?>/g, '');
  html = html.replace('<div id="root"><!--APP_HTML--></div>', `<div id="root">${cleanAppHtml}</div>`);
  return html;
}

function writeFileEnsureDir(targetPath, contents) {
  fs.mkdirSync(path.dirname(targetPath), { recursive: true });
  fs.writeFileSync(targetPath, contents, 'utf8');
}

async function main() {
  const distIndexPath = path.join(distDir, 'index.html');
  if (!fs.existsSync(distIndexPath)) {
    throw new Error('dist/index.html not found. Run vite build before prerender.mjs.');
  }

  const template = fs.readFileSync(distIndexPath, 'utf8');

  const assetsDir = path.join(distDir, 'assets');
  const assetFiles = fs.existsSync(assetsDir) ? fs.readdirSync(assetsDir) : [];
  const heroCutoutFile = assetFiles.find(
    (f) => f.startsWith('mahesh-hero-cutout') && f.endsWith('.webp')
  );
  const heroPreloadHref = heroCutoutFile ? `/assets/${heroCutoutFile}` : '';

  fs.rmSync(ssrOutDir, { recursive: true, force: true });

  await build({
    root: rootDir,
    logLevel: 'silent',
    build: {
      ssr: 'src/entry-server.tsx',
      outDir: '.ssr-temp',
      emptyOutDir: true,
      rollupOptions: {
        output: {
          format: 'esm',
        },
      },
    },
  });

  try {
    const entryUrl = pathToFileURL(path.join(ssrOutDir, 'entry-server.js')).href;
    const { renderRouteHtml, getRouteSeo, SITE_URL, PROJECTS } = await import(entryUrl);

    const routes = [
      { route: { kind: 'home' }, outFile: distIndexPath, preload: heroPreloadHref },
      {
        route: { kind: 'archive' },
        outFile: path.join(distDir, 'works', 'index.html'),
        preload: '',
      },
      ...PROJECTS.map((p) => ({
        route: { kind: 'project', id: p.id },
        outFile: path.join(distDir, 'work', p.id, 'index.html'),
        preload: p.images?.[0] ? p.images[0].replace(/\.png$/i, '.webp') : '',
      })),
    ];

    for (const item of routes) {
      const appHtml = renderRouteHtml(item.route);
      const seo = getRouteSeo(item.route);
      const finalHtml = applySeoToHtml(template, seo, appHtml, item.preload);
      writeFileEnsureDir(item.outFile, finalHtml);
      console.log(`Prerendered ${path.relative(distDir, item.outFile)} -> ${seo.canonicalUrl}`);
    }

    const today = new Date().toISOString().slice(0, 10);
    const sitemapEntries = [
      { loc: `${SITE_URL}/`, priority: '1.0', changefreq: 'weekly' },
      { loc: `${SITE_URL}/works/`, priority: '0.9', changefreq: 'weekly' },
      { loc: `${SITE_URL}/resume.html`, priority: '0.8', changefreq: 'monthly' },
      ...PROJECTS.map((p) => ({
        loc: `${SITE_URL}/work/${p.id}/`,
        priority: '0.8',
        changefreq: 'monthly',
      })),
    ];

    const sitemapXml =
      `<?xml version="1.0" encoding="UTF-8"?>\n` +
      `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
      sitemapEntries
        .map(
          (u) =>
            `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`
        )
        .join('\n') +
      `\n</urlset>\n`;

    writeFileEnsureDir(path.join(distDir, 'sitemap.xml'), sitemapXml);
    writeFileEnsureDir(path.join(publicDir, 'sitemap.xml'), sitemapXml);
    console.log(`Generated sitemap.xml with ${sitemapEntries.length} canonical URLs`);
  } finally {
    fs.rmSync(ssrOutDir, { recursive: true, force: true });
  }
}

main().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
