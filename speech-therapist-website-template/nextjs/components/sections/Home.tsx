/** home: a held stage: a message thread between a parent and a therapist that plays out message by message (animation: scene:home) */
export default function Home() {
  return (
    <section id="home" className="home" data-8b-section="home">
      <div className="home__panel">
        <div className="home__track">
          <div className="home__stage l-wrap">
            <div className="home__side">
              <h2 className="m-text-2">Ten minutes a day, and someone to ask.</h2>
              <p className="m-text-5">Between sessions you get a short game for each day and a direct line to your own therapist. Most questions are answered the same day.</p>
              <ul className="home__gets m-text" data-8b-items=":scope > li">
                <li>
                  <svg viewBox="0 0 22 22" aria-hidden="true">
                    <path d="M4 11.5l4.5 4.5L18 6.5" />
                  </svg>
                  <span>A game for each day, sent after every session</span>
                </li>
                <li>
                  <svg viewBox="0 0 22 22" aria-hidden="true">
                    <path d="M4 11.5l4.5 4.5L18 6.5" />
                  </svg>
                  <span>Messages answered by your therapist, not a call centre</span>
                </li>
                <li>
                  <svg viewBox="0 0 22 22" aria-hidden="true">
                    <path d="M4 11.5l4.5 4.5L18 6.5" />
                  </svg>
                  <span>A short video whenever a new sound needs showing</span>
                </li>
              </ul>
            </div>
            <div className="home__thread m-surface">
              <p className="home__thread-head m-text-4">
                <span className="home__avatar" aria-hidden="true">E</span>
                <span><b>Ellis</b> · Theo's therapist</span>
              </p>
              <div className="home__window">
                <ol className="home__list" data-8b-items=":scope > li">
                  <li className="home__msg home__msg--parent">
                    <p className="m-text">We did the sock game at bath time. He said "sock" with a proper s!</p>
                    <p className="home__time m-text-4">Monday 19:12 · Marcus</p>
                  </li>
                  <li className="home__msg home__msg--team">
                    <p className="m-text">That's the one we've been waiting for. Five goes, then stop while it's still fun.</p>
                    <p className="home__time m-text-4">Monday 19:40 · Ellis</p>
                  </li>
                  <li className="home__msg home__msg--parent">
                    <p className="m-text">He's started correcting his teddy: "Not tock — SOCK."</p>
                    <p className="home__time m-text-4">Wednesday 08:05 · Marcus</p>
                  </li>
                  <li className="home__msg home__msg--team">
                    <p className="m-text">That's him hearing the difference. Next week we'll try s at the ends of words: bus, house, yes.</p>
                    <p className="home__time m-text-4">Wednesday 09:10 · Ellis</p>
                  </li>
                  <li className="home__msg home__msg--parent">
                    <p className="m-text">Practice done in the car on the way to school. Ten minutes, every day this week.</p>
                    <p className="home__time m-text-4">Friday 08:40 · Marcus</p>
                  </li>
                  <li className="home__msg home__msg--team">
                    <p className="m-text">Then he's earned a sticker and you've earned a cup of tea. See you both on Tuesday.</p>
                    <p className="home__time m-text-4">Friday 12:15 · Ellis</p>
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
