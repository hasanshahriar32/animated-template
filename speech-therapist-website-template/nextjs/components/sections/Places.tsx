/** places: a held stage: four places to meet open one after another in a single photo window (animation: scene:places) */
export default function Places() {
  return (
    <section id="places" className="places" data-8b-section="places">
      <div className="places__panel">
        <div className="places__track">
          <div className="places__stage l-wrap">
            <div className="places__head">
              <h2 className="m-text-2">Where we meet</h2>
              <p className="m-text-5">Wherever your child talks most easily. Most families mix two: the clinic for the assessment, then home or nursery for the weekly work.</p>
            </div>
            <ul className="places__list" data-8b-items=":scope > li">
              <li className="places__item places__item--clinic">
                <div className="places__pic">
                  <img src="https://images.unsplash.com/photo-1763310225537-f7161d5c93e9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8YnJpZ2h0JTIwcGxheXJvb20lMjBjaGlsZHJlbnxlbnwxfDB8fHwxNzkxNTY3NzA2fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=760&amp;q=60" width="6240" height="4160" alt="A bright playroom with small white tables, star-backed chairs and a play kitchen" loading="lazy" style={{ objectPosition: "40% 50%" }} />
                </div>
                <div className="places__text">
                  <h3 className="places__name m-text-3">Our clinic</h3>
                  <p className="m-text">Two playrooms on Example Street, a quiet waiting room and parking behind the building.</p>
                </div>
              </li>
              <li className="places__item places__item--home">
                <div className="places__pic">
                  <img src="https://images.unsplash.com/photo-1758687126048-4790d3d7e4ea?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8ZmFtaWx5JTIwbGl2aW5nJTIwcm9vbSUyMGZsb29yJTIwcGxheXxlbnwxfDB8fHwxNzkxNTY3NzA5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1130&amp;q=60" width="3840" height="2160" alt="A father and his son lying on a living-room rug, grinning at each other" loading="lazy" style={{ objectPosition: "45% 50%" }} />
                </div>
                <div className="places__text">
                  <h3 className="places__name m-text-3">At home</h3>
                  <p className="m-text">Where most children are most themselves. We bring the toys; you keep the kettle on.</p>
                </div>
              </li>
              <li className="places__item places__item--nursery">
                <div className="places__pic">
                  <img src="https://images.unsplash.com/photo-1779398422654-ea500a9649c3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8bnVyc2VyeSUyMGNsYXNzcm9vbSUyMGNoaWxkcmVufGVufDF8MHx8fDE3OTE1Njc3MDd8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1010&amp;q=60" width="5492" height="3452" alt="A group of young children sitting on a nursery carpet, listening closely" loading="lazy" style={{ objectPosition: "40% 50%" }} />
                </div>
                <div className="places__text">
                  <h3 className="places__name m-text-3">At nursery or school</h3>
                  <p className="m-text">We work beside keyworkers and teachers, so the same words are used every day of the week.</p>
                </div>
              </li>
              <li className="places__item places__item--online">
                <div className="places__pic">
                  <img src="https://images.unsplash.com/photo-1758598738092-a7cd486baadd?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8Y2hpbGQlMjB2aWRlbyUyMGNhbGwlMjBsYXB0b3B8ZW58MXwwfHx8MTc5MTU2NzcwOHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1130&amp;q=60" width="3840" height="2160" alt="A mother and daughter on a sofa, smiling at a laptop screen" loading="lazy" style={{ objectPosition: "55% 50%" }} />
                </div>
                <div className="places__text">
                  <h3 className="places__name m-text-3">Online</h3>
                  <p className="m-text">Live sessions on a laptop, with a box of games we post to you before the first one.</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
