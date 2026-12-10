import type { FontSizeScale, ThemeMode } from '../types/content';

interface HeaderProps {
  siteTitle: string;
  chapterLabel: string;
  sectionTitle?: string;
  progressPercent: number;
  theme: ThemeMode;
  fontSize: FontSizeScale;
  onToggleTheme: () => void;
  onChangeFontSize: (size: FontSizeScale) => void;
  onOpenMobileDrawer: () => void;
  onSelectHomeChapter: () => void;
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
  progressPercent,
  theme,
  fontSize,
  onToggleTheme,
  onChangeFontSize,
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
    </header>
  );
}
