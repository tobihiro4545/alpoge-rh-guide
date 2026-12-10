import { useEffect, useState } from 'react';

export function useScrollSpy(sectionIds: string[], active: boolean) {
  const [activeSectionId, setActiveSectionId] = useState<string>(sectionIds[0] ?? '');

  useEffect(() => {
    if (!active || sectionIds.length === 0) {
      return;
    }

    setActiveSectionId(sectionIds[0]);

    const updateOnScroll = () => {
      const threshold = Math.max(140, Math.round(window.innerHeight * 0.28));
      let current = sectionIds[0];

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= threshold) {
          current = id;
        }
      }

      // ページ最下部付近では画面内に見えている最後のセクション（章末余白コラム等）をハイライト
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      if (atBottom) {
        for (let i = sectionIds.length - 1; i >= 0; i -= 1) {
          const el = document.getElementById(sectionIds[i]);
          if (el && el.getBoundingClientRect().top < window.innerHeight * 0.85) {
            current = sectionIds[i];
            break;
          }
        }
      }

      setActiveSectionId(current);
    };

    updateOnScroll();
    window.addEventListener('scroll', updateOnScroll, { passive: true });
    window.addEventListener('resize', updateOnScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateOnScroll);
      window.removeEventListener('resize', updateOnScroll);
    };
  }, [sectionIds, active]);

  return activeSectionId;
}
