/** shop: six one-off pieces with prices and Reserve links; photos turn from pale bisque to colour as they cross the middle (animation: scene:shop) */
export default function Shop() {
  return (
    <section id="shop" data-8b-section="shop" aria-labelledby="shop-title">
      <div className="sh-head cols">
        <h2 className="sh-title m-text-2" id="shop-title">From the shelf</h2>
        <p className="sh-lead m-text">One-off pieces and small batches left over from commissions. Reserve by email, collect from the studio or we post anywhere in the UK.</p>
      </div>
      <ul className="sh-grid" data-8b-items=":scope > .sh-item" data-8b-fixed="6">
        <li className="sh-line" aria-hidden="true" />
        <li className="sh-item">
          <div className="sh-photo">
            <img src="https://images.unsplash.com/photo-1784901389095-9843fdc5463e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8Y2VyYW1pYyUyMGp1Z3xlbnwxfDF8fHwxNzkxNDE0NDgwfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=290&q=60" alt="A pale stoneware pitcher with a pinched spout" width="1600" height="2400" loading="lazy" />
            <span className="sh-bisque" aria-hidden="true" />
          </div>
          <div className="sh-row">
            <h3 className="m-text-6">Pale pitcher</h3>
            <span className="sh-price m-text">£68</span>
          </div>
          <p className="m-text-5">Clear glaze, 1.2 litres</p>
          {" "}
          <a data-8b-placeholder="email" className="m-link" href="mailto:hello@fettle.example?subject=Reserve%3A%20Pale%20pitcher">
            <span className="m-link__plus" aria-hidden="true">+</span>
            <span className="m-link__label">Reserve</span>
          </a>
        </li>
        <li className="sh-item">
          <div className="sh-photo">
            <img src="https://images.unsplash.com/photo-1784901392739-c17de5ebeb59?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MjV8fHdoaXRlJTIwY2VyYW1pYyUyMHZhc2V8ZW58MXwxfHx8MTc5MTQxNDQ3Nnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=290&q=60" alt="A rough off-white vase with two small handles" width="1600" height="2400" loading="lazy" />
            <span className="sh-bisque" aria-hidden="true" />
          </div>
          <div className="sh-row">
            <h3 className="m-text-6">Two-handled vase</h3>
            <span className="sh-price m-text">£84</span>
          </div>
          <p className="m-text-5">Unglazed outside, 28 cm</p>
          {" "}
          <a data-8b-placeholder="email" className="m-link" href="mailto:hello@fettle.example?subject=Reserve%3A%20Two-handled%20vase">
            <span className="m-link__plus" aria-hidden="true">+</span>
            <span className="m-link__label">Reserve</span>
          </a>
        </li>
        <li className="sh-item">
          <div className="sh-photo">
            <img src="https://images.unsplash.com/photo-1715690998785-20b918a6392e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8Y2VyYW1pYyUyMHBsYXRlcyUyMHN0YWNrfGVufDF8MXx8fDE3OTE0MTQ0ODJ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=290&q=60" alt="A stack of white bowls and plates" width="1600" height="2069" loading="lazy" />
            <span className="sh-bisque" aria-hidden="true" />
          </div>
          <div className="sh-row">
            <h3 className="m-text-6">Breakfast set</h3>
            <span className="sh-price m-text">£96</span>
          </div>
          <p className="m-text-5">Clear glaze, bowl, plate and side plate</p>
          {" "}
          <a data-8b-placeholder="email" className="m-link" href="mailto:hello@fettle.example?subject=Reserve%3A%20Breakfast%20set">
            <span className="m-link__plus" aria-hidden="true">+</span>
            <span className="m-link__label">Reserve</span>
          </a>
        </li>
        <li className="sh-item">
          <div className="sh-photo">
            <img src="https://images.unsplash.com/photo-1687158179173-b9f3eac1fde9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fGhhbmRtYWRlJTIwY2VyYW1pYyUyMG11Z3xlbnwxfDF8fHwxNzkxNDE0NDgwfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=290&q=60" alt="Two white mugs side by side" width="1600" height="2400" loading="lazy" />
            <span className="sh-bisque" aria-hidden="true" />
          </div>
          <div className="sh-row">
            <h3 className="m-text-6">Morning mugs</h3>
            <span className="sh-price m-text">£42</span>
          </div>
          <p className="m-text-5">Clear glaze, a pair, 350 ml</p>
          {" "}
          <a data-8b-placeholder="email" className="m-link" href="mailto:hello@fettle.example?subject=Reserve%3A%20Morning%20mugs">
            <span className="m-link__plus" aria-hidden="true">+</span>
            <span className="m-link__label">Reserve</span>
          </a>
        </li>
        <li className="sh-item sh-item--wide">
          <div className="sh-photo">
            <img src="https://images.unsplash.com/photo-1677761821976-4a2b4ed29437?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MjR8fHdoaXRlJTIwY2VyYW1pYyUyMHZhc2V8ZW58MXwxfHx8MTc5MTQxNDQ3Nnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=590&q=60" alt="Speckled grey and black bud vases on a table" width="1600" height="2399" loading="lazy" />
            <span className="sh-bisque" aria-hidden="true" />
          </div>
          <div className="sh-row">
            <h3 className="m-text-6">Speckled bud vases</h3>
            <span className="sh-price m-text">£56</span>
          </div>
          <p className="m-text-5">Tenmoku and ash, a trio</p>
          {" "}
          <a data-8b-placeholder="email" className="m-link" href="mailto:hello@fettle.example?subject=Reserve%3A%20Speckled%20bud%20vases">
            <span className="m-link__plus" aria-hidden="true">+</span>
            <span className="m-link__label">Reserve</span>
          </a>
        </li>
        <li className="sh-item sh-item--wide">
          <div className="sh-photo">
            <img src="https://images.unsplash.com/photo-1666445759502-85124c28524e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8aGFuZG1hZGUlMjBjZXJhbWljJTIwbXVnfGVufDF8MXx8fDE3OTE0MTQ0ODB8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=590&q=60" alt="A speckled oatmeal tumbler on a shelf" width="1600" height="2400" loading="lazy" />
            <span className="sh-bisque" aria-hidden="true" />
          </div>
          <div className="sh-row">
            <h3 className="m-text-6">Speckled tumbler</h3>
            <span className="sh-price m-text">£22</span>
          </div>
          <p className="m-text-5">Raw clay outside, clear inside</p>
          {" "}
          <a data-8b-placeholder="email" className="m-link" href="mailto:hello@fettle.example?subject=Reserve%3A%20Speckled%20tumbler">
            <span className="m-link__plus" aria-hidden="true">+</span>
            <span className="m-link__label">Reserve</span>
          </a>
        </li>
      </ul>
    </section>
  );
}
