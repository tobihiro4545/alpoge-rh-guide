import { useState, type FormEvent } from 'react';
import { siteConfig } from '../config/siteConfig';
import type { FeedbackCategory, FeedbackPayload, FeedbackTarget } from '../types/content';

interface FeedbackModalProps {
  target: FeedbackTarget;
  onClose: () => void;
}

const CATEGORIES: FeedbackCategory[] = [
  '誤植・表記の指摘',
  '数式・変形の疑問',
  '説明が難しい箇所',
  'その他'
];

export function FeedbackModal({ target, onClose }: FeedbackModalProps) {
  const [category, setCategory] = useState<FeedbackCategory>('数式・変形の疑問');
  const [comment, setComment] = useState('');
  const [replyEmail, setReplyEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedResult, setSubmittedResult] = useState<{
    mode: 'live' | 'mock';
    payload: FeedbackPayload;
  } | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = comment.trim();
    if (!trimmed) {
      setErrorMsg('コメント本文を入力してください。');
      return;
    }

    setErrorMsg(null);
    setSubmitting(true);

    const payload: FeedbackPayload = {
      ...target,
      category,
      comment: trimmed,
      replyEmail: replyEmail.trim() || undefined,
      submittedAt: new Date().toISOString()
    };

    const endpoint = siteConfig.feedbackEndpoint;
    if (!endpoint) {
      // エンドポイント未設定時のローカル確認用モック動作（公開ページには一切保存しない）
      await new Promise((resolve) => window.setTimeout(resolve, 250));
      setSubmitting(false);
      setSubmittedResult({ mode: 'mock', payload });
      return;
    }

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!res.ok) {
        throw new Error(`送信サーバーがステータス ${res.status} を返しました。`);
      }
      setSubmitting(false);
      setSubmittedResult({ mode: 'live', payload });
    } catch (err) {
      setSubmitting(false);
      setErrorMsg(
        err instanceof Error
          ? `送信に失敗しました（${err.message}）。`
          : '送信中に予期しないエラーが発生しました。'
      );
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="feedback-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel">
        <div className="modal-header">
          <h2 className="modal-title" id="feedback-modal-title">
            気になる箇所を著者へ非公開送信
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

        <div className="modal-privacy-note">
          このコメントは著者宛ての受信専用フォームです。送信内容や他の方のコメントが公開ページ上に表示・共有されることは一切ありません。
        </div>

        {submittedResult ? (
          <div>
            <p style={{ fontWeight: 700, marginTop: 0 }}>
              {submittedResult.mode === 'live'
                ? 'フィードバックを著者宛てに送信しました。ありがとうございます。'
                : '【開発モック動作】送信データ（JSON）の生成を確認しました。'}
            </p>
            {submittedResult.mode === 'mock' && (
              <p style={{ fontSize: '13px', color: 'var(--text-sub)', marginTop: 0 }}>
                <code>src/config/siteConfig.ts</code> の <code>feedbackEndpoint</code>{' '}
                または環境変数 <code>VITE_FEEDBACK_ENDPOINT</code>{' '}
                に送信先URLを設定すると、そのまま実サーバーへ POST 送信されます。
              </p>
            )}
            <pre className="payload-preview">
              {JSON.stringify(submittedResult.payload, null, 2)}
            </pre>
            <div className="modal-actions">
              <button type="button" className="btn-primary" onClick={onClose}>
                本文へ戻る
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="feedback-quote-box">
              <div style={{ fontSize: '11.5px', color: 'var(--text-sub)', marginBottom: 4 }}>
                選択・指定した箇所の引用
              </div>
              <div>「{target.quotedText}」</div>
            </div>

            <div className="feedback-meta-pills">
              <span className="feedback-meta-pill">章: {target.chapterTitle}</span>
              <span className="feedback-meta-pill">節: {target.sectionTitle}</span>
              <span className="feedback-meta-pill">ブロックID: {target.blockId}</span>
            </div>

            <div className="form-field">
              <label className="form-label" htmlFor="fb-category">
                コメント種別
              </label>
              <select
                id="fb-category"
                className="form-select"
                value={category}
                onChange={(e) => setCategory(e.target.value as FeedbackCategory)}
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label className="form-label" htmlFor="fb-comment">
                コメント本文（必須）
              </label>
              <textarea
                id="fb-comment"
                className="form-textarea"
                placeholder="例：式 (2.5) から (2.6) へ移る際の変数変換 u = 1/t の符号について、もう少し途中の式がほしいです。"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                required
              />
            </div>

            <div className="form-field">
              <label className="form-label" htmlFor="fb-email">
                返信先メールアドレス（任意・公開されません）
              </label>
              <input
                id="fb-email"
                type="email"
                className="form-input"
                placeholder="name@example.com（回答が必要な場合のみ）"
                value={replyEmail}
                onChange={(e) => setReplyEmail(e.target.value)}
              />
            </div>

            {errorMsg && (
              <p style={{ color: '#DC2626', fontSize: '13px', margin: '6px 0' }}>{errorMsg}</p>
            )}

            <div className="modal-actions">
              <button type="button" className="btn-secondary" onClick={onClose}>
                キャンセル
              </button>
              <button type="submit" className="btn-primary" disabled={submitting}>
                {submitting ? '送信中...' : '非公開で送信する'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
