import type { CSSProperties } from 'react';

/** words: four couples' notes as colour cards that stack like a deck (animation: scene:words) */
export default function Words() {
  return (
    <section id="words" className="words" data-8b-section="words">
      <div className="words__head l-grid">
        <h2 className="m-text-4" data-8b-motion="rise" data-8b-split="lines">In their words</h2>
      </div>
      <div className="words__stack" data-8b-items=":scope > .quote" data-8b-fixed="4">
        <figure className="quote quote--orange l-grid" style={{ '--quote-step': "0" } as CSSProperties}>
          <blockquote>
            <p className="m-text-6">We gave Nell a spreadsheet with forty tabs. She gave us back one page and a time to decide about the rain. It rained, and we never got wet.</p>
          </blockquote>
          <figcaption className="m-text-5">Amara &amp; Joe<span className="m-text-2">Orchard wedding, Bruton</span></figcaption>
        </figure>
        <figure className="quote quote--black l-grid" style={{ '--quote-step': "1" } as CSSProperties}>
          <blockquote>
            <p className="m-text-6">By the afternoon Theo knew the name of every aunt, and which two of them should not sit together.</p>
          </blockquote>
          <figcaption className="m-text-5">Hattie &amp; Sol<span className="m-text-2">Walled garden, Frome</span></figcaption>
        </figure>
        <figure className="quote quote--grey l-grid" style={{ '--quote-step': "2" } as CSSProperties}>
          <blockquote>
            <p className="m-text-6">The flowers were cut the evening before and still had the cold of the field in them.</p>
          </blockquote>
          <figcaption className="m-text-5">Ines &amp; Rowan<span className="m-text-2">Hay meadow, Wiltshire</span></figcaption>
        </figure>
        <figure className="quote quote--white l-grid" style={{ '--quote-step': "3" } as CSSProperties}>
          <blockquote>
            <p className="m-text-6">We were guests at our own wedding. That was the whole brief, and they did it.</p>
          </blockquote>
          <figcaption className="m-text-5">Mei &amp; Callum<span className="m-text-2">Kitchen garden, Bath</span></figcaption>
        </figure>
      </div>
    </section>
  );
}
