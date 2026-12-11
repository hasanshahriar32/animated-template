/** settling: four settling-in steps beside a portrait stage where the parent moves away and the key person comes close (animation: scene:settling) */
export default function Settling() {
  return (
    <section id="settling" data-8b-section="settling" aria-labelledby="settling-title">
      <div className="l-wrap st-grid">
        <div className="st-copy">
          <div className="l-head">
            <h2 id="settling-title" className="m-text-3">Settling in, one step at a time</h2>
            <p className="m-text-6">Two weeks, four small steps. You stay as long as your child needs you, and step back only when Jess and your child are ready.</p>
          </div>
          <ol className="st-steps" data-8b-items=":scope > .st-step" data-8b-fixed="4">
            <li className="st-step m-surface">
              <span className="st-step__fill" aria-hidden="true" />
              <span className="m-badge">Days 1 and 2</span>
              <h3 className="m-text-4">Stay and play together</h3>
              <p className="m-text">You come in with your child for an hour. Jess plays alongside you both and learns the songs, the snacks and the words for everything.</p>
            </li>
            <li className="st-step m-surface">
              <span className="st-step__fill" aria-hidden="true" />
              <span className="m-badge">Days 3 and 4</span>
              <h3 className="m-text-4">A short goodbye</h3>
              <p className="m-text">You say goodbye at the door and wait in the kitchen with a cup of tea. Twenty minutes, then back for a cuddle.</p>
            </li>
            <li className="st-step m-surface">
              <span className="st-step__fill" aria-hidden="true" />
              <span className="m-badge">Days 5 to 7</span>
              <h3 className="m-text-4">A morning on their own</h3>
              <p className="m-text">A whole morning with Jess and the room, lunch included. We send photos so you can see how it's going.</p>
            </li>
            <li className="st-step m-surface">
              <span className="st-step__fill" aria-hidden="true" />
              <span className="m-badge">Week two</span>
              <h3 className="m-text-4">A full day, then home-time hugs</h3>
              <p className="m-text">The first full day, with Jess close by. Most children have a favourite friend by the end of the week.</p>
            </li>
          </ol>
        </div>
        <figure className="st-stage m-surface-4">
          <svg className="st-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
            {" "}
            <line className="st-line st-line--you" x1="50" y1="54" x2="86" y2="14" vectorEffect="non-scaling-stroke" />
            {" "}
            <line className="st-line st-line--key" x1="50" y1="54" x2="30" y2="40" vectorEffect="non-scaling-stroke" />
            {" "}
          </svg>
          {" "}
          <div className="st-person st-person--child">
            <div className="m-frame st-face">
              <img src="https://images.unsplash.com/photo-1626976666226-97ae60d89636?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8dG9kZGxlciUyMHBvcnRyYWl0JTIwc21pbGluZ3xlbnwxfDJ8fHwxNzkxNDU0NDA4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=150&amp;q=60" alt="Leo, a small boy with blond hair" width="3321" height="3321" loading="lazy" />
            </div>
            {" "}
            <span className="m-badge st-label">Leo</span>
          </div>
          <div className="st-person st-person--key">
            <div className="m-frame st-face">
              <img src="https://images.unsplash.com/photo-1615751596346-9df8006e5381?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8bnVyc2VyeSUyMHRlYWNoZXIlMjBzbWlsaW5nJTIwcG9ydHJhaXR8ZW58MXwyfHx8MTc5MTQ1NDE3NXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=90&amp;q=60" alt="Jess, his key person" width="3283" height="3283" loading="lazy" />
            </div>
            {" "}
            <span className="m-badge st-label">Jess</span>
          </div>
          <div className="st-person st-person--you">
            <div className="m-frame st-face">
              <img src="https://images.unsplash.com/photo-1710777932534-2a58edf3603d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8bnVyc2VyeSUyMHRlYWNoZXIlMjBzbWlsaW5nJTIwcG9ydHJhaXR8ZW58MXwyfHx8MTc5MTQ1NDE3NXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=130&amp;q=60" alt="Leo's mum" width="4480" height="4480" loading="lazy" />
            </div>
            {" "}
            <span className="m-badge st-label">You</span>
          </div>
          <figcaption className="m-text-5">By week two, Jess is close by and you are a wave away.</figcaption>
        </figure>
      </div>
    </section>
  );
}
