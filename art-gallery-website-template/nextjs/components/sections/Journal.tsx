/** journal: light-blue section: one featured note in a big arch, two short notes with round photos, a row of five stars */
export default function Journal() {
  return (
    <section id="journal" data-8b-section="journal" aria-labelledby="journal-title">
      <div className="jr-grid">
        <div className="jr-head">
          <h2 className="m-text-4" id="journal-title" data-8b-motion="rise"><span className="m-text-4__ln">Close</span> <span className="m-text-4__ln m-text-4__b">your eyes</span></h2>
          <p className="m-text-2">Notes from the night staff, the residents and the visitors who stay until closing.</p>
        </div>
        <article className="jr-feature">
          <figure className="m-arch" data-8b-motion="arch">
            <img src="https://images.unsplash.com/photo-1781513538650-20a55b830be7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8c2N1bHB0dXJlJTIwZ2FsbGVyeSUyMGRyYW1hdGljJTIwbGlnaHR8ZW58MXwxfHx8MTc5MTIzNjM4MHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=530&amp;q=60" alt="A woman's silhouette dancing beside a sculpture in a dark gallery" width="600" height="900" loading="lazy" />
          </figure>
          <div className="jr-feature__text">
            <p className="m-text-5">Curator's note · 8 min</p>
            <h3 className="m-text-8">What the eye does after midnight</h3>
            <p className="m-text">In low light the eye gives up on detail and starts reading shapes. Our curator on why some work only shows itself late, and why we never light a painting brighter than a candle in the next room.</p>
            {" "}
            <a className="m-link" href="#contact">
              <span className="m-link__label">Ask for the note</span>
              <svg className="m-link__icon" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M13 3 3 13M3 5.5V13h7.5" />
              </svg>
            </a>
          </div>
        </article>
        <div className="jr-notes" data-8b-items=":scope > .jr-note">
          <article className="jr-note" data-8b-motion="rule">
            <div className="jr-note__pic">
              <img src="https://images.unsplash.com/photo-1662559474916-9f6f69c7375c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8cHJvamVjdG9yJTIwbGlnaHQlMjBiZWFtJTIwZGFyayUyMHJvb218ZW58MXwwfHx8MTc5MTIzNjM5N3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=110&amp;q=60" alt="Close-up of a warm stage lamp in the dark" width="160" height="160" loading="lazy" />
            </div>
            <h3 className="m-text-6">The last lamp</h3>
            <p className="m-text-2">Every night the last lamp is switched off by hand. A short portrait of the person who does it.</p>
            {" "}
            <a className="m-link" href="#contact">
              <span className="m-link__label">Ask for it</span>
              <svg className="m-link__icon" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M13 3 3 13M3 5.5V13h7.5" />
              </svg>
            </a>
          </article>
          <article className="jr-note" data-8b-motion="rule">
            <div className="jr-note__pic">
              <img src="https://images.unsplash.com/photo-1763098844247-141e76ea20fb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8cHJvamVjdG9yJTIwbGlnaHQlMjBiZWFtJTIwZGFyayUyMHJvb218ZW58MXwwfHx8MTc5MTIzNjM5N3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=110&amp;q=60" alt="Morning sun falling through a tall window into a dark room" width="160" height="160" loading="lazy" />
            </div>
            <h3 className="m-text-6">Morning in the Long Hall</h3>
            <p className="m-text-2">What the rooms look like at six, when the shutters open and the paintings get their daylight back.</p>
            {" "}
            <a className="m-link" href="#contact">
              <span className="m-link__label">Ask for it</span>
              <svg className="m-link__icon" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M13 3 3 13M3 5.5V13h7.5" />
              </svg>
            </a>
          </article>
        </div>
        <div className="jr-stars" aria-hidden="true">
          <svg className="m-star" viewBox="0 0 24 24" aria-hidden="true" data-8b-motion="turn">
            <path d="M12 0l.8 11.2L24 12l-11.2.8L12 24l-.8-11.2L0 12l11.2-.8z" />
            <path d="M3.5 3.5l8.9 7.6 8.1-7.6-7.6 8.9 7.6 8.1-8.9-7.6-8.1 7.6 7.6-8.9z" />
          </svg>
          {" "}
          <svg className="m-star" viewBox="0 0 24 24" aria-hidden="true" data-8b-motion="turn">
            <path d="M12 0l.8 11.2L24 12l-11.2.8L12 24l-.8-11.2L0 12l11.2-.8z" />
            <path d="M3.5 3.5l8.9 7.6 8.1-7.6-7.6 8.9 7.6 8.1-8.9-7.6-8.1 7.6 7.6-8.9z" />
          </svg>
          {" "}
          <svg className="m-star" viewBox="0 0 24 24" aria-hidden="true" data-8b-motion="turn">
            <path d="M12 0l.8 11.2L24 12l-11.2.8L12 24l-.8-11.2L0 12l11.2-.8z" />
            <path d="M3.5 3.5l8.9 7.6 8.1-7.6-7.6 8.9 7.6 8.1-8.9-7.6-8.1 7.6 7.6-8.9z" />
          </svg>
          {" "}
          <svg className="m-star" viewBox="0 0 24 24" aria-hidden="true" data-8b-motion="turn">
            <path d="M12 0l.8 11.2L24 12l-11.2.8L12 24l-.8-11.2L0 12l11.2-.8z" />
            <path d="M3.5 3.5l8.9 7.6 8.1-7.6-7.6 8.9 7.6 8.1-8.9-7.6-8.1 7.6 7.6-8.9z" />
          </svg>
          {" "}
          <svg className="m-star" viewBox="0 0 24 24" aria-hidden="true" data-8b-motion="turn">
            <path d="M12 0l.8 11.2L24 12l-11.2.8L12 24l-.8-11.2L0 12l11.2-.8z" />
            <path d="M3.5 3.5l8.9 7.6 8.1-7.6-7.6 8.9 7.6 8.1-8.9-7.6-8.1 7.6 7.6-8.9z" />
          </svg>
        </div>
      </div>
    </section>
  );
}
