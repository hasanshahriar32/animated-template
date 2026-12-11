import IdleImage from '@/components/ui/IdleImage';

/** opening: one screen split in two: a photo of hands holding burgers on the left, a deep green panel with the h1 and the griddle claim on the right (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" className="op" data-8b-section="opening" aria-labelledby="opening-title">
      <div className="op-stage">
        <div className="op-view">
          <div className="op-ground" aria-hidden="true" />
          <figure className="op-photo op-photo--b">
            <div className="op-photo__frame">
              <IdleImage srcSet="https://images.unsplash.com/photo-1625711499589-90b9a5a5ad11?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8ZnJpZW5kcyUyMGVhdGluZyUyMGJ1cmdlcnN8ZW58MXwwfHx8MTc5MTU3MDM2NXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=850&q=60 850w, https://images.unsplash.com/photo-1625711499589-90b9a5a5ad11?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8ZnJpZW5kcyUyMGVhdGluZyUyMGJ1cmdlcnN8ZW58MXwwfHx8MTc5MTU3MDM2NXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=1400&q=60 1400w" sizes="(max-width: 767px) 283px, 109vw" className="op-photo__img" src="https://images.unsplash.com/photo-1625711499589-90b9a5a5ad11?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8ZnJpZW5kcyUyMGVhdGluZyUyMGJ1cmdlcnN8ZW58MXwwfHx8MTc5MTU3MDM2NXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=1400&q=60" alt="Hands lifting burgers in black-and-white check paper over a yellow board, one a tall double with cheese" width="1600" height="1067" fetchPriority="high" />
            </div>
          </figure>
        </div>
      </div>
      <div className="op-screen op-screen--2">
        <div className="op-field op-field--2">
          <h1 id="opening-title" className="m-text-2">Ninety seconds on the griddle. Not one more.</h1>
          <p className="m-text-3">Every patty starts as a loose ball of chuck and brisket, pressed flat on steel until its edges turn to brown lace. Cheese on, bun steamed, pickles in, wrapped in check paper and passed over the counter still hissing.</p>
          <ul className="op-facts m-text">
            <li>Beef from one Ayrshire farm</li>
            <li>Potato buns baked in Partick</li>
            <li>Pickles cured upstairs at seven</li>
          </ul>
          <div className="op-actions">
            <a className="m-btn" href="#menu">
              <span className="m-btn__label">See the menu</span>
              <span className="m-btn__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M5 12h13M13 6l6 6-6 6" />
                </svg>
              </span>
            </a>
            <a className="m-link" href="#smash">How we smash</a>
          </div>
        </div>
      </div>
    </section>
  );
}
