import { useCallback, useEffect, useState, type RefObject } from 'react';
import type { FeedbackTarget } from '../types/content';

export interface SelectionPopoverState {
  x: number;
  y: number;
  target: FeedbackTarget;
}

interface ChapterContext {
  chapterId: string;
  chapterTitle: string;
  sectionTitles: Record<string, string>;
}

function trimQuote(text: string, maxLen = 300): string {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (normalized.length <= maxLen) return normalized;
  return `${normalized.slice(0, maxLen - 1)}…`;
}

export function useTextSelection(
  containerRef: RefObject<HTMLElement>,
  chapterContext: ChapterContext,
  disabled: boolean
) {
  const [selectionState, setSelectionState] = useState<SelectionPopoverState | null>(null);

  const clearSelection = useCallback(() => {
    setSelectionState(null);
  }, []);

  useEffect(() => {
    if (disabled) {
      setSelectionState(null);
      return;
    }

    const handleSelectionCheck = () => {
      const container = containerRef.current;
      if (!container) return;

      const sel = window.getSelection();
      if (!sel || sel.rangeCount === 0 || sel.isCollapsed) {
        setSelectionState(null);
        return;
      }

      const rawText = sel.toString();
      const cleaned = trimQuote(rawText, 300);
      if (cleaned.length < 2) {
        setSelectionState(null);
        return;
      }

      const range = sel.getRangeAt(0);
      const anchorNode = range.commonAncestorContainer;
      const anchorEl =
        anchorNode.nodeType === Node.ELEMENT_NODE
          ? (anchorNode as Element)
          : anchorNode.parentElement;

      if (!anchorEl || !container.contains(anchorEl)) {
        setSelectionState(null);
        return;
      }

      const rect = range.getBoundingClientRect();
      if (rect.width === 0 && rect.height === 0) {
        setSelectionState(null);
        return;
      }

      const blockEl = anchorEl.closest('[data-block-id]');
      const sectionEl = anchorEl.closest('[data-section-id]');
      const blockId = blockEl?.getAttribute('data-block-id') ?? 'prose-selection';
      const blockLabel = blockEl?.getAttribute('data-block-label') ?? undefined;
      const sectionId =
        sectionEl?.getAttribute('data-section-id') ??
        blockEl?.getAttribute('data-section-id') ??
        'sec-2-1';

      const x = Math.min(window.innerWidth - 130, Math.max(130, rect.left + rect.width / 2));
      const y = Math.max(72, rect.top - 10);

      setSelectionState({
        x,
        y,
        target: {
          quotedText: cleaned,
          chapterId: chapterContext.chapterId,
          chapterTitle: chapterContext.chapterTitle,
          sectionId,
          sectionTitle: chapterContext.sectionTitles[sectionId] ?? sectionId,
          blockId,
          blockLabel,
          pageUrl: window.location.href
        }
      });
    };

    const onMouseUp = () => {
      window.setTimeout(handleSelectionCheck, 15);
    };
    const onKeyUp = () => {
      window.setTimeout(handleSelectionCheck, 15);
    };
    const onScroll = () => {
      setSelectionState(null);
    };

    document.addEventListener('mouseup', onMouseUp);
    document.addEventListener('keyup', onKeyUp);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      document.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('scroll', onScroll);
    };
  }, [containerRef, chapterContext, disabled]);

  return { selectionState, clearSelection };
}
