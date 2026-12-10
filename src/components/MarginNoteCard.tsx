import type { MarginNoteItem } from '../types/content';

interface MarginNoteCardProps {
  note: MarginNoteItem;
  inline?: boolean;
}

function ThetaInversionMiniSvg() {
  return (
    <div className="margin-note-svg-box">
      <svg
        viewBox="0 0 240 112"
        width="100%"
        height="auto"
        role="img"
        aria-label="テータ関数の反転 u から 1/u の概念図"
      >
        <rect x="0" y="0" width="240" height="112" fill="transparent" />
        {/* 軸 */}
        <line x1="24" y1="88" x2="226" y2="88" stroke="var(--text-sub)" strokeWidth="1.2" />
        <line x1="28" y1="94" x2="28" y2="12" stroke="var(--text-sub)" strokeWidth="1.2" />
        {/* u=1 の境界線 */}
        <line
          x1="92"
          y1="14"
          x2="92"
          y2="88"
          stroke="var(--accent)"
          strokeWidth="1.3"
          strokeDasharray="3,3"
        />
        {/* 0 < u < 1 の領域塗り */}
        <rect x="28" y="16" width="64" height="72" fill="var(--critical-strip-fill)" />
        {/* theta(u) - 1 の曲線（u -> 0 で発散、u >= 1 で急減少） */}
        <path
          d="M 35 16 Q 48 50 92 66 Q 134 79 220 86"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="2.2"
        />
        {/* 折り返し矢印 */}
        <path
          d="M 60 32 C 80 18, 120 18, 146 38"
          fill="none"
          stroke="var(--critical-line-stroke)"
          strokeWidth="1.6"
          strokeDasharray="3,2"
        />
        <polygon points="146,38 139,37 144,31" fill="var(--critical-line-stroke)" />
        <text x="68" y="21" fontSize="10" fill="var(--critical-line-stroke)" fontWeight="bold">
          u ↦ 1/u で反転
        </text>
        <text x="87" y="102" fontSize="10.5" fill="var(--accent)" fontWeight="bold">
          1
        </text>
        <text x="24" y="102" fontSize="10.5" fill="var(--text-sub)">
          0
        </text>
        <text x="214" y="102" fontSize="10.5" fill="var(--text-sub)">
          u
        </text>
        <text x="128" y="70" fontSize="10" fill="var(--text-sub)">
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
      {note.paragraphs.map((p, idx) => (
        <p key={idx}>{p}</p>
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
        <div style={{ marginTop: 8 }}>
          {note.hasThetaInversionFigure && <ThetaInversionMiniSvg />}
          {note.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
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
