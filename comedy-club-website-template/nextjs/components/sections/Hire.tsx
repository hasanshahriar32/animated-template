import type { CSSProperties } from 'react';

/** hire: private hire: photo, heading, three priced packages and an enquiry button */
export default function Hire() {
  return (
    <section id="hire" data-8b-section="hire">
      <figure className="m-frame hi__pic">
        <img src="https://images.unsplash.com/photo-1731596153022-4cedafe3330a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8YmlydGhkYXklMjBwYXJ0eSUyMGZyaWVuZHMlMjBjaGVlcmluZ3xlbnwxfDB8fHwxNzkxNDU1NjMxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1060&amp;q=60" alt="A birthday crowd cheering with their hands up in the bar" width="1600" height="1066" loading="lazy" />
      </figure>
      <div className="hi__copy">
        <h2 className="m-text-2" data-8b-motion="arrowLine">
          <span className="ln">Hire <svg className="ar ar--down" viewBox="0 0 32 42" aria-hidden="true"><path d="M16 1v38M2 25l14 14 14-14" /></svg></span>
          <span className="ln">the <span className="hl">arch<svg className="brush" viewBox="0 0 320 48" preserveAspectRatio="none" aria-hidden="true" data-8b-motion="brush" data-8b-enter="93%"><path style={{ '--motion-brush-len': "312px" } as CSSProperties} d="M8 34C70 22 150 17 232 20s70 7 82-5" strokeWidth="13" /><path style={{ '--motion-brush-len': "239px" } as CSSProperties} d="M34 41c66-9 150-12 236-9" strokeWidth="5" /></svg></span></span>
        </h2>
        <p className="m-text-5">Birthdays, office parties, a proposal with a punchline. Take the whole room on a quiet night, or book a private show with an MC and two comics.</p>
        <ul className="hi__options" data-8b-items=":scope > .hi__option">
          <li className="hi__option">
            <span className="m-pill hi__price" data-8b-motion="squash">from £600</span>
            <h3 className="m-text-2">The room</h3>
            <p className="m-text">Sunday to Wednesday: 164 seats, the bar and our sound engineer. You bring the people.</p>
          </li>
          <li className="hi__option">
            <span className="m-pill hi__price" data-8b-motion="squash">from £1,400</span>
            <h3 className="m-text-2">A private show</h3>
            <p className="m-text">An MC and two comics who will learn your colleagues’ names. Forty-five minutes, bar included.</p>
          </li>
          <li className="hi__option">
            <span className="m-pill hi__price" data-8b-motion="squash">£45 a head</span>
            <h3 className="m-text-2">A team workshop</h3>
            <p className="m-text">Two hours of stand-up basics with one of our MCs, ending with five minutes each on the real stage.</p>
          </li>
        </ul>
        {" "}
        <a data-8b-placeholder="email" className="m-btn" href="mailto:hire@snort.example">
          <span className="m-btn__label">Ask about a date</span>
        </a>
      </div>
    </section>
  );
}
