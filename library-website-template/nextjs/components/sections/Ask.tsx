import type { CSSProperties } from 'react';

/** help: dark section with a giant word and four kinds of help beside a sticky photo that changes (animation: scene:ask) */
export default function Ask() {
  return (
    <section id="ask" data-8b-section="help" aria-labelledby="ask-title">
      <div className="ak-word">
        <p className="m-text-6" style={{ '--len': "15" } as CSSProperties} data-8b-motion="focus" aria-hidden="true">Ask us anything</p>
      </div>
      <div className="ak-grid l-grid">
        <div className="ak-side">
          <h2 className="m-text-2" id="ask-title">Four kinds of help from people who <span className="m-mark-2" data-8b-motion="mark">love a hard question</span>.</h2>
          <div className="ak-frame">
            <img src="https://images.unsplash.com/photo-1716983541769-e0d16aed1deb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8YXJjaGl2ZSUyMGJveGVzJTIwb2xkJTIwZG9jdW1lbnRzfGVufDF8MXx8fDE3OTE0NjI3MzR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=560&amp;q=60" alt="Wooden card-catalogue drawers stacked high, some pulled open" width="3376" height="6000" loading="lazy" />
            {" "}
            <img src="https://images.unsplash.com/photo-1752659305455-298d24c60396?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8c2VuaW9yJTIwd29tYW4lMjBsZWFybmluZyUyMGxhcHRvcHxlbnwxfDF8fHwxNzkxNDYyNzM3fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=560&amp;q=60" alt="An older man working through a web page on his laptop" width="3840" height="5760" loading="lazy" />
            {" "}
            <img src="https://images.unsplash.com/photo-1698953441802-0543da57dad8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8aGFuZHMlMjBob2xkaW5nJTIwc3RhY2slMjBvZiUyMGJvb2tzfGVufDF8MXx8fDE3OTE0NjI3NzF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=560&amp;q=60" alt="A woman holding a small stack of hardback books against her sweater" width="2432" height="3648" loading="lazy" />
            {" "}
            <img src="https://images.unsplash.com/photo-1787777424731-51ef5ba74868?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8c3R1ZGVudHMlMjBzdHVkeWluZyUyMG1vZGVybiUyMGxpYnJhcnl8ZW58MXwwfHx8MTc5MTQ2MjY5OXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=920&amp;q=60" alt="A student working late with books and a laptop at a long library desk" width="5670" height="3780" loading="lazy" />
          </div>
        </div>
        <div className="ak-main">
          <p className="ak-intro m-text">Every service is free, in person or by phone, and works the same at all nine branches.</p>
          <ol className="ak-list" data-8b-items="" data-8b-fixed="4">
            <li className="ak-item">
              <h3 className="ak-item__title m-text-3">Research help</h3>
              {" "}
              <span className="ak-rule" aria-hidden="true">
                <span className="ak-rule__fill" />
              </span>
              {" "}
              <p className="ak-item__line m-text-4">Find what the search engine can’t</p>
              <p className="m-text-5">Family history, old newspapers, patents, planning records and the academic databases most people pay for. A researcher sits with you for up to an hour.</p>
              <ul className="ak-tags" data-8b-items="">
                <li className="m-badge">Family history</li>
                <li className="m-badge">Local archive</li>
                <li className="m-badge">Patents</li>
                <li className="m-badge">Databases</li>
              </ul>
            </li>
            <li className="ak-item">
              <h3 className="ak-item__title m-text-3">Digital skills</h3>
              {" "}
              <span className="ak-rule" aria-hidden="true">
                <span className="ak-rule__fill" />
              </span>
              {" "}
              <p className="ak-item__line m-text-4">Set up the phone you were given</p>
              <p className="m-text-5">One-to-one sessions on phones, tablets, online forms, video calls and spotting scams. Bring the device, and the password you forgot.</p>
              <ul className="ak-tags" data-8b-items="">
                <li className="m-badge">Phones and tablets</li>
                <li className="m-badge">Online forms</li>
                <li className="m-badge">Scam check</li>
                <li className="m-badge">Coding club</li>
              </ul>
            </li>
            <li className="ak-item">
              <h3 className="ak-item__title m-text-3">Home delivery</h3>
              {" "}
              <span className="ak-rule" aria-hidden="true">
                <span className="ak-rule__fill" />
              </span>
              {" "}
              <p className="ak-item__line m-text-4">The books come to you</p>
              <p className="m-text-5">If you cannot get to a branch, a volunteer brings books, audiobooks and large print every three weeks, and stays for a cup of tea.</p>
              <ul className="ak-tags" data-8b-items="">
                <li className="m-badge">Large print</li>
                <li className="m-badge">Audiobooks</li>
                <li className="m-badge">Visits every three weeks</li>
              </ul>
            </li>
            <li className="ak-item">
              <h3 className="ak-item__title m-text-3">Careers and study</h3>
              {" "}
              <span className="ak-rule" aria-hidden="true">
                <span className="ak-rule__fill" />
              </span>
              {" "}
              <p className="ak-item__line m-text-4">A quiet desk and a second pair of eyes</p>
              <p className="m-text-5">CV reviews, mock interviews, exam rooms and help with university applications, from a librarian who has read a thousand cover letters.</p>
              <ul className="ak-tags" data-8b-items="">
                <li className="m-badge">CV review</li>
                <li className="m-badge">Mock interviews</li>
                <li className="m-badge">Exam rooms</li>
                <li className="m-badge">Applications</li>
              </ul>
            </li>
          </ol>
          {" "}
          <a className="m-btn" href="#visit">
            <span className="m-btn__label">Book a session</span>
            <svg className="m-btn__arrow" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M2 8h11M9 4l4 4-4 4" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
