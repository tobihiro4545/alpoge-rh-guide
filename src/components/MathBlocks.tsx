import type { ReactNode } from 'react';
import type { RichSegment } from '../types/content';
import { MathInline } from './Math';

export function RichText({
  segments,
  onNavigate
}: {
  segments: RichSegment[];
  onNavigate?: (pageId: string, anchorId?: string, targetDesc?: string) => void;
}) {
  return (
    <>
      {segments.map((seg, idx) => {
        if (seg.type === 'text') return <span key={idx}>{seg.value}</span>;
        if (seg.type === 'strong') return <strong key={idx}>{seg.value}</strong>;
        if (seg.type === 'link') {
          return (
            <a
              key={idx}
              href={`#${seg.anchorId ?? seg.pageId}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate?.(seg.pageId, seg.anchorId, seg.label);
              }}
            >
              {seg.label}
            </a>
          );
        }
        return <MathInline key={idx} tex={seg.tex} />;
      })}
    </>
  );
}

interface ProseBlockProps {
  id: string;
  marginAnchorId?: string;
  children: ReactNode;
}

export function ProseBlock({ id, marginAnchorId, children }: ProseBlockProps) {
  return (
    <div id={id} className="prose-block" data-margin-anchor={marginAnchorId}>
      {children}
    </div>
  );
}

interface MathCardProps {
  id: string;
  kind: 'definition' | 'lemma' | 'theorem' | 'proposition' | 'corollary';
  title: string;
  marginAnchorId?: string;
  children: ReactNode;
}

export function MathCard({ id, kind, title, marginAnchorId, children }: MathCardProps) {
  return (
    <section
      id={id}
      className={`math-card is-${kind}`}
      data-margin-anchor={marginAnchorId}
      aria-label={title}
    >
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

interface CalculationAccordionProps {
  id?: string;
  summary: string;
  children: ReactNode;
}

export function CalculationAccordion({ id, summary, children }: CalculationAccordionProps) {
  return (
    <details id={id} className="calc-accordion">
      <summary className="calc-accordion-summary">
        <span>{summary}</span>
        <span className="calc-accordion-chevron" aria-hidden="true">
          ▶
        </span>
      </summary>
      <div className="calc-accordion-body">{children}</div>
    </details>
  );
}

interface CalloutNoteProps {
  id?: string;
  title: string;
  variant?: 'tip' | 'info' | 'important' | 'note' | 'warning';
  isHistoricalColumn?: boolean;
  marginAnchorId?: string;
  children: ReactNode;
}

export function CalloutNote({
  id,
  title,
  variant = 'tip',
  isHistoricalColumn = false,
  marginAnchorId,
  children
}: CalloutNoteProps) {
  const cls = isHistoricalColumn
    ? 'historical-column'
    : variant === 'important' || variant === 'warning'
      ? 'call-out-note is-important'
      : variant === 'info' || variant === 'note'
        ? 'call-out-note is-info'
        : 'call-out-note';

  return (
    <aside id={id} className={cls} data-margin-anchor={marginAnchorId}>
      {title && <div className="call-out-note-title">{title}</div>}
      <div>{children}</div>
    </aside>
  );
}
