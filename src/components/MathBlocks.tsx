import type { ReactNode } from 'react';
import type { RichSegment, WorkbenchTab } from '../types/content';
import { MathInline } from './Math';

export function RichText({ segments }: { segments: RichSegment[] }) {
  return (
    <>
      {segments.map((seg, idx) => {
        if (seg.type === 'text') return <span key={idx}>{seg.value}</span>;
        if (seg.type === 'strong') return <strong key={idx}>{seg.value}</strong>;
        return <MathInline key={idx} tex={seg.tex} />;
      })}
    </>
  );
}

interface RefChipProps {
  tab: WorkbenchTab;
  targetId: string;
  label: string;
  variant?: 'note' | 'calc' | 'figure' | 'prereq';
  onOpenTarget: (tab: WorkbenchTab, targetId: string) => void;
}

export function RefChip({
  tab,
  targetId,
  label,
  variant = 'note',
  onOpenTarget
}: RefChipProps) {
  return (
    <button
      type="button"
      className={`ref-chip is-${variant}`}
      onClick={() => onOpenTarget(tab, targetId)}
      title={`右ワークベンチで「${label}」を開く`}
    >
      <span>{label}</span>
      <span className="ref-chip-arrow" aria-hidden="true">
        ▸
      </span>
    </button>
  );
}

interface MathCardProps {
  id: string;
  kind: 'definition' | 'theorem' | 'lemma';
  title: string;
  children: ReactNode;
}

export function MathCard({ id, kind, title, children }: MathCardProps) {
  return (
    <section id={id} className={`math-card is-${kind}`} aria-label={title}>
      <div className="math-card-label">{title}</div>
      <div className="math-card-body">{children}</div>
    </section>
  );
}

interface ProofBlockProps {
  id: string;
  children: ReactNode;
}

export function ProofBlock({ id, children }: ProofBlockProps) {
  return (
    <div id={id} className="proof-block">
      <div className="proof-body">
        <span className="proof-title">証明.</span>
        {children}
      </div>
      <div className="proof-qed-row" aria-label="証明終了">
        <span className="proof-qed" title="証明終了">
          □
        </span>
      </div>
    </div>
  );
}
