import { useCallback, useEffect, useState, type RefObject } from 'react';

export interface MarginSlotDescriptor {
  id: string;
  anchorId: string;
}

export function useMarginNotesLayout(
  proseRef: RefObject<HTMLElement>,
  marginRef: RefObject<HTMLElement>,
  slots: MarginSlotDescriptor[],
  enabled: boolean
) {
  const [positions, setPositions] = useState<Record<string, number>>({});

  const recalculate = useCallback(() => {
    if (!enabled) return;
    if (window.innerWidth < 1200) return;

    const proseEl = proseRef.current;
    const marginEl = marginRef.current;
    if (!proseEl || !marginEl) return;

    const marginRect = marginEl.getBoundingClientRect();
    const nextPositions: Record<string, number> = {};
    let minNextTop = 0;

    for (const slot of slots) {
      const anchorEl = proseEl.querySelector(`[data-margin-anchor="${slot.anchorId}"]`);
      const cardEl = marginEl.querySelector(`[data-margin-card="${slot.id}"]`) as HTMLElement | null;

      if (!anchorEl || !cardEl) continue;

      const anchorRect = anchorEl.getBoundingClientRect();
      const desiredTop = Math.max(0, anchorRect.top - marginRect.top);
      const placedTop = Math.max(desiredTop, minNextTop);

      nextPositions[slot.id] = placedTop;
      const cardHeight = cardEl.offsetHeight || 160;
      minNextTop = placedTop + cardHeight + 20;
    }

    setPositions(nextPositions);
  }, [enabled, proseRef, marginRef, slots]);

  useEffect(() => {
    if (!enabled) return;

    const raf = window.requestAnimationFrame(recalculate);
    const proseEl = proseRef.current;
    const marginEl = marginRef.current;

    const observer = new ResizeObserver(() => {
      window.requestAnimationFrame(recalculate);
    });

    if (proseEl) observer.observe(proseEl);
    if (marginEl) observer.observe(marginEl);

    const onResize = () => window.requestAnimationFrame(recalculate);
    const onToggle = () => window.setTimeout(recalculate, 30);

    window.addEventListener('resize', onResize);
    document.addEventListener('toggle', onToggle, true);

    return () => {
      window.cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener('resize', onResize);
      document.removeEventListener('toggle', onToggle, true);
    };
  }, [enabled, proseRef, marginRef, recalculate]);

  return { positions, recalculate };
}
