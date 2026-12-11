#!/usr/bin/env node
/**
 * ビルド済みの dist/ を一時ディレクトリに複製して gh-pages ブランチへプッシュするスクリプト
 */

const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT, 'dist');
const INDEX_HTML = path.join(DIST_DIR, 'index.html');
const NOJEKYLL_FILE = path.join(DIST_DIR, '.nojekyll');

function runGit(args, cwd) {
  return execFileSync('git', args, {
    cwd,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe']
  }).trim();
}

function getGitConfigOrDefault(key, fallback) {
  try {
    const val = runGit(['config', '--get', key], ROOT);
    return val || fallback;
  } catch {
    return fallback;
  }
}

function copyRecursive(src, dest) {
  const entries = fs.readdirSync(src, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      fs.mkdirSync(destPath, { recursive: true });
      copyRecursive(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function main() {
  if (!fs.existsSync(INDEX_HTML)) {
    throw new Error('dist/index.html が見つかりません。先に npm run build を実行してください。');
  }

  // GitHub Pages の Jekyll 処理を無効化する空ファイルを配置
  fs.writeFileSync(NOJEKYLL_FILE, '', 'utf8');

  const originUrl = runGit(['remote', 'get-url', 'origin'], ROOT);
  const userName = getGitConfigOrDefault('user.name', 'github-pages-bot');
  const userEmail = getGitConfigOrDefault('user.email', 'github-pages-bot@users.noreply.github.com');
  const extraHeader = getGitConfigOrDefault('http.https://github.com/.extraheader', '');

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'alpoge-gh-pages-'));
  try {
    copyRecursive(DIST_DIR, tmpDir);

    runGit(['init'], tmpDir);
    runGit(['checkout', '-b', 'gh-pages'], tmpDir);
    runGit(['config', 'user.name', userName], tmpDir);
    runGit(['config', 'user.email', userEmail], tmpDir);
    if (extraHeader) {
      runGit(['config', '--local', 'http.https://github.com/.extraheader', extraHeader], tmpDir);
    }
    runGit(['add', '-A'], tmpDir);
    runGit(['commit', '-m', 'Deploy GitHub Pages'], tmpDir);
    execFileSync('git', ['push', '--force', originUrl, 'HEAD:refs/heads/gh-pages'], {
      cwd: tmpDir,
      stdio: 'inherit'
    });

    console.log('GitHub Pages (gh-pages ブランチ) へのプッシュが完了しました。');
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

main();
