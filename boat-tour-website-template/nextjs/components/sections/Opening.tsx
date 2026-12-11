import AwaySection from '@/components/ui/AwaySection';

/** opening: a full-bleed harbour photo behind one large statement with three small photo chips, a Book a seat button, a rating line and a link to the skippers (animation: scene:opening) */
export default function Opening() {
  return (
    <AwaySection id="opening" className="op" data-8b-section="opening">
      <div className="op__frame">
        <div className="op__stage">
          <div className="op__photo">
            <div className="op__intro">
              <div className="op__zoom">
                <div className="op__drift">
                  <img src="https://images.unsplash.com/photo-1786748947427-696995c74157?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Ym9hdCUyMGxlYXZpbmclMjBoYXJib3VyJTIwZXZlbmluZ3xlbnwxfDB8fHwxNzkxNDYyNjQ0fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=2000&amp;q=60" alt="The harbour at dusk: two boats moored inside the breakwater, its red light lit at the end" width="2000" height="1125" fetchPriority="high" />
                </div>
              </div>
            </div>
            <div className="op__shade" />
            <div className="op__deep" />
          </div>
        </div>
        <div className="op__second">
          <h1 className="m-text-6 op__statement">We leave the quay <span className="op__chip"><img src="https://images.unsplash.com/photo-1565105155105-c0ad37142d8e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8d29vZGVuJTIwbW90b3IlMjBsYXVuY2glMjBib2F0JTIwY2xhc3NpY3xlbnwxfDB8fHwxNzkxNDYyNzAwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=110&amp;q=60" alt="" width="360" height="144" /></span> on the turn of the tide, round the light at Gull Point <span className="op__chip"><img src="https://images.unsplash.com/photo-1723471729529-d26411c7a2f6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8bGlnaHRob3VzZSUyMHRhbGwlMjB3aGl0ZXxlbnwxfDF8fHwxNzkxNDYyNzM3fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=110&amp;q=60" alt="" width="360" height="144" /></span> and bring you home <span className="op__chip"><img src="https://images.unsplash.com/photo-1693849480741-ba208e584742?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Ym9hdCUyMHdha2UlMjBhZXJpYWwlMjBzZWF8ZW58MXwxfHx8MTc5MTQ2MjY2OXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=110&amp;q=60" alt="" width="360" height="144" /></span> with salt on your sleeves.</h1>
          <div className="op__actions">
            <a className="m-btn" href="#trips">
              <span className="m-btn__label">Book a seat</span>
              <span className="m-btn__icon" aria-hidden="true">
                <svg viewBox="0 0 20 20">
                  <path d="M6 14 14 6M7 6h7v7" />
                </svg>
              </span>
            </a>
          </div>
          <div className="op__facts">
            <div className="op__rating">
              <span className="op__stars" aria-hidden="true">
                <svg viewBox="0 0 20 20">
                  <path d="m10 1.8 2.5 5.3 5.8.7-4.3 4 1.1 5.7L10 14.7l-5.1 2.8L6 11.8l-4.3-4 5.8-.7z" />
                </svg>
                <svg viewBox="0 0 20 20">
                  <path d="m10 1.8 2.5 5.3 5.8.7-4.3 4 1.1 5.7L10 14.7l-5.1 2.8L6 11.8l-4.3-4 5.8-.7z" />
                </svg>
                <svg viewBox="0 0 20 20">
                  <path d="m10 1.8 2.5 5.3 5.8.7-4.3 4 1.1 5.7L10 14.7l-5.1 2.8L6 11.8l-4.3-4 5.8-.7z" />
                </svg>
                <svg viewBox="0 0 20 20">
                  <path d="m10 1.8 2.5 5.3 5.8.7-4.3 4 1.1 5.7L10 14.7l-5.1 2.8L6 11.8l-4.3-4 5.8-.7z" />
                </svg>
                <svg viewBox="0 0 20 20">
                  <path d="m10 1.8 2.5 5.3 5.8.7-4.3 4 1.1 5.7L10 14.7l-5.1 2.8L6 11.8l-4.3-4 5.8-.7z" />
                </svg>
              </span>
              {" "}
              <p className="m-text-5">Rated 4.9 out of 5 by 3,100 passengers</p>
            </div>
            <p className="m-text">Nine departures a day from Pier 3, April to October, and weekends through the winter.</p>
            {" "}
            <a className="m-link" href="#crew">Meet the skippers<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 14 14 6M7 6h7v7" /></svg></a>
          </div>
        </div>
      </div>
    </AwaySection>
  );
}
