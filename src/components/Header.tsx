import { useEffect, useRef, useState } from 'react';
import type { BookPageNavItem, FontSizeScale, SectionNavItem, ThemeMode } from '../types/content';
import { BookSearch } from './BookSearch';
import { ShareMenu } from './ShareMenu';

interface HeaderProps {
  siteTitle: string;
  chapterLabel: string;
  sectionTitle?: string;
  activePage: BookPageNavItem;
  activeSection?: SectionNavItem;
  theme: ThemeMode;
  fontSize: FontSizeScale;
  onToggleTheme: () => void;
  onChangeFontSize: (size: FontSizeScale) => void;
  onOpenMobileDrawer: () => void;
  onSelectHomeChapter: () => void;
  onBookSearchNavigate: (pageId: string, anchorId?: string) => void;
}

const FONT_SIZE_OPTIONS: { value: FontSizeScale; label: string }[] = [
  { value: 'sm', label: '小' },
  { value: 'md', label: '標準' },
  { value: 'lg', label: '大' }
];

export function Header({
  siteTitle,
  chapterLabel,
  sectionTitle,
  activePage,
  activeSection,
  theme,
  fontSize,
  onToggleTheme,
  onChangeFontSize,
  onOpenMobileDrawer,
  onSelectHomeChapter,
  onBookSearchNavigate
}: HeaderProps) {
  const [displayMenuOpen, setDisplayMenuOpen] = useState(false);
  const displayMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!displayMenuOpen) return;

    const onPointerDown = (e: MouseEvent) => {
      if (displayMenuRef.current && !displayMenuRef.current.contains(e.target as Node)) {
        setDisplayMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDisplayMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [displayMenuOpen]);

  return (
    <header className="site-header">
      <div className="header-left">
        <button
          type="button"
          className="header-icon-btn mobile-menu-btn"
          onClick={onOpenMobileDrawer}
          aria-label="目次を開く"
          title="目次を開く"
        >
          <span aria-hidden="true">☰</span>
          <span className="mobile-menu-label">目次</span>
        </button>

        <button
          type="button"
          className="header-title-link"
          onClick={onSelectHomeChapter}
          title={siteTitle}
        >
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
        <BookSearch onNavigate={onBookSearchNavigate} />
        <ShareMenu activePage={activePage} activeSection={activeSection} />

        <div className="desktop-display-controls">
          <div className="font-size-group" role="group" aria-label="文字サイズ切替">
            {FONT_SIZE_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                className={`font-size-btn${fontSize === opt.value ? ' is-active' : ''}`}
                onClick={() => onChangeFontSize(opt.value)}
                aria-pressed={fontSize === opt.value}
                title={`文字サイズ：${opt.label}`}
              >
                {opt.label}
              </button>
            ))}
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
        </div>

        <div ref={displayMenuRef} className="mobile-display-menu-wrap">
          <button
            type="button"
            className={`header-icon-btn mobile-display-btn${displayMenuOpen ? ' is-open' : ''}`}
            onClick={() => setDisplayMenuOpen((prev) => !prev)}
            aria-expanded={displayMenuOpen}
            aria-haspopup="true"
            aria-label="表示設定（文字サイズ・テーマ）"
            title="表示設定（文字サイズ・テーマ）"
          >
            <span aria-hidden="true">Aa</span>
          </button>

          {displayMenuOpen && (
            <div className="display-settings-popover" role="dialog" aria-label="表示設定">
              <div className="display-popover-section">
                <div className="display-popover-label">文字サイズ</div>
                <div className="font-size-group display-popover-font-group" role="group" aria-label="文字サイズ切替">
                  {FONT_SIZE_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      className={`font-size-btn${fontSize === opt.value ? ' is-active' : ''}`}
                      onClick={() => onChangeFontSize(opt.value)}
                      aria-pressed={fontSize === opt.value}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="display-popover-section">
                <div className="display-popover-label">配色テーマ</div>
                <button
                  type="button"
                  className="display-theme-toggle-btn"
                  onClick={onToggleTheme}
                >
                  <span aria-hidden="true">{theme === 'light' ? '☾' : '☀'}</span>
                  <span>{theme === 'light' ? 'ダークモードに切り替え' : 'ライトモードに切り替え'}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
