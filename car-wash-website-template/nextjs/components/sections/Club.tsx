/** membership: yellow disc that grows into the ground behind the Wash Club offer: price, four perks and two buttons (animation: scene:club) */
export default function Club() {
  return (
    <section id="club" className="l-foam" data-8b-section="membership" aria-labelledby="club-title">
      <div className="club__ground" aria-hidden="true">
        <svg className="club__disc" viewBox="0 0 200 200">
          <path d="M100.0 20.0 A19.2 19.2 0 0 1 134.7 27.9 A19.2 19.2 0 0 1 162.5 50.1 A19.2 19.2 0 0 1 178.0 82.2 A19.2 19.2 0 0 1 178.0 117.8 A19.2 19.2 0 0 1 162.5 149.9 A19.2 19.2 0 0 1 134.7 172.1 A19.2 19.2 0 0 1 100.0 180.0 A19.2 19.2 0 0 1 65.3 172.1 A19.2 19.2 0 0 1 37.5 149.9 A19.2 19.2 0 0 1 22.0 117.8 A19.2 19.2 0 0 1 22.0 82.2 A19.2 19.2 0 0 1 37.5 50.1 A19.2 19.2 0 0 1 65.3 27.9 A19.2 19.2 0 0 1 100.0 20.0Z" />
        </svg>
      </div>
      <div className="l-wrap club__inner">
        <h2 className="m-text-3" id="club-title">The Wash Club</h2>
        <p className="club__price">
          <span className="club__amount">£34</span>
          <span className="m-text-4">a month, cancel any month</span>
        </p>
        <ul className="club__perks" data-8b-items=":scope > li">
          <li>Two hand washes every month</li>
          <li>First pick of Saturday slots</li>
          <li>10% off every valet and coat</li>
          <li>Pause it while you're away</li>
        </ul>
        <p className="m-text-6">For people who like the car clean all the time, not just the week before a wedding.</p>
        <div className="club__actions">
          <a className="m-btn" href="#book">
            <span className="m-btn__label">Join the club</span>
            <svg className="m-btn__icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12h13M13 6l6 6-6 6" />
            </svg>
          </a>
          {" "}
          <a className="m-btn-3" href="#faq">
            <span className="m-btn__label">Questions first</span>
          </a>
        </div>
      </div>
    </section>
  );
}
