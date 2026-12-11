/** seasons: four season panels (Spring, Summer, Autumn, Winter) that travel sideways while the background colour turns with the year (animation: scene:seasons) */
export default function Seasons() {
  return (
    <section id="seasons" data-8b-section="seasons" aria-labelledby="seasons-title">
      <div className="l-head">
        <h2 className="m-text-3" id="seasons-title" data-8b-motion="rise" data-8b-split="lines">Aftercare, all year round</h2>
        <p className="m-text-5">Most new gardens fail in their third year, when nobody is looking. Ours are visited every season by the people who planted them.</p>
      </div>
      <div className="ss__pin">
        <div className="ss__track" data-8b-items=":scope > .ss__panel" data-8b-fixed="4">
          <article className="ss__panel ss__panel--spring" data-ground="spring">
            <div className="ss__photo m-plot">
              <img src="https://images.unsplash.com/photo-1685113351753-762cc0852bd4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8c3ByaW5nJTIwZ2FyZGVuJTIwdHVsaXBzfGVufDF8MXx8fDE3OTE0MTA2OTB8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=550&q=60" alt="Red and yellow tulips under young trees in spring sunshine" width="3865" height="5848" loading="lazy" />
            </div>
            <div className="ss__body">
              <div>
                <h3 className="m-text-2 ss__name">Spring</h3>
                <p className="m-text-4 ss__months">March to May · three visits</p>
              </div>
              <ul className="ss__visits m-text">
                <li>Cut back last year's stems once the insects have left them</li>
                <li>Mulch every bed with compost from our yard</li>
                <li>Lift and divide crowded perennials</li>
              </ul>
            </div>
          </article>
          <article className="ss__panel ss__panel--summer" data-ground="summer">
            <div className="ss__photo m-plot">
              <img src="https://images.unsplash.com/photo-1752776132465-39ff6d6d7132?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8c3VtbWVyJTIwZ2FyZGVuJTIwbWVhZG93JTIwZmxvd2Vyc3xlbnwxfDF8fHwxNzkxNDEwNjkxfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=520&q=60" alt="A summer border of pink gaura, purple salvia and grasses in full flower" width="4284" height="5641" loading="lazy" />
            </div>
            <div className="ss__body">
              <div>
                <h3 className="m-text-2 ss__name">Summer</h3>
                <p className="m-text-4 ss__months">June to August · two visits</p>
              </div>
              <ul className="ss__visits m-text">
                <li>Cut meadow paths and the first hay in late July</li>
                <li>Deadhead for a second flush, leave the rest to seed</li>
                <li>Check ponds, butts and new trees through dry spells</li>
              </ul>
            </div>
          </article>
          <article className="ss__panel ss__panel--autumn" data-ground="autumn">
            <div className="ss__photo m-plot">
              <img src="https://images.unsplash.com/photo-1636428974444-61ef698d8f33?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fGF1dHVtbiUyMGdhcmRlbiUyMGxlYXZlc3xlbnwxfDF8fHwxNzkxNDEwNjkyfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=520&q=60" alt="Orange maple leaves lit by low autumn sun" width="3264" height="4896" loading="lazy" />
            </div>
            <div className="ss__body">
              <div>
                <h3 className="m-text-2 ss__name">Autumn</h3>
                <p className="m-text-4 ss__months">September to November · two visits</p>
              </div>
              <ul className="ss__visits m-text">
                <li>Plant bulbs, bare-root hedging and new trees</li>
                <li>Rake leaves onto the beds instead of the bonfire</li>
                <li>Sow yellow rattle into lawns turning to meadow</li>
              </ul>
            </div>
          </article>
          <article className="ss__panel ss__panel--winter" data-ground="winter">
            <div className="ss__photo m-plot">
              <img src="https://images.unsplash.com/photo-1579847198181-412a0d0487d0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8ZnJvc3QlMjBnYXJkZW4lMjB3aW50ZXJ8ZW58MXwxfHx8MTc5MTQxMDY5M3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=520&q=60" alt="Frost on grasses and clipped shrubs along a stone path in a winter garden" width="5504" height="8256" loading="lazy" />
            </div>
            <div className="ss__body">
              <div>
                <h3 className="m-text-2 ss__name">Winter</h3>
                <p className="m-text-4 ss__months">December to February · one visit</p>
              </div>
              <ul className="ss__visits m-text">
                <li>Prune fruit trees and lay the hedges</li>
                <li>Leave seedheads and hollow stems standing</li>
                <li>Walk the garden with you and plan the year</li>
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
