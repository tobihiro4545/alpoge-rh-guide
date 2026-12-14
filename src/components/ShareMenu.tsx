import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { KeyboardEvent as ReactKeyboardEvent } from 'react';
import type { BookPageNavItem, SectionNavItem } from '../types/content';
import { buildShareOptions, type ShareOption, type ShareScope } from '../utils/shareLink';

interface ShareMenuProps {
  activePage: BookPageNavItem;
  activeSection?: SectionNavItem;
}

interface SnsTarget {
  id: string;
  label: string;
  href: string;
  icon: JSX.Element;
}

function buildSnsTargets(shareUrl: string, shareText: string): SnsTarget[] {
  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedText = encodeURIComponent(shareText);
  const encodedCombined = encodeURIComponent(`${shareText} ${shareUrl}`);

  return [
    {
      id: 'x',
      label: 'Xで共有',
      href: `https://x.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`,
      icon: (
        <svg
          viewBox="0 0 24 24"
          width="16"
          height="16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
          <polyline points="15 3 21 3 21 9" />
          <line x1="10" y1="14" x2="21" y2="3" />
        </svg>
      )
    },
    {
      id: 'line',
      label: 'LINE',
      href: `https://social-plugins.line.me/lineit/share?url=${encodedUrl}&text=${encodedText}`,
      icon: (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
          <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.627-.63h2.386c.349 0 .63.285.63.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.627-.63.349 0 .631.285.631.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.282.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314" />
        </svg>
      )
    },
    {
      id: 'facebook',
      label: 'Facebook',
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      icon: (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
          <path d="M22.675 0H1.325C.593 0 0 .593 0 1.325v21.351C0 23.407.593 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.593 1.323-1.325V1.325C24 .593 23.407 0 22.675 0z" />
        </svg>
      )
    },
    {
      id: 'bluesky',
      label: 'Bluesky',
      href: `https://bsky.app/intent/compose?text=${encodedCombined}`,
      icon: (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
          <path d="M12 10.8c-1.087-2.114-4.046-6.053-6.798-7.995C2.566.944 1.561 1.266.902 1.565.139 1.908 0 3.08 0 3.768c0 .69.378 5.65.624 6.479.815 2.736 3.713 3.66 6.383 3.364.136-.02.275-.039.415-.056-.138.022-.276.04-.415.056-3.912.58-7.387 2.005-2.83 7.078 5.013 5.19 6.87-1.113 7.823-4.308.953 3.195 2.05 9.271 7.733 4.308 4.267-4.308 1.172-6.498-2.74-7.078a8.741 8.741 0 0 1-.415-.056c.14.017.279.036.415.056 2.67.297 5.568-.628 6.383-3.364.246-.828.624-5.79.624-6.478 0-.69-.139-1.861-.902-2.206-.659-.298-1.664-.62-4.3 1.24C16.046 4.748 13.087 8.687 12 10.8z" />
        </svg>
      )
    },
    {
      id: 'threads',
      label: 'Threads',
      href: `https://www.threads.net/intent/post?text=${encodedText}&url=${encodedUrl}`,
      icon: (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
          <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32l-1.757-1.182c.98-1.454 2.513-2.259 4.478-2.259h.044c3.194.02 5.097 1.973 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221z" />
        </svg>
      )
    },
    {
      id: 'hatena',
      label: 'はてなブックマーク',
      href: `https://b.hatena.ne.jp/entry/panel/?url=${encodedUrl}&btitle=${encodedText}`,
      icon: (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
          <path d="M19.5 3h-15A1.5 1.5 0 0 0 3 4.5v15A1.5 1.5 0 0 0 4.5 21h15a1.5 1.5 0 0 0 1.5-1.5v-15A1.5 1.5 0 0 0 19.5 3zm-7.1 13.7H7.3V7.3h4.8c2.2 0 3.6.9 3.6 2.5 0 1.1-.7 1.9-1.8 2.2 1.4.2 2.2 1.1 2.2 2.4 0 1.6-1.4 2.3-3.7 2.3zm5.5 0h-1.8v-1.8h1.8v1.8zm0-2.9h-1.8V7.3h1.8v6.5zm-5.9-4.5H9.6v1.9H12c.9 0 1.4-.3 1.4-1s-.5-.9-1.4-.9zm.2 3.5H9.6v2.1h2.6c1 0 1.6-.4 1.6-1.1s-.6-1-1.6-1z" />
        </svg>
      )
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
      icon: (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      )
    },
    {
      id: 'reddit',
      label: 'Reddit',
      href: `https://www.reddit.com/submit?url=${encodedUrl}&title=${encodedText}`,
      icon: (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
          <path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.687-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 0 0-.232-.095z" />
        </svg>
      )
    }
  ];
}

