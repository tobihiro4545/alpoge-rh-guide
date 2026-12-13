import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

type ChapterStatus = 'writing' | 'ai-reviewed' | 'verified';

const VALID_STATUSES = new Set<string>(['writing', 'ai-reviewed', 'verified']);
const PUBLIC_STATUSES = new Set<ChapterStatus>(['ai-reviewed', 'verified']);

interface RawChapterMeta {
  id: string;
  kind: 'preface' | 'chapter' | 'epilogue' | 'appendix';
  stem?: string;
  file?: string;
  exFile?: string;
  status?: string;
}

const VIRTUAL_ID = 'virtual:published-book-content';
const RESOLVED_VIRTUAL_ID = `\0${VIRTUAL_ID}`;
const ROOT_DIR = path.dirname(fileURLToPath(import.meta.url));

function publishedBookContentPlugin(): Plugin {
  return {
    name: 'published-book-content',
    resolveId(id) {
      if (id === VIRTUAL_ID) return RESOLVED_VIRTUAL_ID;
      return undefined;
    },
    load(id) {
      if (id !== RESOLVED_VIRTUAL_ID) return undefined;

      const chaptersJsonPath = path.join(ROOT_DIR, 'macros', 'chapters.json');
      this.addWatchFile(chaptersJsonPath);

      const rawList = JSON.parse(fs.readFileSync(chaptersJsonPath, 'utf8')) as RawChapterMeta[];
      const totalChapters = rawList.filter((c) => c.kind === 'chapter').length;
      let chapterNum = 0;

      const publishedChapters: Record<string, string> = {};
      const publishedExercises: Record<string, string> = {};

      for (const entry of rawList) {
        let fileName = '';
        let exFileName = '';

        if (entry.kind === 'preface') {
          fileName = `ch00-${entry.stem}.md`;
          exFileName = 'ex00.md';
        } else if (entry.kind === 'chapter') {
          chapterNum += 1;
          const pad = String(chapterNum).padStart(2, '0');
          fileName = `ch${pad}-${entry.stem}.md`;
          exFileName = `ex${pad}.md`;
        } else if (entry.kind === 'epilogue') {
          const idx = totalChapters + 1;
          const pad = String(idx).padStart(2, '0');
          fileName = `ch${pad}-${entry.stem}.md`;
          exFileName = `ex${pad}.md`;
        } else {
          fileName = entry.file || '';
          exFileName = entry.exFile || '';
        }

        if (typeof entry.status !== 'string' || !VALID_STATUSES.has(entry.status)) {
          throw new Error(
            `Invalid or missing status ${JSON.stringify(entry.status)} for chapter "${entry.id}" (expected "writing", "ai-reviewed", or "verified")`
          );
        }
        const status = entry.status as ChapterStatus;

        // status が公開対象（"verified" / "ai-reviewed"）の章のみをビルド成果物に含める（"writing" は原稿・演習ともに一切読み込まない）
        if (!PUBLIC_STATUSES.has(status)) continue;

        if (fileName) {
          const chapAbs = path.join(ROOT_DIR, 'chapters', fileName);
          if (!fs.existsSync(chapAbs)) {
            throw new Error(
              `Public chapter "${entry.id}" (status: "${status}") file not found: chapters/${fileName}`
            );
          }
          this.addWatchFile(chapAbs);
          publishedChapters[fileName] = fs.readFileSync(chapAbs, 'utf8');
        }

        if (exFileName) {
          const exAbs = path.join(ROOT_DIR, 'exercises', exFileName);
          if (fs.existsSync(exAbs)) {
            this.addWatchFile(exAbs);
            publishedExercises[exFileName] = fs.readFileSync(exAbs, 'utf8');
          }
        }
      }

      return [
        `export const PUBLISHED_CHAPTER_FILES = ${JSON.stringify(publishedChapters)};`,
        `export const PUBLISHED_EXERCISE_FILES = ${JSON.stringify(publishedExercises)};`
      ].join('\n');
    },
    handleHotUpdate({ file, server }) {
      const norm = file.replace(/\\/g, '/');
      if (
        norm.endsWith('/macros/chapters.json') ||
        norm.includes('/chapters/') ||
        norm.includes('/exercises/')
      ) {
        const mod = server.moduleGraph.getModuleById(RESOLVED_VIRTUAL_ID);
        if (mod) {
          server.moduleGraph.invalidateModule(mod);
          return [mod];
        }
      }
      return undefined;
    }
  };
}

export default defineConfig({
  plugins: [react(), publishedBookContentPlugin()],
  base: './'
});
