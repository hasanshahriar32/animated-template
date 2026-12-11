/** network: black section with five giant city names and a yellow tag for each (animation: scene:network) */
export default function Network() {
  return (
    <section id="network" data-8b-section="network" aria-labelledby="network-title">
      <div className="nw-head">
        <div>
          <svg className="nw-icon" viewBox="0 0 32 32" aria-hidden="true">
            <circle cx="16" cy="16" r="13" />
            <ellipse cx="16" cy="16" rx="6" ry="13" />
            <path d="M3 16h26M5.5 9.5h21M5.5 22.5h21" />
          </svg>
          {" "}
          <h2 className="m-text-3" id="network-title">Five cities, one mother agency</h2>
        </div>
        <p className="m-text">We stay your mother agency and place you with partners abroad when you are ready to travel, never before.</p>
      </div>
      <ul className="nw-rows" data-8b-items=":scope > li">
        <li className="nw-row">
          <span className="m-text-3 nw-city">Paris</span>
          <span className="m-badge-3 nw-tag">Women's shows · since 2019</span>
        </li>
        <li className="nw-row">
          <span className="m-text-3 nw-city">Milan</span>
          <span className="m-badge-3 nw-tag">Men's week · since 2021</span>
        </li>
        <li className="nw-row">
          <span className="m-text-3 nw-city">New York</span>
          <span className="m-badge-3 nw-tag">Campaigns · since 2022</span>
        </li>
        <li className="nw-row">
          <span className="m-text-3 nw-city">Seoul</span>
          <span className="m-badge-3 nw-tag">Editorial · since 2024</span>
        </li>
        <li className="nw-row">
          <span className="m-text-3 nw-city">Copenhagen</span>
          <span className="m-badge-3 nw-tag">Fashion week · since 2025</span>
        </li>
      </ul>
    </section>
  );
}
