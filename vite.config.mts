import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, type ModuleNode, type Plugin, type ViteDevServer } from 'vite';
import react from '@vitejs/plugin-react';
import { extractPublishedSections } from './src/data/extractSections';
import {
  buildTheoremGuideResults,
  THEOREM_GUIDE_DATA_FILES,
  type PublishedTheoremSourcePage,
  type RawTheoremGuideJsonFile
} from './src/data/buildTheoremGuide';
import type { SectionNavItem } from './src/types/content';
import {
  collectPageBibBacklinks,
  type BibBacklinksMap
} from './src/utils/citationBacklinks';

type ChapterStatus = 'writing' | 'ai-reviewed' | 'verified';

const VALID_STATUSES = new Set<string>(['writing', 'ai-reviewed', 'verified']);
const PUBLIC_STATUSES = new Set<ChapterStatus>(['ai-reviewed', 'verified']);

interface RawChapterMeta {
  id: string;
  kind: 'preface' | 'chapter' | 'epilogue' | 'appendix';
  code?: string;
  stem?: string;
  file?: string;
  exFile?: string;
  status?: string;
}

interface PublishedPageEntry {
  id: string;
  kind: 'preface' | 'chapter' | 'epilogue' | 'appendix' | 'reference';
  chapterCode?: string;
  chapterAbsPath: string;
  exerciseAbsPath?: string;
}

interface PublishedCatalog {
  list: PublishedPageEntry[];
  byId: Map<string, PublishedPageEntry>;
  watchDirs: string[];
  unpublishedChapterCodes: Set<string>;
}

type FigureImportSpec = readonly [componentFile: string, exportName?: string];

const VIRTUAL_INDEX_ID = 'virtual:published-book-content';
const RESOLVED_VIRTUAL_INDEX_ID = `\0${VIRTUAL_INDEX_ID}`;
const VIRTUAL_PAGE_PREFIX = 'virtual:published-book-page/';
const RESOLVED_VIRTUAL_PAGE_PREFIX = `\0${VIRTUAL_PAGE_PREFIX}`;
const VIRTUAL_BIB_BACKLINKS_ID = 'virtual:published-bib-backlinks';
const RESOLVED_VIRTUAL_BIB_BACKLINKS_ID = `\0${VIRTUAL_BIB_BACKLINKS_ID}`;
const VIRTUAL_THEOREM_GUIDE_ID = 'virtual:theorem-guide';
const RESOLVED_VIRTUAL_THEOREM_GUIDE_ID = `\0${VIRTUAL_THEOREM_GUIDE_ID}`;
const INITIAL_PAGE_ID = 'prologue';
const PROD_BASE = '/alpoge-rh-guide/';
const DEV_SEARCH_INDEX_PATH = '/__book-search.json';
const ROOT_DIR = path.dirname(fileURLToPath(import.meta.url));
const CHAPTERS_JSON_PATH = path.join(ROOT_DIR, 'macros', 'chapters.json');
const CHAPTERS_DIR = path.join(ROOT_DIR, 'chapters');
const EXERCISES_DIR = path.join(ROOT_DIR, 'exercises');
const THEOREMS_DATA_DIR = path.join(ROOT_DIR, 'src', 'data', 'theorems');
const BOOK_CATALOG_PATH = path.join(ROOT_DIR, 'src', 'data', 'bookCatalog.ts');

