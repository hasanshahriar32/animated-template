/** practice areas: intro and four full-screen practice panels that stack, each with a photo over red shapes, a two-line title, text and key terms (animation: scene:practice) */
export default function Practice() {
  return (
    <section id="practice" className="practice" data-8b-section="practice areas">
      <div className="practice__intro">
        <h2 className="m-text-3">Four practices, one standard: advice you can act on the same day.</h2>
        <p className="m-text">Each practice is led by partners who still draft, argue and negotiate themselves. Most of our clients use two of them within their first year.</p>
      </div>
      <nav className="practice__index" aria-label="Practice areas">
        <ol data-8b-items=":scope > li">
          <li>
            <a className="m-link-2" href="#area-corporate">Corporate</a>
          </li>
          <li>
            <a className="m-link-2" href="#area-disputes">Disputes</a>
          </li>
          <li>
            <a className="m-link-2" href="#area-employment">Employment</a>
          </li>
          <li>
            <a className="m-link-2" href="#area-property">Real Estate</a>
          </li>
        </ol>
      </nav>
      <div className="practice__panels" data-8b-items=":scope > .area" data-8b-fixed="4">
        <article className="area" id="area-corporate" data-figure="split">
          <div className="area__media">
            <div className="area__figure" aria-hidden="true">
              <span className="area__piece" />
              <span className="area__piece" />
            </div>
            <figure className="area__photo">
              <img className="area__img" src="https://images.unsplash.com/photo-1706601607561-f0b5b26a60e8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8YmFyZSUyMGJyYW5jaCUyMGFnYWluc3QlMjB3aGl0ZSUyMHNreXxlbnwxfDF8fHwxNzkxNDAxMjM1fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=460&amp;q=60" alt="A bare branch against a white sky" width="1067" height="1600" loading="lazy" />
            </figure>
          </div>
          <h3 className="m-text-2 area__title"><span>Corporate &amp;</span> <span>Transactions</span></h3>
          <div className="area__text">
            <p className="m-text">Funding rounds, acquisitions, buy-outs and the shareholder agreements that hold a growing company together. We draft for the deal you want and for the dispute you hope never comes.</p>
            {" "}
            <a className="m-link" href="#contact">Talk to the corporate team</a>
          </div>
          <dl className="area__terms">
            <div>
              <dt className="m-text-4">Typical matters</dt>
              <dd>Series A–C rounds, bolt-on acquisitions, buy-outs</dd>
            </div>
            <div>
              <dt className="m-text-4">Deal range</dt>
              <dd>£2m ⟷ £150m</dd>
            </div>
            <div>
              <dt className="m-text-4">Team</dt>
              <dd>22 lawyers</dd>
            </div>
            <div>
              <dt className="m-text-4">Lead partner</dt>
              <dd>Callum Rennie</dd>
            </div>
          </dl>
          <div className="area__shade" aria-hidden="true" />
        </article>
        <article className="area" id="area-disputes" data-figure="skew">
          <div className="area__media">
            <div className="area__figure" aria-hidden="true">
              <span className="area__piece" />
              <span className="area__piece" />
              <span className="area__piece" />
              <span className="area__piece" />
            </div>
            <figure className="area__photo">
              <img className="area__img" src="https://images.unsplash.com/photo-1729907919631-02f92b37b0e4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8c2luZ2xlJTIwZmVhdGhlciUyMHdoaXRlJTIwYmFja2dyb3VuZCUyMG1vbm9jaHJvbWV8ZW58MXwxfHx8MTc5MTQwMTI0Mnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=590&amp;q=60" alt="A dark feather resting in pale fog" width="1067" height="1600" loading="lazy" />
            </figure>
          </div>
          <h3 className="m-text-2 area__title"><span>Disputes &amp;</span> <span>Litigation</span></h3>
          <div className="area__text">
            <p className="m-text">Commercial disputes settled early where we can and fought to judgment where we must, in the courts of three jurisdictions or in arbitration.</p>
            {" "}
            <a className="m-link" href="#contact">Talk to the disputes team</a>
          </div>
          <dl className="area__terms">
            <div>
              <dt className="m-text-4">Typical matters</dt>
              <dd>Contract, shareholder and supply disputes</dd>
            </div>
            <div>
              <dt className="m-text-4">Forums</dt>
              <dd>Court of Session, High Court, Irish courts, arbitration</dd>
            </div>
            <div>
              <dt className="m-text-4">Team</dt>
              <dd>18 lawyers</dd>
            </div>
            <div>
              <dt className="m-text-4">Lead partner</dt>
              <dd>Samuel Adeyemi</dd>
            </div>
          </dl>
          <div className="area__shade" aria-hidden="true" />
        </article>
        <article className="area" id="area-employment" data-figure="halves">
          <div className="area__media">
            <div className="area__figure" aria-hidden="true">
              <span className="area__piece" />
              <span className="area__piece" />
            </div>
            <figure className="area__photo">
              <img className="area__img" src="https://images.unsplash.com/photo-1643781410334-17360bb7bf2f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Z3Jhc3MlMjBzZWVkJTIwaGVhZCUyMHdoaXRlJTIwYmFja2dyb3VuZHxlbnwxfDF8fHwxNzkxNDAxMjQ5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=520&amp;q=60" alt="Dry grass heads standing against a pale sky" width="1200" height="1600" loading="lazy" />
            </figure>
          </div>
          <h3 className="m-text-2 area__title"><span>People &amp;</span> <span>Employment</span></h3>
          <div className="area__text">
            <p className="m-text">Contracts, restructures, senior exits and tribunal claims, for employers who would rather keep their people and their reputation.</p>
            {" "}
            <a className="m-link" href="#contact">Talk to the employment team</a>
          </div>
          <dl className="area__terms">
            <div>
              <dt className="m-text-4">Typical matters</dt>
              <dd>Restructures, executive exits, policies</dd>
            </div>
            <div>
              <dt className="m-text-4">Clients</dt>
              <dd>Employers of 20 to 2,000 people</dd>
            </div>
            <div>
              <dt className="m-text-4">Team</dt>
              <dd>14 lawyers</dd>
            </div>
            <div>
              <dt className="m-text-4">Lead partner</dt>
              <dd>Grace Nwosu</dd>
            </div>
          </dl>
          <div className="area__shade" aria-hidden="true" />
        </article>
        <article className="area" id="area-property" data-figure="plots">
          <div className="area__media">
            <div className="area__figure" aria-hidden="true">
              <span className="area__piece" />
              <span className="area__piece" />
              <span className="area__piece" />
            </div>
            <figure className="area__photo">
              <img className="area__img" src="https://images.unsplash.com/photo-1642105152226-1ab362672b18?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8Z3Jhc3MlMjBzZWVkJTIwaGVhZCUyMHdoaXRlJTIwYmFja2dyb3VuZHxlbnwxfDF8fHwxNzkxNDAxMjQ5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=570&amp;q=60" alt="A dried seed head on a thin stem against white" width="1068" height="1600" loading="lazy" />
            </figure>
          </div>
          <h3 className="m-text-2 area__title"><span>Real Estate</span> <span>&amp; Planning</span></h3>
          <div className="area__text">
            <p className="m-text">Leases, acquisitions and planning consents for the offices, warehouses and sites that companies grow into.</p>
            {" "}
            <a className="m-link" href="#contact">Talk to the property team</a>
          </div>
          <dl className="area__terms">
            <div>
              <dt className="m-text-4">Typical matters</dt>
              <dd>Leases, site purchases, planning appeals</dd>
            </div>
            <div>
              <dt className="m-text-4">Deal range</dt>
              <dd>£500k ⟷ £60m</dd>
            </div>
            <div>
              <dt className="m-text-4">Team</dt>
              <dd>16 lawyers</dd>
            </div>
            <div>
              <dt className="m-text-4">Lead partner</dt>
              <dd>Inés Carvalho</dd>
            </div>
          </dl>
          <div className="area__shade" aria-hidden="true" />
        </article>
      </div>
    </section>
  );
}
