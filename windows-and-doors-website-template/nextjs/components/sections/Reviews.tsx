/** reviews: three customer quotes with a hairline above each, set in a stepped layout */
export default function Reviews() {
  return (
    <section id="reviews" data-8b-section="reviews" aria-labelledby="reviews-title">
      <div className="rv-head" data-8b-motion="rise">
        <h2 className="m-text-3" id="reviews-title">Once the dust sheets are gone</h2>
      </div>
      <div className="rv-list" data-8b-items="">
        <figure className="rv-item">
          <span className="rv-rule" data-8b-motion="rule" aria-hidden="true" />
          {" "}
          <blockquote className="m-text-5" data-8b-motion="rise">
            <p>“They measured on a Tuesday, showed us drawings of every sash a week later and fitted eleven of them without one mark on the plaster. The house finally sounds quiet at night.”</p>
          </blockquote>
          <figcaption className="rv-who">
            <span className="m-text-6">Hannah and Tom Reyes</span>
            <span className="m-text-4">Bay sashes, Broomhall</span>
          </figcaption>
        </figure>
        <figure className="rv-item">
          <span className="rv-rule" data-8b-motion="rule" aria-hidden="true" />
          {" "}
          <blockquote className="m-text-6" data-8b-motion="rise">
            <p>“Same two fitters every day, and they swept up better than we do. The sliding door runs with one finger.”</p>
          </blockquote>
          <figcaption className="rv-who">
            <span className="m-text-6">Priya Natarajan</span>
            <span className="m-text-4">Sliding door, Ecclesall</span>
          </figcaption>
        </figure>
        <figure className="rv-item">
          <span className="rv-rule" data-8b-motion="rule" aria-hidden="true" />
          {" "}
          <blockquote className="m-text-6" data-8b-motion="rise">
            <p>“Our quote came with a drawing, not a brochure. Two years on, the door still closes with that solid click.”</p>
          </blockquote>
          <figcaption className="rv-who">
            <span className="m-text-6">Colin Marsh</span>
            <span className="m-text-4">Front door, Walkley</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