// 公開章の本文・演習から参照される図IDとコンポーネントの対応表（writing 章の専用図は公開されるまで一切 import されない）
const FIGURE_IMPORTS: Record<string, FigureImportSpec> = {
  'fig-01-01': ['InteractivePrimeStaircase'],
  'fig-01-02': ['InteractivePrimeBarcode'],
  'ch01-log-integral': ['LogIntegralFigure'],
  'fig-02-01': ['ChapterOneFigures', 'AbelFigure'],
  'fig-03-01': ['ChapterOneFigures', 'PrimeRaceFigure'],
  'fig-04-01': ['ChapterTwoFigures', 'EulerProductFigure'],
  'fig-05-01': ['ChapterTwoFigures', 'ZetaFigure'],
  'fig-06-01': ['ComplexPowerFigure'],
  'fig-07-01': ['ContourDeformationFigure'],
  'fig-08-01': ['ZetaContinuationFigure'],
  'fig-09-01': ['KeyholeResidueFigure'],
  'fig-10-01': ['ChapterNineFigures', 'ArgumentPrincipleFigure'],
  'fig-11-01': ['ChapterNineFigures', 'SineInfiniteProductFigure'],
  'fig-12-01': ['GammaPolesFigure'],
  'fig-13-01': ['ChapterElevenFigures', 'HankelContourPolesFigure'],
  'fig-14-01': ['ChapterElevenFigures', 'XiSymmetryMapFigure'],
  'fig-15-01': ['JensenFigure'],
  'fig-16-01': ['HadamardFigure'],
  'fig-17-01': ['ChapterThirteenFigures', 'ZeroQuadrupletSymmetryFigure'],
  'fig-17-02': ['ChapterThirteenFigures', 'ZeroCountingStaircaseFigure'],
  'fig-17-03': ['ChapterThirteenFigures', 'HardyZFunctionFigure'],
  'fig-19-01': ['FourierFigures', 'SchwartzSmoothnessDecayFigure'],
  'fig-20-01': ['FourierFigures', 'GaussianUncertaintyInversionFigure'],
  'fig-21-01': ['FourierFigures', 'GibbsMidpointConvergenceFigure'],
  'fig-21-02': ['FourierFigures', 'PoissonThetaDualityFigure'],
  'fig-23-01': ['MellinFigure', 'MellinFigure'],
  'fig-25-01': ['WeilFigure', 'WeilFigure'],
  'fig-26-01': ['PerronFigure', 'PerronFigure'],
  'fig-27-01': ['ZeroWavesFigure', 'ZeroWavesFigure'],
  'fig-29-01': ['PrimeEstimateFigures', 'RiemannRFigure'],
  'fig-30-01': ['PrimeEstimateFigures', 'CosineZeroFreeFigure'],
  'fig-31-01': ['PrimeEstimateFigures', 'PrimeErrorFigure'],
  'fig-32-01': ['FiniteFieldFigures', 'QuotientRingTableFigure'],
  'fig-33-01': ['FiniteFieldFigures', 'MultiplicativeCycleFigure'],
  'fig-34-01': ['FrobeniusFigure', 'FrobeniusFigure'],
  'fig-38-01': ['EllipticCurveFigure', 'EllipticCurveFigure'],
  'fig-39-01': ['HasseDerivativeFigure', 'HasseDerivativeFigure'],
  'fig-41-01': ['StepanovFigure', 'StepanovFigure'],
  'fig-42-01': ['LandauFigures', 'LandauTaylorDiskFigure'],
  'fig-43-01': ['LandauFigures', 'LandauZeroModelFigure'],
  'fig-44-01': ['PrimeRaceFigure', 'PrimeRaceFigure'],
  'fig-48-01': ['GaussSumFigure', 'GaussSumFigure'],
  'fig-52-01': ['QuadraticLatticeFigure', 'QuadraticLatticeFigure'],
  'fig-54-01': ['GaussianPrimesFigure', 'GaussianPrimesFigure'],
  'fig-59-01': ['FundamentalDomainFigure', 'FundamentalDomainFigure'],
  'fig-68-01': ['BehrendSphereFigure', 'BehrendSphereFigure'],
  'fig-71-01': ['SeesawChainsFigure', 'SeesawChainsFigure'],
  'fig-80-01': ['MainInequalityFigure', 'MainInequalityFigure']
};

