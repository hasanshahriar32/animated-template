import type { CSSProperties } from 'react';

/** footer: footer: two link columns, a newsletter form, a photo, a large "Made in Leith" line and a legal row */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="fo__grid">
        <div className="fo__cols">
          <nav className="fo__col" aria-label="Chocolate">
            <h2 className="m-text-6">Chocolate</h2>
            {" "}
            <a className="m-link-2" href="#origins">The six bars</a>
            {" "}
            <a className="m-link-2" href="#seasons">Boxes of the year</a>
            {" "}
            <a className="m-link-2" href="#rooms">Bean to bar</a>
          </nav>
          <nav className="fo__col" aria-label="The loft">
            <h2 className="m-text-6">The loft</h2>
            {" "}
            <a className="m-link-2" href="#counter">Drinking chocolate</a>
            {" "}
            <a className="m-link-2" href="#classes">Workshops</a>
            {" "}
            <a className="m-link-2" href="#journal">Notes</a>
            {" "}
            <a className="m-link-2" href="#questions">Help</a>
          </nav>
        </div>
        <form data-8b-placeholder="form" className="fo__news" action="mailto:hello@merle-cacao.example" method="post" encType="text/plain">
          <h2 className="m-text-3">Letters from the loft</h2>
          <p className="m-text-5">Four short emails a year, when a season's box is ready.</p>
          <div className="fo__row">
            <label className="m-field">
              <span className="m-field__label">Your email</span>
              <input className="m-field__input" type="email" name="newsletter" autoComplete="email" required />
            </label>
            {" "}
            <button className="m-btn" type="submit">
              <span className="m-btn__label">Subscribe</span>
              <span className="m-btn__tile" aria-hidden="true">
                <svg viewBox="0 0 16 16" width="14" height="14">
                  <path d="M4 12 12 4M6 4h6v6" />
                </svg>
              </span>
            </button>
          </div>
        </form>
        <figure className="fo__photo" data-8b-motion="tilt" style={{ '--tilt-rotate-from': "-8deg", '--tilt-rotate-to': "0deg" } as CSSProperties}>
          <img src="https://images.unsplash.com/photo-1781453642062-03591a84efe6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTl8fGNvY29hJTIwYmVhbnN8ZW58MXwxfHx8MTc5MTQ2MjYyOHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=390&amp;q=60" width="2333" height="3500" alt="Cocoa beans drying on wooden platforms" loading="lazy" />
        </figure>
      </div>
      <p className="fo__word m-text" style={{ '--len': "13" } as CSSProperties} data-8b-motion="slide">Made in Leith</p>
      <div className="fo__legal m-text-6">
        <span>© 2026 Merle Cacao Ltd, registered in Scotland · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></span>
        <span>Bars wrapped in recycled card</span>
      </div>
    </footer>
  );
}
