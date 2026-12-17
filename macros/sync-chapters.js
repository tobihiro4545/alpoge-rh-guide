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
const VALID_STATUSES = new Set(['writing', 'ai-reviewed', 'verified']);
const PUBLIC_STATUSES = new Set(['ai-reviewed', 'verified']);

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
      label = entry.label || '序章';
      chapterPath = `chapters/ch00-${entry.stem}.md`;
      exPath = entry.exFile ? `exercises/${entry.exFile}` : null;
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
    if (typeof entry.status !== 'string' || !VALID_STATUSES.has(entry.status)) {
      throw new Error(
        `Invalid or missing status ${JSON.stringify(entry.status)} for chapter "${entry.id}" (expected "writing", "ai-reviewed", or "verified")`
      );
    }
    const status = entry.status;
    if (PUBLIC_STATUSES.has(status) && !fs.existsSync(path.join(ROOT, chapterPath))) {
      throw new Error(
        `Chapter "${entry.id}" is marked "${status}", but file does not exist: ${chapterPath}`
      );
    }
    const resolved = {
      ...entry,
      status,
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

const { list: chapterList, map: chapterMap } = loadChapters();
const prefaceChapterPaths = new Set(
  chapterList.filter(entry => entry.kind === 'preface').map(entry => entry.chapterPath)
);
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
    .replace(/\{exFile\}/g, entry.exPath ? path.posix.basename(entry.exPath) : '');
}

const VAR_CLOSE_RE = /<!--\/(chtext|chnum|ch|ref|ex)-->/y;
const VAR_OPEN_PREFIX_RE = /<!--(chtext|chnum|ch|ref|ex):/y;
const VAR_OPEN_PATTERNS = {
  ch: /<!--ch:([^>\s]+)-->/y,
  chtext: /<!--chtext:([^>\s]+)-->/y,
  chnum: /<!--chnum:([a-z0-9-]+)-->/y,
  ref: /<!--ref:([^|>]+?)(?:\|([^>]*?))?-->/y,
  ex: /<!--ex:([^|>]+?)(?:\|([^>]*?))?-->/y
};

