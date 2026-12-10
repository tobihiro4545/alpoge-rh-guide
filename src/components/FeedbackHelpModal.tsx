interface FeedbackHelpModalProps {
  onClose: () => void;
}

export function FeedbackHelpModal({ onClose }: FeedbackHelpModalProps) {
  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="help-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel">
        <div className="modal-header">
          <h2 className="modal-title" id="help-modal-title">
            「気になる箇所つまみ出しコメント」の使い方
          </h2>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="閉じる"
          >
            ×
          </button>
        </div>

        <p style={{ marginTop: 0 }}>
          この解説書は段階的に執筆・改訂を進めています。読み進める中で「式変形が追いにくい」「誤植を見つけた」「ここが腑に落ちない」と感じた箇所があれば、次の 2 通りの方法で著者へ直接お知らせいただけます。
        </p>

        <ol style={{ paddingLeft: '1.3rem', marginBottom: '16px' }}>
          <li style={{ marginBottom: '10px' }}>
            <strong>文章や数式をドラッグして選ぶ：</strong>
            気になる箇所を選択すると、すぐ近くに「💬 この箇所にコメントを送る」ボタンが浮かびます。クリックすると選択テキストと章・節・ブロック番号が自動入力された送信画面が開きます。
          </li>
          <li>
            <strong>各ブロック右上の「💬 コメント」を押す：</strong>
            定義・定理・証明・各段落の右上にあるボタンからも、そのブロック全体を指定してコメントを送ることができます。
          </li>
        </ol>

        <div className="modal-privacy-note">
          送られた内容は著者の改善メモとしてのみ受け取られ、ウェブページ上に公開・掲載されることは一切ありません。
        </div>

        <div className="modal-actions">
          <button type="button" className="btn-primary" onClick={onClose}>
            閉じる
          </button>
        </div>
      </div>
    </div>
  );
}
