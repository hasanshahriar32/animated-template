/** file: a heading with a photo on a sticky column, and four numbered care notes passing a turning ring (demo: Oil at night, File one way, Gloves at the sink, Back at three weeks) (animation: scene:file) */
export default function File() {
  return (
    <section className="file" id="file" data-8b-section="file">
      <div className="wrap file__grid">
        <div className="file__lead">
          <h2 className="m-text-2" data-8b-motion="rise" data-8b-split="lines">Your file is yours</h2>
          <p className="m-text-4">Your first visit ends with a glass file etched with your initials. It waits in a drawer here between visits, or goes home with you. Never shared, never thrown away.</p>
          <figure className="file__photo">
            <img src="https://images.unsplash.com/photo-1706040285481-28cc91e92c36?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8bmFpbCUyMGZpbGV8ZW58MXwwfHx8MTc5MTQxMDQwN3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=560&amp;q=60" alt="A nail artist shaping a client's red nails with a lilac file" width="1200" height="800" loading="lazy" />
          </figure>
        </div>
        <div className="file__care">
          <span className="file__ring" aria-hidden="true">
            <span className="file__ring-body" />
          </span>
          {" "}
          <ol className="file__notes" data-8b-items=":scope > .care" data-8b-fixed="4">
            <li className="care">
              <span className="m-text-3 care__step">1</span>
              <h3 className="m-text-5">Oil at night</h3>
              <p className="m-text">A drop of cuticle oil before bed keeps the edges sealed and stops them lifting.</p>
            </li>
            <li className="care">
              <span className="m-text-3 care__step">2</span>
              <h3 className="m-text-5">File one way</h3>
              <p className="m-text">Short strokes in one direction with your own glass file. Sawing back and forth splits the edge.</p>
            </li>
            <li className="care">
              <span className="m-text-3 care__step">3</span>
              <h3 className="m-text-5">Gloves at the sink</h3>
              <p className="m-text">Hot water and washing-up liquid soften gel faster than anything else you will do all week.</p>
            </li>
            <li className="care">
              <span className="m-text-3 care__step">4</span>
              <h3 className="m-text-5">Back at three weeks</h3>
              <p className="m-text">Refill before the gap at the cuticle reaches a millimetre and a half, and the set stays level.</p>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
