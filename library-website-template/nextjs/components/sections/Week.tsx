/** events: three events as large rows: a title, a description, two photos and a big date with facts */
export default function Week() {
  return (
    <section id="week" data-8b-section="events" aria-labelledby="week-title">
      <div className="wk-head l-grid">
        <h2 className="m-text-2" id="week-title">This week: <span className="m-mark" data-8b-motion="mark">three good reasons</span> to come in after work.</h2>
        <p className="m-text">Every event is free. Some have limited seats, so reserve one online or at any desk.</p>
      </div>
      <ol className="wk-list" data-8b-items="">
        <li className="wk-event l-grid">
          <div className="wk-event__main">
            <h3 className="m-text-7">Late Reading</h3>
            <p className="wk-event__kind m-text-4">Reading night</p>
            <p className="wk-event__label m-text-4">The idea</p>
            <p className="m-text">The Reading Hall stays open until eleven with the lamps low, tea at the desk and phones in a basket. Bring your own book or let a librarian choose one for you.</p>
            {" "}
            <a className="m-btn-2" href="#visit">
              <span className="m-btn__label">Reserve a seat</span>
              <svg className="m-btn__arrow" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M2 8h11M9 4l4 4-4 4" />
              </svg>
            </a>
          </div>
          <div className="wk-event__media">
            <figure className="wk-event__big" data-8b-motion="develop">
              <img src="https://images.unsplash.com/photo-1587590576938-413aa6a5c2aa?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8d29tYW4lMjByZWFkaW5nJTIwYm9vayUyMGxpYnJhcnklMjB3aW5kb3d8ZW58MXwxfHx8MTc5MTQ2MjY5NXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=410&amp;q=60" alt="A woman behind a window holding up an open red book" width="3123" height="5111" loading="lazy" />
            </figure>
            <figure className="wk-event__small" data-8b-motion="develop">
              <img src="https://images.unsplash.com/photo-1778243246176-418df1cbc5b2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8bW9kZXJuJTIwbGlicmFyeSUyMGJ1aWxkaW5nJTIwZXh0ZXJpb3J8ZW58MXwwfHx8MTc5MTQ2Mjc0NXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=420&amp;q=60" alt="A glass library front glowing at night" width="4404" height="2477" loading="lazy" />
            </figure>
          </div>
          <div className="wk-event__facts">
            <p className="wk-event__day"><span>Thu</span>16</p>
            <dl className="wk-event__dl">
              <div>
                <dt className="m-text-4">When</dt>
                <dd className="m-text">18:00 to 23:00</dd>
              </div>
              <div>
                <dt className="m-text-4">Where</dt>
                <dd className="m-text">Reading Hall, Central</dd>
              </div>
              <div>
                <dt className="m-text-4">Who for</dt>
                <dd className="m-text">Adults and teenagers over 14</dd>
              </div>
            </dl>
            <p className="m-text-5">An evening of reading together, in silence, with the city outside the windows.</p>
          </div>
        </li>
        <li className="wk-event l-grid">
          <div className="wk-event__main">
            <h3 className="m-text-7">Repair Café</h3>
            <p className="wk-event__kind m-text-4">Fix it together</p>
            <p className="wk-event__label m-text-4">How it works</p>
            <p className="m-text">Volunteer engineers and tailors fix lamps, radios, toasters, zips and bikes with you, not for you. Last year they kept 2,300 things out of the bin.</p>
            {" "}
            <a className="m-btn-2" href="#visit">
              <span className="m-btn__label">Book a repair slot</span>
              <svg className="m-btn__arrow" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M2 8h11M9 4l4 4-4 4" />
              </svg>
            </a>
          </div>
          <div className="wk-event__media">
            <figure className="wk-event__big" data-8b-motion="develop">
              <img src="https://images.unsplash.com/photo-1603114595741-e60bf9486e04?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8bWFrZXIlMjB3b3Jrc2hvcCUyMHBlb3BsZSUyMGJ1aWxkaW5nJTIwZWxlY3Ryb25pY3N8ZW58MXwwfHx8MTc5MTQ2MjY5N3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=770&amp;q=60" alt="A man soldering a small circuit board at a cluttered workbench" width="5368" height="3579" loading="lazy" />
            </figure>
            <figure className="wk-event__small" data-8b-motion="develop">
              <img src="https://images.unsplash.com/photo-1755053757675-9f5d7001da78?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8bWFrZXIlMjB3b3Jrc2hvcCUyMHBlb3BsZSUyMGJ1aWxkaW5nJTIwZWxlY3Ryb25pY3N8ZW58MXwwfHx8MTc5MTQ2MjY5N3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=350&amp;q=60" alt="A volunteer concentrating on a repair at a long table" width="7642" height="5095" loading="lazy" />
            </figure>
          </div>
          <div className="wk-event__facts">
            <p className="wk-event__day"><span>Sat</span>18</p>
            <dl className="wk-event__dl">
              <div>
                <dt className="m-text-4">Time</dt>
                <dd className="m-text">10:00 to 14:00</dd>
              </div>
              <div>
                <dt className="m-text-4">Place</dt>
                <dd className="m-text">Makers’ Lab, Central</dd>
              </div>
              <div>
                <dt className="m-text-4">Bring</dt>
                <dd className="m-text">One broken thing you can carry</dd>
              </div>
            </dl>
            <p className="m-text-5">Leave with the thing working, and knowing how to fix it next time.</p>
          </div>
        </li>
        <li className="wk-event l-grid">
          <div className="wk-event__main">
            <h3 className="m-text-7">Story Hour</h3>
            <p className="wk-event__kind m-text-4">Picture books aloud</p>
            <p className="wk-event__label m-text-4">What happens</p>
            <p className="m-text">A librarian reads three picture books on the big steps, then every child chooses one to take home on the family card. No booking, no shushing.</p>
            {" "}
            <a className="m-btn-2" href="#branches">
              <span className="m-btn__label">Story hours near you</span>
              <svg className="m-btn__arrow" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M2 8h11M9 4l4 4-4 4" />
              </svg>
            </a>
          </div>
          <div className="wk-event__media">
            <figure className="wk-event__big" data-8b-motion="develop">
              <img src="https://images.unsplash.com/photo-1666888736026-62d89f6cc7a3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8Y2hpbGRyZW4lMjBsaWJyYXJ5JTIwYm9va3N8ZW58MXwwfHx8MTc5MTQ2MjY3MHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=770&amp;q=60" alt="A mother reading a picture book to her baby on a rug" width="6720" height="4480" loading="lazy" />
            </figure>
            <figure className="wk-event__small" data-8b-motion="develop">
              <img src="https://images.unsplash.com/photo-1575198731708-eea0f0d1e21a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8Y2hpbGQlMjByZWFkaW5nJTIwcGljdHVyZSUyMGJvb2t8ZW58MXwxfHx8MTc5MTM4MTAwN3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=180&amp;q=60" alt="A girl reading a picture book" width="4000" height="6000" loading="lazy" />
            </figure>
          </div>
          <div className="wk-event__facts">
            <p className="wk-event__day"><span>Sun</span>19</p>
            <dl className="wk-event__dl">
              <div>
                <dt className="m-text-4">Starts</dt>
                <dd className="m-text">11:00, for half an hour</dd>
              </div>
              <div>
                <dt className="m-text-4">Venue</dt>
                <dd className="m-text">The Steps, Central</dd>
              </div>
              <div>
                <dt className="m-text-4">Ages</dt>
                <dd className="m-text">Children 2 to 6 and their grown-ups</dd>
              </div>
            </dl>
            <p className="m-text-5">Half an hour of stories, every Sunday since 1998.</p>
          </div>
        </li>
      </ol>
    </section>
  );
}
