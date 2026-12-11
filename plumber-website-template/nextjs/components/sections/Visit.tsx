import type { CSSProperties } from 'react';

/** visit: five steps of a visit zig-zagging either side of a vertical line that fills from blue to orange (animation: scene:visit) */
export default function Visit() {
  return (
    <section id="visit" className="l-clip" data-8b-section="visit" aria-labelledby="visit-title">
      <div className="vi__head">
        <h2 className="vi__title m-text-2" id="visit-title" data-8b-motion="relay" data-8b-items=":scope > span">
          <span style={{ '--len': "11" } as CSSProperties}>How a visit</span>
          <span style={{ '--len': "4" } as CSSProperties}>goes</span>
        </h2>
        <p className="vi__lead m-text-6">Five steps, the same on a dripping tap as on a new heating system.</p>
      </div>
      <div className="vi__track">
        <div className="vi__line" aria-hidden="true">
          <div className="vi__fill" />
        </div>
        <ol className="vi__steps" data-8b-items=":scope > li">
          <li className="vi__step">
            <span className="vi__num">1</span>
            <div className="vi__body">
              <h3 className="m-text-5">You call or book</h3>
              <p className="m-text">A person answers from 7 a.m. to 9 p.m. Tell us what's wrong, send a photo if you can, and pick a two-hour slot.</p>
            </div>
          </li>
          <li className="vi__step">
            <span className="vi__num">2</span>
            <div className="vi__body">
              <h3 className="m-text-5">We look first</h3>
              <p className="m-text">The engineer finds the cause, measures and photographs it, and shows you what they've found before touching anything.</p>
            </div>
          </li>
          <li className="vi__step">
            <span className="vi__num">3</span>
            <div className="vi__body">
              <h3 className="m-text-5">A quote in writing</h3>
              <p className="m-text">Small jobs are priced on the spot; bigger ones arrive by email within a working day, itemised, with dates.</p>
            </div>
          </li>
          <li className="vi__step">
            <span className="vi__num">4</span>
            <div className="vi__body">
              <h3 className="m-text-5">The work</h3>
              <p className="m-text">Dust sheets down, water and heating off only as long as needed, old parts taken away, the room left as we found it.</p>
            </div>
          </li>
          <li className="vi__step">
            <span className="vi__num">5</span>
            <div className="vi__body">
              <h3 className="m-text-5">Tested and signed off</h3>
              <p className="m-text">Pressure and flue tests, the certificate and warranty registered in your name, and a walk round the controls.</p>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
