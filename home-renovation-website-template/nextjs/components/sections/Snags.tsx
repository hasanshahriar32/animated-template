/** snags: a snag list of six items that are struck through and ticked in turn, then stamped Signed off, beside the guarantee text (animation: scene:snags) */
export default function Snags() {
  return (
    <section id="snags" data-8b-section="snags" aria-labelledby="snags-title">
      <div className="sn-wrap">
        <div className="sn-sheet m-surface">
          <h3 className="m-text-4">Snag list · 40 Example Road</h3>
          <p className="m-note">walked through on friday with the owners</p>
          <ul className="sn-list" data-8b-items=":scope > li">
            <li className="sn-item">
              <span className="sn-box" aria-hidden="true">
                <svg className="sn-tick" viewBox="0 0 26 26">
                  <path pathLength="1" d="M5 13l5 6 11-13" />
                </svg>
              </span>
              <span className="m-text sn-text">
                <span className="sn-ink">Garden door catches on the frame</span>
              </span>
            </li>
            <li className="sn-item">
              <span className="sn-box" aria-hidden="true">
                <svg className="sn-tick" viewBox="0 0 26 26">
                  <path pathLength="1" d="M5 13l5 6 11-13" />
                </svg>
              </span>
              <span className="m-text sn-text">
                <span className="sn-ink">Grout haze on the splashback</span>
              </span>
            </li>
            <li className="sn-item">
              <span className="sn-box" aria-hidden="true">
                <svg className="sn-tick" viewBox="0 0 26 26">
                  <path pathLength="1" d="M5 13l5 6 11-13" />
                </svg>
              </span>
              <span className="m-text sn-text">
                <span className="sn-ink">Socket by the hob slightly off level</span>
              </span>
            </li>
            <li className="sn-item">
              <span className="sn-box" aria-hidden="true">
                <svg className="sn-tick" viewBox="0 0 26 26">
                  <path pathLength="1" d="M5 13l5 6 11-13" />
                </svg>
              </span>
              <span className="m-text sn-text">
                <span className="sn-ink">Paint nick on a stair spindle</span>
              </span>
            </li>
            <li className="sn-item">
              <span className="sn-box" aria-hidden="true">
                <svg className="sn-tick" viewBox="0 0 26 26">
                  <path pathLength="1" d="M5 13l5 6 11-13" />
                </svg>
              </span>
              <span className="m-text sn-text">
                <span className="sn-ink">Extractor hood rattles on high</span>
              </span>
            </li>
            <li className="sn-item">
              <span className="sn-box" aria-hidden="true">
                <svg className="sn-tick" viewBox="0 0 26 26">
                  <path pathLength="1" d="M5 13l5 6 11-13" />
                </svg>
              </span>
              <span className="m-text sn-text">
                <span className="sn-ink">Bathroom door closes too fast</span>
              </span>
            </li>
          </ul>
          <p className="m-note sn-stamp">Signed off</p>
        </div>
        <div className="sn-copy">
          <h2 id="snags-title" className="m-text-3">The snag list ends empty</h2>
          <p className="m-text">Every job finishes with a slow walk through the new rooms. Whatever you notice goes on the list, and whatever is on the list is fixed before the final invoice, usually within the week.</p>
          <p className="m-text">After that, our workmanship is guaranteed for ten years, in writing, and the same site lead answers the phone if a door ever sticks again.</p>
          {" "}
          <a className="m-btn" href="#contact">
            <span className="m-btn__tile" aria-hidden="true">
              <svg viewBox="0 0 16 16">
                <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" />
              </svg>
            </span>
            <span className="m-btn__label">Start with a site visit</span>
          </a>
        </div>
      </div>
    </section>
  );
}
