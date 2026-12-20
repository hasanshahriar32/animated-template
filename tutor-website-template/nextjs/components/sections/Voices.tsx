/** voices: three family quotes, each with a square portrait, name and place */
export default function Voices() {
  return (
    <section id="voices" data-8b-section="voices" aria-labelledby="voices-title">
      <div className="wrap">
        <h2 className="m-text-3" id="voices-title">What families say after a year</h2>
        <ul className="vo-list m-surface" data-8b-items="" data-8b-motion="settle" data-8b-enter="90%">
          <li className="vo-item m-surface-2">
            <figure className="vo-photo m-frame" data-8b-motion="soften" data-8b-enter="90%">
              <img src="https://images.unsplash.com/photo-1583249283649-c3bbbbafb5a8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8ZmF0aGVyJTIwcG9ydHJhaXR8ZW58MXwxfHx8MTc5MTQ3NDI5Mnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=280&amp;h=280&amp;q=60" alt="Graham Pike in black and white, outdoors" width="400" height="400" loading="lazy" />
            </figure>
            <blockquote className="vo-quote">
              <p className="m-text-6">“We’d tried an app and two tutors who changed every month. Daniel has been with Ruby since Year 10, and she now explains vectors to me.”</p>
              <footer className="m-text-5">
                <strong>Graham Pike</strong>
                <span>Ruby’s dad, Didsbury</span>
              </footer>
            </blockquote>
          </li>
          <li className="vo-item m-surface-2">
            <figure className="vo-photo m-frame" data-8b-motion="soften" data-8b-enter="90%">
              <img src="https://images.unsplash.com/photo-1640202584480-4046a81d9da0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8dGVlbiUyMGdpcmwlMjBwb3J0cmFpdHxlbnwxfDF8fHwxNzkxNDc0MjUxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=280&amp;h=280&amp;q=60" alt="Hannah Wells, a student with long brown hair" width="400" height="400" loading="lazy" />
            </figure>
            <blockquote className="vo-quote">
              <p className="m-text-6">“Margaret never once made me feel slow. I went from a 4 in the November mock to a 7 in the summer.”</p>
              <footer className="m-text-5">
                <strong>Hannah Wells</strong>
                <span>Year 11, Chorlton</span>
              </footer>
            </blockquote>
          </li>
          <li className="vo-item m-surface-2">
            <figure className="vo-photo m-frame" data-8b-motion="soften" data-8b-enter="90%">
              <img src="https://images.unsplash.com/photo-1610767541014-50fde4126292?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8Ym95JTIwc3R1ZHlpbmclMjBwb3J0cmFpdHxlbnwxfDF8fHwxNzkxNDc0MTk4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=280&amp;h=280&amp;q=60" alt="Arjun Mehta, a student, looking down in warm light" width="400" height="400" loading="lazy" />
            </figure>
            <blockquote className="vo-quote">
              <p className="m-text-6">“The taster lessons mattered. I picked Samir because he let me finish my wrong answer before showing me where it went off.”</p>
              <footer className="m-text-5">
                <strong>Arjun Mehta</strong>
                <span>Year 13, Sale</span>
              </footer>
            </blockquote>
          </li>
        </ul>
      </div>
    </section>
  );
}
