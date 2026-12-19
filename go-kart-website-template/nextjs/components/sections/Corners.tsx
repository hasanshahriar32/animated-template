/** corners: guided lap of four named corners on one held stage: photo, name list with a yellow square marker, and a description for each (demo: Depot Hairpin, Tram Tunnel, The Chicane, Yard Sweep) (animation: scene:corners) */
export default function Corners() {
  return (
    <section id="corners" className="cn" data-8b-section="corners" aria-labelledby="corners-title">
      <div className="cn__head">
        <h2 className="m-text-2" id="corners-title">Know the corners</h2>
        <p className="cn__intro m-text-5" data-8b-motion="fill" data-8b-split="words">Fourteen corners on one lap. Four of them you will still be talking about on the way home.</p>
      </div>
      <div className="cn__track">
        <div className="cn__stage">
          <ol className="cn__list" data-8b-items="" data-8b-fixed="4">
            <li className="cn__item">
              <figure className="cn__photo m-photo">
                <img src="https://images.unsplash.com/photo-1642767049805-ea5be13ae9cc?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8aW5kb29yJTIwZ28lMjBrYXJ0aW5nfGVufDF8MHx8fDE3OTE0NjY1Njh8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=690&q=60" alt="A kart driver leaning into a banked indoor turn lined with tyres under a brick hall" width="3501" height="2334" loading="lazy" />
              </figure>
              <h3 className="cn__name m-text-3">Depot Hairpin</h3>
              <div className="cn__text">
                <p className="cn__step m-text-4">Corner 2 · indoor</p>
                <p className="m-text">A full turn under the old tram shed roof. Brake at the second girder, not the first, and the whole hall is yours.</p>
              </div>
            </li>
            <li className="cn__item">
              <figure className="cn__photo m-photo">
                <img src="https://images.unsplash.com/photo-1578401449027-acdcfd8137e9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8aW5kb29yJTIwZ28lMjBrYXJ0aW5nfGVufDF8MHx8fDE3OTE0NjY1Njh8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=770&q=60" alt="A kart passing a tyre wall under the arched timber roof of a dim hall" width="6000" height="3375" loading="lazy" />
              </figure>
              <h3 className="cn__name m-text-3">Tram Tunnel</h3>
              <div className="cn__text">
                <p className="cn__step m-text-4">Corner 5 · indoor to yard</p>
                <p className="m-text">The arched passage between the two halls: twenty metres of near-dark, then the yard lights hit your visor.</p>
              </div>
            </li>
            <li className="cn__item">
              <figure className="cn__photo m-photo">
                <img src="https://images.unsplash.com/photo-1560990817-4dea4e44b52e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8a2FydCUyMHR5cmVzfGVufDF8MHx8fDE3OTE0NjY1Njl8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=690&q=60" alt="Two karts side by side over the red and white kerbs of a tight corner" width="4898" height="3265" loading="lazy" />
              </figure>
              <h3 className="cn__name m-text-3">The Chicane</h3>
              <div className="cn__text">
                <p className="cn__step m-text-4">Corner 9 · yard</p>
                <p className="m-text">Left, right, kerb to kerb. Take it straight and you gain half a second; clip the tyres and you hand over the race.</p>
              </div>
            </li>
            <li className="cn__item">
              <figure className="cn__photo m-photo">
                <img src="https://images.unsplash.com/photo-1657809540037-132bbadd24ed?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8a2FydCUyMHJhY2UlMjBuaWdodHxlbnwxfDB8fHwxNzkxNDY2NTM5fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=690&q=60" alt="Karts racing at night on a floodlit outdoor track edged with yellow and black tyres" width="6000" height="4000" loading="lazy" />
              </figure>
              <h3 className="cn__name m-text-3">Yard Sweep</h3>
              <div className="cn__text">
                <p className="cn__step m-text-4">Corner 12 · yard</p>
                <p className="m-text">The fastest corner of the lap, floodlit and open to the sky. Flat out, if you trust the kart more than your right foot.</p>
              </div>
            </li>
          </ol>
          {" "}
          <span className="cn__marker" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
