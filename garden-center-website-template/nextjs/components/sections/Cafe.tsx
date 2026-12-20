/** cafe: full-width café band over a photo with a three-line menu and a button */
export default function Cafe() {
  return (
    <section id="cafe" className="cf" data-8b-section="cafe">
      <div className="cf__band">
        <figure className="cf__photo" data-8b-motion="drift">
          <img alt="" loading="lazy" src="https://images.unsplash.com/photo-1732472613570-8618d77339dd?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Y2FmZSUyMHdpdGglMjBwbGFudHMlMjBpbnRlcmlvcnxlbnwxfDB8fHwxNzkxNDc0NzE5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" width="1200" height="800" />
        </figure>
        <div className="cf__content">
          <h2 className="m-text-3">Lunch at the Potting Shed.</h2>
          <p className="m-text-6">Soup, sandwiches and cake from our own kitchen, served among the ferns from ten every morning. Dogs are welcome on the terrace.</p>
          <ul className="m-text-4 cf__menu" data-8b-motion="rise" data-8b-items="" data-8b-enter="86%">
            <li>
              <span>Soup of the day with sourdough</span>
              <span className="cf__price">£6.50</span>
            </li>
            <li>
              <span>Garden frittata with dressed leaves</span>
              <span className="cf__price">£8.90</span>
            </li>
            <li>
              <span>Rhubarb and almond cake</span>
              <span className="cf__price">£3.80</span>
            </li>
          </ul>
          {" "}
          <a className="m-btn" href="#visit">
            <span className="m-btn__label">Café opening times</span>
            <svg className="m-btn__icon" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M4 10h11m-4-4 4 4-4 4" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
