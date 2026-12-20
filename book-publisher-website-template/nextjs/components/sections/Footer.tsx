import type { CSSProperties } from 'react';

/** footer: footer: newsletter sign-up, section links, social links, giant wordmark, company line with the credit */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="foot__top">
        <div className="foot__letter">
          <p className="m-text-6">A letter each season</p>
          <p className="m-text-5">New books, launch nights and the occasional typo we caught too late.</p>
          <form data-8b-placeholder="form" className="foot__form" action="#" method="post">
            <label className="sr-only" htmlFor="foot-email">Email address</label>
            {" "}
            <input className="m-field" id="foot-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
            {" "}
            <button className="m-btn-3" type="submit">Sign up</button>
          </form>
        </div>
        <nav className="foot__nav" aria-label="Footer">
          <ul data-8b-items="">
            <li>
              <a className="m-link-2" href="#list">New books</a>
            </li>
            <li>
              <a className="m-link-2" href="#subscribe">Reader subscription</a>
            </li>
            <li>
              <a className="m-link-2" href="#path">For writers</a>
            </li>
            <li>
              <a className="m-link-2" href="#prizes">Prizes</a>
            </li>
          </ul>
        </nav>
        <div className="foot__social">
          <ul data-8b-items="">
            <li>
              <a data-8b-placeholder="social" className="m-link-2" href="https://www.instagram.com/">Instagram</a>
            </li>
            <li>
              <a className="m-link-2" href="https://bsky.app/">Bluesky</a>
            </li>
            <li>
              <a className="m-link-2" href="https://substack.com/">Substack</a>
            </li>
          </ul>
        </div>
      </div>
      <p className="foot__mark m-text-7" style={{ '--len': "7" } as CSSProperties} data-8b-motion="rise" data-8b-split="lines">Octavo®</p>
      <div className="foot__base">
        <p className="m-text-5">© 2026 Octavo Books Ltd, registered in England and Wales, no. 00000000 · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
        {" "}
        <a className="m-link" href="#opening">Back to the top</a>
      </div>
    </footer>
  );
}
