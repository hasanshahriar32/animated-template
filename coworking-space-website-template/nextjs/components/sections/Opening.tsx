import type { CSSProperties } from 'react';

/** opening: two screens: the giant wordmark with tagline, buttons and a strip of eight leaf photos, then an ink screen with a statement and four facts (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening" aria-labelledby="op-title">
      <div className="op__stage" data-8b-box="opening-m2@section">
        <div className="op__head">
          <h1 className="op__mark m-text-6" id="op-title" style={{ '--len': "6" } as CSSProperties}>
            <span className="op__mark-in">mezzo<sup className="op__tm">™</sup></span>
          </h1>
          <p className="op__tag m-text-4">The place to work between home and the office.</p>
          <div className="op__actions">
            <a className="m-btn" href="#visit">
              <span className="m-btn__label">Book a day pass</span>
            </a>
            {" "}
            <a className="m-link" href="#rooms">See the rooms</a>
          </div>
          <p className="op__side m-text-3">( Coworking house · Ancoats )</p>
          <p className="op__hours m-text-3">Open daily 07:00–23:00</p>
        </div>
        <div className="op__strip" data-8b-box="opening-m1@section">
          <div className="op__half op__half--l" data-8b-items="">
            <figure className="op__panel" style={{ '--opening-i': "0" } as CSSProperties}>
              <img src="https://images.unsplash.com/photo-1636275133457-b57780aeeab0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8Y293b3JraW5nJTIwZGVzayUyMGxhcHRvcCUyMHdpbmRvd3xlbnwxfDF8fHwxNzkxNDYyNDY0fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=430&q=60" alt="A laptop on a wooden desk under a tall window" width="3024" height="4032" />
            </figure>
            <figure className="op__panel" style={{ '--opening-i': "1" } as CSSProperties}>
              <img src="https://images.unsplash.com/photo-1764391801025-9cee2194f564?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8cGVvcGxlJTIwdGFsa2luZyUyMHRhYmxlJTIwb2ZmaWNlfGVufDF8MXx8fDE3OTE0NjI0Njh8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=380&q=60" alt="Four people talking around a long wooden table, seen from above" width="3965" height="5948" />
            </figure>
            <figure className="op__panel" style={{ '--opening-i': "2" } as CSSProperties}>
              <img src="https://images.unsplash.com/photo-1777113310787-d7c2fdce19ee?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTd8fGNvd29ya2luZyUyMGludGVyaW9yJTIwcGxhbnRzfGVufDF8MXx8fDE3OTE0NjI0NjZ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=430&q=60" alt="A bright hall with a long counter, stools and a bed of tall plants" width="3072" height="4080" />
            </figure>
            <figure className="op__panel" style={{ '--opening-i': "3" } as CSSProperties}>
              <img fetchPriority="high" src="https://images.unsplash.com/photo-1669846125517-6ea5fd9dc9af?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTd8fGNvd29ya2luZyUyMGRlc2slMjBsYXB0b3AlMjB3aW5kb3d8ZW58MXwxfHx8MTc5MTQ2MjQ2NHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=380&q=60" alt="A warm corner room with a desk lamp, a laptop and a leather armchair" width="2166" height="3243" />
            </figure>
          </div>
          <div className="op__half op__half--r" data-8b-items="">
            <figure className="op__panel" style={{ '--opening-i': "4" } as CSSProperties}>
              <img src="https://images.unsplash.com/photo-1765648763952-b7589fce7fd2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTV8fHdvbWFuJTIwd29ya2luZyUyMGxhcHRvcCUyMGNhZmV8ZW58MXwxfHx8MTc5MTQ2MjQ2NXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=380&q=60" alt="A woman on a phone call beside her laptop on a wooden bench" width="4016" height="6016" />
            </figure>
            <figure className="op__panel" style={{ '--opening-i': "5" } as CSSProperties}>
              <img src="https://images.unsplash.com/photo-1653463174226-76848e041450?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fGNvd29ya2luZyUyMGludGVyaW9yJTIwcGxhbnRzfGVufDF8MXx8fDE3OTE0NjI0NjZ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=380&q=60" alt="A white room with a tall sash window, a desk and plants" width="5504" height="8256" />
            </figure>
            <figure className="op__panel" style={{ '--opening-i': "6" } as CSSProperties}>
              <img src="https://images.unsplash.com/photo-1788404805053-6333ed913a5e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8YmFyaXN0YSUyMGNvZmZlZSUyMGNvdW50ZXJ8ZW58MXwxfHx8MTc5MTQ2MjQ3MXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=380&q=60" alt="Coffee being made behind a wooden counter" width="4000" height="6000" />
            </figure>
            <figure className="op__panel" style={{ '--opening-i': "7" } as CSSProperties}>
              <img src="https://images.unsplash.com/photo-1743706700670-36aeb06caac9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8cGVvcGxlJTIwdGFsa2luZyUyMHRhYmxlJTIwb2ZmaWNlfGVufDF8MXx8fDE3OTE0NjI0Njh8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=380&q=60" alt="A man working on a laptop against a brick wall" width="5464" height="8192" />
            </figure>
          </div>
        </div>
      </div>
      <div className="op__second">
        <div className="op__ground">
          <h2 className="op__statement m-text-2">Not your kitchen table. Not somebody else’s office. Mezzo is four floors of an old cotton mill where a hundred and forty people work next to each other, and nobody is anybody’s boss.</h2>
          <ul className="op__facts" data-8b-items="">
            <li className="m-text">Open every day from 7am to 11pm; residents keep a key for the hours between.</li>
            <li className="m-text">Quieter on every floor you climb, from the kitchen up to the roof.</li>
            <li className="m-text">Six minutes’ walk from Piccadilly station, two from the canal.</li>
            <li className="m-text">Day passes from £18, with proper coffee included.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
