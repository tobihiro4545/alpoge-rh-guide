import type { MarginNoteItem } from '../types/content';
import { parseInlineTokens } from '../utils/markdownParser';
import { renderCompactBlocks, renderInlineTokens } from './MarkdownRenderer';

interface MarginNoteCardProps {
  note: MarginNoteItem;
  currentPageId: string;
  inline?: boolean;
  inlineBodyId?: string;
  onNavigate: (pageId: string, anchorId?: string, targetDesc?: string) => void;
}

function MarginNoteBody({
  note,
  currentPageId,
  onNavigate
}: {
  note: MarginNoteItem;
  currentPageId: string;
  onNavigate: (pageId: string, anchorId?: string, targetDesc?: string) => void;
}) {
  return (
    <>
      <div className="margin-note-header">
        <span className="margin-note-num">注 {note.markerNumber}</span>
        <span className="margin-note-cat">
          {renderInlineTokens(parseInlineTokens(note.categoryLabel), currentPageId, onNavigate)}
        </span>
      </div>
      <h4 className="margin-note-title">
        {renderInlineTokens(note.quoteTokens, currentPageId, onNavigate)}
      </h4>
      {renderCompactBlocks(note.blocks, currentPageId, onNavigate)}
    </>
  );
}

export function MarginNoteCard({
  note,
  currentPageId,
  inline = false,
  inlineBodyId,
  onNavigate
}: MarginNoteCardProps) {
  if (inline) {
    return (
      <details className="margin-note-card is-inline">
        <summary className="margin-note-summary">
          <span className="margin-note-num">注 {note.markerNumber}</span>
          <span>
            {renderInlineTokens(parseInlineTokens(note.categoryLabel), currentPageId, onNavigate)}：
            {renderInlineTokens(note.quoteTokens, currentPageId, onNavigate)}
          </span>
        </summary>
        <div id={import.meta.env.SSR ? inlineBodyId : undefined} style={{ marginTop: 10 }}>
          {renderCompactBlocks(note.blocks, currentPageId, onNavigate)}
        </div>
      </details>
    );
  }

  return (
    <aside className="margin-note-card" aria-label={`マージンノート ${note.markerNumber}`}>
      <MarginNoteBody note={note} currentPageId={currentPageId} onNavigate={onNavigate} />
    </aside>
  );
}
