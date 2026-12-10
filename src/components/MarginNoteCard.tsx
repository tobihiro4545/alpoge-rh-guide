import type { MarginNoteItem } from '../types/content';
import { RichText } from './MathBlocks';

interface MarginNoteCardProps {
  note: MarginNoteItem;
  inline?: boolean;
  onNavigate?: (pageId: string, anchorId?: string, targetDesc?: string) => void;
}

function MarginNoteBody({
  note,
  onNavigate
}: {
  note: MarginNoteItem;
  onNavigate?: (pageId: string, anchorId?: string, targetDesc?: string) => void;
}) {
  return (
    <>
      <div className="margin-note-header">
        <span className="margin-note-num">注 {note.markerNumber}</span>
        <span className="margin-note-cat">{note.categoryLabel}</span>
      </div>
      <h4 className="margin-note-title">
        <RichText segments={note.quoteSegments} />
      </h4>
      {note.paragraphs.map((segs, idx) => (
        <p key={idx}>
          <RichText segments={segs} onNavigate={onNavigate} />
        </p>
      ))}
    </>
  );
}

export function MarginNoteCard({ note, inline = false, onNavigate }: MarginNoteCardProps) {
  if (inline) {
    return (
      <details className="margin-note-card is-inline">
        <summary className="margin-note-summary">
          <span className="margin-note-num">注 {note.markerNumber}</span>
          <span>
            {note.categoryLabel}：<RichText segments={note.quoteSegments} />
          </span>
        </summary>
        <div style={{ marginTop: 10 }}>
          {note.paragraphs.map((segs, idx) => (
            <p key={idx}>
              <RichText segments={segs} onNavigate={onNavigate} />
            </p>
          ))}
        </div>
      </details>
    );
  }

  return (
    <aside className="margin-note-card" aria-label={`マージンノート ${note.markerNumber}`}>
      <MarginNoteBody note={note} onNavigate={onNavigate} />
    </aside>
  );
}
