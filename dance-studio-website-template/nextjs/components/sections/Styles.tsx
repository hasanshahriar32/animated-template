/** styles: six dance styles as a list beside a line-up of six photos; each photo steps forward as its name crosses the middle of the screen (animation: scene:styles) */
export default function Styles() {
  return (
    <section id="styles" data-8b-section="styles" aria-labelledby="styles-title">
      <div className="wrap">
        <div className="st__head">
          <h2 id="styles-title" className="st__title m-text-2">Six styles, one floor</h2>
          <p className="st__lead m-text-4">Pick the music you already move to in the kitchen. Every style has a beginners' class each week, and you can switch whenever you like.</p>
        </div>
        <div className="st__body">
          <ol className="st__list" data-8b-items=":scope > .st__item" data-8b-fixed="6">
            <li className="st__item">
              <h3 className="st__name m-text-2">Hip-hop<svg className="st__loop m-mark" viewBox="0 0 220 90" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M38 20 C80 6 170 6 200 26 C222 42 204 72 140 80 C76 88 14 76 12 50 C10 26 62 12 120 12 C168 12 212 22 214 44" /></svg></h3>
              <p className="st__text m-text">Grooves, bounces and short routines to new and old-school tracks. Loud, sweaty and very forgiving.</p>
              <p className="st__meta m-text-3">Beginners Mon 18:30 · Improvers Wed 19:45</p>
            </li>
            <li className="st__item">
              <h3 className="st__name m-text-2">Salsa<svg className="st__loop m-mark" viewBox="0 0 220 90" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M38 20 C80 6 170 6 200 26 C222 42 204 72 140 80 C76 88 14 76 12 50 C10 26 62 12 120 12 C168 12 212 22 214 44" /></svg></h3>
              <p className="st__text m-text">Cuban-style salsa in a rotating circle, so you dance with everyone. Basic step by minute ten, first turn by minute twenty.</p>
              <p className="st__meta m-text-3">Beginners Mon 19:45 · Improvers Thu 19:45</p>
            </li>
            <li className="st__item">
              <h3 className="st__name m-text-2">Contemporary<svg className="st__loop m-mark" viewBox="0 0 220 90" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M38 20 C80 6 170 6 200 26 C222 42 204 72 140 80 C76 88 14 76 12 50 C10 26 62 12 120 12 C168 12 212 22 214 44" /></svg></h3>
              <p className="st__text m-text">Floor work, swings and slow phrases. The calmest hour of the week, and the hardest on your thighs.</p>
              <p className="st__meta m-text-3">Open level Tue 18:30 · Beginners Sat 11:00</p>
            </li>
            <li className="st__item">
              <h3 className="st__name m-text-2">Heels<svg className="st__loop m-mark" viewBox="0 0 220 90" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M38 20 C80 6 170 6 200 26 C222 42 204 72 140 80 C76 88 14 76 12 50 C10 26 62 12 120 12 C168 12 212 22 214 44" /></svg></h3>
              <p className="st__text m-text">Walks, poses and a full routine in heels or trainers, your choice. Confidence is the actual subject.</p>
              <p className="st__meta m-text-3">Beginners Wed 18:30 · Improvers Sat 12:30</p>
            </li>
            <li className="st__item">
              <h3 className="st__name m-text-2">Swing<svg className="st__loop m-mark" viewBox="0 0 220 90" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M38 20 C80 6 170 6 200 26 C222 42 204 72 140 80 C76 88 14 76 12 50 C10 26 62 12 120 12 C168 12 212 22 214 44" /></svg></h3>
              <p className="st__text m-text">Lindy hop to big-band records. Bouncy, social and impossible to do with a straight face.</p>
              <p className="st__meta m-text-3">Beginners Thu 18:30 · Open level Sun 11:00</p>
            </li>
            <li className="st__item">
              <h3 className="st__name m-text-2">Bachata<svg className="st__loop m-mark" viewBox="0 0 220 90" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M38 20 C80 6 170 6 200 26 C222 42 204 72 140 80 C76 88 14 76 12 50 C10 26 62 12 120 12 C168 12 212 22 214 44" /></svg></h3>
              <p className="st__text m-text">Close, slow and musical. We teach both leading and following to everyone, whichever role you pick on the night.</p>
              <p className="st__meta m-text-3">Beginners Tue 19:45 · Improvers Sun 12:30</p>
            </li>
          </ol>
          <div className="st__stage">
            <div className="st__cast" data-8b-items=":scope > .st__photo" data-8b-fixed="6">
              <div className="st__floor m-surface-3">
                <p className="m-text-5">Take the middle when it's your turn</p>
              </div>
              {" "}
              <span className="st__plus m-plus" aria-hidden="true" />
              {" "}
              <figure className="st__photo m-frame-2">
                <img src="https://images.unsplash.com/photo-1761882628233-1e23102da76d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8c3RyZWV0JTIwZGFuY2UlMjBzdHVkaW98ZW58MXwxfHx8MTc5MTQwNTA0N3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=220&amp;q=60" alt="A hip-hop dancer in sunglasses kicking out one leg" width="1600" height="2400" loading="lazy" />
              </figure>
              <figure className="st__photo m-frame">
                <img src="https://images.unsplash.com/photo-1561310666-b4c550415625?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8YWR1bHRzJTIwZGFuY2UlMjBjbGFzc3xlbnwxfDB8fHwxNzkxNDA1MDI2fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=270&amp;q=60" alt="A salsa couple in white mid-turn" width="1600" height="900" loading="lazy" />
              </figure>
              <figure className="st__photo m-frame-3">
                <img src="https://images.unsplash.com/photo-1690267590629-2fe06a978cd5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTd8fGNvbnRlbXBvcmFyeSUyMGRhbmNlcnxlbnwxfDF8fHwxNzkxNDA1MDI4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=180&amp;q=60" alt="A contemporary dancer bending low under a spotlight" width="1600" height="2400" loading="lazy" />
              </figure>
              <figure className="st__photo m-frame-4">
                <img src="https://images.unsplash.com/photo-1686668572519-1793f1f5f37f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8aGVlbHMlMjBkYW5jZSUyMHdvbWFufGVufDF8MXx8fDE3OTE0MDUwNDZ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=200&amp;q=60" alt="A dancer in a red dress and red heels mid-step" width="1600" height="2400" loading="lazy" />
              </figure>
              <figure className="st__photo m-frame">
                <img src="https://images.unsplash.com/photo-1733347950164-069ba0a97848?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8c3dpbmclMjBkYW5jZSUyMGNvdXBsZXxlbnwxfDF8fHwxNzkxNDA1MDI3fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=170&amp;q=60" alt="A swing couple spinning, her pink skirt flaring" width="1600" height="2400" loading="lazy" />
              </figure>
              <figure className="st__photo m-frame-2">
                <img src="https://images.unsplash.com/photo-1634274203792-7caa82c34342?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fHNhbHNhJTIwY291cGxlJTIwZGFuY2luZ3xlbnwxfDF8fHwxNzkxNDA1MDI2fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=180&amp;q=60" alt="A bachata couple holding hands in a dark room" width="1600" height="2400" loading="lazy" />
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
