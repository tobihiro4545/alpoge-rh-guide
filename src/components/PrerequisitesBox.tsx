import { useState } from 'react';
import type { PrerequisiteItem } from '../types/content';
import { MathInline } from './Math';
import { RichText } from './MathBlocks';

interface PrerequisitesBoxProps {
  items: PrerequisiteItem[];
  highlightedSectionId?: string;
}

export function PrerequisitesBox({ items, highlightedSectionId }: PrerequisitesBoxProps) {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({
    'pre-2-1-dirichlet': true
  });

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="prereq-list-wrap">
      <p className="wb-panel-intro">
        各節の証明で前提とする定理・公式です。項目をクリックするとその場で定義と要点を展開できます。
      </p>
      <ul className="prereq-list">
        {items.map((item) => {
          const isOpen = Boolean(openIds[item.id]);
          const isCurrentSec = highlightedSectionId === item.sectionId;
          return (
            <li
              key={item.id}
              id={item.id}
              className={`prereq-item${isCurrentSec ? ' is-current-section' : ''}`}
            >
              <button
                type="button"
                className="prereq-item-btn"
                aria-expanded={isOpen}
                onClick={() => toggleItem(item.id)}
              >
                <div className="prereq-item-heading">
                  <span className="prereq-sec-tag">{item.sectionLabel}</span>
                  <span className="prereq-item-name">{item.title}</span>
                </div>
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
                  {item.detailParagraphs.map((para, idx) => (
                    <p key={idx}>
                      <RichText segments={para} />
                    </p>
                  ))}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