function extractUsedFigureIds(markdownSources: string[]): string[] {
  const found = new Set<string>();

  for (const rawMd of markdownSources) {
    let inCodeFence = false;
    const lines = rawMd.split(/\r?\n/);

    for (const line of lines) {
      const normalized = line.replace(/^(?:\s*>\s*)+/, '').trim();
      if (normalized.startsWith('```')) {
        inCodeFence = !inCodeFence;
        continue;
      }
      if (inCodeFence) continue;

      const figMatch = normalized.match(/^:::\s*figure\s+([^\s]+)/);
      if (figMatch && Object.prototype.hasOwnProperty.call(FIGURE_IMPORTS, figMatch[1])) {
        found.add(figMatch[1]);
        continue;
      }

      if (/^!\[[^\]]*\]\([^)]*ch01-log-integral\.svg[^)]*\)$/.test(normalized)) {
        found.add('ch01-log-integral');
      }
    }
  }

  return Array.from(found);
}

function readPublishedMarkdown(pageId: string, absPath: string): string {
  const content = fs.readFileSync(absPath, 'utf8');
  if (content.trim().length === 0) {
    const relPath = path.relative(ROOT_DIR, absPath).replace(/\\/g, '/');
    throw new Error(`Public page "${pageId}" markdown file is empty: ${relPath}`);
  }
  return content;
}

function collectPublishedCatalog(): PublishedCatalog {
  const rawList = JSON.parse(fs.readFileSync(CHAPTERS_JSON_PATH, 'utf8')) as RawChapterMeta[];
  const totalChapters = rawList.filter((c) => c.kind === 'chapter').length;
  let chapterNum = 0;

  const published: PublishedPageEntry[] = [];
  const unpublishedChapterCodes = new Set<string>();

  for (const entry of rawList) {
    let fileName = '';
    let exFileName = '';
    let chapterCode = '';

    if (entry.kind === 'preface') {
      fileName = `ch00-${entry.stem}.md`;
      exFileName = entry.exFile || '';
      chapterCode = '0';
    } else if (entry.kind === 'chapter') {
      chapterNum += 1;
      const pad = String(chapterNum).padStart(2, '0');
      fileName = `ch${pad}-${entry.stem}.md`;
      exFileName = `ex${pad}.md`;
      chapterCode = String(chapterNum);
    } else if (entry.kind === 'epilogue') {
      const idx = totalChapters + 1;
      const pad = String(idx).padStart(2, '0');
      fileName = `ch${pad}-${entry.stem}.md`;
      exFileName = `ex${pad}.md`;
      chapterCode = String(idx);
    } else {
      fileName = entry.file || '';
      exFileName = entry.exFile || '';
      chapterCode = entry.code || 'A';
    }

    if (typeof entry.status !== 'string' || !VALID_STATUSES.has(entry.status)) {
      throw new Error(
        `Invalid or missing status ${JSON.stringify(entry.status)} for chapter "${entry.id}" (expected "writing", "ai-reviewed", or "verified")`
      );
    }
    const status = entry.status as ChapterStatus;

    // status が公開対象（"verified" / "ai-reviewed"）の章のみをビルド成果物に含める（"writing" は原稿・演習・専用図ともに一切読み込まない）
    if (!PUBLIC_STATUSES.has(status)) {
      unpublishedChapterCodes.add(chapterCode);
      continue;
    }

    if (!fileName) {
      throw new Error(
        `Public chapter "${entry.id}" (status: "${status}") has no chapter file configured`
      );
    }

    const chapAbs = path.join(CHAPTERS_DIR, fileName);
    if (!fs.existsSync(chapAbs)) {
      throw new Error(
        `Public chapter "${entry.id}" (status: "${status}") file not found: chapters/${fileName}`
      );
    }

    const exAbs = exFileName ? path.join(EXERCISES_DIR, exFileName) : undefined;
    published.push({
      id: entry.id,
      kind: entry.kind,
      chapterCode,
      chapterAbsPath: chapAbs,
      exerciseAbsPath: exAbs && fs.existsSync(exAbs) ? exAbs : undefined
    });
  }

  const bibAbs = path.join(ROOT_DIR, 'references', 'bibliography.md');
  if (!fs.existsSync(bibAbs)) {
    throw new Error('Public page "bibliography" file not found: references/bibliography.md');
  }
  published.push({
    id: 'bibliography',
    kind: 'reference',
    chapterAbsPath: bibAbs
  });

  const watchDirs = [CHAPTERS_DIR, EXERCISES_DIR].filter((dir) => fs.existsSync(dir));
  return {
    list: published,
    byId: new Map(published.map((page) => [page.id, page])),
    watchDirs,
    unpublishedChapterCodes
  };
}

