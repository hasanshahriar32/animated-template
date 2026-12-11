/** opening: black open-call screen: label, headline, when, where and what to bring, a yellow button, and a round photo on a yellow glow (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening" aria-labelledby="opening-title">
      <div className="op-second" id="open-call">
        <div className="op-copy">
          <p className="m-badge-2 op-label">Open call, every Thursday</p>
          <h1 className="m-text-3 op-call-title" id="opening-title">Walk in unknown. Walk out with your first test shoot.</h1>
          <dl className="op-details" data-8b-items=":scope > div">
            <div>
              <dt className="m-text-4">When</dt>
              <dd className="m-text">Thursdays, 2 to 6 pm. No appointment needed.</dd>
            </div>
            <div>
              <dt className="m-text-4">Where</dt>
              <dd className="m-text">Studio 4, 1 Example Street, London E1 0AA</dd>
            </div>
            <div>
              <dt className="m-text-4">Bring</dt>
              <dd className="m-text">A clean face, plain clothes, and a parent if you are under 18.</dd>
            </div>
          </dl>
          {" "}
          <a className="m-btn-2" href="#contact">
            <span className="m-btn-2__label">Book a Thursday slot</span>
            <svg className="m-btn-2__icon" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M4 4l8 8M12 5v7H5" />
            </svg>
          </a>
        </div>
        <div className="op-stage">
          <div className="op-halo" aria-hidden="true" />
          <figure className="op-spot">
            <img fetchPriority="high" src="https://images.unsplash.com/photo-1727341554128-3a73b53f0a8c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8d29tYW4lMjBwb3J0cmFpdCUyMHdhcm0lMjBsaWdodCUyMG9yYW5nZXxlbnwxfDJ8fHwxNzkxMzIxODIzfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=520&amp;q=60" width="1600" height="1600" alt="A new face photographed in warm studio light at the open call" />
          </figure>
        </div>
      </div>
    </section>
  );
}
