/** lime: a photo of hands with lime powder beside a heading, a paragraph, a lime versus cement comparison and a closing paragraph */
export default function Lime() {
  return (
    <section id="lime" className="l-panel" data-8b-section="lime" aria-labelledby="lime-title">
      <div className="lm-grid l-wrap">
        <figure className="lm-photo" data-8b-motion="set">
          <img src="https://images.unsplash.com/photo-1612970741907-b0cd22b93f4e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Y3JhZnRzbWFuJTIwaGFuZHMlMjBkdXN0fGVufDF8MXx8fDE3OTE0MDg2ODZ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=530&q=60" width="1600" height="2282" alt="Two cupped hands holding fine pale powder that runs through the fingers" loading="lazy" />
        </figure>
        <div className="lm-text">
          <h2 className="m-text-2" id="lime-title" data-8b-motion="lines" data-8b-split="lines">Lime, never cement</h2>
          <p className="m-text-5">An old wall is built to breathe. The mortar should be the weakest part of it, so that water and frost take the joint and leave the stone alone.</p>
          <dl className="lm-compare" data-8b-items=":scope > div">
            <div>
              <dt className="m-text-3">Lime mortar</dt>
              <dd className="m-text">Softer than the stone, so the joint wears instead of the face. Lets damp out. Raked and renewed in a day.</dd>
            </div>
            <div>
              <dt className="m-text-3">Cement mortar</dt>
              <dd className="m-text">Harder than the stone, so the stone wears instead. Holds damp behind the face until frost blows it off.</dd>
            </div>
          </dl>
          <p className="m-text">We mix our own mortars from hot lime, sand and crushed stone to match the colour of each wall, and we rake out the cement others left behind.</p>
        </div>
      </div>
    </section>
  );
}
