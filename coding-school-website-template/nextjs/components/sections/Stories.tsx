/** graduates: one large quote and four shorter ones with name and former job */
export default function Stories() {
  return (
    <section id="stories" data-8b-section="graduates" aria-labelledby="stories-title">
      <div className="wrap">
        <div className="stories__head">
          <span className="m-glyph-2" aria-hidden="true" data-8b-motion="pixels" data-8b-enter="90%">
            <i />
            <i />
            <i />
            <i />
            <i />
          </span>
          {" "}
          <h2 id="stories-title" className="m-text-3" data-8b-motion="rise" data-8b-enter="90%">What changed, in their words.</h2>
        </div>
        <figure className="story story--lead" data-8b-motion="rise" data-8b-enter="90%">
          <blockquote className="m-text-6">
            <p>I was fifty-two, and people half my age had told me I was too old for this. My mentor was fifty-three. That settled it.</p>
          </blockquote>
          <figcaption>
            <span className="m-text-7 story__name">Jan Kowalczyk</span>
            <span className="m-text-4">Was a printer · now a front-end developer at quaywise</span>
          </figcaption>
        </figure>
        <ul className="story-log" data-8b-items=":scope > li">
          <li className="story" data-8b-motion="rise" data-8b-enter="90%">
            <blockquote className="m-text">
              <p>The Saturday studio was the only place I was allowed to be stuck. Everywhere else I had to know the answer.</p>
            </blockquote>
            <p className="story__by">
              <span className="m-text-7 story__name">Aisha Begum</span>
              <span className="m-text-4">Was a pharmacy dispenser · now a QA engineer</span>
            </p>
          </li>
          <li className="story" data-8b-motion="rise" data-8b-enter="90%">
            <blockquote className="m-text">
              <p>I did the homework in the van between drops. Thursday pairing is where it finally made sense.</p>
            </blockquote>
            <p className="story__by">
              <span className="m-text-7 story__name">Lee Barker</span>
              <span className="m-text-4">Was a courier · now a back-end developer</span>
            </p>
          </li>
          <li className="story" data-8b-motion="rise" data-8b-enter="90%">
            <blockquote className="m-text">
              <p>My kids learned the word deploy before I did. They were very proud on demo night.</p>
            </blockquote>
            <p className="story__by">
              <span className="m-text-7 story__name">Grace Mensah</span>
              <span className="m-text-4">Was a school administrator · now a developer at Halyard</span>
            </p>
          </li>
          <li className="story" data-8b-motion="rise" data-8b-enter="90%">
            <blockquote className="m-text">
              <p>I came for a new job. I stayed for the people I still argue with about variable names.</p>
            </blockquote>
            <p className="story__by">
              <span className="m-text-7 story__name">Tom Eccles</span>
              <span className="m-text-4">Was a sound engineer · now a full-stack developer</span>
            </p>
          </li>
        </ul>
      </div>
    </section>
  );
}
