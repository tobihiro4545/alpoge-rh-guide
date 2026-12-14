const { spawnSync } = require('node:child_process');
const { existsSync, readFileSync } = require('node:fs');
const { homedir } = require('node:os');
const { join } = require('node:path');

const [flag, prompt, ...extra] = process.argv.slice(2);
if (flag !== '-p' || !prompt?.trim() || extra.length) {
  console.error('Usage: node .agents/skills/rh-draft-chapter/scripts/write.js -p "【Codex経由】<依頼内容>"');
  process.exit(2);
}

// --settings は今回の呼び出しだけに適用する。保存済みの Executor があれば引き継ぐ。
const settings = join(homedir(), '.gemini', 'antigravity-cli', 'settings.json');
const orchestrator = { planner: 'Gemini 4 Carbon (High)' };
if (existsSync(settings)) {
  const saved = JSON.parse(readFileSync(settings, 'utf8').replace(/^\uFEFF/, ''));
  if (saved.orchestrator?.executor) orchestrator.executor = saved.orchestrator.executor;
}

const result = spawnSync('agy', [
  '--model', 'gemini-pro-orchestrator',
  '--settings', JSON.stringify({ orchestrator }),
  '--mode', 'accept-edits', '--print-timeout', '0',
  '-p', prompt,
], { stdio: 'inherit' });

if (result.error) throw result.error;
process.exitCode = result.status ?? 1;
