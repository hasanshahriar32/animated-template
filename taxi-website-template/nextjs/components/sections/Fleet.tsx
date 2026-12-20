/** fleet: three cars pulling in one after another on a held horizontal track, each with its figures (animation: scene:fleet) */
export default function Fleet() {
  return (
    <section id="fleet" data-8b-section="fleet">
      <div className="fl-pin">
        <div className="fl-head">
          <h2 className="m-text-2">Three Cars, One Standard</h2>
          <p className="m-text-3">Every car is under four years old, cleaned between trips and carries chargers for both kinds of phone. Choose by people and bags, not by status.</p>
        </div>
        <div className="fl-track" data-8b-items="" data-8b-fixed="3">
          <article className="fl-car">
            <figure className="fl-car__photo">
              <img src="https://images.unsplash.com/photo-1657872737697-737a2d123ef2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8dG95b3RhJTIwaHlicmlkJTIwY2FyfGVufDF8MHx8fDE3OTE1NzEwMDV8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=680&amp;q=60" width="1600" height="1067" alt="A silver hybrid sedan waiting at a city intersection" loading="lazy" />
            </figure>
            <div className="fl-car__text">
              <p className="m-text-4 fl-car__index"><i aria-hidden="true" />Most trips</p>
              <h3 className="m-text-5 fl-car__name">Hybrid Sedan</h3>
              <dl className="fl-specs">
                <div>
                  <dt className="m-text-4">People</dt>
                  <dd>1–4</dd>
                </div>
                <div>
                  <dt className="m-text-4">Large cases</dt>
                  <dd>3</dd>
                </div>
                <div>
                  <dt className="m-text-4">To MEL from</dt>
                  <dd>$59</dd>
                </div>
              </dl>
              <p className="m-text-6">Quiet, roomy and cheap to run: the car for most airport runs and every trip across town.</p>
            </div>
          </article>
          <article className="fl-car">
            <figure className="fl-car__photo">
              <img src="https://images.unsplash.com/photo-1787028331201-75a0abb8ab0e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8YWlycG9ydCUyMHBpY2t1cCUyMGNhcnxlbnwxfDB8fHwxNzkxNTcwNjI3fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=680&amp;q=60" width="1600" height="1067" alt="A white people mover parked under a terminal canopy" loading="lazy" />
            </figure>
            <div className="fl-car__text">
              <p className="m-text-4 fl-car__index"><i aria-hidden="true" />Families and groups</p>
              <h3 className="m-text-5 fl-car__name">People Mover</h3>
              <dl className="fl-specs">
                <div>
                  <dt className="m-text-4">People</dt>
                  <dd>5–7</dd>
                </div>
                <div>
                  <dt className="m-text-4">Large cases</dt>
                  <dd>6</dd>
                </div>
                <div>
                  <dt className="m-text-4">To MEL from</dt>
                  <dd>$82</dd>
                </div>
              </dl>
              <p className="m-text-6">Room for a pram, skis or golf clubs, with two child seats fitted before it leaves the depot.</p>
            </div>
          </article>
          <article className="fl-car">
            <figure className="fl-car__photo">
              <img src="https://images.unsplash.com/photo-1771210353591-20006eba7ad7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8YmxhY2slMjBzZWRhbiUyMGNhcnxlbnwxfDB8fHwxNzkxNTcxMDA3fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=680&amp;q=60" width="1600" height="1067" alt="A black executive sedan parked against a white wall" loading="lazy" />
            </figure>
            <div className="fl-car__text">
              <p className="m-text-4 fl-car__index"><i aria-hidden="true" />Meetings and guests</p>
              <h3 className="m-text-5 fl-car__name">Executive</h3>
              <dl className="fl-specs">
                <div>
                  <dt className="m-text-4">People</dt>
                  <dd>1–3</dd>
                </div>
                <div>
                  <dt className="m-text-4">Large cases</dt>
                  <dd>2</dd>
                </div>
                <div>
                  <dt className="m-text-4">To MEL from</dt>
                  <dd>$112</dd>
                </div>
              </dl>
              <p className="m-text-6">Leather, still water and a driver in a jacket who opens the door and doesn't talk unless you do.</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
