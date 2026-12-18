import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import 'katex/dist/katex.min.css';
import './styles/tokens.css';
import './styles/layout.css';
import './styles/math-blocks.css';
import './styles/components.css';
import App, { loadBibBacklinks } from './App';
import {
  BOOK_PAGES,
  BOOK_PAGE_MAP,
  DEFAULT_HOME_PAGE_ID,
  loadBookPageContent
} from './data/bookCatalog';
import { hasLegacyShareQueryParams } from './utils/bookHistory';
import { isPublicStatus } from './utils/pageStatus';
import { resolveBookLocation } from './utils/shareLink';

let staticRetryBanner: HTMLDivElement | null = null;
let appMounted = false;

function removeStaticRetryBanner(): void {
  if (staticRetryBanner) {
    staticRetryBanner.remove();
    staticRetryBanner = null;
  }
}

function resolveTargetPage(pageId: string) {
  return Object.prototype.hasOwnProperty.call(BOOK_PAGE_MAP, pageId)
    ? BOOK_PAGE_MAP[pageId]
    : (BOOK_PAGE_MAP[DEFAULT_HOME_PAGE_ID] ?? BOOK_PAGES[0]);
}

async function preloadInitialPage(pageId: string): Promise<void> {
  const page = resolveTargetPage(pageId);
  if (!page || !isPublicStatus(page.status)) {
    return;
  }
  const tasks: Promise<unknown>[] = [loadBookPageContent(page.id)];
  if (page.id === 'bibliography') {
    tasks.push(loadBibBacklinks());
  }
  await Promise.all(tasks);
}

function mountApp(rootEl: HTMLElement, initialLoadErrorPageId?: string): void {
  if (appMounted) return;
  appMounted = true;
  removeStaticRetryBanner();
  createRoot(rootEl).render(
    <StrictMode>
      <App initialLoadErrorPageId={initialLoadErrorPageId} />
    </StrictMode>
  );
}

function showStaticRetryBanner(onRetry: () => Promise<void>): void {
  if (staticRetryBanner && staticRetryBanner.isConnected) {
    const retryBtn = staticRetryBanner.querySelector<HTMLButtonElement>('.static-boot-retry-btn');
    if (retryBtn) {
      retryBtn.disabled = false;
      retryBtn.textContent = '再試行';
    }
    return;
  }

  const banner = document.createElement('div');
  banner.className = 'static-boot-retry';
  banner.setAttribute('role', 'alert');

  const text = document.createElement('p');
  text.className = 'static-boot-retry-text';
  text.textContent = '読書画面の読み込みに失敗しました。このまま本文をお読みいただけます。';

  const actions = document.createElement('div');
  actions.className = 'static-boot-retry-actions';

  const retryBtn = document.createElement('button');
  retryBtn.type = 'button';
  retryBtn.className = 'static-boot-retry-btn';
  retryBtn.textContent = '再試行';

  let retrying = false;
  retryBtn.addEventListener('click', () => {
    if (retrying || appMounted) return;
    retrying = true;
    retryBtn.disabled = true;
    retryBtn.textContent = '読み込み中…';
    void onRetry().finally(() => {
      retrying = false;
      if (!appMounted && retryBtn.isConnected) {
        retryBtn.disabled = false;
        retryBtn.textContent = '再試行';
      }
    });
  });

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'static-boot-retry-close';
  closeBtn.setAttribute('aria-label', '通知を閉じる');
  closeBtn.textContent = '×';
  closeBtn.addEventListener('click', () => {
    removeStaticRetryBanner();
  });

  actions.append(retryBtn, closeBtn);
  banner.append(text, actions);
  document.body.appendChild(banner);
  staticRetryBanner = banner;
}

async function bootstrap(): Promise<void> {
  const rootEl = document.getElementById('root');
  if (!rootEl) {
    return;
  }

  const hasStaticBook = Boolean(rootEl.querySelector('.static-book'));
  const canPreserveStaticHtml =
    hasStaticBook && !hasLegacyShareQueryParams(window.location.search);

  const tryBoot = async (): Promise<void> => {
    const resolved = resolveBookLocation(window.location);
    const targetPage = resolveTargetPage(resolved.pageId);
    try {
      await preloadInitialPage(targetPage.id);
      mountApp(rootEl);
    } catch {
      if (canPreserveStaticHtml && rootEl.querySelector('.static-book')) {
        showStaticRetryBanner(tryBoot);
      } else {
        mountApp(rootEl, targetPage.id);
      }
    }
  };

  await tryBoot();
}

void bootstrap();
