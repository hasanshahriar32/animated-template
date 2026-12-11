import type { CSSProperties } from 'react';

/** journal: three journal notes with a photo, date, title and link, rising onto one line (animation: scene:journal) */
export default function Journal() {
  return (
    <section id="journal" className="journal" data-8b-section="journal">
      <div className="journal__grid l-grid" data-8b-items=":scope > .note">
        <div className="journal__head">
          <h2 className="m-text-4">Journal</h2>
          <p className="m-text-2">Notes from the studio on flowers, weather and running a day.</p>
        </div>
        <article className="note" style={{ '--journal-article-note-translate-from-2': "14vh" } as CSSProperties}>
          <figure className="note__photo">
            <img src="https://images.unsplash.com/photo-1625344612160-f0f29a641617?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8c3dlZXQlMjBwZWElMjBmbG93ZXJzfGVufDF8MHx8fDE3OTE0MDgwNDF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=760&amp;q=60" alt="A lilac sweet pea flower in soft focus among stems and buds" width="6016" height="4016" loading="lazy" />
          </figure>
          {" "}
          <time className="m-text-2" dateTime="2026-09-12">12 September 2026</time>
          {" "}
          <h3 className="m-text-5">Sweet peas in September: what still blooms once the summer has gone</h3>
          <p className="m-text-2">Our growers sow a late row in June. Here is what that gives an autumn wedding, and what it cannot.</p>
          {" "}
          <a className="m-link" href="journal/sweet-peas-in-september">
            <span className="m-link__label">Read the note</span>
            <svg className="m-link__arrow" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M2 8h11M9 4l4 4-4 4" />
            </svg>
          </a>
        </article>
        <article className="note" style={{ '--journal-article-note-translate-from-2': "28vh" } as CSSProperties}>
          <figure className="note__photo">
            <img src="https://images.unsplash.com/photo-1643811206116-e26210fefa21?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8dW1icmVsbGElMjByYWluJTIwd2VkZGluZ3xlbnwxfDB8fHwxNzkxNDA4MDc5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=760&amp;q=60" alt="Bride and groom kissing under a clear umbrella in the rain" width="6016" height="4016" loading="lazy" />
          </figure>
          {" "}
          <time className="m-text-2" dateTime="2026-08-28">28 August 2026</time>
          {" "}
          <h3 className="m-text-5">A rain plan is not a marquee</h3>
          <p className="m-text-2">Three ways we keep a garden ceremony dry without hiding it under canvas.</p>
          {" "}
          <a className="m-link" href="journal/a-rain-plan-is-not-a-marquee">
            <span className="m-link__label">Read the note</span>
            <svg className="m-link__arrow" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M2 8h11M9 4l4 4-4 4" />
            </svg>
          </a>
        </article>
        <article className="note" style={{ '--journal-article-note-translate-from-2': "42vh" } as CSSProperties}>
          <figure className="note__photo">
            <img src="https://images.unsplash.com/photo-1672423054499-064b9ba6fbdd?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTZ8fHdlZGRpbmclMjBzdGF0aW9uZXJ5JTIwaW52aXRhdGlvbiUyMGZsb3dlcnN8ZW58MXwwfHx8MTc5MTQwODA4MHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=760&amp;q=60" alt="A sheet of paper on a table with dark roses and leaves around it" width="7631" height="5087" loading="lazy" />
          </figure>
          {" "}
          <time className="m-text-2" dateTime="2026-08-03">3 August 2026</time>
          {" "}
          <h3 className="m-text-5">Writing a run sheet your aunt can read</h3>
          <p className="m-text-2">One page, large type, times down the left. Our template, and why it beats an app on the day.</p>
          {" "}
          <a className="m-link" href="journal/a-run-sheet-your-aunt-can-read">
            <span className="m-link__label">Read the note</span>
            <svg className="m-link__arrow" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M2 8h11M9 4l4 4-4 4" />
            </svg>
          </a>
        </article>
      </div>
    </section>
  );
}
