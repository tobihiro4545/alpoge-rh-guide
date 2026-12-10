import { useState } from 'react';
import type { PrerequisiteItem, PrerequisiteSourceRef } from '../types/content';
import { MathInline } from './Math';
import { RichText } from './MathBlocks';

interface PrerequisitesBoxProps {
  items: PrerequisiteItem[];
  onNavigateSource?: (ref: PrerequisiteSourceRef) => void;
  onExpandChange?: () => void;
}

export function PrerequisitesBox({
  items,
  onNavigateSource,
  onExpandChange
}: PrerequisitesBoxProps) {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  if (items.length === 0) return null;

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
    if (onExpandChange) {
      window.setTimeout(onExpandChange, 20);
    }
  };

  return (
    <div className="prereq-card" role="region" aria-label="必要な前提知識">
      <div className="prereq-card-header">
        <h3 className="prereq-card-title">必要な前提知識</h3>
        <span className="prereq-card-hint">クリックで展開</span>
      </div>
      <ul className="prereq-list">
        {items.map((item) => {
          const isOpen = Boolean(openIds[item.id]);
          const sourceRef = item.sourceRef;
          return (
            <li key={item.id} className="prereq-item">
              <button
                type="button"
                className="prereq-item-btn"
                aria-expanded={isOpen}
                onClick={() => toggleItem(item.id)}
              >
                <span className="prereq-item-name">{item.title}</span>
                <span className="prereq-item-toggle" aria-hidden="true">
                  {isOpen ? '−' : '+'}
                </span>
              </button>
              {isOpen && (
                <div className="prereq-item-body">
                  {item.formulaTex && (
                    <div className="prereq-formula-wrap">
                      <MathInline tex={item.formulaTex} />
                    </div>
                  )}
                  {item.detailParagraphs.map((segs, idx) => (
                    <p key={idx}>
                      <RichText segments={segs} />
                    </p>
                  ))}
                  {sourceRef && onNavigateSource && (
                    <button
                      type="button"
                      className="prereq-source-link"
                      onClick={() => onNavigateSource(sourceRef)}
                    >
                      <span>{sourceRef.label}</span>
                      <span aria-hidden="true">→</span>
                    </button>
                  )}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
