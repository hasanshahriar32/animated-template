import type { CSSProperties } from 'react';

/** protection: four coats of paint protection with prices from, beside two overlapping photos (animation: scene:protect) */
export default function Protect() {
  return (
    <section id="protect" className="l-foam" data-8b-section="protection" aria-labelledby="protect-title">
      <div className="l-wrap protect__inner">
        <div className="protect__copy">
          <h2 className="m-text-3" id="protect-title">Gloss that lasts the winter</h2>
          <p className="m-text-6">Salted roads and bird lime eat through a plain wash in weeks. Each coat below builds on the one before it; most cars need two.</p>
          <ol className="protect__coats" data-8b-items=":scope > li" data-8b-fixed="4">
            <li className="protect__coat">
              <h3 className="m-text-5">Decontamination</h3>
              <span className="m-text-4">from £60</span>
              <p className="m-text">Iron fallout remover and a clay bar lift what washing leaves bonded to the paint.</p>
            </li>
            <li className="protect__coat">
              <h3 className="m-text-5">Machine polish</h3>
              <span className="m-text-4">from £180</span>
              <p className="m-text">A dual-action polish takes out light swirls and haze and brings the colour back.</p>
            </li>
            <li className="protect__coat">
              <h3 className="m-text-5">Sealant</h3>
              <span className="m-text-4">from £45</span>
              <p className="m-text">A polymer layer that beads water and keeps the shine for six months.</p>
            </li>
            <li className="protect__coat">
              <h3 className="m-text-5">Ceramic coat</h3>
              <span className="m-text-4">from £420</span>
              <p className="m-text">A hard, glassy coating cured overnight that shrugs off salt for up to five years.</p>
            </li>
          </ol>
          {" "}
          <a className="m-btn-2" href="#book">
            <span className="m-btn__label">Ask about protection</span>
            <svg className="m-btn__icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12h13M13 6l6 6-6 6" />
            </svg>
          </a>
        </div>
        <div className="protect__photos">
          <figure className="protect__photo protect__photo--a m-frame" data-8b-motion="sheen" data-8b-enter="90%">
            <img src="https://images.unsplash.com/photo-1744502786515-1a7166ff3f16?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8d2F0ZXIlMjBiZWFkaW5nJTIwY2FyJTIwcGFpbnR8ZW58MXwwfHx8MTc5MTU3MDM3OHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=850&amp;q=60" alt="Raindrops beading on a glossy blue bonnet" width="1600" height="1068" loading="lazy" />
            <span className="sheen" aria-hidden="true" />
          </figure>
          <figure className="protect__photo protect__photo--b m-frame" style={{ '--i': "1" } as CSSProperties} data-8b-motion="sheen" data-8b-enter="90%">
            <img src="https://images.unsplash.com/photo-1658244500543-47f32dc51dc2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8Y2FyJTIwcG9saXNoaW5nJTIwZGV0YWlsaW5nfGVufDF8MHx8fDE3OTE1NzAzNzZ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=640&amp;q=60" alt="A machine polisher working on a black car's bodywork" width="1600" height="1067" loading="lazy" />
            <span className="sheen" aria-hidden="true" />
          </figure>
        </div>
      </div>
    </section>
  );
}