function isBookContentPath(file: string): boolean {
  const norm = file.replace(/\\/g, '/');
  return (
    norm.endsWith('/macros/chapters.json') ||
    norm.includes('/chapters/') ||
    norm.endsWith('/chapters') ||
    norm.includes('/exercises/') ||
    norm.endsWith('/exercises') ||
    norm.endsWith('/references/bibliography.md')
  );
}

function isTheoremGuideDataPath(file: string): boolean {
  const norm = file.replace(/\\/g, '/');
  return norm.includes('/src/data/theorems/') || norm.endsWith('/src/data/theorems');
}

function isSearchIndexSourcePath(file: string): boolean {
  if (isBookContentPath(file) || isTheoremGuideDataPath(file)) {
    return true;
  }
  const norm = file.replace(/\\/g, '/');
  return (
    norm.includes('/src/data/') ||
    norm.includes('/src/utils/') ||
    norm.endsWith('/src/entry-ssg.tsx')
  );
}

const BOOK_VIRTUAL_IDS = [
  RESOLVED_VIRTUAL_INDEX_ID,
  RESOLVED_VIRTUAL_BIB_BACKLINKS_ID,
  RESOLVED_VIRTUAL_THEOREM_GUIDE_ID
] as const;

function invalidateVirtualModules(
  server: ViteDevServer,
  virtualIds: readonly string[],
  includeVirtualPages: boolean,
  file?: string
): ModuleNode[] {
  const affected: ModuleNode[] = [];
  const invalidate = (mod: ModuleNode | undefined) => {
    if (!mod) return;
    server.moduleGraph.invalidateModule(mod);
    affected.push(mod);
  };

  for (const id of virtualIds) {
    invalidate(server.moduleGraph.getModuleById(id));
  }
  if (includeVirtualPages) {
    for (const [modId, mod] of server.moduleGraph.idToModuleMap) {
      if (modId.startsWith(RESOLVED_VIRTUAL_PAGE_PREFIX)) {
        invalidate(mod);
      }
    }
  }
  if (file) {
    const fileMods = server.moduleGraph.getModulesByFile(file.replace(/\\/g, '/'));
    if (fileMods) {
      for (const mod of fileMods) invalidate(mod);
    }
  }
  return affected;
}

