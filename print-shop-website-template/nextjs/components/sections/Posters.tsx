/** posters: a held stage where a poster wall is dragged out by selection handles from A6 to A0 while a marker steps along the size row (animation: scene:posters) */
export default function Posters() {
  return (
    <section id="posters" data-8b-section="posters" aria-labelledby="posters-title">
      <div className="ps-stage">
        <figure className="ps-frame">
          <img src="https://images.unsplash.com/photo-1491252645376-253f0f174d78?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8cHJpbnRlZCUyMHBvc3RlcnN8ZW58MXwwfHx8MTc5MTU2NzcyNXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=300&amp;q=60" alt="A wall pasted edge to edge with colourful gig and event posters" width="1600" height="1037" loading="lazy" />
        </figure>
        {" "}
        <span className="m-sel ps-sel" aria-hidden="true">
          <i className="m-sel__e m-sel__e--t" />
          <i className="m-sel__e m-sel__e--r" />
          <i className="m-sel__e m-sel__e--b" />
          <i className="m-sel__e m-sel__e--l" />
          <i className="m-sel__h m-sel__h--tl" />
          <i className="m-sel__h m-sel__h--tr" />
          <i className="m-sel__h m-sel__h--br" />
          <i className="m-sel__h m-sel__h--bl" />
        </span>
        {" "}
        <div className="ps-card m-surface">
          <h2 className="m-text-3" id="posters-title">Big is our small size.</h2>
          <p className="m-text">Gig posters, plans and window bills from A3 to A0 on the roll printer, the same afternoon when the file is in by two.</p>
          {" "}
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Quote a poster</span>
            <span className="m-btn__icon" aria-hidden="true" />
          </a>
        </div>
        <div className="ps-sizes m-surface">
          <i className="ps-mark" aria-hidden="true" />
          {" "}
          <ol className="ps-list m-text-6" aria-label="Sizes we print" data-8b-items=":scope > li">
            <li>A6</li>
            <li>A5</li>
            <li>A4</li>
            <li>A3</li>
            <li>A2</li>
            <li>A1</li>
            <li>A0</li>
          </ol>
        </div>
      </div>
    </section>
  );
}
