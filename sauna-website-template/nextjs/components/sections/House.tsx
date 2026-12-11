/** house: a photo of the bathhouse cut into vertical boards that slide into line, beside two paragraphs and a link (animation: scene:house-slats) */
export default function House() {
  return (
    <section id="house" className="l-sec" data-8b-section="house" aria-labelledby="house-title">
      <p className="m-rail">The house</p>
      <div className="hs-grid">
        <figure className="m-photo hs-photo">
          <img src="https://images.unsplash.com/photo-1558868630-ecfdd6306e51?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8bGFrZSUyMHNob3JlJTIwZHVzayUyMGNhYmluJTIwbGlnaHRzfGVufDF8MHx8fDE3OTEzODQyMTN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=950&q=60" alt="The bathhouse on stilts at the water's edge, its glass rest room lit at dusk" width="1600" height="1067" loading="lazy" />
        </figure>
        <div className="hs-copy">
          <h2 id="house-title" className="m-text-3">
            <span>A house built</span>
            <span>for the weather</span>
          </h2>
          <p className="m-text" data-8b-motion="steam">Charred larch outside, alder and aspen inside, glass wherever the lake is. The house sits low on its stilts so the mist rolls under it, and every bench in it faces the water.</p>
          <p className="m-text" data-8b-motion="steam">We heat with wood from our own forest, and rain from the roof fills the cold tubs. In winter the snow on the roof tells you which room is hottest.</p>
          {" "}
          <a className="m-link" href="#visit">
            <span className="m-link__label">Come and see it</span>
          </a>
        </div>
      </div>
    </section>
  );
}