function publishedBookContentPlugin(): Plugin {
  let cachedCatalog: PublishedCatalog | null = null;
  let isBuild = false;
  let cachedDevSearchJson: string | null = null;
  let inFlightDevSearchJson: Promise<string> | null = null;
  let devSearchGeneration = 0;

  const clearDevSearchCache = () => {
    devSearchGeneration += 1;
    cachedDevSearchJson = null;
    inFlightDevSearchJson = null;
  };

  const getPublishedCatalog = (): PublishedCatalog => {
    if (!cachedCatalog) {
      cachedCatalog = collectPublishedCatalog();
    }
    return cachedCatalog;
  };

  const invalidateForFile = (server: ViteDevServer, file: string): ModuleNode[] | null => {
    if (isSearchIndexSourcePath(file)) {
      clearDevSearchCache();
    }
    if (isBookContentPath(file)) {
      cachedCatalog = null;
      return invalidateVirtualModules(server, BOOK_VIRTUAL_IDS, true, file);
    }
    if (isTheoremGuideDataPath(file)) {
      const affected = invalidateVirtualModules(server, [RESOLVED_VIRTUAL_THEOREM_GUIDE_ID], false, file);
      const catalogMods = server.moduleGraph.getModulesByFile(BOOK_CATALOG_PATH.replace(/\\/g, '/'));
      if (catalogMods) {
        for (const mod of catalogMods) {
          server.moduleGraph.invalidateModule(mod);
          affected.push(mod);
        }
      }
      return affected;
    }
    return null;
  };

  return {
    name: 'published-book-content',
    configResolved(config) {
      isBuild = config.command === 'build';
    },
    buildStart() {
      cachedCatalog = null;
    },
    watchChange(id) {
      if (isBookContentPath(id)) {
        cachedCatalog = null;
      }
      if (isSearchIndexSourcePath(id)) {
        clearDevSearchCache();
      }
    },
    resolveId(id) {
      if (id === VIRTUAL_INDEX_ID) return RESOLVED_VIRTUAL_INDEX_ID;
      if (id === VIRTUAL_BIB_BACKLINKS_ID) return RESOLVED_VIRTUAL_BIB_BACKLINKS_ID;
      if (id === VIRTUAL_THEOREM_GUIDE_ID) return RESOLVED_VIRTUAL_THEOREM_GUIDE_ID;
      if (id.startsWith(VIRTUAL_PAGE_PREFIX)) return `\0${id}`;
      return undefined;
    },
    load(id, options) {
      if (id === RESOLVED_VIRTUAL_INDEX_ID) {
        this.addWatchFile(CHAPTERS_JSON_PATH);

        const catalog = getPublishedCatalog();
        // Vite 6 の開発サーバーではディレクトリの addWatchFile が import 解析対象になり失敗するため、build 監視時のみ登録する
        if (isBuild) {
          for (const dir of catalog.watchDirs) {
            this.addWatchFile(dir);
          }
        }

        const publishedSections: Record<string, SectionNavItem[]> = {};
        const preloadedPageId = catalog.byId.has(INITIAL_PAGE_ID)
          ? INITIAL_PAGE_ID
          : catalog.list[0]?.id;

        for (const page of catalog.list) {
          this.addWatchFile(page.chapterAbsPath);
          if (page.exerciseAbsPath) {
            this.addWatchFile(page.exerciseAbsPath);
          }
          const rawMd = readPublishedMarkdown(page.id, page.chapterAbsPath);
          publishedSections[page.id] = extractPublishedSections(rawMd);
        }

        const lines: string[] = [];
        if (preloadedPageId) {
          lines.push(
            `import * as __initialPage from ${JSON.stringify(`${VIRTUAL_PAGE_PREFIX}${preloadedPageId}`)};`
          );
        }

        lines.push(`export const PUBLISHED_PAGE_SECTIONS = ${JSON.stringify(publishedSections)};`);
        lines.push(
          preloadedPageId
            ? `export const PRELOADED_PAGE_CONTENTS = { ${JSON.stringify(preloadedPageId)}: __initialPage };`
            : 'export const PRELOADED_PAGE_CONTENTS = {};'
        );

        const loaderEntries = catalog.list.map((page) => {
          if (page.id === preloadedPageId) {
            return `  ${JSON.stringify(page.id)}: () => Promise.resolve(__initialPage)`;
          }
          return `  ${JSON.stringify(page.id)}: () => import(${JSON.stringify(`${VIRTUAL_PAGE_PREFIX}${page.id}`)})`;
        });
        lines.push(`export const PUBLISHED_PAGE_LOADERS = {\n${loaderEntries.join(',\n')}\n};`);

        return lines.join('\n');
      }

      if (id === RESOLVED_VIRTUAL_BIB_BACKLINKS_ID) {
        this.addWatchFile(CHAPTERS_JSON_PATH);

        const catalog = getPublishedCatalog();
        if (isBuild) {
          for (const dir of catalog.watchDirs) {
            this.addWatchFile(dir);
          }
        }

        const bibBacklinks: BibBacklinksMap = {};
        let totalCount = 0;

        for (const page of catalog.list) {
          if (page.id === 'bibliography') continue;
          this.addWatchFile(page.chapterAbsPath);
          const rawMarkdown = readPublishedMarkdown(page.id, page.chapterAbsPath);

          let rawExerciseMarkdown: string | undefined;
          if (page.exerciseAbsPath) {
            this.addWatchFile(page.exerciseAbsPath);
            rawExerciseMarkdown = fs.readFileSync(page.exerciseAbsPath, 'utf8');
          }

          const entries = collectPageBibBacklinks(page.id, rawMarkdown, rawExerciseMarkdown);
          for (const entry of entries) {
            if (!Object.prototype.hasOwnProperty.call(bibBacklinks, entry.bibId)) {
              bibBacklinks[entry.bibId] = [];
            }
            bibBacklinks[entry.bibId].push(entry);
            totalCount += 1;
          }
        }

        return [
          `export const BIB_BACKLINKS = ${JSON.stringify(bibBacklinks)};`,
          `export const BIB_BACKLINK_TOTAL = ${totalCount};`
        ].join('\n');
      }

      if (id === RESOLVED_VIRTUAL_THEOREM_GUIDE_ID) {
        this.addWatchFile(CHAPTERS_JSON_PATH);

        const catalog = getPublishedCatalog();
        if (isBuild) {
          for (const dir of catalog.watchDirs) {
            this.addWatchFile(dir);
          }
          if (fs.existsSync(THEOREMS_DATA_DIR)) {
            this.addWatchFile(THEOREMS_DATA_DIR);
          }
        }

        const publishedPages: PublishedTheoremSourcePage[] = [];
        for (const page of catalog.list) {
          if (page.kind === 'reference' || !page.chapterCode) continue;
          this.addWatchFile(page.chapterAbsPath);
          const rawMarkdown = readPublishedMarkdown(page.id, page.chapterAbsPath);
          publishedPages.push({
            pageId: page.id,
            chapterCode: page.chapterCode,
            relPath: path.relative(ROOT_DIR, page.chapterAbsPath).replace(/\\/g, '/'),
            rawMarkdown
          });
        }

        const missingFiles: string[] = [];
        const metadataFiles: RawTheoremGuideJsonFile[] = [];
        for (const fileName of THEOREM_GUIDE_DATA_FILES) {
          const absPath = path.join(THEOREMS_DATA_DIR, fileName);
          const relPath = `src/data/theorems/${fileName}`;
          if (!fs.existsSync(absPath)) {
            missingFiles.push(relPath);
            continue;
          }
          this.addWatchFile(absPath);
          metadataFiles.push({
            relPath,
            rawText: fs.readFileSync(absPath, 'utf8')
          });
        }

        if (missingFiles.length > 0) {
          throw new Error(
            `[virtual:theorem-guide] 必須の編集データファイルが見つかりません:\n${missingFiles
              .map((f) => `  - ${f}`)
              .join('\n')}`
          );
        }

        const results = buildTheoremGuideResults({
          publishedPages,
          unpublishedChapterCodes: catalog.unpublishedChapterCodes,
          metadataFiles
        });

        return `export const RESULTS = ${JSON.stringify(results)};`;
      }

      if (id.startsWith(RESOLVED_VIRTUAL_PAGE_PREFIX)) {
        const pageId = id.slice(RESOLVED_VIRTUAL_PAGE_PREFIX.length).split('?')[0];
        this.addWatchFile(CHAPTERS_JSON_PATH);

        const catalog = getPublishedCatalog();
        if (isBuild) {
          for (const dir of catalog.watchDirs) {
            this.addWatchFile(dir);
          }
        }

        const target = catalog.byId.get(pageId);
        if (!target) {
          throw new Error(`Requested page "${pageId}" is not published`);
        }

        this.addWatchFile(target.chapterAbsPath);
        const rawMarkdown = readPublishedMarkdown(pageId, target.chapterAbsPath);

        let rawExerciseMarkdown: string | undefined;
        if (target.exerciseAbsPath) {
          this.addWatchFile(target.exerciseAbsPath);
          rawExerciseMarkdown = fs.readFileSync(target.exerciseAbsPath, 'utf8');
        }

        if (options?.ssr) {
          return [
            `export const rawMarkdown = ${JSON.stringify(rawMarkdown)};`,
            `export const rawExerciseMarkdown = ${rawExerciseMarkdown === undefined ? 'undefined' : JSON.stringify(rawExerciseMarkdown)};`,
            'export const figures = {};'
          ].join('\n');
        }

        const figureIds = extractUsedFigureIds(
          rawExerciseMarkdown ? [rawMarkdown, rawExerciseMarkdown] : [rawMarkdown]
        );

        const importLines: string[] = [];
        const figureEntries: string[] = [];
        figureIds.forEach((figId, idx) => {
          const [componentFile, exportName = componentFile] = FIGURE_IMPORTS[figId];
          const localName = `__fig_${idx}`;
          importLines.push(
            `import { ${exportName} as ${localName} } from ${JSON.stringify(`/src/components/${componentFile}.tsx`)};`
          );
          figureEntries.push(`  ${JSON.stringify(figId)}: ${localName}`);
        });

        return [
          ...importLines,
          `export const rawMarkdown = ${JSON.stringify(rawMarkdown)};`,
          `export const rawExerciseMarkdown = ${rawExerciseMarkdown === undefined ? 'undefined' : JSON.stringify(rawExerciseMarkdown)};`,
          `export const figures = {\n${figureEntries.join(',\n')}\n};`
        ].join('\n');
      }

      return undefined;
    },
    configureServer(server) {
      const onFsEvent = (file: string, triggerReload: boolean) => {
        if (isSearchIndexSourcePath(file)) {
          clearDevSearchCache();
        }
        if (!triggerReload) {
          if (isBookContentPath(file)) cachedCatalog = null;
          return;
        }
        const affected = invalidateForFile(server, file);
        if (affected && affected.length > 0) {
          server.ws.send({ type: 'full-reload' });
        }
      };
      server.watcher.on('add', (file) => onFsEvent(file, true));
      server.watcher.on('unlink', (file) => onFsEvent(file, true));
      server.watcher.on('change', (file) => onFsEvent(file, false));

      server.middlewares.use(async (req, res, next) => {
        const reqUrl = req.url ?? '';
        const pathname = reqUrl.split('?')[0];
        if (pathname !== DEV_SEARCH_INDEX_PATH || (req.method !== 'GET' && req.method !== 'HEAD')) {
          next();
          return;
        }

        try {
          let body = cachedDevSearchJson;
          if (body === null) {
            if (!inFlightDevSearchJson) {
              const gen = devSearchGeneration;
              const promise = server
                .ssrLoadModule('/src/entry-ssg.tsx')
                .then((mod) => {
                  if (typeof mod.buildBookSearchIndex !== 'function') {
                    throw new Error('src/entry-ssg.tsx does not export buildBookSearchIndex');
                  }
                  return mod.buildBookSearchIndex();
                })
                .then((rows) => {
                  const json = JSON.stringify(rows);
                  if (gen === devSearchGeneration) {
                    cachedDevSearchJson = json;
                  }
                  return json;
                })
                .finally(() => {
                  if (inFlightDevSearchJson === promise) {
                    inFlightDevSearchJson = null;
                  }
                });
              inFlightDevSearchJson = promise;
            }
            body = await inFlightDevSearchJson;
          }

          res.statusCode = 200;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.setHeader('Cache-Control', 'no-store');
          if (req.method === 'HEAD') {
            res.end();
          } else {
            res.end(body);
          }
        } catch (err) {
          next(err);
        }
      });
    },
    handleHotUpdate({ file, modules, server }) {
      const affected = invalidateForFile(server, file);
      if (!affected) return undefined;
      for (const mod of modules) {
        server.moduleGraph.invalidateModule(mod);
      }
      if (affected.length > 0 || modules.length > 0) {
        server.ws.send({ type: 'full-reload' });
        return [];
      }
      return undefined;
    }
  };
}

export default defineConfig(({ command, isSsrBuild, isPreview }) => {
  const base = command === 'build' || isPreview ? PROD_BASE : '/';

  return {
    plugins: [react(), publishedBookContentPlugin()],
    base,
    ...(isSsrBuild
      ? {}
      : {
          build: {
            rollupOptions: {
              output: {
                manualChunks(id) {
                  const norm = id.replace(/\\/g, '/');
                  if (norm.includes('/node_modules/katex/') && !norm.endsWith('.css')) {
                    return 'katex';
                  }
                  return undefined;
                }
              }
            }
          }
        })
  };
});
