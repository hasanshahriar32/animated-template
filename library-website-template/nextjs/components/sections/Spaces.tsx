import type { CSSProperties } from 'react';

/** rooms: five rooms as a staggered photo collage with a name and a one-line fact each (animation: scene:spaces) */
export default function Spaces() {
  return (
    <section id="spaces" data-8b-section="rooms" aria-labelledby="spaces-title">
      <div className="sp-grid l-grid">
        <div className="sp-head">
          <h2 className="m-text-2" id="spaces-title"><span className="m-mark" data-8b-motion="mark">Rooms for every kind of quiet</span>, and one for noise.</h2>
          <p className="m-text">Five floors at Central are open to anyone, card or no card. The silent rooms stay silent, the loud one has soldering irons, and study desks can be booked two weeks ahead.</p>
          {" "}
          <a className="m-btn" href="#visit">
            <span className="m-btn__label">Book a room</span>
            <svg className="m-btn__arrow" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M2 8h11M9 4l4 4-4 4" />
            </svg>
          </a>
        </div>
        <ul className="sp-collage" data-8b-items="" data-8b-fixed="5" data-8b-box="spaces-collage">
          <li className="sp-room sp-room--a" data-8b-box="spaces-room" style={{ '--spaces-li-sp-room-figure-rotate-from': "-7deg" } as CSSProperties}>
            <figure>
              <div className="sp-room__img">
                <img src="https://images.unsplash.com/photo-1771325650489-a41d05192c18?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8bGlicmFyeSUyMGhhbGwlMjByZWFkaW5nJTIwdGFibGVzfGVufDF8MHx8fDE3OTE0NjI2Njd8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=590&amp;q=60" alt="People reading and working at long tables in a skylit hall lined with shelves" width="9520" height="6336" loading="lazy" />
              </div>
              <figcaption>
                <span className="m-text-3">Reading Hall</span>
                <span className="m-text-4">Silent · 240 seats under the skylight</span>
              </figcaption>
            </figure>
          </li>
          <li className="sp-room sp-room--b" data-8b-box="spaces-room" style={{ '--spaces-li-sp-room-figure-rotate-from': "5deg" } as CSSProperties}>
            <figure>
              <div className="sp-room__img">
                <img src="https://images.unsplash.com/photo-1755053757600-f5801edf29cc?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8bWFrZXIlMjB3b3Jrc2hvcCUyMHBlb3BsZSUyMGJ1aWxkaW5nJTIwZWxlY3Ryb25pY3N8ZW58MXwwfHx8MTc5MTQ2MjY5N3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=670&amp;q=60" alt="Three young people building a model at a bench full of parts and tools" width="7160" height="4773" loading="lazy" />
              </div>
              <figcaption>
                <span className="m-text-3">Makers’ Lab</span>
                <span className="m-text-4">Loud · 3D printers, sewing, soldering</span>
              </figcaption>
            </figure>
          </li>
          <li className="sp-room sp-room--c" data-8b-box="spaces-room" style={{ '--spaces-li-sp-room-figure-rotate-from': "-4deg" } as CSSProperties}>
            <figure>
              <div className="sp-room__img">
                <img src="https://images.unsplash.com/photo-1634992279809-73a2fcb35733?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8Y2hpbGRyZW4lMjBsaWJyYXJ5JTIwYm9va3N8ZW58MXwwfHx8MTc5MTQ2MjY3MHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=470&amp;q=60" alt="Children and parents sitting on wide wooden steps between bright shelves" width="5640" height="3760" loading="lazy" />
              </div>
              <figcaption>
                <span className="m-text-3">The Steps</span>
                <span className="m-text-4">Talks, story time, lunch on the stairs</span>
              </figcaption>
            </figure>
          </li>
          <li className="sp-room sp-room--d" data-8b-box="spaces-room" style={{ '--spaces-li-sp-room-figure-rotate-from': "8deg" } as CSSProperties}>
            <figure>
              <div className="sp-room__img">
                <img src="https://images.unsplash.com/photo-1789654499248-bf7d80de86d4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8c3R1ZGVudHMlMjBzdHVkeWluZyUyMG1vZGVybiUyMGxpYnJhcnl8ZW58MXwwfHx8MTc5MTQ2MjY5OXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=430&amp;q=60" alt="Rows of study desks and low glass bookcases seen from the floor above" width="3259" height="2185" loading="lazy" />
              </div>
              <figcaption>
                <span className="m-text-3">Study Floor</span>
                <span className="m-text-4">Bookable desks and six group rooms</span>
              </figcaption>
            </figure>
          </li>
          <li className="sp-room sp-room--e" data-8b-box="spaces-room" style={{ '--spaces-li-sp-room-figure-rotate-from': "-5deg" } as CSSProperties}>
            <figure>
              <div className="sp-room__img">
                <img src="https://images.unsplash.com/photo-1777997271952-4fa8fec2ffa6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTl8fGxpYnJhcnklMjBzdGFpcmNhc2UlMjBhcmNoaXRlY3R1cmV8ZW58MXwxfHx8MTc5MTQ2MjcwMHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=290&amp;q=60" alt="A pale stone staircase curving up under round skylights" width="6336" height="9504" loading="lazy" />
              </div>
              <figcaption>
                <span className="m-text-3">Light Stair</span>
                <span className="m-text-4">An exhibition on the way up</span>
              </figcaption>
            </figure>
          </li>
        </ul>
      </div>
    </section>
  );
}
