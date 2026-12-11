/** models: model picker: three cards (name, one line, range, seats or box, price) beside a photo frame that wipes from model to model (animation: scene:lineup) */
export default function Lineup() {
  return (
    <section id="lineup" data-8b-section="models" aria-labelledby="ln-title">
      <div className="ln-stage">
        <header className="ln-head">
          <h2 className="m-text-3" id="ln-title">Three ways to go quiet</h2>
          <p className="m-text-6 ln-lead">The same hub motor and the same carry-in battery under every one. Choose the seat, the box and the attitude.</p>
        </header>
        <ol className="ln-deck" data-8b-items=":scope > .ln-card" data-8b-fixed="3">
          <li className="ln-card m-surface">
            <img srcSet="https://images.unsplash.com/photo-1739964552376-0464e0162725?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8c2Nvb3RlciUyMGhlYWRsaWdodCUyMGNsb3NlJTIwdXB8ZW58MXwwfHx8MTc5MTQ0NjEzOXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=730&amp;q=60 730w, https://images.unsplash.com/photo-1739964552376-0464e0162725?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8c2Nvb3RlciUyMGhlYWRsaWdodCUyMGNsb3NlJTIwdXB8ZW58MXwwfHx8MTc5MTQ0NjEzOXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1020&amp;q=60 1020w" sizes="(max-width: 767px) 243px, 80vw" className="ln-card__thumb" src="https://images.unsplash.com/photo-1739964552376-0464e0162725?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8c2Nvb3RlciUyMGhlYWRsaWdodCUyMGNsb3NlJTIwdXB8ZW58MXwwfHx8MTc5MTQ0NjEzOXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1020&amp;q=60" alt="" width="224" height="300" loading="lazy" />
            {" "}
            <div className="ln-card__body">
              <div className="ln-card__top">
                <p className="m-text-7">H1</p>
                <h3 className="m-text-5">Classic</h3>
              </div>
              <p className="m-text-6 ln-card__desc">Chalk white, a long bench for two and chrome mirrors.</p>
              <dl className="ln-specs m-text-6">
                <div>
                  <dt>Range</dt>
                  <dd>80 km</dd>
                </div>
                <div>
                  <dt>Seats</dt>
                  <dd>Two</dd>
                </div>
                <div>
                  <dt>From</dt>
                  <dd>£3,190</dd>
                </div>
              </dl>
            </div>
          </li>
          <li className="ln-card m-surface">
            <img fetchPriority="high" srcSet="https://images.unsplash.com/photo-1638730177894-d4da3051261d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8YmxhY2slMjB2ZXNwYXxlbnwxfDB8fHwxNzkxNDQ2MDAwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=840&amp;q=60 840w, https://images.unsplash.com/photo-1638730177894-d4da3051261d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8YmxhY2slMjB2ZXNwYXxlbnwxfDB8fHwxNzkxNDQ2MDAwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1190&amp;q=60 1190w" sizes="(max-width: 767px) 280px, 93vw" className="ln-card__thumb" src="https://images.unsplash.com/photo-1638730177894-d4da3051261d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8YmxhY2slMjB2ZXNwYXxlbnwxfDB8fHwxNzkxNDQ2MDAwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1190&amp;q=60" alt="" width="224" height="300" loading="lazy" />
            {" "}
            <div className="ln-card__body">
              <div className="ln-card__top">
                <p className="m-text-7">H2</p>
                <h3 className="m-text-5">Panther</h3>
              </div>
              <p className="m-text-6 ln-card__desc">Night black, a low seat and a quicker throttle for the commute.</p>
              <dl className="ln-specs m-text-6">
                <div>
                  <dt>Range</dt>
                  <dd>80 km</dd>
                </div>
                <div>
                  <dt>Seats</dt>
                  <dd>One</dd>
                </div>
                <div>
                  <dt>From</dt>
                  <dd>£3,490</dd>
                </div>
              </dl>
            </div>
          </li>
          <li className="ln-card m-surface">
            <img srcSet="https://images.unsplash.com/photo-1714749611070-5297a9d640cb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8YmxhY2slMjB2ZXNwYXxlbnwxfDB8fHwxNzkxNDQ2MDAwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=970&amp;q=60 970w, https://images.unsplash.com/photo-1714749611070-5297a9d640cb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8YmxhY2slMjB2ZXNwYXxlbnwxfDB8fHwxNzkxNDQ2MDAwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1370&amp;q=60 1370w" sizes="(max-width: 767px) 323px, 107vw" className="ln-card__thumb" src="https://images.unsplash.com/photo-1714749611070-5297a9d640cb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8YmxhY2slMjB2ZXNwYXxlbnwxfDB8fHwxNzkxNDQ2MDAwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1370&amp;q=60" alt="" width="224" height="300" loading="lazy" />
            {" "}
            <div className="ln-card__body">
              <div className="ln-card__top">
                <p className="m-text-7">H3</p>
                <h3 className="m-text-5">Courier</h3>
              </div>
              <p className="m-text-6 ln-card__desc">Signal red, a lockable top box and a second battery bay.</p>
              <dl className="ln-specs m-text-6">
                <div>
                  <dt>Range</dt>
                  <dd>160 km</dd>
                </div>
                <div>
                  <dt>Box</dt>
                  <dd>40 litres</dd>
                </div>
                <div>
                  <dt>From</dt>
                  <dd>£3,890</dd>
                </div>
              </dl>
            </div>
          </li>
        </ol>
        <div className="ln-frame" data-8b-items=":scope > .ln-shot" data-8b-fixed="3">
          <figure className="ln-shot">
            <img srcSet="https://images.unsplash.com/photo-1739964552376-0464e0162725?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8c2Nvb3RlciUyMGhlYWRsaWdodCUyMGNsb3NlJTIwdXB8ZW58MXwwfHx8MTc5MTQ0NjEzOXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=730&amp;q=60 730w, https://images.unsplash.com/photo-1739964552376-0464e0162725?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8c2Nvb3RlciUyMGhlYWRsaWdodCUyMGNsb3NlJTIwdXB8ZW58MXwwfHx8MTc5MTQ0NjEzOXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1020&amp;q=60 1020w" sizes="(max-width: 767px) 243px, 80vw" src="https://images.unsplash.com/photo-1739964552376-0464e0162725?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8c2Nvb3RlciUyMGhlYWRsaWdodCUyMGNsb3NlJTIwdXB8ZW58MXwwfHx8MTc5MTQ0NjEzOXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1020&amp;q=60" alt="The H1 Classic in chalk white, front lamp and chrome mirrors against a dark wall" width="1600" height="1067" loading="lazy" />
          </figure>
          <figure className="ln-shot">
            <img srcSet="https://images.unsplash.com/photo-1638730177894-d4da3051261d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8YmxhY2slMjB2ZXNwYXxlbnwxfDB8fHwxNzkxNDQ2MDAwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=840&amp;q=60 840w, https://images.unsplash.com/photo-1638730177894-d4da3051261d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8YmxhY2slMjB2ZXNwYXxlbnwxfDB8fHwxNzkxNDQ2MDAwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1190&amp;q=60 1190w" sizes="(max-width: 767px) 280px, 93vw" src="https://images.unsplash.com/photo-1638730177894-d4da3051261d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8YmxhY2slMjB2ZXNwYXxlbnwxfDB8fHwxNzkxNDQ2MDAwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1190&amp;q=60" alt="The H2 Panther in night black parked by a garden wall" width="1600" height="1067" loading="lazy" />
          </figure>
          <figure className="ln-shot">
            <img srcSet="https://images.unsplash.com/photo-1714749611070-5297a9d640cb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8YmxhY2slMjB2ZXNwYXxlbnwxfDB8fHwxNzkxNDQ2MDAwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=970&amp;q=60 970w, https://images.unsplash.com/photo-1714749611070-5297a9d640cb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8YmxhY2slMjB2ZXNwYXxlbnwxfDB8fHwxNzkxNDQ2MDAwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1370&amp;q=60 1370w" sizes="(max-width: 767px) 323px, 107vw" src="https://images.unsplash.com/photo-1714749611070-5297a9d640cb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8YmxhY2slMjB2ZXNwYXxlbnwxfDB8fHwxNzkxNDQ2MDAwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1370&amp;q=60" alt="The H3 Courier in signal red with its black top box" width="1600" height="923" loading="lazy" />
          </figure>
        </div>
      </div>
    </section>
  );
}
