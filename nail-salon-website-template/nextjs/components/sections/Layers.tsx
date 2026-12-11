/** layers: a photo of a nail artist at work with four smoked glass sheets laid over its edge (demo: Prep, Base, Colour, Seal) (animation: scene:layers) */
export default function Layers() {
  return (
    <section className="layers" id="layers" data-8b-section="layers">
      <div className="wrap layers__intro">
        <h2 className="m-text-2" data-8b-motion="rise" data-8b-split="lines">Built in four layers</h2>
        <p className="m-text-4">A set takes fifty to eighty minutes. Most of it is waiting for the lamp, and we never rush the lamp.</p>
      </div>
      <div className="layers__stage">
        <figure className="layers__photo">
          <img src="https://images.unsplash.com/photo-1659391542239-9648f307c0b1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8bmFpbCUyMHRlY2huaWNpYW58ZW58MXwwfHx8MTc5MTQxMDM4Mnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1400&amp;q=60" alt="A nail artist brushing pale gel onto a client's nails, her own nails in teal" width="1200" height="798" loading="lazy" />
        </figure>
        <ol className="layers__sheets" data-8b-items=":scope > .sheet" data-8b-fixed="4">
          <li className="sheet m-surface">
            <span className="m-text-3">Layer 1</span>
            <h3 className="m-text-5">Prep</h3>
            <p className="m-text">Cuticles pushed back, never cut. The surface buffed just enough for gel to hold.</p>
          </li>
          <li className="sheet m-surface">
            <span className="m-text-3">Layer 2</span>
            <h3 className="m-text-5">Base</h3>
            <p className="m-text">A thin structured base levels each nail and carries its shape.</p>
          </li>
          <li className="sheet m-surface">
            <span className="m-text-3">Layer 3</span>
            <h3 className="m-text-5">Colour</h3>
            <p className="m-text">Two or three sheer passes, each cured for sixty seconds before the next.</p>
          </li>
          <li className="sheet m-surface">
            <span className="m-text-3">Layer 4</span>
            <h3 className="m-text-5">Seal</h3>
            <p className="m-text">A clear top layer cured twice and buffed to a glass edge. Nothing sticky left.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
