import type { ThemeMode } from '../types/content';

interface HeaderProps {
  siteTitle: string;
  chapterLabel: string;
  sectionTitle?: string;
  progressPercent: number;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenHelp: () => void;
  onOpenMobileDrawer: () => void;
  onSelectHomeChapter: () => void;
}

export function Header({
  siteTitle,
  chapterLabel,
  sectionTitle,
  progressPercent,
  theme,
  onToggleTheme,
  onOpenHelp,
  onOpenMobileDrawer,
  onSelectHomeChapter
}: HeaderProps) {
  return (
    <header className="site-header">
      <div className="header-left">
        <button
          type="button"
          className="header-icon-btn mobile-menu-btn"
          onClick={onOpenMobileDrawer}
          aria-label="目次を開く"
        >
          <span aria-hidden="true">☰</span>
          <span>目次</span>
        </button>

        <button type="button" className="header-title-link" onClick={onSelectHomeChapter}>
          {siteTitle}
        </button>

        <nav className="header-breadcrumb" aria-label="パンくずリスト">
          <span className="header-breadcrumb-sep" aria-hidden="true">
            /
          </span>
          <span>{chapterLabel}</span>
          {sectionTitle && (
            <>
              <span className="header-breadcrumb-sep" aria-hidden="true">
                /
              </span>
              <span className="header-breadcrumb-section">{sectionTitle}</span>
            </>
          )}
        </nav>
      </div>

      <div className="header-right">
        <div className="reading-progress" title="現在の章の読了進捗">
          <div className="reading-progress-track" aria-hidden="true">
            <div className="reading-progress-fill" style={{ width: `${progressPercent}%` }} />
          </div>
          <span>{progressPercent}%</span>
        </div>

        <button
          type="button"
          className="header-icon-btn"
          onClick={onToggleTheme}
          aria-label={theme === 'light' ? 'ダークモードへ切り替え' : 'ライトモードへ切り替え'}
          title={theme === 'light' ? 'ダークモードへ切り替え' : 'ライトモードへ切り替え'}
        >
          <span aria-hidden="true">{theme === 'light' ? '☾' : '☀'}</span>
          <span>{theme === 'light' ? 'ダーク' : 'ライト'}</span>
        </button>

        <button
          type="button"
          className="header-icon-btn"
          onClick={onOpenHelp}
          aria-label="非公開フィードバックの使い方"
          title="非公開フィードバックの使い方"
        >
          <span aria-hidden="true">?</span>
          <span>コメントの使い方</span>
        </button>
      </div>
    </header>
  );
}
