import type { CSSProperties } from 'react';

/** playtest: prototype night: a photo, label, heading and a slip with Bring, We supply and Sign up */
export default function Playtest() {
  return (
    <section id="playtest" data-8b-section="playtest" aria-labelledby="playtest-title">
      <span className="m-shape pt-photo" data-corner="tr">
        <img src="https://images.unsplash.com/photo-1729710877311-0e8e70bf820b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MjF8fHBhcGVyJTIwcHJvdG90eXBlJTIwY2FyZHMlMjBza2V0Y2h8ZW58MXwwfHx8MTc5MTQ1NDIwMHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=750&amp;q=60" width="1600" height="1067" alt="A hand drawing on blank square cards with a pencil" loading="lazy" style={{ objectPosition: "30% 50%" }} />
      </span>
      {" "}
      <div className="pt-copy">
        <p className="m-echo" style={{ '--len': "15" } as CSSProperties} data-8b-motion="slice" data-8b-enter="85%">Prototype night</p>
        <h2 className="m-text-4" id="playtest-title">Bring the game you haven't finished</h2>
        <div className="pt-slip">
          <span className="pt-pillar" aria-hidden="true" />
          {" "}
          <div className="pt-cols" data-8b-items=":scope > div">
            <div data-8b-motion="deal" data-8b-enter="90%">
              <h3 className="m-text-5">Bring</h3>
              <p className="m-text">A playable draft — paper, pens and sticky tape are fine — and a one-line pitch we can read to the room.</p>
            </div>
            <div data-8b-motion="deal" data-8b-enter="90%">
              <h3 className="m-text-5">We supply</h3>
              <p className="m-text">A table for the evening, six players who have never seen your game and a free coffee for the designer.</p>
            </div>
            <div data-8b-motion="deal" data-8b-enter="90%">
              <h3 className="m-text-5">Sign up</h3>
              <p className="m-text">Email your pitch by Monday. We take four games each Thursday, first come, first served.</p>
            </div>
          </div>
        </div>
        {" "}
        <a data-8b-placeholder="email" className="m-link pt-link" href="mailto:playtest@quarterturn.example?subject=Prototype%20night">Send a pitch for Thursday</a>
      </div>
    </section>
  );
}
