import type { CSSProperties } from 'react';

/** guides: table guides: label, heading, paragraph and a photo with a quarter tile, beside four numbered steps */
export default function Guides() {
  return (
    <section id="guides" data-8b-section="guides" aria-labelledby="guides-title">
      <div className="gd-intro">
        <p className="m-echo" style={{ '--len': "12" } as CSSProperties} data-8b-motion="slice" data-8b-enter="85%">Table guides</p>
        <h2 className="m-text-4" id="guides-title">We read the rulebook so you don't have to</h2>
        <p className="m-text-6">There is a guide in every room. They have played everything on the shelves at least twice, and teaching you is part of the table fee.</p>
        <div className="gd-photo-row">
          <span className="m-shape gd-photo" data-corner="tr">
            <img src="https://images.unsplash.com/photo-1676562330796-593b68d44e20?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8ZnJpZW5kcyUyMHBsYXlpbmclMjBib2FyZCUyMGdhbWUlMjB0YWJsZXxlbnwxfDB8fHwxNzkxNDU0MTU3fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=760&amp;q=60" width="1600" height="900" alt="A guide shuffling a deck of game cards over a laid-out board" loading="lazy" style={{ objectPosition: "58% 50%" }} />
          </span>
          {" "}
          <span className="gd-mark" aria-hidden="true">
            <span className="m-shape" data-corner="bl" data-8b-motion="turn" style={{ '--turn-rotate-from': "-90deg" } as CSSProperties} />
          </span>
        </div>
      </div>
      <ol className="gd-steps" data-8b-items=":scope > li">
        <li className="gd-step" data-8b-motion="deal" data-8b-enter="90%" data-side="right">
          <span className="gd-pillar">
            <span className="m-text-5">01</span>
          </span>
          {" "}
          <div className="gd-body">
            <h3 className="m-text-5">Tell us who's playing</h3>
            <p className="m-text">How many of you, how long you've got, and whether anyone has played anything heavier than snap.</p>
          </div>
        </li>
        <li className="gd-step" data-8b-motion="deal" data-8b-enter="90%" data-side="right">
          <span className="gd-pillar">
            <span className="m-text-5">02</span>
          </span>
          {" "}
          <div className="gd-body">
            <h3 className="m-text-5">Pick from three</h3>
            <p className="m-text">Your guide brings three boxes that fit your table. Nobody has to browse seven hundred spines.</p>
          </div>
        </li>
        <li className="gd-step" data-8b-motion="deal" data-8b-enter="90%" data-side="right">
          <span className="gd-pillar">
            <span className="m-text-5">03</span>
          </span>
          {" "}
          <div className="gd-body">
            <h3 className="m-text-5">Play the first round together</h3>
            <p className="m-text">They set up, explain the goal in a minute and play the opening turns with you until it clicks.</p>
          </div>
        </li>
        <li className="gd-step" data-8b-motion="deal" data-8b-enter="90%" data-side="right">
          <span className="gd-pillar">
            <span className="m-text-5">04</span>
          </span>
          {" "}
          <div className="gd-body">
            <h3 className="m-text-5">Raise the flag card</h3>
            <p className="m-text">Every table has one. Stand it up when a rule starts an argument and a guide comes over to settle it.</p>
          </div>
        </li>
      </ol>
    </section>
  );
}
