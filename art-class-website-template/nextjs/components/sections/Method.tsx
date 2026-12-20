import type { CSSProperties } from 'react';

/** method: one large paragraph about the school's teaching idea, with three highlighted phrases and a link to the evening section (animation: scene:method-ink) */
export default function Method() {
  return (
    <section id="method" data-8b-section="method" aria-labelledby="method-title">
      <h2 className="m-ring" id="method-title" data-8b-motion="ring" data-8b-enter="86%">
        <span className="m-ring__label m-text-3">our method</span>
        <svg className="m-ring__line" viewBox="0 0 140 56" preserveAspectRatio="none" aria-hidden="true">
          <path d="M118 9C92 1 34 2 12 15C-4 25 6 45 40 51C78 57 128 50 135 31C140 17 118 6 92 6" />
        </svg>
      </h2>
      <p className="md-text m-text-4" data-8b-split="words">Ductus is the scribes' word for <mark className="m-mark" style={{ '--md-at': "6" } as CSSProperties}>the order, direction and speed</mark> of every stroke. We teach drawing and lettering the same way: <mark className="m-mark" style={{ '--md-at': "22" } as CSSProperties}>one mark, then the next</mark>, slowly, at a table of eight, until your hand knows the shape <mark className="m-mark" style={{ '--md-at': "40" } as CSSProperties}>before your head does</mark>. No easels for show, no talent test, just practice that adds up.</p>
      <p className="md-more">
        <a className="m-link" href="#evening">How an evening runs</a>
      </p>
    </section>
  );
}
