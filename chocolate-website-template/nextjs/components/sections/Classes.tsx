import type { CSSProperties } from 'react';

/** classes: two class cards with photo, price, time, three bullet points and a booking button (demo: Tasting flight, Bonbon workshop) */
export default function Classes() {
  return (
    <section id="classes" data-8b-section="classes">
      <div className="cl__top">
        <h2 className="m-text-2" data-8b-motion="light" data-8b-split="words">Sit at the bench</h2>
        <p className="cl__intro m-text-5">Small tables, the people who made the chocolate, and nothing to sell you at the end.</p>
      </div>
      <ul className="cl__cards" data-8b-items="">
        <li className="cl__card m-surface">
          <figure className="cl__photo" data-8b-motion="tilt" style={{ '--tilt-rotate-from': "-8deg", '--tilt-rotate-to': "0deg" } as CSSProperties}>
            <img src="https://images.unsplash.com/photo-1706147602203-6e2c340fb6db?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8dGFzdGluZyUyMGNob2NvbGF0ZXxlbnwxfDB8fHwxNzkxNDYyOTE3fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=650&amp;q=60" width="5328" height="4000" alt="Rows of bonbons set out for a tasting" loading="lazy" />
          </figure>
          <div className="cl__body">
            <h3 className="m-text-3">Tasting flight</h3>
            <p><span className="cl__price m-text-3">£24</span> <span className="cl__per m-text-6">per person</span></p>
            <p className="cl__when m-text-6">45 minutes · Saturdays 11:00 and 15:00</p>
            <ul className="cl__list m-text-5">
              <li>Six origins, lightest to darkest</li>
              <li>A cup of drinking chocolate to finish</li>
              <li>A bar of your favourite to take home</li>
            </ul>
            {" "}
            <a className="m-btn" href="#visit">
              <span className="m-btn__label">Book a seat</span>
              <span className="m-btn__tile" aria-hidden="true">
                <svg viewBox="0 0 16 16" width="14" height="14">
                  <path d="M4 12 12 4M6 4h6v6" />
                </svg>
              </span>
            </a>
          </div>
        </li>
        <li className="cl__card m-surface">
          <figure className="cl__photo" data-8b-motion="tilt" style={{ '--tilt-rotate-from': "-8deg", '--tilt-rotate-to': "0deg" } as CSSProperties}>
            <img src="https://images.unsplash.com/photo-1573013792262-761a3e17fb39?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8Y2hvY29sYXRlJTIwYm94JTIwZ2lmdHxlbnwxfDF8fHwxNzkxNDYyNzYzfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=510&amp;q=60" width="3931" height="4718" alt="A finished box of hand-painted bonbons" loading="lazy" />
          </figure>
          <div className="cl__body">
            <span className="m-badge">Most booked</span>
            {" "}
            <h3 className="m-text-3">Bonbon workshop</h3>
            <p><span className="cl__price m-text-3">£85</span> <span className="cl__per m-text-6">per person</span></p>
            <p className="cl__when m-text-6">3 hours · Thursday evenings, eight places</p>
            <ul className="cl__list m-text-5">
              <li>Tempering by hand on marble</li>
              <li>Fillings from this season's box</li>
              <li>Sixteen bonbons you made, boxed</li>
            </ul>
            {" "}
            <a className="m-btn" href="#visit">
              <span className="m-btn__label">Book a place</span>
              <span className="m-btn__tile" aria-hidden="true">
                <svg viewBox="0 0 16 16" width="14" height="14">
                  <path d="M4 12 12 4M6 4h6v6" />
                </svg>
              </span>
            </a>
          </div>
        </li>
      </ul>
    </section>
  );
}
