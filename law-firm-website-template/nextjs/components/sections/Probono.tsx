/** pro bono: a photo beside a large statement and three items of pro bono work */
export default function Probono() {
  return (
    <section id="probono" className="probono" data-8b-section="pro bono">
      <figure className="probono__photo">
        <img className="probono__img" data-8b-motion="drift" src="https://images.unsplash.com/photo-1764075832652-c05d571af505?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8bW91bnRhaW4lMjByaWRnZSUyMGZvZyUyMGJsYWNrJTIwYW5kJTIwd2hpdGV8ZW58MXwwfHx8MTc5MTQwMTE3Nnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=940&amp;q=60" alt="Layered mountain ridges under a pale sky" width="1600" height="1087" loading="lazy" />
      </figure>
      <div className="probono__text">
        <h2 className="m-text-3" data-8b-motion="ink" data-8b-split="words">One working day in ten belongs to people who could never pay for it.</h2>
        <ul className="probono__list" data-8b-items=":scope > li">
          <li>
            <p className="m-text-4">Tenants</p>
            <p className="m-text-7">Defending families against unlawful evictions, with the law centres of Glasgow and Dublin.</p>
          </li>
          <li>
            <p className="m-text-4">Charities</p>
            <p className="m-text-7">Governance and contracts for forty small trusts that could never retain a firm.</p>
          </li>
          <li>
            <p className="m-text-4">Founders</p>
            <p className="m-text-7">A free first-contract clinic every second Thursday, for founders who have not yet raised money.</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
