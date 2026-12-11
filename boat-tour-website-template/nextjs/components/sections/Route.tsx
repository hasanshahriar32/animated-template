/** route: five place cards in a row that travels sideways while the section is held, with a wave running through the cards (animation: scene:route) */
export default function Route() {
  return (
    <section id="route" className="route" data-8b-section="route">
      <div className="route__hold">
        <div className="route__head">
          <h2 className="m-text-3" data-8b-motion="lines" data-8b-split="lines">The water we cover</h2>
          <p className="m-text">Five places you will pass, depending on the trip. Every skipper has a favourite; ask on the way out.</p>
        </div>
        <div className="route__track" data-8b-items=":scope > .place">
          <article className="place">
            <div className="place__lift">
              <figure className="place__photo m-photo">
                <img src="https://images.unsplash.com/photo-1780397255043-dba5ee2fee00?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Y29sb3VyZnVsJTIwZmlzaGluZyUyMGJvYXRzJTIwbW9vcmVkJTIwaGFyYm91cnxlbnwxfDF8fHwxNzkxNDYyNjY3fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=460&amp;q=60" alt="A blue fishing boat settled on the mud beside the quay at low tide" width="760" height="950" loading="lazy" />
                {" "}
                <figcaption className="place__over">
                  <span className="m-badge">Loop</span>
                  <h3 className="m-text-4">Fish Quay</h3>
                </figcaption>
              </figure>
              <p className="m-text-7 place__text">The trawlers settle on the mud at low water; at high tide the morning's catch comes ashore right beside you.</p>
            </div>
          </article>
          <article className="place">
            <div className="place__lift">
              <figure className="place__photo m-photo">
                <img src="https://images.unsplash.com/photo-1672729524875-5c9d8c5c732d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8ZmlzaCUyMG1hcmtldCUyMHF1YXklMjBib2F0c3xlbnwxfDB8fHwxNzkxNDYyNjk3fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=460&amp;q=60" alt="Market stalls under umbrellas above boats moored at the steps" width="760" height="950" loading="lazy" />
                {" "}
                <figcaption className="place__over">
                  <span className="m-badge">Loop, Saturdays</span>
                  <h3 className="m-text-4">Market Steps</h3>
                </figcaption>
              </figure>
              <p className="m-text-7 place__text">Stalls run down to the water at the weekend. Wave to the oyster sellers; they always wave back.</p>
            </div>
          </article>
          <article className="place">
            <div className="place__lift">
              <figure className="place__photo m-photo">
                <img src="https://images.unsplash.com/photo-1786392413422-f8a1064f068b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8bGlnaHRob3VzZSUyMHRhbGwlMjB3aGl0ZXxlbnwxfDF8fHwxNzkxNDYyNzM3fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=460&amp;q=60" alt="A tall white lighthouse rising above sand dunes and dry grass" width="760" height="950" loading="lazy" />
                {" "}
                <figcaption className="place__over">
                  <span className="m-badge">Light</span>
                  <h3 className="m-text-4">Gull Point Light</h3>
                </figcaption>
              </figure>
              <p className="m-text-7 place__text">Lit since 1871 and still working. We hold off the rocks long enough for every camera on board.</p>
            </div>
          </article>
          <article className="place">
            <div className="place__lift">
              <figure className="place__photo m-photo">
                <img src="https://images.unsplash.com/photo-1625632449423-0a70da3f9616?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8c2VhbHMlMjBseWluZyUyMG9uJTIwcm9ja3N8ZW58MXwwfHx8MTc5MTQ2MjY5NHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=460&amp;q=60" alt="A seal asleep on pale rocks in the sun" width="760" height="950" loading="lazy" />
                {" "}
                <figcaption className="place__over">
                  <span className="m-badge">Light, low tide</span>
                  <h3 className="m-text-4">The Seal Ledges</h3>
                </figcaption>
              </figure>
              <p className="m-text-7 place__text">Grey seals haul out here when the water drops. We cut the engine and drift; they rarely mind.</p>
            </div>
          </article>
          <article className="place">
            <div className="place__lift">
              <figure className="place__photo m-photo">
                <img src="https://images.unsplash.com/photo-1731074699126-9555a4e22d34?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8c21hbGwlMjBpc2xhbmQlMjBiZWFjaCUyMGNvdmUlMjBib2F0fGVufDF8MHx8fDE3OTE0NjI2OTh8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=460&amp;q=60" alt="A small white boat at anchor in a clear cove under a rock wall" width="760" height="950" loading="lazy" />
                {" "}
                <figcaption className="place__over">
                  <span className="m-badge">Sundown</span>
                  <h3 className="m-text-4">Tern Cove</h3>
                </figcaption>
              </figure>
              <p className="m-text-7 place__text">A sheltered bay where Hesper drops anchor while the sun goes down behind the town.</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
