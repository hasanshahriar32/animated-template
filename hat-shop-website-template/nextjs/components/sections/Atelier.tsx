/** atelier: a wide workshop photo, a heading, two text columns (the workshop, the Saturday class with price) and a second photo */
export default function Atelier() {
  return (
    <section id="atelier" data-8b-section="atelier">
      <div className="l-wrap">
        <figure className="m-card-2 at-photo" data-8b-motion="rise" data-8b-enter="86%">
          <img src="https://images.unsplash.com/photo-1620374142148-15bb477652c1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fGhhdG1ha2VyJTIwd29ya3Nob3B8ZW58MXwwfHx8MTc5MTczNTcxM3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=1230&q=60" alt="A hatter in a flat cap bent over an old green machine in the workshop" width="1600" height="1200" loading="lazy" />
        </figure>
        <div className="at-grid">
          <h2 className="m-weave at-title" data-8b-motion="weave" data-8b-enter="86%">
            <span className="m-weave__line"><span className="m-weave__big">come in,</span> <span className="m-weave__small">the door on Calle Somera is open</span></span>
            {" "}
            <span className="m-weave__line"><span className="m-weave__small">and watch the</span> <span className="m-weave__big">blocks</span></span>
          </h2>
          <div className="at-col">
            <h3 className="m-title">the workshop</h3>
            <p className="m-text">Three benches, forty-one beech blocks, two steamers and a window onto the street. Drop in to try shapes on; fittings take a booking.</p>
          </div>
          <div className="at-col">
            <h3 className="m-title">saturday class</h3>
            <p className="m-text">Block your own felt hat in one Saturday, from cone to brim. Four places, with materials and lunch at the bar opposite included.</p>
            <p className="at-price"><span className="m-price">€190 a place</span> <span className="m-badge">10:00–17:00</span></p>
          </div>
          <figure className="m-card at-photo-2" data-8b-motion="rise" data-8b-enter="86%">
            <img src="https://images.unsplash.com/photo-1791356633161-8b2120231b53?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8dmludGFnZSUyMGhhdHxlbnwxfDB8fHwxNzkxNzM1Nzk3fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=580&q=60" alt="A row of felt fedoras on a glass counter in a small hat shop" width="1600" height="1067" loading="lazy" />
          </figure>
        </div>
      </div>
    </section>
  );
}
