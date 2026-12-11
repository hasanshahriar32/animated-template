import type { CSSProperties } from 'react';

/** talk: six customer quotes as stickers thrown on a table that settle into two columns (animation: scene:talk) */
export default function Talk() {
  return (
    <section id="talk" className="tk" data-8b-section="talk" aria-labelledby="talk-title">
      <h2 id="talk-title" className="m-text-2 tk-title">Said at the counter.</h2>
      <div className="tk-board" data-8b-items=":scope > .tk-quote">
        <figure className="tk-quote m-surface" style={{ '--talk-figure-tk-quote-translate-from': "-190px", '--talk-figure-tk-quote-translate-from-2': "90px", '--talk-figure-tk-quote-rotate-from': "-13deg", '--talk-figure-tk-quote-translate-from-m': "-57px", '--talk-figure-tk-quote-translate-from-2-m': "27px", '--talk-figure-tk-quote-rotate-from-m': "-7.8deg" } as CSSProperties}>
          <blockquote>
            <p className="m-text-7">Crispy edges like lace, and a bun that doesn't give up halfway.</p>
          </blockquote>
          <figcaption className="m-text-8">Ailsa, Dennistoun</figcaption>
        </figure>
        <figure className="tk-quote m-surface" style={{ '--talk-figure-tk-quote-translate-from': "170px", '--talk-figure-tk-quote-translate-from-2': "40px", '--talk-figure-tk-quote-rotate-from': "11deg", '--talk-figure-tk-quote-translate-from-m': "51px", '--talk-figure-tk-quote-translate-from-2-m': "12px", '--talk-figure-tk-quote-rotate-from-m': "6.6deg" } as CSSProperties}>
          <blockquote>
            <p className="m-text-7">I asked for extra brine and nobody blinked. That's my place now.</p>
          </blockquote>
          <figcaption className="m-text-8">Tom, Partick</figcaption>
        </figure>
        <figure className="tk-quote m-surface" style={{ '--talk-figure-tk-quote-translate-from': "-120px", '--talk-figure-tk-quote-translate-from-2': "150px", '--talk-figure-tk-quote-rotate-from': "9deg", '--talk-figure-tk-quote-translate-from-m': "-36px", '--talk-figure-tk-quote-translate-from-2-m': "45px", '--talk-figure-tk-quote-rotate-from-m': "5.4deg" } as CSSProperties}>
          <blockquote>
            <p className="m-text-7">The Hot Hen made me late for a train, and I would do it again.</p>
          </blockquote>
          <figcaption className="m-text-8">Priya, Shawlands</figcaption>
        </figure>
        <figure className="tk-quote m-surface" style={{ '--talk-figure-tk-quote-translate-from': "210px", '--talk-figure-tk-quote-translate-from-2': "110px", '--talk-figure-tk-quote-rotate-from': "-10deg", '--talk-figure-tk-quote-translate-from-m': "63px", '--talk-figure-tk-quote-translate-from-2-m': "33px", '--talk-figure-tk-quote-rotate-from-m': "-6deg" } as CSSProperties}>
          <blockquote>
            <p className="m-text-7">Booth for six, nine of us, two Little Smashes each. No regrets.</p>
          </blockquote>
          <figcaption className="m-text-8">Callum, Govanhill</figcaption>
        </figure>
        <figure className="tk-quote m-surface" style={{ '--talk-figure-tk-quote-translate-from': "-60px", '--talk-figure-tk-quote-translate-from-2': "190px", '--talk-figure-tk-quote-rotate-from': "15deg", '--talk-figure-tk-quote-translate-from-m': "-18px", '--talk-figure-tk-quote-translate-from-2-m': "57px", '--talk-figure-tk-quote-rotate-from-m': "9deg" } as CSSProperties}>
          <blockquote>
            <p className="m-text-7">Pickle Club on a Monday is the best thing on Example Street.</p>
          </blockquote>
          <figcaption className="m-text-8">Mairi, Merchant City</figcaption>
        </figure>
        <figure className="tk-quote m-surface" style={{ '--talk-figure-tk-quote-translate-from': "140px", '--talk-figure-tk-quote-translate-from-2': "170px", '--talk-figure-tk-quote-rotate-from': "-8deg", '--talk-figure-tk-quote-translate-from-m': "42px", '--talk-figure-tk-quote-translate-from-2-m': "51px", '--talk-figure-tk-quote-rotate-from-m': "-4.8deg" } as CSSProperties}>
          <blockquote>
            <p className="m-text-7">My dad asked for a knife and fork. They gave him more napkins.</p>
          </blockquote>
          <figcaption className="m-text-8">Jonah, Finnieston</figcaption>
        </figure>
      </div>
    </section>
  );
}
