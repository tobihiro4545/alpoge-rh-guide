import { useEffect, useState } from 'react';

export function useScrollSpy(sectionIds: string[], active: boolean) {
  const [activeSectionId, setActiveSectionId] = useState<string>(sectionIds[0] ?? '');

  useEffect(() => {
    if (!active || sectionIds.length === 0) {
      return;
    }

    setActiveSectionId(sectionIds[0]);

    const updateOnScroll = () => {
      let current = sectionIds[0];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 130) {
          current = id;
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
