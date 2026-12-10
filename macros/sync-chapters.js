#!/usr/bin/env node
/**
 * Sync and validate symbolic chapter/theorem variables and Markdown hyperlinks.
 *
 * Usage:
 *   node macros/sync-chapters.js          # update tags in place and validate
 *   node macros/sync-chapters.js --check  # verify tags, targets, and anchors without writing
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const CHECK_ONLY = process.argv.includes('--check');

function loadChapters() {
  const raw = JSON.parse(fs.readFileSync(path.join(__dirname, 'chapters.json'), 'utf8'));
  const totalChapters = raw.filter(e => e.kind === 'chapter').length;
  let chapterIdx = 0;
  const map = new Map();
  const list = raw.map(entry => {
    let num, pad, label, chapterPath, exPath;
    if (entry.kind === 'preface') {
      num = '0';
      pad = '00';
      label = entry.label || '序文';
      chapterPath = `chapters/ch00-${entry.stem}.md`;
      exPath = 'exercises/ex00.md';
    } else if (entry.kind === 'chapter') {
      chapterIdx += 1;
      num = String(chapterIdx);
      pad = num.padStart(2, '0');
      label = `第${num}章`;
      chapterPath = `chapters/ch${pad}-${entry.stem}.md`;
      exPath = `exercises/ex${pad}.md`;
    } else if (entry.kind === 'epilogue') {
      const idx = totalChapters + 1;
      num = String(idx);
      pad = num.padStart(2, '0');
      label = entry.label || '終章';
      chapterPath = `chapters/ch${pad}-${entry.stem}.md`;
      exPath = `exercises/ex${pad}.md`;
    } else if (entry.kind === 'appendix') {
      num = entry.code;
      pad = entry.code;
      label = entry.label;
      chapterPath = `chapters/${entry.file}`;
      exPath = `exercises/${entry.exFile}`;
    } else {
      throw new Error(`Unknown chapter kind: ${entry.kind}`);
    }
    const resolved = {
      ...entry,
      num,
      pad,
      label,
      chapterPath,
      exPath,
      outlineAnchor: `ch-${entry.id}`
    };
    map.set(entry.id, resolved);
    return resolved;
  });
  return { list, map };
}

const { map: chapterMap } = loadChapters();
const anchorCache = new Map();

function getAnchors(relPath) {
  if (anchorCache.has(relPath)) return anchorCache.get(relPath);
  const abs = path.join(ROOT, relPath);
  const ids = new Set();
  if (fs.existsSync(abs)) {
    const content = fs.readFileSync(abs, 'utf8');
    const re = /<a\s+[^>]*id=["']([^"']+)["']/gi;
    let m;
    while ((m = re.exec(content)) !== null) {
      ids.add(m[1]);
    }
  }
  anchorCache.set(relPath, ids);
  return ids;
}

function getEntry(slug, ctx) {
  const entry = chapterMap.get(slug);
  if (!entry) {
    throw new Error(`[${ctx}] Unknown chapter slug: "${slug}"`);
  }
  return entry;
}

function resolveLink(fromFile, targetPath, anchor, fallbackOutlineAnchor, ctx) {
  const targetExists = fs.existsSync(path.join(ROOT, targetPath));
  const actualTarget = targetExists ? targetPath : 'outline.md';
  const actualAnchor = targetExists ? (anchor || '') : fallbackOutlineAnchor;

  if (!fs.existsSync(path.join(ROOT, actualTarget))) {
    throw new Error(`[${ctx}] Target file does not exist: ${actualTarget}`);
  }
  if (actualAnchor) {
    const anchors = getAnchors(actualTarget);
    if (!anchors.has(actualAnchor)) {
      throw new Error(`[${ctx}] Anchor "#${actualAnchor}" not found in ${actualTarget}`);
    }
  }

  const normFrom = fromFile.replace(/\\/g, '/');
  const normTarget = actualTarget.replace(/\\/g, '/');
  if (normFrom === normTarget) {
    return actualAnchor ? `#${actualAnchor}` : `./${path.posix.basename(normTarget)}`;
  }
  let rel = path.posix.relative(path.posix.dirname(normFrom), normTarget);
  if (!rel.startsWith('.')) rel = `./${rel}`;
  return actualAnchor ? `${rel}#${actualAnchor}` : rel;
}

function formatChItem(item, fromFile, withLinks, ctx) {
  const rangeMatch = item.match(/^([a-z0-9-]+)\.\.([a-z0-9-]+)$/);
  if (rangeMatch) {
    const a = getEntry(rangeMatch[1], ctx);
    const b = getEntry(rangeMatch[2], ctx);
    if (withLinks) {
      const urlA = resolveLink(fromFile, a.chapterPath, '', a.outlineAnchor, ctx);
      if (a.id === b.id) return `[${a.label}](${urlA})`;
      const urlB = resolveLink(fromFile, b.chapterPath, '', b.outlineAnchor, ctx);
      return `[${a.label}](${urlA})〜[${b.label}](${urlB})`;
    }
    if (a.id === b.id) return a.label;
    if (a.kind === 'chapter' && b.kind === 'chapter') {
      return `第${a.num}〜${b.num}章`;
    }
    return `${a.label}〜${b.label}`;
  }

  const [slug, anchor = ''] = item.split('#');
  const entry = getEntry(slug, ctx);
  if (!withLinks) return entry.label;
  const url = resolveLink(fromFile, entry.chapterPath, anchor, entry.outlineAnchor, ctx);
  return `[${entry.label}](${url})`;
}

function applyTemplate(template, entry) {
  return template
    .replace(/\{n\}/g, entry.num)
    .replace(/\{label\}/g, entry.label)
    .replace(/\{file\}/g, path.posix.basename(entry.chapterPath))
    .replace(/\{exFile\}/g, path.posix.basename(entry.exPath));
}

function processContent(content, fromFile) {
  const ctx = fromFile;
  let out = content;

  // <!--ch:SPEC-->...<!--/ch-->
  out = out.replace(/<!--ch:([^>\s]+)-->([\s\S]*?)<!--\/ch-->/g, (_, spec) => {
    const parts = spec.split(',').map(s => formatChItem(s.trim(), fromFile, true, ctx));
    return `<!--ch:${spec}-->${parts.join('・')}<!--/ch-->`;
  });

  // <!--chtext:SPEC-->...<!--/chtext-->
  out = out.replace(/<!--chtext:([^>\s]+)-->([\s\S]*?)<!--\/chtext-->/g, (_, spec) => {
    const parts = spec.split(',').map(s => formatChItem(s.trim(), fromFile, false, ctx));
    return `<!--chtext:${spec}-->${parts.join('・')}<!--/chtext-->`;
  });

  // <!--chnum:slug-->...<!--/chnum-->
  out = out.replace(/<!--chnum:([a-z0-9-]+)-->([\s\S]*?)<!--\/chnum-->/g, (_, slug) => {
    const entry = getEntry(slug, ctx);
    return `<!--chnum:${slug}-->${entry.num}<!--/chnum-->`;
  });

  // <!--ref:slug(#anchor)?(|TEMPLATE)?-->...<!--/ref-->
  out = out.replace(/<!--ref:([^|>]+?)(?:\|([^>]*?))?-->([\s\S]*?)<!--\/ref-->/g, (_, target, tmpl) => {
    const [slug, anchor = ''] = target.trim().split('#');
    const entry = getEntry(slug, ctx);
    const label = tmpl ? applyTemplate(tmpl, entry) : entry.label;
    const url = resolveLink(fromFile, entry.chapterPath, anchor, entry.outlineAnchor, ctx);
    return `<!--ref:${target}${tmpl !== undefined ? '|' + tmpl : ''}-->[${label}](${url})<!--/ref-->`;
  });

  // <!--ex:slug(#anchor)?(|TEMPLATE)?-->...<!--/ex-->
  out = out.replace(/<!--ex:([^|>]+?)(?:\|([^>]*?))?-->([\s\S]*?)<!--\/ex-->/g, (_, target, tmpl) => {
    const [slug, anchor = ''] = target.trim().split('#');
    const entry = getEntry(slug, ctx);
    const label = tmpl ? applyTemplate(tmpl, entry) : path.posix.basename(entry.exPath);
    const url = resolveLink(fromFile, entry.exPath, anchor, entry.outlineAnchor, ctx);
    return `<!--ex:${target}${tmpl !== undefined ? '|' + tmpl : ''}-->[${label}](${url})<!--/ex-->`;
  });

  return out;
}

function checkBareChapterRefs(content, relFile) {
  const norm = relFile.replace(/\\/g, '/');
  if (!norm.startsWith('chapters/') && !norm.startsWith('exercises/')) return [];
  if (norm.endsWith('README.md')) return [];

  const stripped = content
    .replace(/<!--ch:[\s\S]*?<!--\/ch-->/g, '')
    .replace(/<!--chtext:[\s\S]*?<!--\/chtext-->/g, '')
    .replace(/<!--chnum:[\s\S]*?<!--\/chnum-->/g, '')
    .replace(/<!--ref:[\s\S]*?<!--\/ref-->/g, '')
    .replace(/<!--ex:[\s\S]*?<!--\/ex-->/g, '');

  const warnings = [];
  const lines = stripped.split(/\r?\n/);
  lines.forEach((line, idx) => {
    const m = line.match(/第[0-9]+[〜・0-9]*章/);
    if (m) {
      warnings.push(`${norm}:${idx + 1}: untagged chapter reference "${m[0]}"`);
    }
  });
  return warnings;
}

function collectTargetFiles() {
  const targets = ['NOTATION.md', 'outline.md'];
  for (const dir of ['chapters', 'exercises']) {
    const absDir = path.join(ROOT, dir);
    if (!fs.existsSync(absDir)) continue;
    for (const name of fs.readdirSync(absDir)) {
      if (name.endsWith('.md')) {
        targets.push(`${dir}/${name}`);
      }
    }
  }
  return targets;
}

function main() {
  const files = collectTargetFiles();
  const outOfSync = [];
  const bareWarnings = [];
  let updatedCount = 0;

  for (const rel of files) {
    const abs = path.join(ROOT, rel);
    const original = fs.readFileSync(abs, 'utf8');
    const synced = processContent(original, rel);

    if (synced !== original) {
      if (CHECK_ONLY) {
        outOfSync.push(rel);
      } else {
        fs.writeFileSync(abs, synced, 'utf8');
        updatedCount += 1;
      }
    }
    bareWarnings.push(...checkBareChapterRefs(synced, rel));
  }

  if (bareWarnings.length > 0) {
    console.error('Untagged chapter references found:');
    bareWarnings.forEach(w => console.error('  ' + w));
    process.exit(1);
  }

  if (CHECK_ONLY && outOfSync.length > 0) {
    console.error('Files out of sync with macros/chapters.json:');
    outOfSync.forEach(f => console.error('  ' + f));
    process.exit(1);
  }

  if (CHECK_ONLY) {
    console.log(`OK: ${files.length} files verified; all chapter variables, links, and anchors are valid.`);
  } else {
    console.log(`Synced ${files.length} files (${updatedCount} updated); all links and anchors verified.`);
  }
}

main();
