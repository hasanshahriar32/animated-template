/** letter: on a dark ground, a letter to the neighbours rises out of an envelope while four logo tiles float around it (animation: scene:letter) */
export default function Letter() {
  return (
    <section id="letter" data-8b-section="letter" data-ground="dark" aria-labelledby="letter-title">
      <div className="lt-head">
        <h2 id="letter-title" className="m-text-3">Before we start, we write to your neighbours</h2>
        <p className="m-note" data-8b-motion="pencil">through every door on both sides</p>
      </div>
      <div className="lt-stage">
        <span className="m-tile lt-tile lt-tile--1" aria-hidden="true" data-dx="180" data-dy="160">
          <svg viewBox="0 0 40 40" aria-hidden="true" focusable="false">
            <rect x="7" y="8" width="26" height="6" rx="1" />
            <rect x="7" y="17" width="26" height="6" rx="1" />
            <rect x="7" y="26" width="26" height="6" rx="1" />
          </svg>
        </span>
        {" "}
        <span className="m-tile lt-tile lt-tile--2" aria-hidden="true" data-dx="-180" data-dy="180">
          <svg viewBox="0 0 40 40" aria-hidden="true" focusable="false">
            <path d="M5 23 20 9l15 14v9L20 18 5 32Z" />
          </svg>
        </span>
        {" "}
        <span className="m-tile lt-tile lt-tile--3" aria-hidden="true" data-dx="170" data-dy="-140">
          <svg viewBox="0 0 40 40" aria-hidden="true" focusable="false">
            <path d="M20 6a14 14 0 1 1 0 28 14 14 0 0 1 0-28Zm0 7a7 7 0 1 0 0 14 7 7 0 0 0 0-14Z" />
          </svg>
        </span>
        {" "}
        <span className="m-tile lt-tile lt-tile--4" aria-hidden="true" data-dx="-170" data-dy="-150">
          <svg viewBox="0 0 40 40" aria-hidden="true" focusable="false">
            <path d="M7 7v26h26A26 26 0 0 0 7 7Z" />
          </svg>
        </span>
        {" "}
        <div className="lt-env">
          <div className="lt-back" aria-hidden="true" />
          <article className="lt-paper m-surface">
            <h3 className="m-text-4">Dear neighbours at numbers 38 and 42,</h3>
            <div className="lt-cols">
              <p className="m-text">From Monday 3 March we will be building a rear extension at number 40. Before we start, here is what you can expect from us.</p>
              <p className="m-text">We work 8 am to 5 pm on weekdays, never on Sundays. The skip is covered every evening and the pavement swept before we leave. Deliveries arrive before 9:30, so the road is clear for the school run.</p>
              <p className="m-text">The noisiest days come in weeks 2 and 4, when the footings are dug and the back wall comes down. We will knock on your door the day before each.</p>
              <p className="m-text">If anything bothers you, call Dan, our site lead, on 0161 000 0000. He would rather hear about it on day one than in week ten.</p>
              <p className="m-note lt-sign">With thanks and a tin of biscuits, the Squarefoot crew</p>
            </div>
          </article>
          <div className="lt-front" aria-hidden="true">
            <svg viewBox="0 0 780 212" preserveAspectRatio="none">
              <path d="M0 0 390 120 780 0" />
              <path d="M0 212 300 96M780 212 480 96" />
            </svg>
            {" "}
            <span className="lt-stampbox" />
            {" "}
            <span className="m-note lt-addr">The neighbours · no. 38 &amp; no. 42</span>
          </div>
        </div>
      </div>
    </section>
  );
}
