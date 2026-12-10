interface SelectionFeedbackButtonProps {
  x: number;
  y: number;
  onClick: () => void;
}

export function SelectionFeedbackButton({ x, y, onClick }: SelectionFeedbackButtonProps) {
  return (
    <button
      type="button"
      className="selection-feedback-btn"
      style={{ left: `${x}px`, top: `${y}px` }}
      onMouseDown={(e) => {
        // テキスト選択の解除を防ぐ
        e.preventDefault();
      }}
      onClick={onClick}
    >
      💬 この箇所にコメントを送る
    </button>
  );
}
