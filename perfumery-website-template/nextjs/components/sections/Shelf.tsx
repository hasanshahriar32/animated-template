import type { CSSProperties } from 'react';

/** shelf: a text about a room with no window or sign, a booking button and a photo of a curved bench of bottles */
export default function Shelf() {
  return (
    <section id="shelf" data-8b-section="shelf" aria-labelledby="shelf-title">
      <svg className="sh-thread" viewBox="0 0 1440 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true" data-8b-motion="thread">
        <path pathLength="1" d="M-20 120 C 240 60, 520 160, 600 300 S 420 560, 700 640 S 1260 520, 1180 760 S 900 1040, 1460 960" />
      </svg>
      {" "}
      <div className="sh-copy">
        <h2 className="sh-title m-text-2" id="shelf-title" data-8b-motion="rise" data-8b-split="lines"><span className="sh-title__a">No Window,</span> <span className="sh-title__b">No Sign</span></h2>
        <p className="sh-lead m-text-5">The shop is one room up a stair in Leith.</p>
        <p className="sh-text m-text">There are <span className="sh-num">41</span> scents on the shelf at the moment, from eleven small houses and our own bench. None of them is on display. They live in a cabinet of numbered drawers and come out one strip at a time, so the room smells of nothing until you ask.</p>
        <div className="sh-act">
          <p className="m-text-3" data-8b-motion="settle" data-8b-enter="90%">
            <span style={{ '--m-text-3-i': "0" } as CSSProperties}>Ring the</span>
            <span style={{ '--m-text-3-i': "1" } as CSSProperties}>brass bell</span>
            <span style={{ '--m-text-3-i': "2" } as CSSProperties}>on the landing /</span>
          </p>
          {" "}
          <a className="m-btn-2" href="#visit">
            <span className="m-btn-2__label">See if a seat is free</span>
            <span className="m-btn-2__dot" aria-hidden="true" />
          </a>
        </div>
      </div>
      <figure className="sh-photo">
        <img src="https://images.unsplash.com/photo-1533414765079-4bb015a31395?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8cGVyZnVtZSUyMHNob3AlMjBzaGVsdmVzJTIwYm90dGxlc3xlbnwxfDB8fHwxNzkxNDQwMDM0fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=750&q=60" width="1600" height="1066" alt="A curved bench of hundreds of small amber bottles around a perfumer's chair" loading="lazy" />
        {" "}
        <figcaption className="m-text-4">The bench at the back</figcaption>
      </figure>
    </section>
  );
}
