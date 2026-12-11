import type { CSSProperties } from 'react';

/** live: host photo with a caption, and a dated table of six events with free and paid formats and a link on each row (animation: scene:calendar) */
export default function Live() {
  return (
    <section id="live" className="lv" data-8b-section="live">
      <div className="lv-side">
        <figure className="m-frame lv-photo" data-8b-motion="frame">
          <img src="https://images.unsplash.com/photo-1594009375825-564aac98bda6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8cGVyc29uJTIwdGFsa2luZyUyMG1pY3JvcGhvbmUlMjBzdHJlYW18ZW58MXwwfHx8MTc5MTMyMTg3Nnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=920&q=60" alt="A woman with teal hair, headphones and glasses speaking into a studio microphone" width="1600" height="1069" loading="lazy" />
        </figure>
        <p className="m-text-5 lv-cap">Thursday Live, 8 pm CET, every week. Free, recorded, no sign-up.</p>
      </div>
      <div className="lv-main">
        <h2 className="m-text-2 lv-h2" data-8b-motion="step"><span className="m-text-2__line">Next on</span> <span className="m-text-2__line">the calendar</span></h2>
        <ol className="lv-list" data-8b-items=":scope > li">
          <li className="lv-row" style={{ '--live-li-lv-row-translate-from': "8.516vw", '--live-li-lv-row-translate-from-m': "26px" } as CSSProperties}>
            <time className="lv-date m-text-4" dateTime="2026-10-15">15 Oct</time>
            <div className="lv-what">
              <h3 className="m-text-4">Jealousy, out loud</h3>
              <p className="m-text-5 lv-meta">Thursday Live · online · free</p>
            </div>
            <a className="m-link m-text-5 lv-book" href="#contact">Remind me</a>
          </li>
          <li className="lv-row" style={{ '--live-li-lv-row-translate-from': "17.031vw", '--live-li-lv-row-translate-from-m': "52px" } as CSSProperties}>
            <time className="lv-date m-text-4" dateTime="2026-10-18">18 Oct</time>
            <div className="lv-what">
              <h3 className="m-text-4">Saying no without a speech</h3>
              <p className="m-text-5 lv-meta">Workshop · studio · $35</p>
            </div>
            <a className="m-link m-text-5 lv-book" href="#contact">Book a place</a>
          </li>
          <li className="lv-row" style={{ '--live-li-lv-row-translate-from': "25.547vw", '--live-li-lv-row-translate-from-m': "78px" } as CSSProperties}>
            <time className="lv-date m-text-4" dateTime="2026-10-22">22 Oct</time>
            <div className="lv-what">
              <h3 className="m-text-4">The Sunday dread</h3>
              <p className="m-text-5 lv-meta">Thursday Live · online · free</p>
            </div>
            <a className="m-link m-text-5 lv-book" href="#contact">Remind me</a>
          </li>
          <li className="lv-row" style={{ '--live-li-lv-row-translate-from': "34.063vw", '--live-li-lv-row-translate-from-m': "104px" } as CSSProperties}>
            <time className="lv-date m-text-4" dateTime="2026-10-29">29 Oct</time>
            <div className="lv-what">
              <h3 className="m-text-4">Pride you are allowed</h3>
              <p className="m-text-5 lv-meta">Thursday Live · online · free</p>
            </div>
            <a className="m-link m-text-5 lv-book" href="#contact">Remind me</a>
          </li>
          <li className="lv-row" style={{ '--live-li-lv-row-translate-from': "42.578vw", '--live-li-lv-row-translate-from-m': "130px" } as CSSProperties}>
            <time className="lv-date m-text-4" dateTime="2026-11-01">1 Nov</time>
            <div className="lv-what">
              <h3 className="m-text-4">Grief at work</h3>
              <p className="m-text-5 lv-meta">Workshop · studio · $35</p>
            </div>
            <a className="m-link m-text-5 lv-book" href="#contact">Book a place</a>
          </li>
          <li className="lv-row" style={{ '--live-li-lv-row-translate-from': "51.094vw", '--live-li-lv-row-translate-from-m': "156px" } as CSSProperties}>
            <time className="lv-date m-text-4" dateTime="2026-11-03">3 Nov</time>
            <div className="lv-what">
              <h3 className="m-text-4">Six-week course, group 14</h3>
              <p className="m-text-5 lv-meta">Course · studio and online · $240</p>
            </div>
            <a className="m-link m-text-5 lv-book" href="#course">Reserve a seat</a>
          </li>
        </ol>
      </div>
    </section>
  );
}
