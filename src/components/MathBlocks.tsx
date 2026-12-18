import type { ReactNode } from 'react';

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
  title: ReactNode;
  ariaLabel?: string;
  marginAnchorId?: string;
  children: ReactNode;
}

export function MathCard({
  id,
  kind,
  title,
  ariaLabel,
  marginAnchorId,
  children
}: MathCardProps) {
  const accessibleLabel = ariaLabel ?? (typeof title === 'string' ? title : undefined);
  return (
    <section
      id={id}
      className={`math-card is-${kind}`}
      data-margin-anchor={marginAnchorId}
      aria-label={accessibleLabel}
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
  summary: ReactNode;
  defaultOpen?: boolean;
  children: ReactNode;
}

export function CalculationAccordion({
  id,
  summary,
  defaultOpen = false,
  children
}: CalculationAccordionProps) {
  return (
    <details id={id} className="calc-accordion" open={defaultOpen || undefined}>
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
  title?: ReactNode;
  ariaLabel?: string;
  variant?: 'tip' | 'info' | 'important' | 'note' | 'warning';
  isHistoricalColumn?: boolean;
  marginAnchorId?: string;
  children: ReactNode;
}

export function CalloutNote({
  id,
  title,
  ariaLabel,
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
  const accessibleLabel =
    ariaLabel ?? (typeof title === 'string' && title.trim() ? title : undefined);

  return (
    <aside
      id={id}
      className={cls}
      data-margin-anchor={marginAnchorId}
      aria-label={accessibleLabel}
    >
      {title && <div className="call-out-note-title">{title}</div>}
      <div>{children}</div>
    </aside>
  );
}
