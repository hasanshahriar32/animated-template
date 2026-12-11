/** counter: a print queue of six jobs whose bars fill in turn and whose Ready badges stamp down (animation: scene:counter) */
export default function Counter() {
  return (
    <section id="counter" data-8b-section="counter" aria-labelledby="counter-title">
      <div className="ct-head">
        <h2 className="m-text-3" id="counter-title">Walk in. Walk out with it.</h2>
        <p className="m-text-5">No appointment and no account. Bring a file, a memory stick or the original, and watch it come off the machine.</p>
      </div>
      <div className="ct-queue m-surface">
        <div className="ct-cols m-text-4" aria-hidden="true">
          <span>Job</span>
          <span>Turnaround</span>
          <span>From</span>
          <span>Queue</span>
        </div>
        <ol className="ct-list" data-8b-items=":scope > li">
          <li className="ct-row">
            <span className="ct-ico ct-ico--1" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M7 3h10v4h3v10h-3v4H7v-4H4V7h3V3Zm2 2v2h6V5H9Zm-3 4v6h1v-3h10v3h1V9H6Zm3 5v5h6v-5H9Z" />
              </svg>
            </span>
            {" "}
            <div className="ct-what">
              <h3 className="m-text-6">Copies</h3>
              <p className="m-text">Black and white or colour, A4 and A3, single or double-sided.</p>
            </div>
            <p className="ct-when m-text-4">While you wait</p>
            <p className="ct-price m-text-6">8p a side</p>
            <div className="ct-state">
              <span className="ct-bar" aria-hidden="true">
                <i />
              </span>
              <span className="m-badge ct-badge">
                <span className="m-badge__label">Ready</span>
              </span>
            </div>
          </li>
          <li className="ct-row">
            <span className="ct-ico ct-ico--2" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M6 2h8l5 5v15H6V2Zm2 2v16h9V8h-4V4H8Zm2 8h5v2h-5v-2Zm0 4h5v2h-5v-2Z" />
              </svg>
            </span>
            {" "}
            <div className="ct-what">
              <h3 className="m-text-6">Print from a file</h3>
              <p className="m-text">PDFs, photos and slides: email them to the counter or plug in a stick.</p>
            </div>
            <p className="ct-when m-text-4">While you wait</p>
            <p className="ct-price m-text-6">15p a side</p>
            <div className="ct-state">
              <span className="ct-bar" aria-hidden="true">
                <i />
              </span>
              <span className="m-badge ct-badge">
                <span className="m-badge__label">Ready</span>
              </span>
            </div>
          </li>
          <li className="ct-row">
            <span className="ct-ico ct-ico--3" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M3 11h18v2H3v-2Zm2-7h14v5h-2V6H7v3H5V4Zm0 11h2v3h10v-3h2v5H5v-5Z" />
              </svg>
            </span>
            {" "}
            <div className="ct-what">
              <h3 className="m-text-6">Scanning</h3>
              <p className="m-text">Documents, drawings and photos to PDF or TIFF, up to A3.</p>
            </div>
            <p className="ct-when m-text-4">While you wait</p>
            <p className="ct-price m-text-6">£1 a scan</p>
            <div className="ct-state">
              <span className="ct-bar" aria-hidden="true">
                <i />
              </span>
              <span className="m-badge ct-badge">
                <span className="m-badge__label">Ready</span>
              </span>
            </div>
          </li>
          <li className="ct-row">
            <span className="ct-ico ct-ico--4" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M4 4h16v16H4V4Zm2 2v12h12V6H6Zm2 2h8v2H8V8Zm0 4h5v2H8v-2Z" />
              </svg>
            </span>
            {" "}
            <div className="ct-what">
              <h3 className="m-text-6">Laminating</h3>
              <p className="m-text">Gloss or matt pouches from A6 to A3, for menus, signs and rotas.</p>
            </div>
            <p className="ct-when m-text-4">Ten minutes</p>
            <p className="ct-price m-text-6">£1.50</p>
            <div className="ct-state">
              <span className="ct-bar" aria-hidden="true">
                <i />
              </span>
              <span className="m-badge ct-badge">
                <span className="m-badge__label">Ready</span>
              </span>
            </div>
          </li>
          <li className="ct-row">
            <span className="ct-ico ct-ico--5" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M6 3h12v18H6V3Zm2 2v14h8V5H8ZM3 6h2v2H3V6Zm0 4h2v2H3v-2Zm0 4h2v2H3v-2Z" />
              </svg>
            </span>
            {" "}
            <div className="ct-what">
              <h3 className="m-text-6">Binding</h3>
              <p className="m-text">Comb, wire or thermal binding for reports, theses and portfolios.</p>
            </div>
            <p className="ct-when m-text-4">Same day</p>
            <p className="ct-price m-text-6">£3.50</p>
            <div className="ct-state">
              <span className="ct-bar" aria-hidden="true">
                <i />
              </span>
              <span className="m-badge ct-badge">
                <span className="m-badge__label">Ready</span>
              </span>
            </div>
          </li>
          <li className="ct-row">
            <span className="ct-ico ct-ico--6" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M3 3h18v14H3V3Zm2 2v10h14V5H5Zm3 14h8v2H8v-2Z" />
              </svg>
            </span>
            {" "}
            <div className="ct-what">
              <h3 className="m-text-6">Large format</h3>
              <p className="m-text">Plans, posters and banners up to A0 on the roll printer.</p>
            </div>
            <p className="ct-when m-text-4">Same day</p>
            <p className="ct-price m-text-6">£9</p>
            <div className="ct-state">
              <span className="ct-bar" aria-hidden="true">
                <i />
              </span>
              <span className="m-badge ct-badge">
                <span className="m-badge__label">Ready</span>
              </span>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
