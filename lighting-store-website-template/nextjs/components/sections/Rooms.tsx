/** rooms: sideways track held while you scroll (a grid of columns without scroll-driven support): an intro column, six room columns (kitchen, bath, bedroom, living, study, hall) and a closing column with a button (animation: scene:rooms) */
export default function Rooms() {
  return (
    <section id="rooms" data-8b-section="rooms" aria-labelledby="rooms-title">
      <div className="rm-track" data-8b-items=":scope > .rm-room">
        <div className="rm-col rm-head">
          <h2 id="rooms-title" className="m-text-2">Light, room by room</h2>
          <p className="m-text">Every room asks for something different once the sun is down. Six short briefs from our lighting plans, each with the lamps that answer it.</p>
          <p className="rm-head__note m-text-3">
            <span>Six rooms</span>
            <svg viewBox="0 0 64 22" aria-hidden="true">
              <path d="M0 11h62M52 1l10 10-10 10" />
            </svg>
          </p>
        </div>
        <article className="rm-col rm-room">
          <h3 className="m-text-2 rm-room__title">Kitchen</h3>
          {" "}
          <svg className="rm-room__squiggle" viewBox="0 0 76 34" aria-hidden="true">
            <path d="M2 24c10 2 16-12 28-14s20 12 32 8 10-8 12-10" />
          </svg>
          {" "}
          <p className="m-text rm-room__text">Work light under the cabinets, one low pendant over the table and a dimmer on both, so dinner never happens in the glare of the worktop.</p>
          {" "}
          <a className="m-link m-text rm-room__link" href="#collection">Kitchen pendants →</a>
          {" "}
          <span className="rm-room__strip" aria-hidden="true" />
          {" "}
          <div className="rm-room__media">
            <img src="https://images.unsplash.com/photo-1708426045546-8911cfea6162?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8bWluaW1hbCUyMGtpdGNoZW4lMjBwZW5kYW50JTIwbGFtcHxlbnwxfDF8fHwxNzkxNDA3NzU1fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=630&amp;q=60" width="2500" height="2800" alt="A white kitchen with four glass pendants over an island and wooden stools" loading="lazy" />
          </div>
        </article>
        <article className="rm-col rm-room">
          <h3 className="m-text-2 rm-room__title">Bath</h3>
          {" "}
          <svg className="rm-room__squiggle" viewBox="0 0 76 34" aria-hidden="true">
            <path d="M4 30c18 2 34-2 44-12S64 4 74 4" />
          </svg>
          {" "}
          <p className="m-text rm-room__text">A mirror light at face height rather than above it, and something soft and splash-rated for the long bath with the big light off.</p>
          {" "}
          <a className="m-link m-text rm-room__link" href="#collection">Bathroom wall lights →</a>
          {" "}
          <span className="rm-room__strip" aria-hidden="true" />
          {" "}
          <div className="rm-room__media">
            <img src="https://images.unsplash.com/photo-1719782758789-7dbf0ed54b11?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8bWluaW1hbCUyMGJhdGhyb29tJTIwbWFyYmxlfGVufDF8MXx8fDE3OTE0MDc3Njd8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=470&amp;q=60" width="4000" height="6000" alt="A white marble basin under a large mirror with a brass frame" loading="lazy" />
          </div>
        </article>
        <article className="rm-col rm-room">
          <h3 className="m-text-2 rm-room__title">Bedroom</h3>
          {" "}
          <svg className="rm-room__squiggle" viewBox="0 0 76 34" aria-hidden="true">
            <path d="M2 10c8 0 12 14 22 16s16-18 28-18 14 10 22 12" />
          </svg>
          {" "}
          <p className="m-text rm-room__text">Two lights at pillow height that dim right down, and a ceiling light you hardly use. Warm bulbs only, and a switch you can reach from bed.</p>
          {" "}
          <a className="m-link m-text rm-room__link" href="#collection">Bedside lights →</a>
          {" "}
          <span className="rm-room__strip" aria-hidden="true" />
          {" "}
          <div className="rm-room__media">
            <img src="https://images.unsplash.com/photo-1758803275226-1bfc87aa6660?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8YmVkcm9vbSUyMGJlZHNpZGUlMjBsYW1wJTIwbWluaW1hbHxlbnwxfDF8fHwxNzkxNDA3NzY3fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=560&amp;q=60" width="3024" height="3780" alt="A white bedroom with a black wall lamp above a wooden bedside table" loading="lazy" />
          </div>
        </article>
        <article className="rm-col rm-room">
          <h3 className="m-text-2 rm-room__title">Living</h3>
          {" "}
          <svg className="rm-room__squiggle" viewBox="0 0 76 34" aria-hidden="true">
            <path d="M6 4c6 8-2 14 6 20s20 6 30 2 18-6 30-2" />
          </svg>
          {" "}
          <p className="m-text rm-room__text">Three pools of light at three heights: a floor lamp by the chair, a table lamp across the room and something low on a shelf.</p>
          {" "}
          <a className="m-link m-text rm-room__link" href="#collection">Floor and table lamps →</a>
          {" "}
          <span className="rm-room__strip" aria-hidden="true" />
          {" "}
          <div className="rm-room__media">
            <img src="https://images.unsplash.com/photo-1759722667550-81316a23d723?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8bGl2aW5nJTIwcm9vbSUyMGZsb29yJTIwbGFtcCUyMG1pbmltYWx8ZW58MXwxfHx8MTc5MTQwNzc4Nnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=630&amp;q=60" width="2500" height="2800" alt="A grey armchair beside a black tripod floor lamp and a small side table" loading="lazy" />
          </div>
        </article>
        <article className="rm-col rm-room">
          <h3 className="m-text-2 rm-room__title">Study</h3>
          {" "}
          <svg className="rm-room__squiggle" viewBox="0 0 76 34" aria-hidden="true">
            <path d="M2 18c14-12 26-12 34 0s22 12 38-6" />
          </svg>
          {" "}
          <p className="m-text rm-room__text">One arm lamp you can aim at the page and a softer light behind the screen, so your eyes are not working against the dark.</p>
          {" "}
          <a className="m-link m-text rm-room__link" href="#collection">Desk lamps →</a>
          {" "}
          <span className="rm-room__strip" aria-hidden="true" />
          {" "}
          <div className="rm-room__media">
            <img src="https://images.unsplash.com/photo-1582737068506-19cfa00233ee?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGRlc2slMjBsYW1wJTIwc3R1ZHklMjBtaW5pbWFsfGVufDF8MXx8fDE3OTE0MDc3ODd8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=470&amp;q=60" width="5073" height="7609" alt="A black and chrome arm lamp on a desk against a white wall" loading="lazy" />
          </div>
        </article>
        <article className="rm-col rm-room">
          <h3 className="m-text-2 rm-room__title">Hall</h3>
          {" "}
          <svg className="rm-room__squiggle" viewBox="0 0 76 34" aria-hidden="true">
            <path d="M4 28c10-20 20-24 30-12s14 14 22 2 10-10 16-8" />
          </svg>
          {" "}
          <p className="m-text rm-room__text">A welcome at the door: a wall light on a sensor, and a small lamp on the console for the hours when nobody is home.</p>
          {" "}
          <a className="m-link m-text rm-room__link" href="#collection">Wall lights →</a>
          {" "}
          <span className="rm-room__strip" aria-hidden="true" />
          {" "}
          <div className="rm-room__media">
            <img src="https://images.unsplash.com/photo-1785535573604-62e31f0fd341?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8ZW50cnl3YXklMjBjb25zb2xlJTIwbGFtcHxlbnwxfDF8fHwxNzkxNDA3ODE1fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=470&amp;q=60" width="3891" height="5836" alt="A round mirror and a brass wall light above a slim wooden console in a hallway" loading="lazy" />
          </div>
        </article>
        <div className="rm-col rm-end">
          <h3 className="m-text-2">Your room is not on the list?</h3>
          <p className="m-text">Lofts, stairwells, shop counters, a bathroom with no window. Send it to a planner and we will draw the light for it.</p>
          {" "}
          <a className="m-btn" href="#plans">
            <span className="m-btn__label">Start a plan</span>
          </a>
        </div>
      </div>
    </section>
  );
}
