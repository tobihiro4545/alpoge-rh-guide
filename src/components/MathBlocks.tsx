import type { ReactNode } from 'react';

export interface CommentLaunchPayload {
  blockId: string;
  sectionId: string;
  blockLabel: string;
  excerpt: string;
}

interface BlockBaseProps {
  id: string;
  sectionId: string;
  label: string;
  excerpt: string;
  marginAnchorId?: string;
  onRequestComment: (payload: CommentLaunchPayload) => void;
  children: ReactNode;
}

function CommentTriggerButton({
  blockId,
  sectionId,
  label,
  excerpt,
  onRequestComment
}: {
  blockId: string;
  sectionId: string;
  label: string;
  excerpt: string;
  onRequestComment: (payload: CommentLaunchPayload) => void;
}) {
  return (
    <button
      type="button"
      className="block-comment-trigger"
      title="この箇所に非公開コメントを送る"
      aria-label={`${label} に非公開コメントを送る`}
      onClick={() =>
        onRequestComment({
          blockId,
          sectionId,
          blockLabel: label,
          excerpt
        })
      }
    >
      <span aria-hidden="true">💬</span>
      <span>コメント</span>
    </button>
  );
}

interface ProseBlockProps extends BlockBaseProps {}

export function ProseBlock({
  id,
  sectionId,
  label,
  excerpt,
  marginAnchorId,
  onRequestComment,
  children
}: ProseBlockProps) {
  return (
    <div
      id={id}
      className="commentable-block prose-block"
      data-block-id={id}
      data-section-id={sectionId}
      data-block-label={label}
      data-margin-anchor={marginAnchorId}
    >
      <CommentTriggerButton
        blockId={id}
        sectionId={sectionId}
        label={label}
        excerpt={excerpt}
        onRequestComment={onRequestComment}
      />
      {children}
    </div>
  );
}

interface MathCardProps extends BlockBaseProps {
  kind: 'definition' | 'theorem' | 'lemma';
  title: string;
}

export function MathCard({
  id,
  sectionId,
  kind,
  title,
  label,
  excerpt,
  marginAnchorId,
  onRequestComment,
  children
}: MathCardProps) {
  return (
    <section
      id={id}
      className={`commentable-block math-card is-${kind}`}
      data-block-id={id}
      data-section-id={sectionId}
      data-block-label={title}
      data-margin-anchor={marginAnchorId}
      aria-label={title}
    >
      <CommentTriggerButton
        blockId={id}
        sectionId={sectionId}
        label={label}
        excerpt={excerpt}
        onRequestComment={onRequestComment}
      />
      <div className="math-card-label">{title}</div>
      <div className="math-card-body">{children}</div>
    </section>
  );
}

export function ProofBlock({
  id,
  sectionId,
  label,
  excerpt,
  onRequestComment,
  children
}: BlockBaseProps) {
  return (
    <div
      id={id}
      className="commentable-block proof-block"
      data-block-id={id}
      data-section-id={sectionId}
      data-block-label={label}
    >
      <CommentTriggerButton
        blockId={id}
        sectionId={sectionId}
        label={label}
        excerpt={excerpt}
        onRequestComment={onRequestComment}
      />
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
  id: string;
  sectionId: string;
  summary: string;
  children: ReactNode;
}

export function CalculationAccordion({ id, sectionId, summary, children }: CalculationAccordionProps) {
  return (
    <details
      id={id}
      className="calc-accordion"
      data-block-id={id}
      data-section-id={sectionId}
      data-block-label={summary}
    >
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

interface CalloutNoteProps extends BlockBaseProps {
  title: string;
}

export function CalloutNote({
  id,
  sectionId,
  title,
  label,
  excerpt,
  marginAnchorId,
  onRequestComment,
  children
}: CalloutNoteProps) {
  return (
    <aside
      id={id}
      className="commentable-block call-out-note"
      data-block-id={id}
      data-section-id={sectionId}
      data-block-label={label}
      data-margin-anchor={marginAnchorId}
    >
      <CommentTriggerButton
        blockId={id}
        sectionId={sectionId}
        label={label}
        excerpt={excerpt}
        onRequestComment={onRequestComment}
      />
      <div className="call-out-note-title">{title}</div>
      <div>{children}</div>
    </aside>
  );
}
