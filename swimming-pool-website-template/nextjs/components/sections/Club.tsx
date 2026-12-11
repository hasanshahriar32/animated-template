/** club: "Swim club": four level tiles of rising height with a round photo each, a handwritten note with an arrow and a trial lesson button (animation: scene:club) */
export default function Club() {
  return (
    <section id="club" data-8b-section="club" aria-labelledby="club-title">
      <div className="cl-wrap u-wrap">
        <div className="cl-head">
          <h2 className="m-text-3" id="club-title">Swim club</h2>
          <p className="m-text-7">Weekend lessons in groups of six, from first splashes to tumble turns. Every level ends with its own badge, and grown-ups are welcome too.</p>
        </div>
        <ol className="cl-steps" data-8b-items=":scope > .cl-step">
          <li className="cl-step">
            <span className="cl-photo m-photo-2">
              <img loading="lazy" src="https://images.unsplash.com/photo-1542497299-99d5862669b4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8c3dpbW1pbmclMjBsZXNzb24lMjBjaGlsZHxlbnwxfDB8fHwxNzkxNDU0MzY5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=200&amp;q=60" width="400" height="267" alt="A small boy grinning on a float in the pool" />
            </span>
            {" "}
            <div className="cl-step__well">
              <div className="cl-step__body m-surface-2">
                <h3 className="m-text-4">Ducklings</h3>
                <p className="m-text-8">Ages 3–5</p>
                <p className="m-text-5">Splashing, floating and blowing bubbles, with a grown-up in the water.</p>
              </div>
            </div>
          </li>
          <li className="cl-step">
            <span className="cl-photo m-photo-2">
              <img loading="lazy" src="https://images.unsplash.com/photo-1627540458907-47a427507e20?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fHN3aW0lMjBpbnN0cnVjdG9yfGVufDF8MHx8fDE3OTE0NTQzNzF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=180&amp;q=60" width="400" height="300" alt="A girl in purple goggles swimming underwater" />
            </span>
            {" "}
            <div className="cl-step__well">
              <div className="cl-step__body m-surface-3">
                <h3 className="m-text-4">Otters</h3>
                <p className="m-text-8">Ages 6–8</p>
                <p className="m-text-5">First strokes, then the first width without a float.</p>
              </div>
            </div>
          </li>
          <li className="cl-step">
            <span className="cl-photo m-photo-2">
              <img loading="lazy" src="https://images.unsplash.com/photo-1651614158114-4dfb3eeec05c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fHN3aW1taW5nJTIwbGVzc29uJTIwY2hpbGR8ZW58MXwwfHx8MTc5MTQ1NDM2OXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=180&amp;q=60" width="400" height="300" alt="Two girls in goggles at the pool edge showing a swimming badge" />
            </span>
            {" "}
            <div className="cl-step__well">
              <div className="cl-step__body m-surface-4">
                <h3 className="m-text-4">Seals</h3>
                <p className="m-text-8">Ages 9–12</p>
                <p className="m-text-5">Four strokes, tumble turns and the 25-metre badge.</p>
              </div>
            </div>
          </li>
          <li className="cl-step">
            <span className="cl-photo m-photo-2">
              <img loading="lazy" src="https://images.unsplash.com/photo-1562864709-c709efdd5923?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8b2xkZXIlMjB3b21hbiUyMHN3aW1taW5nfGVufDF8MHx8fDE3OTE0NTQ0Njl8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=200&amp;q=60" width="400" height="265" alt="An older man floating on his back in green water" />
            </span>
            {" "}
            <div className="cl-step__well">
              <div className="cl-step__body m-surface">
                <h3 className="m-text-4">Grown-ups</h3>
                <p className="m-text-8">Never too late</p>
                <p className="m-text-5">Small groups for adults who never learned, or want to start again.</p>
              </div>
            </div>
          </li>
        </ol>
        <div className="cl-cta">
          <p className="cl-note">
            <span className="m-text-6">first lesson's free!</span>
            <svg className="cl-arrow" viewBox="0 0 74 44" aria-hidden="true">
              <defs>
                <mask id="cl-arrow-mask">
                  <path className="cl-arrow__mask" d="M3 30C20 6 48 4 66 22M58 22l8 1 1-9" pathLength="1" />
                </mask>
              </defs>
              <g mask="url(#cl-arrow-mask)">
                <path className="cl-arrow__line" d="M3 30C20 6 48 4 66 22" />
                <path d="M58 22l8 1 1-9" />
              </g>
            </svg>
          </p>
          {" "}
          <a className="m-btn" href="#visit">
            <span className="m-btn__label">Book a trial lesson</span>
          </a>
          {" "}
          <p className="m-text-5">Saturday and Sunday mornings · 30 minutes · £9 a lesson</p>
        </div>
      </div>
    </section>
  );
}
