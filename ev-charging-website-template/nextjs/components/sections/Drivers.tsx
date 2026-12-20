import type { CSSProperties } from 'react';

/** drivers: four driver quotes switched by photo tabs, with a rating tile */
export default function Drivers() {
  return (
    <section id="drivers" data-8b-section="drivers">
      <div className="l-wrap">
        <h2 className="m-text-2" data-8b-motion="rise">Drivers on the stop</h2>
        <div className="l-bento dr__grid">
          <div className="m-surface dr__quotes" data-8b-items="">
            <figure className="dr__quote" id="dr-p1">
              <blockquote className="m-text-6">I charge at Thornbury while I have breakfast. Forty minutes, and the coffee is better than any motorway services.</blockquote>
              <figcaption>
                <strong className="m-text-3" id="dr-n1">Imran Shah</strong>
                <span className="m-text-4">Taxi driver, Bradford</span>
              </figcaption>
            </figure>
            <figure className="dr__quote" id="dr-p2">
              <blockquote className="m-text-6">The depot hub means my van starts every morning full. I have not thought about range since March.</blockquote>
              <figcaption>
                <strong className="m-text-3" id="dr-n2">Kerry Doyle</strong>
                <span className="m-text-4">Parcel courier, Leeds</span>
              </figcaption>
            </figure>
            <figure className="dr__quote" id="dr-p3">
              <blockquote className="m-text-6">I was told I would need an app and an account. I tapped my bank card. That was it.</blockquote>
              <figcaption>
                <strong className="m-text-3" id="dr-n3">Margaret Ellis</strong>
                <span className="m-text-4">Retired teacher, Harrogate</span>
              </figcaption>
            </figure>
            <figure className="dr__quote" id="dr-p4">
              <blockquote className="m-text-6">The gym hub is why I bought the car. One class tops up a week of driving between patients.</blockquote>
              <figcaption>
                <strong className="m-text-3" id="dr-n4">Hannah Price</strong>
                <span className="m-text-4">Physiotherapist, York</span>
              </figcaption>
            </figure>
          </div>
          <div className="m-surface-2 dr__rate">
            <p className="m-text-6">Rated 4.8 out of 5 by 3,100 drivers after a charge.</p>
            {" "}
            <a className="m-link" href="#contact">Tell us about yours</a>
          </div>
          <div className="dr__tabs" role="radiogroup" aria-label="Choose a driver" data-8b-items="" data-8b-motion="dock" style={{ '--dock-translate-x-from': "0px", '--dock-translate-y-from': "56px" } as CSSProperties}>
            <label className="dr__tab" id="dr-t1">
              <input className="u-sr" type="radio" name="dr-pick" defaultValue="dr-p1" aria-labelledby="dr-n1" defaultChecked />
              <img src="https://images.unsplash.com/photo-1649186018608-393ab455ae24?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fG1hbiUyMGluJTIwY2FyJTIwd2luZG93JTIwcG9ydHJhaXR8ZW58MXwxfHx8MTc5MTQ3MTA4Mnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=310&q=60" width="600" height="1066" alt="" loading="lazy" />
            </label>
            {" "}
            <label className="dr__tab" id="dr-t2">
              <input className="u-sr" type="radio" name="dr-pick" defaultValue="dr-p2" aria-labelledby="dr-n2" />
              <img src="https://images.unsplash.com/photo-1688619101864-1256eadb1740?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTR8fGRlbGl2ZXJ5JTIwZHJpdmVyJTIwcG9ydHJhaXR8ZW58MXwxfHx8MTc5MTQ3MTA4NHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=310&q=60" width="600" height="900" alt="" loading="lazy" />
            </label>
            {" "}
            <label className="dr__tab" id="dr-t3">
              <input className="u-sr" type="radio" name="dr-pick" defaultValue="dr-p3" aria-labelledby="dr-n3" />
              <img src="https://images.unsplash.com/photo-1781002219061-8a30e1cd422f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8b2xkZXIlMjB3b21hbiUyMHBvcnRyYWl0JTIwc21pbGluZ3xlbnwxfDF8fHwxNzkxNDcxMDg2fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=310&q=60" width="600" height="900" alt="" loading="lazy" />
            </label>
            {" "}
            <label className="dr__tab" id="dr-t4">
              <input className="u-sr" type="radio" name="dr-pick" defaultValue="dr-p4" aria-labelledby="dr-n4" />
              <img src="https://images.unsplash.com/photo-1689866499722-4cfb2a924ee1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fHdvbWFuJTIwc2l0dGluZyUyMGluJTIwY2FyJTIwcG9ydHJhaXR8ZW58MXwxfHx8MTc5MTQ3MTA4MXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=310&q=60" width="600" height="900" alt="" loading="lazy" />
            </label>
          </div>
        </div>
      </div>
    </section>
  );
}
