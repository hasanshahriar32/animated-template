import type { CSSProperties } from 'react';

/** words: giant struck word Fine, the heading "is not a feeling.", a wall of 24 feeling words and a footnote (animation: scene:fine) */
export default function Words() {
  return (
    <section id="words" className="wd" data-8b-section="words">
      <h2 className="wd-title">
        <span className="wd-word m-text-3" style={{ '--len': "4" } as CSSProperties}>Fine<span className="wd-strike" /></span>
        {" "}
        <span className="m-text-2 wd-sub"><span className="m-text-2__line">is not</span> <span className="m-text-2__line">a feeling.</span></span>
      </h2>
      {" "}
      <span className="wd-ast">
        <svg className="m-ast" viewBox="-50 -50 100 100" aria-hidden="true" focusable="false">
          <path d="M-8-48h16v96h-16z" />
          <path d="M-8-48h16v96h-16z" transform="rotate(60)" />
          <path d="M-8-48h16v96h-16z" transform="rotate(-60)" />
        </svg>
      </span>
      {" "}
      <ul className="wd-wall" data-8b-items=":scope > li" data-face="fine" aria-label="Words members learn to use instead">
        <li className="wd-cell">
          <span className="wd-cell__w m-text-4">Disappointed</span>
        </li>
        <li className="wd-cell">
          <span className="wd-cell__w m-text-4">Restless</span>
        </li>
        <li className="wd-cell">
          <span className="wd-cell__w m-text-4">Proud</span>
        </li>
        <li className="wd-cell">
          <span className="wd-cell__w m-text-4">Left out</span>
        </li>
        <li className="wd-cell">
          <span className="wd-cell__w m-text-4">Relieved</span>
        </li>
        <li className="wd-cell">
          <span className="wd-cell__w m-text-4">Tender</span>
        </li>
        <li className="wd-cell">
          <span className="wd-cell__w m-text-4">Jealous</span>
        </li>
        <li className="wd-cell">
          <span className="wd-cell__w m-text-4">Hopeful</span>
        </li>
        <li className="wd-cell">
          <span className="wd-cell__w m-text-4">Embarrassed</span>
        </li>
        <li className="wd-cell">
          <span className="wd-cell__w m-text-4">Grateful</span>
        </li>
        <li className="wd-cell">
          <span className="wd-cell__w m-text-4">Tense</span>
        </li>
        <li className="wd-cell">
          <span className="wd-cell__w m-text-4">Lonely</span>
        </li>
        <li className="wd-cell">
          <span className="wd-cell__w m-text-4">Curious</span>
        </li>
        <li className="wd-cell">
          <span className="wd-cell__w m-text-4">Ashamed</span>
        </li>
        <li className="wd-cell">
          <span className="wd-cell__w m-text-4">Calm</span>
        </li>
        <li className="wd-cell">
          <span className="wd-cell__w m-text-4">Irritated</span>
        </li>
        <li className="wd-cell">
          <span className="wd-cell__w m-text-4">Excited</span>
        </li>
        <li className="wd-cell">
          <span className="wd-cell__w m-text-4">Nostalgic</span>
        </li>
        <li className="wd-cell">
          <span className="wd-cell__w m-text-4">Hurt</span>
        </li>
        <li className="wd-cell">
          <span className="wd-cell__w m-text-4">Brave</span>
        </li>
        <li className="wd-cell">
          <span className="wd-cell__w m-text-4">Bored</span>
        </li>
        <li className="wd-cell">
          <span className="wd-cell__w m-text-4">Content</span>
        </li>
        <li className="wd-cell">
          <span className="wd-cell__w m-text-4">Worried</span>
        </li>
        <li className="wd-cell">
          <span className="wd-cell__w m-text-4">Moved</span>
        </li>
      </ul>
      <p className="m-text-5 wd-note">* Most people get through a week on three feeling words: fine, stressed, tired. Members leave the course with thirty, and use them.</p>
    </section>
  );
}
