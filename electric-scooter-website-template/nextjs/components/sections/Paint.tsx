import type { CSSProperties } from 'react';

/** paint: four paint colours as full-screen fields, each with a photo, a huge name, a colour description and an Order button, sliding sideways as you scroll (animation: scene:paint) */
export default function Paint() {
  return (
    <section id="paint" data-8b-section="paint" aria-labelledby="pt-title">
      <div className="pt-stage">
        <ol className="pt-track" data-8b-items=":scope > .pt-field" data-8b-fixed="4">
          <li className="pt-field pt-field--1">
            <p className="pt-name" aria-hidden="true" style={{ '--len': "4" } as CSSProperties}>Lido</p>
            <div className="pt-media">
              <figure className="pt-frame">
                <img src="https://images.unsplash.com/photo-1495031178007-13cac321fbcf?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8c2Nvb3RlciUyMGhlYWRsaWdodCUyMGNsb3NlJTIwdXB8ZW58MXwwfHx8MTc5MTQ0NjEzOXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=940&amp;q=60" alt="A pale sea-green scooter parked at the edge of a city road" width="1600" height="1067" loading="lazy" style={{ objectPosition: "92% 70%" }} />
              </figure>
              <a className="m-btn-2 pt-order" href="#contact">
                <span className="m-btn-2__label">Order in Lido</span>
              </a>
            </div>
            <div className="pt-copy">
              <h2 className="m-text-3 pt-title" id="pt-title">Four paints, mixed in Hackney</h2>
              <h3 className="m-text-5 pt-swatch">Lido green</h3>
              <p className="m-text">The colour of the outdoor pool at London Fields in August, in a deep gloss that shrugs off rain.</p>
            </div>
          </li>
          <li className="pt-field pt-field--2">
            <p className="pt-name" aria-hidden="true" style={{ '--len': "7" } as CSSProperties}>Harbour</p>
            <div className="pt-media">
              <figure className="pt-frame">
                <img src="https://images.unsplash.com/photo-1650297576123-93031832ccef?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8c2Nvb3RlciUyMGlzb2xhdGVkJTIwd2hpdGUlMjBiYWNrZ3JvdW5kfGVufDF8MHx8fDE3OTE0NDU5OTl8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1370&amp;q=60" alt="A blue scooter leaning on its stand by a whitewashed wall" width="1600" height="1067" loading="lazy" style={{ objectPosition: "40% 50%" }} />
              </figure>
              <a className="m-btn-2 pt-order" href="#contact">
                <span className="m-btn-2__label">Order in Harbour</span>
              </a>
            </div>
            <div className="pt-copy">
              <h3 className="m-text-5 pt-swatch">Harbour blue</h3>
              <p className="m-text">Deep enough to hide a winter of road salt, bright enough to find in a full bike bay.</p>
            </div>
          </li>
          <li className="pt-field pt-field--3">
            <p className="pt-name" aria-hidden="true" style={{ '--len': "7" } as CSSProperties}>Mustard</p>
            <div className="pt-media">
              <figure className="pt-frame">
                <img src="https://images.unsplash.com/photo-1757920337577-03cc405044b7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fHdoaXRlJTIwdmVzcGElMjBzY29vdGVyfGVufDF8MHx8fDE3OTE0NDU5OTZ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1370&amp;q=60" alt="A mustard yellow scooter parked on a sunny street between cars" width="1600" height="1067" loading="lazy" style={{ objectPosition: "55% 60%" }} />
              </figure>
              <a className="m-btn-2 pt-order" href="#contact">
                <span className="m-btn-2__label">Order in Mustard</span>
              </a>
            </div>
            <div className="pt-copy">
              <h3 className="m-text-5 pt-swatch">Mustard</h3>
              <p className="m-text">For riders who would like to be seen from the other end of the high street.</p>
            </div>
          </li>
          <li className="pt-field pt-field--4">
            <p className="pt-name" aria-hidden="true" style={{ '--len': "7" } as CSSProperties}>Postbox</p>
            <div className="pt-media">
              <figure className="pt-frame">
                <img src="https://images.unsplash.com/photo-1780843323509-0d5240c28cbc?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8c2Nvb3RlciUyMG1pcnJvcnxlbnwxfDB8fHwxNzkxNDQ2MTQxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1370&amp;q=60" alt="The front of a red scooter with a round chrome lamp and a brown seat" width="1600" height="1067" loading="lazy" style={{ objectPosition: "45% 50%" }} />
              </figure>
              <a className="m-btn-2 pt-order" href="#contact">
                <span className="m-btn-2__label">Order in Postbox</span>
              </a>
            </div>
            <div className="pt-copy">
              <h3 className="m-text-5 pt-swatch">Postbox red</h3>
              <p className="m-text">The red you already trust with your letters, on two silent wheels.</p>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
