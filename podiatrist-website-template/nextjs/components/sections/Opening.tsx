export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening" aria-labelledby="opening-title">
      <div className="op-second">
        <div className="op-facts cell cell--pale">
          <div className="op-facts__text">
            <h1 className="m-text-5" id="opening-title">Since 2011, three podiatrists in Nottingham have looked after more than 11,000 pairs of feet: toddlers’ first shoes, marathon training blocks, ninety-year-old gardeners and everyone in between.</h1>
            <div className="actions op-facts__actions">
              <a className="m-btn" href="#contact">
                <span className="m-btn__label">Book an assessment</span>
                <span className="m-btn__cap" aria-hidden="true">
                  <svg viewBox="0 0 16 16">
                    <path d="M4 12 12 4M5 4h7v7" />
                  </svg>
                </span>
              </a>
              <a className="m-link m-text-4" href="#team">Meet the podiatrists</a>
            </div>
          </div>
          <div className="op-slot op-slot--b">
            <div className="op-disc">
              <img fetchPriority="high" src="https://images.unsplash.com/photo-1790475189496-117223aacf67?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8cnVubmluZyUyMHNob2VzJTIwZmVldHxlbnwxfDF8fHwxNzkxNTcwMzA2fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=250&amp;q=60" alt="White trainers with one blue and one yellow lace, mid-step on a pavement" width="600" height="600" />
              <span className="op-disc__fill" />
            </div>
          </div>
          <div className="op-slot op-slot--a">
            <div className="op-disc">
              <img src="https://images.unsplash.com/photo-1746806942507-a7e93fdd6dd4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8ZG9jdG9yJTIwZXhhbWluaW5nJTIwcGF0aWVudCUyMGxlZ3xlbnwxfDB8fHwxNzkxNTcwMjc4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=340&amp;q=60" alt="A clinician's hands holding a patient's feet in socks during an assessment" width="600" height="600" />
              <span className="op-disc__fill" />
            </div>
          </div>
        </div>
        <ul className="op-notes" data-8b-items=":scope > li">
          <li className="op-note cell cell--lime">
            <h2 className="m-text-3">No referral needed</h2>
            <p className="m-text-4">Book directly; most health insurers accepted.</p>
          </li>
          <li className="op-note cell cell--lime">
            <h2 className="m-text-3">Registered podiatrists</h2>
            <p className="m-text-4">HCPC registered and members of the Royal College of Podiatry.</p>
          </li>
          <li className="op-note cell cell--lime">
            <h2 className="m-text-3">Six days a week</h2>
            <p className="m-text-4">Weekdays 8:00 to 19:00, Saturdays 9:00 to 14:00.</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