function validateVariableComments(content, relFile) {
  const norm = relFile.replace(/\\/g, '/');
  const errors = [];
  let openTag = null;
  let pos = 0;
  let line = 1;
  let lineScanPos = 0;

  function lineAt(index) {
    while (lineScanPos < index) {
      if (content.charCodeAt(lineScanPos) === 10) {
        line += 1;
      }
      lineScanPos += 1;
    }
    return line;
  }

  while (pos < content.length) {
    const idx = content.indexOf('<!--', pos);
    if (idx === -1) break;

    VAR_CLOSE_RE.lastIndex = idx;
    const closeMatch = VAR_CLOSE_RE.exec(content);
    if (closeMatch) {
      const kind = closeMatch[1];
      const tagLine = lineAt(idx);
      const raw = closeMatch[0];
      if (!openTag) {
        errors.push(`${norm}:${tagLine}: unmatched closing tag ${raw}`);
      } else if (openTag.kind !== kind) {
        errors.push(
          `${norm}:${tagLine}: mismatched closing tag ${raw} (expected <!--/${openTag.kind}--> for ${openTag.raw} opened at line ${openTag.line})`
        );
        openTag = null;
      } else {
        openTag = null;
      }
      pos = idx + raw.length;
      continue;
    }

    VAR_OPEN_PREFIX_RE.lastIndex = idx;
    const openPrefix = VAR_OPEN_PREFIX_RE.exec(content);
    if (openPrefix) {
      const kind = openPrefix[1];
      const tagLine = lineAt(idx);
      const nextCommentIdx = content.indexOf('<!--', idx + 4);
      const closeCommentIdx = content.indexOf('-->', idx + 4);

      if (closeCommentIdx === -1 || (nextCommentIdx !== -1 && nextCommentIdx < closeCommentIdx)) {
        const snippetEnd = Math.min(
          content.length,
          nextCommentIdx !== -1 ? nextCommentIdx : content.length,
          idx + 60
        );
        const snippet = content.slice(idx, snippetEnd).replace(/\r?\n[\s\S]*$/, '');
        errors.push(
          `${norm}:${tagLine}: unclosed variable opening comment "${snippet}" (missing "-->")`
        );
        pos = idx + 4;
        continue;
      }

      const re = VAR_OPEN_PATTERNS[kind];
      re.lastIndex = idx;
      const openMatch = re.exec(content);
      if (openMatch && openMatch.index === idx && idx + openMatch[0].length === closeCommentIdx + 3) {
        const raw = openMatch[0];
        if (openTag) {
          errors.push(
            `${norm}:${openTag.line}: unclosed ${openTag.raw} before ${raw} at line ${tagLine}`
          );
        }
        openTag = { kind, line: tagLine, raw };
        pos = idx + raw.length;
        continue;
      }

      pos = closeCommentIdx + 3;
      continue;
    }

    pos = idx + 4;
  }

  if (openTag) {
    errors.push(
      `${norm}:${openTag.line}: unclosed ${openTag.raw} (missing <!--/${openTag.kind}--> before end of file)`
    );
  }

  return errors;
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
    if (!entry.exPath) {
      throw new Error(`[${ctx}] Chapter "${slug}" has no exercise file`);
    }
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

function splitOutsideMathByPipe(raw, maxSplits) {
  const parts = [];
  let cur = '';
  let i = 0;
  while (i < raw.length) {
    if (parts.length >= maxSplits) {
      cur += raw.slice(i);
      break;
    }
    const ch = raw[i];
    if (ch === '\\' && i + 1 < raw.length) {
      cur += ch + raw[i + 1];
      i += 2;
      continue;
    }
    if (ch === '$' && raw[i + 1] !== '$') {
      let j = i + 1;
      let found = -1;
      while (j < raw.length) {
        if (raw[j] === '\\') { j += 2; continue; }
        if (raw[j] === '$') { found = j; break; }
        j += 1;
      }
      if (found !== -1) {
        cur += raw.slice(i, found + 1);
        i = found + 1;
        continue;
      }
    }
    if (ch === '`') {
      const endCode = raw.indexOf('`', i + 1);
      if (endCode !== -1) {
        cur += raw.slice(i, endCode + 1);
        i = endCode + 1;
        continue;
      }
    }
    if (ch === '|') {
      parts.push(cur.trim());
      cur = '';
      i += 1;
      continue;
    }
    cur += ch;
    i += 1;
  }
  parts.push(cur.trim());
  return parts;
}

function normalizeForQuoteMatch(text) {
  return text
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/^\s*>\s?/gm, '')
    .replace(/\*\*/g, '')
    .replace(/\r?\n/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function stripMathAndCodeForParenCheck(line) {
  let out = '';
  let i = 0;
  while (i < line.length) {
    const ch = line[i];
    if (ch === '\\' && i + 1 < line.length) {
      i += 2;
      continue;
    }
    if (ch === '$') {
      let j = i + 1;
      while (j < line.length) {
        if (line[j] === '\\') { j += 2; continue; }
        if (line[j] === '$') { break; }
        j += 1;
      }
      if (j < line.length) {
        out += ' MATH ';
        i = j + 1;
        continue;
      }
    }
    if (ch === '`') {
      const end = line.indexOf('`', i + 1);
      if (end !== -1) {
        out += ' CODE ';
        i = end + 1;
        continue;
      }
    }
    out += ch;
    i += 1;
  }
  return out.replace(/<!--[\s\S]*?-->/g, '');
}

function checkMarginAndPrereq(content, relFile) {
  const norm = relFile.replace(/\\/g, '/');
  if (!norm.startsWith('chapters/') || norm.endsWith('README.md')) return [];

  const errors = [];
  const lines = content.replace(/\r\n/g, '\n').split('\n');
  const bodyLines = [];
  const marginBlocks = [];
  const prereqBlocks = [];

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const cleanLine = line.replace(/^\s*>\s?/, '').trim();
    const openMatch = cleanLine.match(/^:::\s*(margin|prereq)\b\s*(.*)$/);
    if (openMatch) {
      const kind = openMatch[1];
      const rest = openMatch[2].trim();
      const startLine = i + 1;
      const inner = [];
      let depth = 1;
      i += 1;
      while (i < lines.length) {
        const curClean = lines[i].replace(/^\s*>\s?/, '').trim();
        if (/^:::\s*(tip|info|details|figure|margin|prereq)\b/.test(curClean)) {
          depth += 1;
        } else if (curClean === ':::') {
          depth -= 1;
          if (depth === 0) {
            i += 1;
            break;
          }
        }
        inner.push(curClean);
        i += 1;
      }
      if (depth !== 0) {
        errors.push(`${norm}:${startLine}: unclosed ::: ${kind} block`);
      }
      if (kind === 'margin') {
        marginBlocks.push({ line: startLine, rest, inner });
      } else {
        prereqBlocks.push({ line: startLine, rest, inner });
      }
      continue;
    }
    bodyLines.push(line);
    i += 1;
  }

  // 1. 序章に prereq がないことを確認 & prereq 各項目の記載元リンク検証
  if (prefaceChapterPaths.has(norm) && prereqBlocks.length > 0) {
    errors.push(`${norm}:${prereqBlocks[0].line}: preface must not contain ::: prereq`);
  }
  for (const pb of prereqBlocks) {
    const itemHeaders = pb.inner.filter(l => /^###\s+/.test(l));
    if (itemHeaders.length === 0) {
      errors.push(`${norm}:${pb.line}: ::: prereq block has no ### items`);
    }
    for (const h of itemHeaders) {
      const parts = splitOutsideMathByPipe(h.replace(/^###\s+/, ''), 1);
      if (parts.length < 2 || !/\[[^\]]+\]\([^)]+\)/.test(parts[1])) {
        errors.push(`${norm}:${pb.line}: prereq item missing source link: "${h}"`);
      }
    }
  }

  // 2. 本文 <!--mn:ID--> と ::: margin の1対1対応・出現順・引用見出し一致の検証
  const bodyText = bodyLines.join('\n');
  const refIds = [];
  const refSeen = new Set();
  const mnRe = /<!--mn:([^>]+)-->/g;
  let m;
  while ((m = mnRe.exec(bodyText)) !== null) {
    const id = m[1].trim();
    if (refSeen.has(id)) {
      errors.push(`${norm}: duplicate <!--mn:${id}--> anchor in body`);
    }
    refSeen.add(id);
    refIds.push(id);
  }

  const blockIds = [];
  const blockSeen = new Set();
  const normalizedBody = normalizeForQuoteMatch(bodyText);

  for (const mb of marginBlocks) {
    const parts = splitOutsideMathByPipe(mb.rest, 2);
    if (parts.length < 3 || !parts[0] || !parts[1] || !parts[2]) {
      errors.push(`${norm}:${mb.line}: ::: margin header must be "id | category | quote"`);
      continue;
    }
    const [id, , quote] = parts;
    if (blockSeen.has(id)) {
      errors.push(`${norm}:${mb.line}: duplicate ::: margin "${id}"`);
    }
    blockSeen.add(id);
    blockIds.push(id);

    const normQuote = normalizeForQuoteMatch(quote);
    if (normQuote && !normalizedBody.includes(normQuote)) {
      errors.push(`${norm}:${mb.line}: margin quote not found verbatim in body: "${quote}"`);
    }
  }

  for (const id of refIds) {
    if (!blockSeen.has(id)) {
      errors.push(`${norm}: missing ::: margin block for <!--mn:${id}-->`);
    }
  }
  for (const id of blockIds) {
    if (!refSeen.has(id)) {
      errors.push(`${norm}: missing <!--mn:${id}--> anchor in body for ::: margin`);
    }
  }
  if (refIds.length === blockIds.length && refIds.some((id, idx) => id !== blockIds[idx])) {
    errors.push(`${norm}: order of ::: margin blocks does not match order of <!--mn:...--> anchors`);
  }

  // 3. 二重丸カッコの検証
  lines.forEach((line, idx) => {
    const cleaned = stripMathAndCodeForParenCheck(line);
    if (/（[^（）]*（/.test(cleaned)) {
      errors.push(`${norm}:${idx + 1}: nested full-width parentheses found`);
    }
  });

  return errors;
}

function checkEditorialCitationLabels(content, relFile) {
  const norm = relFile.replace(/\\/g, '/');
  const isTarget =
    norm === 'outline.md' ||
    ((norm.startsWith('chapters/') || norm.startsWith('exercises/')) && !norm.endsWith('/README.md'));
  if (!isTarget) return [];

  const errors = [];
  const re = /【[ \t　]*引用(?:[ \t　]*[+＋][ \t　]*証明)?[ \t　]*】/;
  content.split(/\r?\n/).forEach((line, idx) => {
    const m = line.match(re);
    if (m) {
      errors.push(`${norm}:${idx + 1}: editorial citation label "${m[0]}" is not allowed`);
    }
  });
  return errors;
}

function main() {
  const files = collectTargetFiles();
  const loadedFiles = [];
  const tagErrors = [];

  for (const rel of files) {
    const abs = path.join(ROOT, rel);
    const original = fs.readFileSync(abs, 'utf8');
    tagErrors.push(...validateVariableComments(original, rel));
    loadedFiles.push({ rel, abs, original });
  }

  if (tagErrors.length > 0) {
    console.error('Variable comment tag errors found:');
    tagErrors.forEach(e => console.error('  ' + e));
    process.exit(1);
  }

  const outOfSync = [];
  const pendingWrites = [];
  const bareWarnings = [];
  const marginErrors = [];
  const editorialErrors = [];

  for (const { rel, abs, original } of loadedFiles) {
    const synced = processContent(original, rel);

    if (synced !== original) {
      if (CHECK_ONLY) {
        outOfSync.push(rel);
      } else {
        pendingWrites.push({ abs, synced });
      }
    }
    bareWarnings.push(...checkBareChapterRefs(synced, rel));
    marginErrors.push(...checkMarginAndPrereq(synced, rel));
    editorialErrors.push(...checkEditorialCitationLabels(synced, rel));
  }

  if (bareWarnings.length > 0) {
    console.error('Untagged chapter references found:');
    bareWarnings.forEach(w => console.error('  ' + w));
    process.exit(1);
  }

  if (marginErrors.length > 0) {
    console.error('Margin note / prerequisite / parentheses validation errors:');
    marginErrors.forEach(e => console.error('  ' + e));
    process.exit(1);
  }

  if (editorialErrors.length > 0) {
    console.error('Editorial citation labels found:');
    editorialErrors.forEach(e => console.error('  ' + e));
    process.exit(1);
  }

  if (CHECK_ONLY && outOfSync.length > 0) {
    console.error('Files out of sync with macros/chapters.json:');
    outOfSync.forEach(f => console.error('  ' + f));
    process.exit(1);
  }

  let updatedCount = 0;
  if (!CHECK_ONLY) {
    for (const { abs, synced } of pendingWrites) {
      fs.writeFileSync(abs, synced, 'utf8');
      updatedCount += 1;
    }
  }

  if (CHECK_ONLY) {
    console.log(`OK: ${files.length} files verified; all chapter variables, links, and anchors are valid.`);
  } else {
    console.log(`Synced ${files.length} files (${updatedCount} updated); all links and anchors verified.`);
  }
}

main();
