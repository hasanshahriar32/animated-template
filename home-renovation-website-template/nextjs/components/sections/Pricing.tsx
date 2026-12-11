/** pricing: three sheets priced per square foot (demo: Refresh £65, Rebuild £140, Extend £210) with lists and buttons, and a footnote */
export default function Pricing() {
  return (
    <section id="pricing" data-8b-section="pricing" aria-labelledby="pricing-title">
      <div className="pr-head">
        <h2 id="pricing-title" className="m-text-3">Priced by the square foot</h2>
        <p className="m-note" data-8b-motion="pencil">every quote itemised, line by line</p>
      </div>
      <ul className="pr-sheets" data-8b-items=":scope > li">
        <li className="pr-sheet" data-8b-motion="snap">
          <h3 className="m-text-4">Refresh</h3>
          <p className="pr-price">£65<small>per sq ft, from</small></p>
          <p className="m-text-5">A new kitchen or bathroom inside the room you already have.</p>
          <ul className="m-text-5">
            <li>Units, worktops and tiling</li>
            <li>Plumbing and electrics</li>
            <li>Plastering and decorating</li>
          </ul>
          {" "}
          <a className="m-btn-2" href="#contact">
            <span className="m-btn__tile" aria-hidden="true">
              <svg viewBox="0 0 16 16">
                <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" />
              </svg>
            </span>
            <span className="m-btn__label">Price my room</span>
          </a>
        </li>
        <li className="pr-sheet" data-ground="dark" data-8b-motion="snap">
          <h3 className="m-text-4">Rebuild</h3>
          <p className="pr-price">£140<small>per sq ft, from</small></p>
          <p className="m-text-5">The house reorganised inside its own walls.</p>
          <ul className="m-text-5">
            <li>Walls knocked through, steels</li>
            <li>New floors, rewiring, heating</li>
            <li>Building control sign-off</li>
          </ul>
          {" "}
          <a className="m-btn-2" href="#contact">
            <span className="m-btn__tile" aria-hidden="true">
              <svg viewBox="0 0 16 16">
                <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" />
              </svg>
            </span>
            <span className="m-btn__label">Price my rebuild</span>
          </a>
        </li>
        <li className="pr-sheet" data-ground="dark" data-8b-motion="snap">
          <h3 className="m-text-4">Extend</h3>
          <p className="pr-price">£210<small>per sq ft, from</small></p>
          <p className="m-text-5">Rear, side-return and loft space the house never had.</p>
          <ul className="m-text-5">
            <li>Drawings and planning</li>
            <li>Foundations, steel and roof</li>
            <li>Finished to the last skirting</li>
          </ul>
          {" "}
          <a className="m-btn-2" href="#contact">
            <span className="m-btn__tile" aria-hidden="true">
              <svg viewBox="0 0 16 16">
                <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" />
              </svg>
            </span>
            <span className="m-btn__label">Price my extension</span>
          </a>
        </li>
      </ul>
      <p className="pr-foot m-text-5">Prices include labour, materials, waste removal and VAT; fixtures you choose yourself are listed separately. Every quote is fixed for 60 days.</p>
    </section>
  );
}
