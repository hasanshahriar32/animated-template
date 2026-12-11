import type { CSSProperties } from 'react';

/** cut: four traits of the house cut in extra-wide type that stretches as it rises, beside one portrait (animation: scene:cut-ease) */
export default function Cut() {
  return (
    <section id="cut" className="ct" data-8b-section="cut">
      <div className="u-head ct-head">
        <h2 className="m-text-5" data-8b-motion="rise" data-8b-enter="90%" data-8b-split="lines">The Haldane cut</h2>
        <div>
          <p className="m-text">Our house style is close and soft: room where you move, none where you don’t. Four things you will feel before anyone sees them.</p>
        </div>
      </div>
      <div className="ct-body">
        <ol className="ct-list" data-8b-items=":scope > .ct-trait">
          <li className="ct-trait">
            <span className="m-spark" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M12 0C12.7 7.3 16.7 11.3 24 12 16.7 12.7 12.7 16.7 12 24 11.3 16.7 7.3 12.7 0 12 7.3 11.3 11.3 7.3 12 0Z" />
              </svg>
            </span>
            <h3 className="m-text-4 ct-word" style={{ '--len': "13" } as CSSProperties}>Soft shoulder</h3>
            <p className="m-text ct-note">A natural line with light padding, so the coat follows your shoulder instead of building a new one.</p>
          </li>
          <li className="ct-trait">
            <span className="m-spark" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M12 0C12.7 7.3 16.7 11.3 24 12 16.7 12.7 12.7 16.7 12 24 11.3 16.7 7.3 12.7 0 12 7.3 11.3 11.3 7.3 12 0Z" />
              </svg>
            </span>
            <h3 className="m-text-4 ct-word" style={{ '--len': "12" } as CSSProperties}>High armhole</h3>
            <p className="m-text ct-note">Cut close under the arm, so you can reach for a glass without the collar leaving your neck.</p>
          </li>
          <li className="ct-trait">
            <span className="m-spark" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M12 0C12.7 7.3 16.7 11.3 24 12 16.7 12.7 12.7 16.7 12 24 11.3 16.7 7.3 12.7 0 12 7.3 11.3 11.3 7.3 12 0Z" />
              </svg>
            </span>
            <h3 className="m-text-4 ct-word" style={{ '--len': "9" } as CSSProperties}>Long roll</h3>
            <p className="m-text ct-note">A lapel that rolls down to the button rather than being pressed flat.</p>
          </li>
          <li className="ct-trait">
            <span className="m-spark" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M12 0C12.7 7.3 16.7 11.3 24 12 16.7 12.7 12.7 16.7 12 24 11.3 16.7 7.3 12.7 0 12 7.3 11.3 11.3 7.3 12 0Z" />
              </svg>
            </span>
            <h3 className="m-text-4 ct-word" style={{ '--len': "10" } as CSSProperties}>Clean back</h3>
            <p className="m-text ct-note">No drag and no ripple across the shoulders: the balance is set at the second fitting.</p>
          </li>
        </ol>
        <figure className="m-pill ct-photo">
          <img src="https://images.unsplash.com/photo-1594760136382-0c07cc163715?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTh8fG1hbiUyMGluJTIwdGFpbG9yZWQlMjBzdWl0JTIwcG9ydHJhaXR8ZW58MXwxfHx8MTc5MTQwNTExMXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=510&amp;q=60" alt="A man in a pale three-piece suit leaning on a chair" width="3563" height="5062" loading="lazy" />
        </figure>
      </div>
    </section>
  );
}
