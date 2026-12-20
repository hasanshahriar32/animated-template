/** reviews: three quotes with names and districts on a panel whose step travels along the row (animation: scene:reviews) */
export default function Reviews() {
  return (
    <section id="reviews" className="section" data-8b-section="reviews" aria-labelledby="reviews-title">
      <div className="wrap">
        <h2 className="m-text-3 rv-head" id="reviews-title">From the sofa</h2>
        <div className="rv-board">
          <div className="rv-panel m-panel" aria-hidden="true" />
          <ul className="rv-list" data-8b-items="">
            <li className="rv-quote">
              <blockquote>"They moved my speakers forty centimetres and the singer finally stood between them."</blockquote>
              <p className="rv-who">
                <span className="m-badge">
                  <img src="https://images.unsplash.com/photo-1650381473833-3e2c74a40fbf?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8cG9ydHJhaXQlMjBncmV5JTIwYmFja2Ryb3AlMjBzbWlsaW5nfGVufDF8Mnx8fDE3OTE0NDYyNDB8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=90&amp;q=60" alt="" width="200" height="200" />
                </span>
                <span>
                  <span className="m-text">Hannah R.</span>
                  <br />
                  <span className="m-text-4">Headingley</span>
                </span>
              </p>
            </li>
            <li className="rv-quote">
              <blockquote>"I brought in a deck I'd written off. It came back quieter than when I bought it in 1986."</blockquote>
              <p className="rv-who">
                <span className="m-badge">
                  <img src="https://images.unsplash.com/photo-1569164661830-43b5273f83a6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTd8fHBvcnRyYWl0JTIwZ3JleSUyMGJhY2tkcm9wJTIwc21pbGluZ3xlbnwxfDJ8fHwxNzkxNDQ2MjQwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=100&amp;q=60" alt="" width="200" height="200" />
                </span>
                <span>
                  <span className="m-text">Martin O.</span>
                  <br />
                  <span className="m-text-4">Otley</span>
                </span>
              </p>
            </li>
            <li className="rv-quote">
              <blockquote>"The listening hour sold me a cheaper amplifier than the one I came in for. That's why I went back."</blockquote>
              <p className="rv-who">
                <span className="m-badge">
                  <img loading="lazy" src="https://images.unsplash.com/photo-1557243746-5d2a804a02b3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTl8fHBvcnRyYWl0JTIwZ3JleSUyMGJhY2tkcm9wJTIwc21pbGluZ3xlbnwxfDJ8fHwxNzkxNDQ2MjQwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=90&amp;q=60" alt="" width="200" height="200" />
                </span>
                <span>
                  <span className="m-text">Priya S.</span>
                  <br />
                  <span className="m-text-4">Chapel Allerton</span>
                </span>
              </p>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
