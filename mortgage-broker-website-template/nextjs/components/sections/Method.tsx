/** method: four steps at the left; a held photo frame at the right wipes from one photo to the next with status chips (animation: scene:method) */
export default function Method() {
  return (
    <section id="method" className="method" data-8b-section="method" aria-labelledby="method-title">
      <div className="container method__head">
        <h2 id="method-title" className="m-text-3">How it works</h2>
        <p className="m-text method__lead">From the first call to the front door: one adviser, four steps, and nothing you have to chase yourself.</p>
      </div>
      <div className="container method__body">
        <ol className="method__steps" role="list" data-8b-items=":scope > li" data-8b-fixed="4">
          <li className="method__step">
            <div className="method__card">
              <p className="m-text-5 method__num">Step 01</p>
              <h3 className="m-text-4 method__title">Know your number</h3>
              <p className="m-text method__text">A 20-minute call and a soft credit check that leaves no footprint. You get a written borrowing figure, not a guess from an online calculator.</p>
            </div>
          </li>
          <li className="method__step">
            <div className="method__card">
              <p className="m-text-5 method__num">Step 02</p>
              <h3 className="m-text-4 method__title">See the whole market</h3>
              <p className="m-text method__text">We compare 94 lenders on what the mortgage costs over your fixed term, rate, fees and cashback together, and show you the three that fit.</p>
            </div>
          </li>
          <li className="method__step">
            <div className="method__card">
              <p className="m-text-5 method__num">Step 03</p>
              <h3 className="m-text-4 method__title">We handle the application</h3>
              <p className="m-text method__text">Payslips, bank statements, the valuation, the solicitor's questions: we collect them, check them and chase them so the offer arrives on time.</p>
            </div>
          </li>
          <li className="method__step">
            <div className="method__card">
              <p className="m-text-5 method__num">Step 04</p>
              <h3 className="m-text-4 method__title">Keys, and a call before your deal ends</h3>
              <p className="m-text method__text">On completion day you get the keys. Six months before your fixed rate ends, you get a call from the same adviser.</p>
            </div>
          </li>
        </ol>
        <div className="method__stage">
          <div className="method__frame">
            <figure className="method__photo">
              <div className="method__shift">
                <img src="https://images.unsplash.com/photo-1758522484755-93e3286fdfc4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8d29tYW4lMjBsYXB0b3AlMjBraXRjaGVuJTIwZXZlbmluZyUyMGhvbWV8ZW58MXwwfHx8MTc5MTQ0MzYwOXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="A woman going through her finances on a laptop at the kitchen table" width="1600" height="900" loading="lazy" />
                {" "}
                <figcaption className="method__chip m-surface-2">
                  <span className="m-badge">
                    <span className="m-badge__icon" aria-hidden="true" />
                    <span className="m-badge__label">Done</span>
                  </span>
                  <span className="m-text-5">Soft credit check complete</span>
                  <span className="m-text-7">No footprint on your file</span>
                </figcaption>
              </div>
            </figure>
            <figure className="method__photo">
              <div className="method__shift">
                <img src="https://images.unsplash.com/photo-1768988497940-c123e874634c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8dGVycmFjZWQlMjBob3VzZXMlMjBzdHJlZXQlMjBkdXNrfGVufDF8MXx8fDE3OTE0NDM1NTd8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1320&amp;q=60" alt="A street of red-brick terraced houses at sunset" width="1600" height="1886" loading="lazy" />
                {" "}
                <figcaption className="method__chip m-surface-2">
                  <span className="m-badge">
                    <span className="m-badge__icon" aria-hidden="true" />
                    <span className="m-badge__label">Shortlist</span>
                  </span>
                  <span className="m-text-5">3 deals out of 94 lenders</span>
                  <span className="m-text-7">Ranked by cost over the fixed term</span>
                </figcaption>
              </div>
            </figure>
            <figure className="method__photo">
              <div className="method__shift">
                <img src="https://images.unsplash.com/photo-1664463760781-f159dfe3af30?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8c2lnbmluZyUyMGNvbnRyYWN0JTIwd2FybSUyMGxpZ2h0fGVufDF8MHx8fDE3OTE0NDM2MTB8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="A couple signing mortgage papers with their adviser" width="1600" height="1067" loading="lazy" />
                {" "}
                <figcaption className="method__chip m-surface-2">
                  <span className="m-badge">
                    <span className="m-badge__icon" aria-hidden="true" />
                    <span className="m-badge__label">Booked</span>
                  </span>
                  <span className="m-text-5">Valuation, Thursday 10:30</span>
                  <span className="m-text-7">Your solicitor has the offer</span>
                </figcaption>
              </div>
            </figure>
            <figure className="method__photo">
              <div className="method__shift">
                <img src="https://images.unsplash.com/photo-1733244766159-f58f4184fd38?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8ZnJvbnQlMjBkb29yJTIwbmV3JTIwaG9tZSUyMGtleXN8ZW58MXwwfHx8MTc5MTQ0MzYxMXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="A hand holding up the keys to a new front door" width="1600" height="1067" loading="lazy" />
                {" "}
                <figcaption className="method__chip m-surface-2">
                  <span className="m-badge">
                    <span className="m-badge__icon" aria-hidden="true" />
                    <span className="m-badge__label">Complete</span>
                  </span>
                  <span className="m-text-5">Keys released at 12:04</span>
                  <span className="m-text-7">Next call: six months before your deal ends</span>
                </figcaption>
              </div>
            </figure>
            <ol className="method__index m-surface-2" aria-hidden="true">
              <li><span className="method__dot" />01<span className="method__label">&nbsp;Your number</span></li>
              <li><span className="method__dot" />02<span className="method__label">&nbsp;The market</span></li>
              <li><span className="method__dot" />03<span className="method__label">&nbsp;Application</span></li>
              <li><span className="method__dot" />04<span className="method__label">&nbsp;Keys</span></li>
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
