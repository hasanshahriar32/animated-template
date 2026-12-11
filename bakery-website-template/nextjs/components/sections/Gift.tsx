/** gift-boxes: gift card section: heading, text, a Buy a gift card button and a gift card sliding out of a sleeve (animation: scene:sleeve) */
export default function Gift() {
  return (
    <section id="gift" data-8b-section="gift-boxes">
      <div className="m-surface gf">
        <div className="gf__copy">
          <h2 className="m-text-2" data-8b-motion="pop" data-8b-split="chars">Give someone a better morning</h2>
          <p className="m-text">Gift a box of six or a cake. They choose the day and the bakes; you take the credit. The card arrives by email the minute you order, or in a printed sleeve from the counter.</p>
          {" "}
          <a className="m-btn" href="#visit">
            <span className="m-btn__label">Buy a gift card</span>
            <span className="m-btn__lid" aria-hidden="true">
              <svg viewBox="0 0 16 16">
                <path d="M2 8h11M9 3.5 13.5 8 9 12.5" />
              </svg>
            </span>
          </a>
        </div>
        <div className="gf__object">
          <img className="gf__photo" src="https://images.unsplash.com/photo-1772651392135-b891a5e4f8a3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8cGFzdHJ5JTIwYm94fGVufDF8MXx8fDE3OTEzNjU2NjR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=310&amp;q=60" alt="A dark box filled with cookies" width="600" height="750" loading="lazy" />
          {" "}
          <div className="gf__card">
            <span className="gf__brand m-text-5"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17.5" fill="none" stroke="currentColor" strokeWidth="3" /><path d="M11 28 18.5 11M17.5 31 25 14M24 31 29 20" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" /></svg>Okapi Bakehouse gift card</span>
            {" "}
            <strong className="m-text-3">A box of six, on us.</strong>
          </div>
          <div className="gf__sleeve">
            <p className="m-text-4">For you, from the 4&nbsp;am crew</p>
          </div>
        </div>
      </div>
    </section>
  );
}
