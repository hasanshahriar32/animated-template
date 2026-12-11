import type { CSSProperties } from 'react';

/** footer: a grinning face peeking in with a bubble, six links, copyright with the Design: 8B credit, phone, email, Privacy (animation: scene:footer) */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="l-wrap fo__in">
        <div className="fo__peek">
          <figure className="m-sticker fo__head" style={{ '--sticker-tear': "url(#tear-3-clip)" } as CSSProperties}>
            <svg className="m-sticker__rim" viewBox="0 0 1 1" preserveAspectRatio="none" aria-hidden="true" focusable="false">
              <use href="#tear-3" />
            </svg>
            <img className="m-sticker__img" src="https://images.unsplash.com/photo-1611691187789-a1da7cab070c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8eW91bmclMjBtYW4lMjBsYXVnaGluZyUyMGhlYWRzaG90fGVufDF8MXx8fDE3OTEzNjU1MTB8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=530&q=60" alt="A student in a knit cap, grinning with his eyes squeezed shut" width="1600" height="2399" loading="lazy" />
          </figure>
          <p className="m-bubble fo__say">
            <span className="m-bubble__text">Still scrolling? Say something!</span>
          </p>
        </div>
        <nav className="fo__nav" aria-label="Footer">
          <ul className="fo__links" data-8b-items=":scope > li">
            <li>
              <a className="fo__link" href="#syllabus">The syllabus</a>
            </li>
            <li>
              <a className="fo__link" href="#languages">Languages</a>
            </li>
            <li>
              <a className="fo__link" href="#teachers">Teachers</a>
            </li>
            <li>
              <a className="fo__link" href="#trips">Trips</a>
            </li>
            <li>
              <a className="fo__link" href="#fees">Fees</a>
            </li>
            <li>
              <a className="fo__link" href="#contact">Book a trial</a>
            </li>
          </ul>
        </nav>
        <div className="m-text-2 fo__legal">
          <p className="m-text-2">© 2026 Small Talk Language School, Chicago · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
          {" "}
          <a data-8b-placeholder="phone" className="m-link" href="tel:+13120000000">(312) 000-0000</a>
          {" "}
          <a data-8b-placeholder="email" className="m-link" href="mailto:hello@small-talk.example">hello@small-talk.example</a>
          {" "}
          <a className="m-link" href="#contact">Privacy</a>
        </div>
      </div>
    </footer>
  );
}
