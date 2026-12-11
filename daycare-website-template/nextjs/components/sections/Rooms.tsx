/** rooms: the h1, a booking button and four rooms by age as columns of rising height (animation: scene:rooms) */
export default function Rooms() {
  return (
    <section id="rooms" data-8b-section="rooms" aria-labelledby="rooms-title">
      <div className="l-wrap">
        <div className="l-head">
          <h1 id="rooms-title" className="m-text-3">Four rooms, growing up together</h1>
          <p className="m-text-6">Children move up a room when they are ready, not on a birthday. Each room is a little bigger, a little louder and a little closer to school.</p>
          <div className="rm-actions">
            <a className="m-btn" href="#visit">
              <span className="m-btn__label">Book a visit</span>
              <span className="m-btn__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </a>
            <a className="m-link" href="#fees">
              <span className="m-link__label">Fees and funded hours</span>
            </a>
          </div>
        </div>
        <ol className="rm-list" data-8b-items=":scope > .rm-room" data-8b-fixed="4">
          <li className="rm-room">
            <span className="rm-ground m-surface-6" aria-hidden="true" />
            {" "}
            <div className="rm-body">
              <figure className="m-frame rm-photo">
                <img fetchPriority="high" srcSet="https://images.unsplash.com/photo-1628853441454-c7cbce703f8a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8YmFieSUyMGNyYXdsaW5nJTIwdG95cyUyMGNvbG9yZnVsfGVufDF8MXx8fDE3OTE0NTQzNzB8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=180&amp;q=60 180w, https://images.unsplash.com/photo-1628853441454-c7cbce703f8a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8YmFieSUyMGNyYXdsaW5nJTIwdG95cyUyMGNvbG9yZnVsfGVufDF8MXx8fDE3OTE0NTQzNzB8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=270&amp;q=60 270w" sizes="(max-width: 767px) 60px, 21vw" src="https://images.unsplash.com/photo-1628853441454-c7cbce703f8a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8YmFieSUyMGNyYXdsaW5nJTIwdG95cyUyMGNvbG9yZnVsfGVufDF8MXx8fDE3OTE0NTQzNzB8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=270&amp;q=60" alt="A baby boy lying on a soft carpet, looking up" width="3998" height="5997" />
              </figure>
              <h3 className="m-text-4 rm-name">Buds</h3>
              <p className="m-badge rm-badge">12 months to 2 years</p>
              <p className="m-text-7 rm-ratio">1 grown-up to 3 children</p>
              <p className="m-text-5 rm-text">Soft floors, low shelves and a sleep room that smells of lavender.</p>
            </div>
          </li>
          <li className="rm-room">
            <span className="rm-ground m-surface-4" aria-hidden="true" />
            {" "}
            <div className="rm-body">
              <figure className="m-frame rm-photo">
                <img srcSet="https://images.unsplash.com/photo-1709380830070-2c0da9348126?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8YmFieSUyMGNyYXdsaW5nJTIwdG95cyUyMGNvbG9yZnVsfGVufDF8MXx8fDE3OTE0NTQzNzB8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=180&amp;q=60 180w, https://images.unsplash.com/photo-1709380830070-2c0da9348126?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8YmFieSUyMGNyYXdsaW5nJTIwdG95cyUyMGNvbG9yZnVsfGVufDF8MXx8fDE3OTE0NTQzNzB8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=270&amp;q=60 270w" sizes="(max-width: 767px) 60px, 21vw" src="https://images.unsplash.com/photo-1709380830070-2c0da9348126?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8YmFieSUyMGNyYXdsaW5nJTIwdG95cyUyMGNvbG9yZnVsfGVufDF8MXx8fDE3OTE0NTQzNzB8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=270&amp;q=60" alt="A toddler in a red dress building with blocks on the floor" width="4000" height="5823" />
              </figure>
              <h3 className="m-text-4 rm-name">Shoots</h3>
              <p className="m-badge rm-badge">2 to 3 years</p>
              <p className="m-text-7 rm-ratio">1 grown-up to 4 children</p>
              <p className="m-text-5 rm-text">Water trays, first words and first best friends.</p>
            </div>
          </li>
          <li className="rm-room">
            <span className="rm-ground m-surface-3" aria-hidden="true" />
            {" "}
            <div className="rm-body">
              <figure className="m-frame rm-photo">
                <img srcSet="https://images.unsplash.com/photo-1769720199844-0db615cd1089?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGNoaWxkJTIwcGxheWluZyUyMHdpdGglMjBwbGF5ZG91Z2h8ZW58MXwxfHx8MTc5MTQ1NDE1MHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=180&amp;q=60 180w, https://images.unsplash.com/photo-1769720199844-0db615cd1089?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGNoaWxkJTIwcGxheWluZyUyMHdpdGglMjBwbGF5ZG91Z2h8ZW58MXwxfHx8MTc5MTQ1NDE1MHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=270&amp;q=60 270w" sizes="(max-width: 767px) 60px, 21vw" src="https://images.unsplash.com/photo-1769720199844-0db615cd1089?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGNoaWxkJTIwcGxheWluZyUyMHdpdGglMjBwbGF5ZG91Z2h8ZW58MXwxfHx8MTc5MTQ1NDE1MHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=270&amp;q=60" alt="A girl in an apron painting at a low table" width="3392" height="5088" loading="lazy" />
              </figure>
              <h3 className="m-text-4 rm-name">Blooms</h3>
              <p className="m-badge rm-badge">3 to 4 years</p>
              <p className="m-text-7 rm-ratio">1 grown-up to 6 children</p>
              <p className="m-text-5 rm-text">Funded hours begin, and so do the big projects that last all week.</p>
            </div>
          </li>
          <li className="rm-room">
            <span className="rm-ground m-surface-5" aria-hidden="true" />
            {" "}
            <div className="rm-body">
              <figure className="m-frame rm-photo">
                <img srcSet="https://images.unsplash.com/photo-1748500192009-f19ae6606960?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fGtpZHMlMjBoYW5kcyUyMHBsYXklMjBkb3VnaHxlbnwxfDJ8fHwxNzkxNDU0MTUyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=180&amp;q=60 180w, https://images.unsplash.com/photo-1748500192009-f19ae6606960?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fGtpZHMlMjBoYW5kcyUyMHBsYXklMjBkb3VnaHxlbnwxfDJ8fHwxNzkxNDU0MTUyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=400&amp;q=60 400w" sizes="(max-width: 767px) 60px, 31vw" src="https://images.unsplash.com/photo-1748500192009-f19ae6606960?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fGtpZHMlMjBoYW5kcyUyMHBsYXklMjBkb3VnaHxlbnwxfDJ8fHwxNzkxNDU0MTUyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=400&amp;q=60" alt="A boy in a white jacket looking up while holding a toy" width="5445" height="5507" loading="lazy" />
              </figure>
              <h3 className="m-text-4 rm-name">Meadow</h3>
              <p className="m-badge rm-badge">4 to 5 years</p>
              <p className="m-text-7 rm-ratio">1 grown-up to 8 children</p>
              <p className="m-text-5 rm-text">Letters, scissors and shoelaces: ready for big school, still very small.</p>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
