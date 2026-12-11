import type { CSSProperties } from 'react';

/** nights: four late events with dates, photos and prices, settling onto one line (animation: scene:nights) */
export default function Nights() {
  return (
    <section id="nights" data-8b-section="nights" aria-labelledby="nights-title">
      <div className="nt__head">
        <h2 className="nt__title m-text-3" id="nights-title">After dark</h2>
        <p className="nt__intro m-text-7">Once a week the dome stays open late for something that is not a show at all.</p>
      </div>
      <div className="nt__rail">
        <span className="nt__line" aria-hidden="true" />
        {" "}
        <ol className="nt__list" data-8b-items=":scope > li">
          <li className="nt__event" style={{ '--nights-li-nt-event-translate-from-2': "-130px", '--nights-li-nt-event-rotate-from': "-4deg" } as CSSProperties}>
            <time className="nt__date m-text-6" dateTime="2026-10-21">21 Oct</time>
            {" "}
            <span className="nt__dot" aria-hidden="true" />
            {" "}
            <figure className="nt__media">
              <img src="https://images.unsplash.com/photo-1785871442560-95b7e686b8f9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8cGVvcGxlJTIwbHlpbmclMjBncmFzcyUyMG5pZ2h0JTIwc2t5fGVufDF8MHx8fDE3OTE0NTQzMzV8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=630&q=60" alt="A group of people sitting out under the Milky Way" width="1600" height="1067" loading="lazy" />
            </figure>
            <h3 className="m-text-8">Orionids from the roof</h3>
            <p className="m-text">Meteor watching on the observatory deck, with the warm dome to come back to.</p>
            <p className="nt__meta m-text-5">Wednesday · 22:30 to 02:00 · £12</p>
          </li>
          <li className="nt__event" style={{ '--nights-li-nt-event-translate-from-2': "80px", '--nights-li-nt-event-rotate-from': "3deg" } as CSSProperties}>
            <time className="nt__date m-text-6" dateTime="2026-10-24">24 Oct</time>
            {" "}
            <span className="nt__dot" aria-hidden="true" />
            {" "}
            <figure className="nt__media">
              <img src="https://images.unsplash.com/photo-1785179836384-4ff7edcac680?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fHN0cmluZyUyMHF1YXJ0ZXQlMjBjb25jZXJ0JTIwZGFya3xlbnwxfDB8fHwxNzkxNDU0MzUwfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=740&q=60" alt="Four cellists playing on a dark stage" width="1600" height="900" loading="lazy" />
            </figure>
            <h3 className="m-text-8">Four cellos, one sky</h3>
            <p className="m-text">A cello quartet plays under a sky that turns at the speed of the music.</p>
            <p className="nt__meta m-text-5">Saturday · 21:30 · £22</p>
          </li>
          <li className="nt__event" style={{ '--nights-li-nt-event-translate-from-2': "-60px", '--nights-li-nt-event-rotate-from': "-2.5deg" } as CSSProperties}>
            <time className="nt__date m-text-6" dateTime="2026-11-07">7 Nov</time>
            {" "}
            <span className="nt__dot" aria-hidden="true" />
            {" "}
            <figure className="nt__media">
              <img src="https://images.unsplash.com/photo-1621276336795-925346853745?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8bGVjdHVyZXIlMjBzcGVha2luZyUyMGRhcmslMjByb29tfGVufDF8MHx8fDE3OTE0NTQzNDh8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=610&q=60" alt="An audience sitting in the dark facing a beam of light" width="1600" height="1065" loading="lazy" />
            </figure>
            <h3 className="m-text-8">Sleep under the dome</h3>
            <p className="m-text">Bring a sleeping bag. The sky runs all night in real time, and breakfast is at sunrise.</p>
            <p className="nt__meta m-text-5">Saturday · 20:00 to 08:00 · £45</p>
          </li>
          <li className="nt__event" style={{ '--nights-li-nt-event-translate-from-2': "150px", '--nights-li-nt-event-rotate-from': "4.5deg" } as CSSProperties}>
            <time className="nt__date m-text-6" dateTime="2026-11-13">13 Nov</time>
            {" "}
            <span className="nt__dot" aria-hidden="true" />
            {" "}
            <figure className="nt__media">
              <img src="https://images.unsplash.com/photo-1610901056511-31de499995f0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MjB8fGNlbGxpc3QlMjBkYXJrJTIwc3RhZ2UlMjBsaWdodHxlbnwxfDB8fHwxNzkxNDU0MzM0fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=640&q=60" alt="Silhouettes of a crowd under blue stage lights" width="1600" height="1067" loading="lazy" />
            </figure>
            <h3 className="m-text-8">Deep listening</h3>
            <p className="m-text">An ambient set for lying flat, with the whole room in near darkness.</p>
            <p className="nt__meta m-text-5">Friday · 22:00 · £16</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
