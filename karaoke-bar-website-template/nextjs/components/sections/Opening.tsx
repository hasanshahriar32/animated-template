import type { CSSProperties } from 'react';

/** opening: two screens: full-width wordmark, a fact line, three photos, tonight line, tagline and buttons; then a held lyric screen with a singer photo and a progress rail (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening">
      <div className="op-s1">
        <h1 className="m-text-2 op-mark" style={{ '--len': "10" } as CSSProperties}>
          <span className="op-mark__in">Key Change</span>
        </h1>
        <div className="op-row" data-8b-items="" data-8b-fixed="3">
          <p className="m-text-4 op-facts">Eight private rooms, one main stage and sixty thousand songs on Call Lane, Leeds. Open from 5pm, every day of the week.</p>
          <figure className="op-meter">
            <div className="op-meter__level">
              <img fetchPriority="high" src="https://images.unsplash.com/photo-1597169428801-7c1adf2623bd?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8a2FyYW9rZSUyMHNpbmdpbmd8ZW58MXwwfHx8MTc5MTQ2NzUwNXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=380&amp;q=60" alt="A singer with curly hair belts into a microphone under a single light" width="1600" height="1029" />
            </div>
          </figure>
          <figure className="op-meter">
            <div className="op-meter__level">
              <img src="https://images.unsplash.com/photo-1741594412133-ffd6530482ad?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTZ8fGthcmFva2UlMjBzaW5naW5nfGVufDF8MHx8fDE3OTE0Njc1MDV8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=360&amp;q=60" alt="Friends in sequinned jackets singing together in front of a lyric screen" width="1600" height="1067" />
            </div>
          </figure>
          <figure className="op-meter">
            <div className="op-meter__level">
              <img src="https://images.unsplash.com/photo-1683304554885-656332c636a9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8ZHVldCUyMHNpbmdpbmclMjBtaWNyb3Bob25lc3xlbnwxfDB8fHwxNzkxNDY3NTg2fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=360&amp;q=60" alt="Two microphones on stands waiting on a dark stage washed in red and violet" width="1600" height="1067" />
            </div>
          </figure>
        </div>
        <div className="op-foot">
          <p className="m-text-4 op-tonight"><strong>This Thursday on the main stage</strong> Live band karaoke from 9pm. Put your name down at the bar and pick from three hundred songs the band knows by heart.</p>
          <div className="op-tag">
            <h2 className="m-text-6 op-tagline">Sing it like you mean it.</h2>
            <div className="op-actions">
              <a className="m-btn" href="#contact">
                <span className="m-btn__label">Book a room</span>
              </a>
              {" "}
              <a className="m-link" href="#chart">See what Leeds is singing</a>
            </div>
          </div>
        </div>
      </div>
      <div className="op-s2">
        <div className="op-screen">
          <p className="m-text-3 op-lyric" data-8b-split="words"><span className="op-line">We dim the lights,</span> <span className="op-line">hand you the mic</span> <span className="op-line">and save the best bit</span> <span className="op-line">for the last chorus.</span></p>
          <figure className="op-singer">
            <img loading="lazy" src="https://images.unsplash.com/photo-1734302817139-85feec14ca29?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8c2luZ2VyJTIwZHJhbWF0aWMlMjByZWQlMjBsaWdodGluZ3xlbnwxfDF8fHwxNzkxNDY3NTU5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=360&amp;q=60" alt="A singer in headphones at a microphone stand, lit deep red and orange" width="1067" height="1600" />
          </figure>
          <div className="op-meta">
            <p className="m-text-4">Every room has its own screen, its own speakers and a remote that changes the key.</p>
            <div className="op-rail" aria-hidden="true">
              <span className="op-rail__fill" />
            </div>
            {" "}
            <a className="m-link m-text-4" href="#rooms">Meet the rooms</a>
          </div>
        </div>
      </div>
    </section>
  );
}
