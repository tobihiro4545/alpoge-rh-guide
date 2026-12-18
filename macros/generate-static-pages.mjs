#!/usr/bin/env node
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'vite';

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(SCRIPT_DIR, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const DIST_INDEX_HTML = path.join(DIST_DIR, 'index.html');
const DIST_ASSETS_DIR = path.join(DIST_DIR, 'assets');
const NODE_MODULES_DIR = path.join(ROOT_DIR, 'node_modules');
const SSR_ENTRY_SOURCE = path.join(ROOT_DIR, 'src', 'entry-ssg.tsx');
const VITE_CONFIG_FILE = path.join(ROOT_DIR, 'vite.config.mts');
const TMP_DIR_PREFIX = '.rh-ssg-tmp-';
const SAFE_PAGE_ID_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const RESERVED_PAGE_IDS = new Set(['assets']);
const VALID_RENDER_MODES = new Set(['static', 'shell']);

function escapeHtmlText(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlAttr(value) {
  return escapeHtmlText(value)
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function escapeXml(value) {
  return escapeHtmlAttr(value);
}

function removeOwnTmpDir(dir) {
  if (!dir) return;
  const resolved = path.resolve(dir);
  const expectedParent = path.resolve(NODE_MODULES_DIR);
  if (
    path.dirname(resolved) !== expectedParent ||
    !path.basename(resolved).startsWith(TMP_DIR_PREFIX) ||
    resolved === expectedParent
  ) {
    throw new Error(`Refusing to remove unexpected directory: ${resolved}`);
  }
  fs.rmSync(resolved, { recursive: true, force: true });
}

function getTagAttrValue(tag, attrName) {
  const re = new RegExp(
    `\\s${attrName}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s"'=<>\`]+))`,
    'i'
  );
  const match = tag.match(re);
  if (!match) return undefined;
  return (match[1] ?? match[2] ?? match[3] ?? '').trim().toLowerCase();
}

function stripManagedHeadTags(headContent) {
  let cleaned = headContent.replace(/[ \t]*<title\b[^>]*>[\s\S]*?<\/title>[ \t]*\r?\n?/gi, '');

  cleaned = cleaned.replace(/[ \t]*<meta\b(?:[^>"']|"[^"]*"|'[^']*')*>[ \t]*\r?\n?/gi, (tag) => {
    const name = getTagAttrValue(tag, 'name');
    const property = getTagAttrValue(tag, 'property');
    if (
      name === 'description' ||
      name === 'book-search-index' ||
      property === 'og:title' ||
      property === 'og:description' ||
      property === 'og:url'
    ) {
      return '';
    }
    return tag;
  });

  cleaned = cleaned.replace(/[ \t]*<link\b(?:[^>"']|"[^"]*"|'[^']*')*>[ \t]*\r?\n?/gi, (tag) => {
    const rel = getTagAttrValue(tag, 'rel');
    if (rel === 'canonical') {
      return '';
    }
    return tag;
  });

  return cleaned;
}

function buildPageHtml(templateHtml, page, searchIndexUrl) {
  const headRe = /(<head\b[^>]*>)([\s\S]*?)(<\/head>)/i;
  const headMatch = templateHtml.match(headRe);
  if (!headMatch) {
    throw new Error('Could not locate <head>...</head> in dist/index.html');
  }

  const headOpen = headMatch[1];
  const headInner = stripManagedHeadTags(headMatch[2]);
  const headClose = headMatch[3];

  const metaBlock = [
    `    <title>${escapeHtmlText(page.title)}</title>`,
    `    <meta name="description" content="${escapeHtmlAttr(page.description)}" />`,
    `    <link rel="canonical" href="${escapeHtmlAttr(page.canonical)}" />`,
    `    <meta property="og:title" content="${escapeHtmlAttr(page.title)}" />`,
    `    <meta property="og:description" content="${escapeHtmlAttr(page.description)}" />`,
    `    <meta property="og:url" content="${escapeHtmlAttr(page.canonical)}" />`,
    `    <meta name="book-search-index" content="${escapeHtmlAttr(searchIndexUrl)}" />`
  ].join('\n');

  const viewportRe = /(<meta\b(?:[^>"']|"[^"]*"|'[^']*')*\bname\s*=\s*(?:"viewport"|'viewport')(?:[^>"']|"[^"]*"|'[^']*')*>)/i;
  let nextHeadInner;
  if (viewportRe.test(headInner)) {
    nextHeadInner = headInner.replace(viewportRe, (matched) => `${matched}\n${metaBlock}`);
  } else {
    nextHeadInner = `\n${metaBlock}${headInner}`;
  }

  const htmlWithHead = templateHtml.replace(headRe, () => `${headOpen}${nextHeadInner}${headClose}`);

  const rootRe = /<div\b[^>]*\bid=(?:"root"|'root')[^>]*>\s*<\/div>/;
  if (!rootRe.test(htmlWithHead)) {
    throw new Error('Could not locate empty <div id="root"></div> in dist/index.html');
  }

  return htmlWithHead.replace(rootRe, () => `<div id="root">${page.html}</div>`);
}

function buildSitemapXml(pages) {
  const urls = pages
    .map((page) => `  <url>\n    <loc>${escapeXml(page.canonical)}</loc>\n  </url>`)
    .join('\n');
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urls,
    '</urlset>',
    ''
  ].join('\n');
}

function resolveSafePageOutputPath(page) {
  if (typeof page.id !== 'string' || !SAFE_PAGE_ID_RE.test(page.id) || RESERVED_PAGE_IDS.has(page.id)) {
    throw new Error(`Invalid or unsafe page id: ${JSON.stringify(page.id)}`);
  }

  const resolvedDist = path.resolve(DIST_DIR);
  const outPath = page.isHome
    ? path.join(resolvedDist, 'index.html')
    : path.join(resolvedDist, page.id, 'index.html');
  const resolvedOut = path.resolve(outPath);

  if (
    resolvedOut !== path.join(resolvedDist, 'index.html') &&
    !resolvedOut.startsWith(resolvedDist + path.sep)
  ) {
    throw new Error(`Output path escapes dist directory for page "${page.id}": ${resolvedOut}`);
  }

  return resolvedOut;
}

async function main() {
  // React production ビルドを強制し、renderToStaticMarkup 時の useLayoutEffect 警告を防ぐ
  process.env.NODE_ENV = 'production';

  if (!fs.existsSync(DIST_INDEX_HTML)) {
    throw new Error('dist/index.html が見つかりません。先に vite build を実行してください。');
  }
  if (!fs.existsSync(NODE_MODULES_DIR)) {
    throw new Error('node_modules ディレクトリが見つかりません。');
  }

  const templateHtml = fs.readFileSync(DIST_INDEX_HTML, 'utf8');
  if (!/<div\b[^>]*\bid=(?:"root"|'root')[^>]*>\s*<\/div>/.test(templateHtml)) {
    throw new Error('dist/index.html に空の <div id="root"></div> が見つかりません。');
  }

  let ssrTmpDir = null;
  let buildResult;

  try {
    ssrTmpDir = fs.mkdtempSync(path.join(NODE_MODULES_DIR, TMP_DIR_PREFIX));

    await build({
      root: ROOT_DIR,
      configFile: VITE_CONFIG_FILE,
      mode: 'production',
      logLevel: 'warn',
      build: {
        ssr: SSR_ENTRY_SOURCE,
        outDir: ssrTmpDir,
        emptyOutDir: true,
        minify: false,
        sourcemap: false,
        copyPublicDir: false,
        ssrEmitAssets: false,
        rollupOptions: {
          output: {
            format: 'es',
            entryFileNames: 'entry-ssg.mjs',
            chunkFileNames: 'chunks/[name]-[hash].mjs'
          }
        }
      }
    });

    const ssrEntryPath = path.join(ssrTmpDir, 'entry-ssg.mjs');
    if (!fs.existsSync(ssrEntryPath)) {
      throw new Error(`SSR entry output was not generated: ${ssrEntryPath}`);
    }

    const ssrModule = await import(pathToFileURL(ssrEntryPath).href);
    if (typeof ssrModule.renderStaticBook !== 'function') {
      throw new Error('SSR entry module does not export renderStaticBook()');
    }

    buildResult = await ssrModule.renderStaticBook();
  } finally {
    removeOwnTmpDir(ssrTmpDir);
  }

  if (!buildResult || typeof buildResult !== 'object') {
    throw new Error('renderStaticBook() returned an invalid result');
  }

  const { sitePublicUrl, pages, searchRows } = buildResult;

  if (typeof sitePublicUrl !== 'string' || sitePublicUrl.trim().length === 0) {
    throw new Error('Invalid sitePublicUrl returned from renderStaticBook()');
  }

  const parsedSiteUrl = new URL(sitePublicUrl);
  parsedSiteUrl.search = '';
  parsedSiteUrl.hash = '';
  if (!parsedSiteUrl.pathname.endsWith('/')) {
    parsedSiteUrl.pathname += '/';
  }
  const normalizedSiteUrl = parsedSiteUrl.toString();
  const prodBasePath = parsedSiteUrl.pathname;

  if (!Array.isArray(pages) || pages.length === 0) {
    throw new Error('renderStaticBook() returned no public pages');
  }
  if (!Array.isArray(searchRows)) {
    throw new Error('renderStaticBook() returned invalid searchRows');
  }

  const searchJson = JSON.stringify(searchRows);
  const searchHash = crypto.createHash('sha256').update(searchJson, 'utf8').digest('hex').slice(0, 12);
  const searchFileName = `book-search-${searchHash}.json`;
  const searchIndexUrl = `${prodBasePath}assets/${searchFileName}`;
  const searchOutPath = path.join(DIST_ASSETS_DIR, searchFileName);

  const seenIds = new Set();
  const seenCanonicals = new Set();
  let homeCount = 0;
  let staticPageCount = 0;
  let shellPageCount = 0;
  const pageOutputs = [];
  const sitemapPages = [];

  for (const page of pages) {
    const outPath = resolveSafePageOutputPath(page);
    if (seenIds.has(page.id)) {
      throw new Error(`Duplicate public page id: "${page.id}"`);
    }
    seenIds.add(page.id);

    if (page.isHome) {
      homeCount += 1;
    }

    if (!VALID_RENDER_MODES.has(page.renderMode)) {
      throw new Error(
        `Invalid renderMode for public page "${page.id}": ${JSON.stringify(page.renderMode)}`
      );
    }
    if (typeof page.title !== 'string' || page.title.trim().length === 0) {
      throw new Error(`Missing title for public page "${page.id}"`);
    }
    if (typeof page.description !== 'string' || page.description.trim().length === 0) {
      throw new Error(`Missing description for public page "${page.id}"`);
    }
    if (typeof page.canonical !== 'string' || page.canonical.trim().length === 0) {
      throw new Error(`Missing canonical URL for public page "${page.id}"`);
    }
    const normalizedCanonical = new URL(page.canonical).toString();
    if (!normalizedCanonical.startsWith(normalizedSiteUrl)) {
      throw new Error(
        `Canonical URL for "${page.id}" does not start with ${normalizedSiteUrl}: ${page.canonical}`
      );
    }
    if (seenCanonicals.has(normalizedCanonical)) {
      throw new Error(`Duplicate canonical URL: ${normalizedCanonical}`);
    }
    seenCanonicals.add(normalizedCanonical);

    if (page.renderMode === 'static') {
      if (typeof page.html !== 'string' || page.html.trim().length === 0) {
        throw new Error(`Rendered HTML is empty for static page "${page.id}"`);
      }
      staticPageCount += 1;
      sitemapPages.push({
        ...page,
        canonical: normalizedCanonical
      });
    } else {
      if (page.html !== '') {
        throw new Error(`Client shell page "${page.id}" must have empty html`);
      }
      shellPageCount += 1;
    }

    const fullHtml = buildPageHtml(
      templateHtml,
      {
        ...page,
        canonical: normalizedCanonical
      },
      searchIndexUrl
    );

    pageOutputs.push({ outPath, content: fullHtml });
  }

  if (homeCount !== 1) {
    throw new Error(`Expected exactly 1 home page, found ${homeCount}`);
  }
  if (staticPageCount === 0) {
    throw new Error('renderStaticBook() returned no static body pages');
  }

  const sitemapXml = buildSitemapXml(sitemapPages);
  const sitemapOutPath = path.join(DIST_DIR, 'sitemap.xml');

  // すべての生成・検証が完了してから dist へ書き出す
  fs.mkdirSync(DIST_ASSETS_DIR, { recursive: true });
  fs.writeFileSync(searchOutPath, searchJson, 'utf8');

  for (const { outPath, content } of pageOutputs) {
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, content, 'utf8');
  }

  fs.writeFileSync(sitemapOutPath, sitemapXml, 'utf8');

  console.log(
    `[generate-static-pages] Generated ${staticPageCount} static HTML pages, ${shellPageCount} client shell pages, sitemap.xml (${sitemapPages.length} URLs), and assets/${searchFileName} (${searchRows.length} search rows).`
  );
}

main().catch((err) => {
  console.error('[generate-static-pages] Build failed:', err);
  process.exitCode = 1;
});
