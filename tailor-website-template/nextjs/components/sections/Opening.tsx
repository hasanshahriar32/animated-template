/** opening: one large statement as the h1 with two small photo pills inside it, three facts and two links (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" className="op" data-8b-section="opening">
      <div className="op-second">
        <h1 id="opening-title" className="m-text-3 op-statement">Every Haldane suit begins as a brown-paper pattern <span className="m-pill op-inline"><img fetchPriority="high" srcSet="https://images.unsplash.com/photo-1738747597354-15b75122e121?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8dHdlZWQlMjBmYWJyaWMlMjB0ZXh0dXJlfGVufDF8MHx8fDE3OTE0MDUwNjl8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=110&amp;q=60 110w, https://images.unsplash.com/photo-1738747597354-15b75122e121?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8dHdlZWQlMjBmYWJyaWMlMjB0ZXh0dXJlfGVufDF8MHx8fDE3OTE0MDUwNjl8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=140&amp;q=60 140w" sizes="(max-width: 767px) 36px, 11vw" src="https://images.unsplash.com/photo-1738747597354-15b75122e121?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8dHdlZWQlMjBmYWJyaWMlMjB0ZXh0dXJlfGVufDF8MHx8fDE3OTE0MDUwNjl8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=140&amp;q=60" alt="" width="3872" height="2592" /></span> drawn for one body, then is basted, fitted three times <span className="m-pill op-inline"><img srcSet="https://images.unsplash.com/photo-1770910195240-ddec777b77f6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8dGFpbG9yJTIwY3V0dGluZyUyMGNsb3RofGVufDF8MHx8fDE3OTE0MDUwNDl8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=110&amp;q=60 110w, https://images.unsplash.com/photo-1770910195240-ddec777b77f6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8dGFpbG9yJTIwY3V0dGluZyUyMGNsb3RofGVufDF8MHx8fDE3OTE0MDUwNDl8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=140&amp;q=60 140w" sizes="(max-width: 767px) 36px, 11vw" src="https://images.unsplash.com/photo-1770910195240-ddec777b77f6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8dGFpbG9yJTIwY3V0dGluZyUyMGNsb3RofGVufDF8MHx8fDE3OTE0MDUwNDl8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=140&amp;q=60" alt="" width="9158" height="6095" /></span> and finished by hand.</h1>
        <ul className="op-facts" data-8b-items=":scope > li">
          <li>
            <span className="m-spark" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M12 0C12.7 7.3 16.7 11.3 24 12 16.7 12.7 12.7 16.7 12 24 11.3 16.7 7.3 12.7 0 12 7.3 11.3 11.3 7.3 12 0Z" />
              </svg>
            </span>
            <span className="m-text-2">Twelve weeks from the first measure to collection</span>
          </li>
          <li>
            <span className="m-spark" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M12 0C12.7 7.3 16.7 11.3 24 12 16.7 12.7 12.7 16.7 12 24 11.3 16.7 7.3 12.7 0 12 7.3 11.3 11.3 7.3 12 0Z" />
              </svg>
            </span>
            <span className="m-text-2">Around eighty hours of hand work in every coat</span>
          </li>
          <li>
            <span className="m-spark" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M12 0C12.7 7.3 16.7 11.3 24 12 16.7 12.7 12.7 16.7 12 24 11.3 16.7 7.3 12.7 0 12 7.3 11.3 11.3 7.3 12 0Z" />
              </svg>
            </span>
            <span className="m-text-2">Your pattern kept on file for as long as you wear us</span>
          </li>
        </ul>
        <div className="op-cta">
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Book your first fitting</span>
          </a>
          <a className="m-link" href="#commissions">How a commission works</a>
        </div>
      </div>
    </section>
  );
}
