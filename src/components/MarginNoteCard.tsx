import type { MarginNoteItem } from '../types/content';
import { RichText } from './MathBlocks';

interface MarginNoteCardProps {
  note: MarginNoteItem;
  inline?: boolean;
}

function ThetaInversionMiniSvg() {
  return (
    <div className="margin-note-svg-box">
      <svg
        className="margin-note-svg"
        viewBox="0 0 260 124"
        role="img"
        aria-label="テータ関数の反転 u から 1/u の概念図"
      >
        <rect x="0" y="0" width="260" height="124" fill="transparent" />
        {/* 軸 */}
        <line x1="24" y1="96" x2="246" y2="96" stroke="var(--text-sub)" strokeWidth="1.2" />
        <line x1="28" y1="102" x2="28" y2="14" stroke="var(--text-sub)" strokeWidth="1.2" />
        {/* u=1 の境界線 */}
        <line
          x1="98"
          y1="16"
          x2="98"
          y2="96"
          stroke="var(--accent)"
          strokeWidth="1.3"
          strokeDasharray="3,3"
        />
        {/* 0 < u < 1 の領域塗り */}
        <rect x="28" y="18" width="70" height="78" fill="var(--critical-strip-fill)" />
        {/* theta(u) - 1 の曲線 */}
        <path
          d="M 35 18 Q 50 56 98 72 Q 146 86 240 94"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="2.3"
        />
        {/* 折り返し矢印 */}
        <path
          d="M 62 36 C 84 20, 128 20, 158 42"
          fill="none"
          stroke="var(--critical-line-stroke)"
          strokeWidth="1.7"
          strokeDasharray="3,2"
        />
        <polygon points="158,42 150,41 155,34" fill="var(--critical-line-stroke)" />
        <text x="72" y="23" fontSize="11" fill="var(--critical-line-stroke)" fontWeight="bold">
          u ↦ 1/u で反転
        </text>
        <text x="93" y="112" fontSize="11.5" fill="var(--accent)" fontWeight="bold">
          1
        </text>
        <text x="24" y="112" fontSize="11.5" fill="var(--text-sub)">
          0
        </text>
        <text x="234" y="112" fontSize="11.5" fill="var(--text-sub)">
          u
        </text>
        <text x="140" y="76" fontSize="11" fill="var(--text-sub)">
          e^(-πu) で急減少
        </text>
      </svg>
    </div>
  );
}

function MarginNoteBody({ note }: { note: MarginNoteItem }) {
  return (
    <>
      <div className="margin-note-header">
        <span className="margin-note-num">注 {note.markerNumber}</span>
        <span className="margin-note-cat">{note.categoryLabel}</span>
      </div>
      <h4 className="margin-note-title">{note.title}</h4>
      {note.hasThetaInversionFigure && <ThetaInversionMiniSvg />}
      {note.paragraphs.map((segs, idx) => (
        <p key={idx}>
          <RichText segments={segs} />
        </p>
      ))}
    </>
  );
}

export function MarginNoteCard({ note, inline = false }: MarginNoteCardProps) {
  if (inline) {
    return (
      <details className="margin-note-card is-inline">
        <summary className="margin-note-summary">
          <span className="margin-note-num">注 {note.markerNumber}</span>
          <span>
            {note.categoryLabel}：{note.title}
          </span>
        </summary>
        <div style={{ marginTop: 10 }}>
          {note.hasThetaInversionFigure && <ThetaInversionMiniSvg />}
          {note.paragraphs.map((segs, idx) => (
            <p key={idx}>
              <RichText segments={segs} />
            </p>
          ))}
        </div>
      </details>
    );
  }

  return (
    <aside className="margin-note-card" aria-label={`マージンノート ${note.markerNumber}`}>
      <MarginNoteBody note={note} />
    </aside>
  );
}
