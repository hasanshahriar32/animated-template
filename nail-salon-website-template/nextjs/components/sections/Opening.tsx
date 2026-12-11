/** opening: one screen: a peach glass pane with the heading "Layers, not coats", a paragraph, a Book a chair button and a link, beside a photo of orange gel nails, over floating orbs and rings (animation: scene:opening) */
export default function Opening() {
  return (
    <section className="opening" id="opening" data-8b-section="opening" aria-labelledby="opening-title">
      <div className="opening__field" aria-hidden="true" data-loop="">
        <span className="orb orb--low">
          <span className="orb__move">
            <span className="orb__body" />
          </span>
        </span>
        {" "}
        <span className="ring ring--top">
          <span className="ring__body" />
        </span>
        {" "}
        <span className="orb orb--big">
          <span className="orb__move">
            <span className="orb__body" />
          </span>
        </span>
        {" "}
        <span className="orb orb--left">
          <span className="orb__move">
            <span className="orb__body" />
          </span>
        </span>
        {" "}
        <span className="ring ring--low">
          <span className="ring__body" />
        </span>
      </div>
      <div className="opening__screen opening__screen--second">
        <figure className="opening__photo">
          <img fetchPriority="high" src="https://images.unsplash.com/photo-1635791283756-f1b4fbd920ae?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8b3JhbmdlJTIwbmFpbHN8ZW58MXwwfHx8MTc5MTQxMDM0NXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=870&amp;q=60" alt="Hands resting on torn denim, every nail in glossy orange gel" width="1600" height="1067" />
        </figure>
        <div className="opening__pane2 m-surface-2">
          <h1 className="m-text-2" id="opening-title">Layers, not coats</h1>
          <p className="m-text">A coat of polish sits on top of the nail. A layer of gel becomes part of it: brushed thin, cured for sixty seconds, then the next. Six to nine of them make a set that stays glassy for three weeks and comes off without taking the nail with it.</p>
          <div className="opening__cta">
            <a className="m-btn" href="#visit">
              <span className="m-btn__label">Book a chair</span>
            </a>
            <a className="m-link" href="#layers">How a set is built</a>
          </div>
        </div>
      </div>
    </section>
  );
}
