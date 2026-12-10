import { useMemo } from 'react';
import katex from 'katex';

interface MathInlineProps {
  tex: string;
}

export function MathInline({ tex }: MathInlineProps) {
  const html = useMemo(
    () =>
      katex.renderToString(tex, {
        displayMode: false,
        throwOnError: false,
        strict: false
      }),
    [tex]
  );

  return <span className="math-inline-wrap" dangerouslySetInnerHTML={{ __html: html }} />;
}

interface MathBlockProps {
  tex: string;
  eqNumber?: string;
  id?: string;
}

export function MathBlock({ tex, eqNumber, id }: MathBlockProps) {
  const html = useMemo(
    () =>
      katex.renderToString(tex, {
        displayMode: true,
        throwOnError: false,
        strict: false
      }),
    [tex]
  );

  return (
    <div className="math-display-row" id={id}>
      <div className="math-display-scroll" dangerouslySetInnerHTML={{ __html: html }} />
      {eqNumber ? <span className="math-eq-number">({eqNumber})</span> : <span aria-hidden="true" />}
    </div>
  );
}
