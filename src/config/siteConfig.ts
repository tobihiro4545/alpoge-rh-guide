export const siteConfig = {
  siteTitle: 'リーマン予想の証明を段階的に追う',
  siteSubtitle: '1859年の原論文から2026年の証明完結まで、学部生の基礎から一行ずつ',
  /**
   * 読者からの非公開コメント送信先エンドポイント。
   * Vite の環境変数 VITE_FEEDBACK_ENDPOINT で上書き可能。
   * 空文字のままの場合は、ネットワーク送信を行わないローカル確認用のモックモードで動作する。
   */
  feedbackEndpoint:
    (import.meta.env.VITE_FEEDBACK_ENDPOINT as string | undefined)?.trim() ?? '',
  storageKeys: {
    theme: 'rh_guide_theme',
    tocCollapsed: 'rh_guide_toc_collapsed'
  }
} as const;
