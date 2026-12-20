/** zones: four corners of the lot as a pinned walk: each corner slides up over the last with its dish chips, an index marks where you stand (Fire Row, Noodle Alley, Sweet Corner, The Arches) (animation: scene:zones) */
export default function Zones() {
  return (
    <section id="zones" className="g-light" data-8b-section="zones">
      <div className="zn-head l-wrap">
        <h2 className="m-text-2 zn-title">Four corners of the lot</h2>
        <p className="m-text zn-lede">Follow your nose. Each corner of Lot 9 has its own fire, its own queue and its own playlist.</p>
      </div>
      <div className="zn-run">
        <div className="zn-stage l-wrap">
          <ol className="zn-index" aria-hidden="true" data-8b-items="">
            <li>Fire Row</li>
            <li>Noodle Alley</li>
            <li>Sweet Corner</li>
            <li>The Arches</li>
          </ol>
          <div className="zn-panels" data-8b-items="" data-8b-fixed="4">
            <article className="zn-panel">
              <div className="zn-card">
                <h3 className="m-text-3">Fire Row</h3>
                <ul className="zn-chips" data-8b-items="">
                  <li className="m-badge">Skewers</li>
                  <li className="m-badge">Smash burgers</li>
                  <li className="m-badge">Jerk chicken</li>
                  <li className="m-badge">Grilled corn</li>
                  <li className="m-badge">Satay sticks</li>
                  <li className="m-badge">Whole fish</li>
                </ul>
              </div>
              <p className="m-text zn-desc">Charcoal, open flame and a smell that reaches the bus stop. Twelve grills in a line along the viaduct wall.</p>
              <figure className="zn-photo">
                <img src="https://images.unsplash.com/photo-1787305282237-c312b235cb91?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fHNrZXdlcnMlMjBncmlsbCUyMGZsYW1lfGVufDF8MHx8fDE3OTE0NjY3NjN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=640&q=60" width="1600" height="1079" loading="lazy" alt="A cook peering over a blazing grill of sausages and peppers" />
              </figure>
            </article>
            <article className="zn-panel">
              <div className="zn-card">
                <h3 className="m-text-3">Noodle Alley</h3>
                <ul className="zn-chips" data-8b-items="">
                  <li className="m-badge">Biang biang</li>
                  <li className="m-badge">Laksa</li>
                  <li className="m-badge">Ramen</li>
                  <li className="m-badge">Pad see ew</li>
                  <li className="m-badge">Dan dan</li>
                  <li className="m-badge">Pho</li>
                </ul>
              </div>
              <p className="m-text zn-desc">Woks at full roar and broths simmering since noon, under the one roof on the lot that keeps the rain off.</p>
              <figure className="zn-photo">
                <img src="https://images.unsplash.com/photo-1786099503963-317708b32724?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fHN0cmVldCUyMGZvb2QlMjB2ZW5kb3IlMjBjb29raW5nJTIwbmlnaHR8ZW58MXwxfHx8MTc5MTQ2Njc2Mnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=530&q=60" width="1600" height="2400" loading="lazy" alt="A vendor lifting noodles out of a steaming pot at a night stall" />
              </figure>
            </article>
            <article className="zn-panel">
              <div className="zn-card">
                <h3 className="m-text-3">Sweet Corner</h3>
                <ul className="zn-chips" data-8b-items="">
                  <li className="m-badge">Churros</li>
                  <li className="m-badge">Mochi waffles</li>
                  <li className="m-badge">Paletas</li>
                  <li className="m-badge">Loukoumades</li>
                  <li className="m-badge">Bingsu</li>
                  <li className="m-badge">Halo-halo</li>
                </ul>
              </div>
              <p className="m-text zn-desc">Fryers, griddles and a freezer full of paletas, placed right by the exit on purpose.</p>
              <figure className="zn-photo">
                <img src="https://images.unsplash.com/photo-1735590624268-67c7845577b4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8Y2h1cnJvcyUyMHN1Z2FyfGVufDF8MHx8fDE3OTE0NjY3OTR8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=530&q=60" width="1600" height="1373" loading="lazy" alt="A heap of fried dough rings dusted with sugar" />
              </figure>
            </article>
            <article className="zn-panel">
              <div className="zn-card">
                <h3 className="m-text-3">The Arches</h3>
                <ul className="zn-chips" data-8b-items="">
                  <li className="m-badge">Natural wine</li>
                  <li className="m-badge">Craft lager</li>
                  <li className="m-badge">Hibiscus soda</li>
                  <li className="m-badge">Cold brew</li>
                  <li className="m-badge">Saturday DJs</li>
                  <li className="m-badge">Table football</li>
                </ul>
              </div>
              <p className="m-text zn-desc">Two bars built into the railway arches, a DJ on Saturdays and the only quiet bench on the lot.</p>
              <figure className="zn-photo">
                <img src="https://images.unsplash.com/photo-1790090930508-8ac513c6a1c6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8ZHJpbmtzJTIwZnJpZW5kcyUyMG91dGRvb3IlMjBuaWdodCUyMHN0cmluZyUyMGxpZ2h0c3xlbnwxfDB8fHwxNzkxNDY2Nzk4fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=650&q=60" width="1600" height="1067" loading="lazy" alt="Wooden picnic tables in a courtyard under strings of lights at night" />
              </figure>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