function resolveAutoScope(
  options: ShareOption[],
  activePage: BookPageNavItem,
  activeSection?: SectionNavItem
): ShareScope {
  const defaultScope = options[0].scope;
  if (
    defaultScope === 'section' &&
    activeSection &&
    activeSection.id === activePage.sections[0]?.id &&
    typeof document !== 'undefined' &&
    typeof window !== 'undefined'
  ) {
    const firstHeadingEl = document.getElementById(activeSection.id);
    const threshold = Math.max(140, Math.round(window.innerHeight * 0.28));
    if (firstHeadingEl && firstHeadingEl.getBoundingClientRect().top > threshold) {
      return (
        options.find((opt) => opt.scope === 'page')?.scope ??
        options.find((opt) => opt.scope === 'top')?.scope ??
        defaultScope
      );
    }
  }
  return defaultScope;
}

export function ShareMenu({ activePage, activeSection }: ShareMenuProps) {
  const options = useMemo(
    () => buildShareOptions(activePage, activeSection),
    [activePage, activeSection]
  );
  const defaultScope = options[0].scope;

  const [open, setOpen] = useState(false);
  const [manualScope, setManualScope] = useState<ShareScope | null>(null);
  const [autoScope, setAutoScope] = useState<ShareScope>(defaultScope);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');

  const selectedScope = manualScope ?? autoScope;
  const selectedOption =
    options.find((opt) => opt.scope === selectedScope) ?? options[0];
  const selectedUrl = selectedOption.url;

  const wrapRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const scopeBtnRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const manualCopyInputRef = useRef<HTMLInputElement>(null);
  const copyTimerRef = useRef<number | null>(null);
  const copyRequestIdRef = useRef(0);
  const prevSelectedUrlRef = useRef(selectedUrl);

  const resetCopyStatus = useCallback(() => {
    copyRequestIdRef.current += 1;
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = null;
    }
    setCopyStatus('idle');
  }, []);

  useEffect(() => {
    return () => {
      copyRequestIdRef.current += 1;
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (copyStatus === 'error' && open) {
      manualCopyInputRef.current?.focus();
      manualCopyInputRef.current?.select();
    }
  }, [copyStatus, open]);

  useEffect(() => {
    setManualScope(null);
    resetCopyStatus();
  }, [activePage.id, resetCopyStatus]);

  useEffect(() => {
    if (!open || manualScope !== null) {
      return;
    }

    const syncAutoScope = () => {
      setAutoScope(resolveAutoScope(options, activePage, activeSection));
    };

    syncAutoScope();

    const shouldWatchScroll =
      defaultScope === 'section' &&
      Boolean(activeSection && activeSection.id === activePage.sections[0]?.id);

    if (!shouldWatchScroll) {
      return;
    }

    window.addEventListener('scroll', syncAutoScope, { passive: true });
    window.addEventListener('resize', syncAutoScope, { passive: true });
    return () => {
      window.removeEventListener('scroll', syncAutoScope);
      window.removeEventListener('resize', syncAutoScope);
    };
  }, [open, manualScope, defaultScope, options, activePage, activeSection]);

  useEffect(() => {
    if (prevSelectedUrlRef.current !== selectedUrl) {
      prevSelectedUrlRef.current = selectedUrl;
      resetCopyStatus();
    }
  }, [selectedUrl, resetCopyStatus]);

  const closeMenu = useCallback(
    (restoreFocus = false) => {
      resetCopyStatus();
      setManualScope(null);
      setOpen(false);
      if (restoreFocus) {
        triggerRef.current?.focus();
      }
    },
    [resetCopyStatus]
  );

  const handleToggleOpen = () => {
    if (open) {
      closeMenu(false);
      return;
    }
    setManualScope(null);
    setAutoScope(resolveAutoScope(options, activePage, activeSection));
    resetCopyStatus();
    setOpen(true);
  };

  const handleSelectScope = (scope: ShareScope) => {
    setManualScope(scope);
    if (scope !== selectedOption.scope) {
      resetCopyStatus();
    }
  };

  const handleScopeKeyDown = (e: ReactKeyboardEvent<HTMLButtonElement>, index: number) => {
    if (options.length <= 1) return;

    let nextIndex = -1;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      nextIndex = (index + 1) % options.length;
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      nextIndex = (index - 1 + options.length) % options.length;
    } else if (e.key === 'Home') {
      nextIndex = 0;
    } else if (e.key === 'End') {
      nextIndex = options.length - 1;
    }

    if (nextIndex >= 0) {
      e.preventDefault();
      handleSelectScope(options[nextIndex].scope);
      scopeBtnRefs.current[nextIndex]?.focus();
    }
  };

  const snsTargets = useMemo(
    () => buildSnsTargets(selectedOption.url, selectedOption.text),
    [selectedOption.url, selectedOption.text]
  );

  const canWebShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        closeMenu(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeMenu(true);
      }
    };

    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open, closeMenu]);

  const handleCopyUrl = async () => {
    const url = selectedOption.url;
    resetCopyStatus();
    const requestId = copyRequestIdRef.current;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = url;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.top = '-9999px';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        let copiedOk = false;
        try {
          textarea.select();
          copiedOk = document.execCommand('copy');
        } finally {
          textarea.remove();
        }
        if (!copiedOk) {
          throw new Error('execCommand copy failed');
        }
      }
      if (copyRequestIdRef.current !== requestId) {
        return;
      }
      setCopyStatus('copied');
      copyTimerRef.current = window.setTimeout(() => {
        if (copyRequestIdRef.current !== requestId) {
          return;
        }
        copyTimerRef.current = null;
        setCopyStatus('idle');
      }, 2200);
    } catch {
      if (copyRequestIdRef.current !== requestId) {
        return;
      }
      setCopyStatus('error');
    }
  };

  const handleNativeShare = async () => {
    try {
      await navigator.share({
        title: selectedOption.nativeTitle,
        text: selectedOption.text,
        url: selectedOption.url
      });
      closeMenu(false);
    } catch {
      // ユーザーキャンセル時は無視
    }
  };

  const copyLabel =
    copyStatus === 'copied'
      ? '✓ URLをコピーしました'
      : copyStatus === 'error'
        ? 'コピーに失敗しました'
        : selectedOption.copyButtonLabel;

  return (
    <div ref={wrapRef} className="share-menu-wrap">
      <button
        ref={triggerRef}
        type="button"
        className={`header-icon-btn share-trigger-btn${open ? ' is-open' : ''}`}
        onClick={handleToggleOpen}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-controls={open ? 'share-popover-panel' : undefined}
        aria-label="共有メニュー"
        title="このページや節へのリンクを共有"
      >
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="18" cy="5" r="3" />
          <circle cx="6" cy="12" r="3" />
          <circle cx="18" cy="19" r="3" />
          <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
          <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
        </svg>
        <span className="header-btn-label">共有</span>
      </button>

      {open && (
        <div
          id="share-popover-panel"
          className="share-popover"
          role="dialog"
          aria-label="リンクを共有"
        >
          <div className="share-popover-header">共有するリンク</div>

          {options.length > 1 && (
            <div className="share-scope-group" role="radiogroup" aria-label="共有範囲の選択">
              {options.map((opt, index) => {
                const isSelected = opt.scope === selectedOption.scope;
                return (
                  <button
                    key={opt.scope}
                    ref={(el) => {
                      scopeBtnRefs.current[index] = el;
                    }}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    tabIndex={isSelected ? 0 : -1}
                    className={`share-scope-btn${isSelected ? ' is-active' : ''}`}
                    onClick={() => handleSelectScope(opt.scope)}
                    onKeyDown={(e) => handleScopeKeyDown(e, index)}
                  >
                    {opt.selectorLabel}
                  </button>
                );
              })}
            </div>
          )}

          <div className="share-target-summary">
            <div className="share-target-context">{selectedOption.contextLabel}</div>
            <div className="share-target-title">{selectedOption.targetLabel}</div>
          </div>

          <div className="share-sns-grid">
            {snsTargets.map((sns) => (
              <a
                key={sns.id}
                href={sns.href}
                target="_blank"
                rel="noopener noreferrer"
                className="share-sns-item"
                onClick={() => closeMenu(false)}
              >
                <span className="share-sns-icon">{sns.icon}</span>
                <span className="share-sns-label">{sns.label}</span>
              </a>
            ))}
          </div>

          <div className="share-popover-actions">
            <button
              type="button"
              className={`share-copy-btn${
                copyStatus === 'copied'
                  ? ' is-copied'
                  : copyStatus === 'error'
                    ? ' is-error'
                    : ''
              }`}
              onClick={handleCopyUrl}
              aria-live="polite"
            >
              {copyLabel}
            </button>

            {copyStatus === 'error' && (
              <div className="share-manual-copy">
                <label htmlFor="share-manual-url-input" className="share-manual-copy-label">
                  手動でURLをコピーしてください
                </label>
                <input
                  ref={manualCopyInputRef}
                  id="share-manual-url-input"
                  type="text"
                  readOnly
                  value={selectedOption.url}
                  className="share-manual-copy-input"
                  onFocus={(e) => e.currentTarget.select()}
                  onClick={(e) => e.currentTarget.select()}
                />
              </div>
            )}

            {canWebShare && (
              <button type="button" className="share-copy-btn" onClick={handleNativeShare}>
                その他のアプリで共有…
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
