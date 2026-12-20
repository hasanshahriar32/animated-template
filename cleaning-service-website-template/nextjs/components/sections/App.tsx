import type { CSSProperties } from 'react';

/** app: three app-screen cards in a bento grid: booking calendar, chat, rating and tip (animation: scene:app) */
export default function App() {
  return (
    <section id="app" data-8b-section="app">
      <div className="wrap">
        <div className="app__head">
          <h2 className="m-text-3">Book, chat, rate. All in one app.</h2>
          <p className="m-text-4">Everything about your clean lives on your phone: the time, the crew, the checklist and the conversation.</p>
        </div>
        <div className="app__bento" data-8b-box="app-bento@section">
          <article className="app__card app__card--book m-surface">
            <div className="app__ui m-surface-2">
              <div className="app__ui-title">
                <span className="m-text-5">October</span>
                <span className="m-text-6">Pick a day</span>
              </div>
              <ul className="app__days" data-8b-items="">
                <li className="app__day m-text-6">
                  <span>Mon</span>
                  <b>13</b>
                  <span className="app__mark" data-8b-motion="mark" data-8b-enter="75% toggle" style={{ '--app-at': ".04" } as CSSProperties} aria-hidden="true" hidden />
                </li>
                <li className="app__day m-text-6" data-picked="">
                  <span>Tue</span>
                  <b>14</b>
                  <span className="app__mark" data-8b-motion="mark" data-8b-enter="75% toggle" style={{ '--app-at': ".13" } as CSSProperties} aria-hidden="true" hidden />
                </li>
                <li className="app__day m-text-6">
                  <span>Wed</span>
                  <b>15</b>
                </li>
                <li className="app__day m-text-6">
                  <span>Thu</span>
                  <b>16</b>
                </li>
                <li className="app__day m-text-6">
                  <span>Fri</span>
                  <b>17</b>
                </li>
                <li className="app__day m-text-6">
                  <span>Sat</span>
                  <b>18</b>
                </li>
                <li className="app__day m-text-6">
                  <span>Sun</span>
                  <b>19</b>
                </li>
              </ul>
              <ul className="app__slots" data-8b-items="">
                <li className="app__slot m-text-6" data-full="">7:30</li>
                <li className="app__slot m-text-6"><span className="app__mark" data-8b-motion="mark" data-8b-enter="75% toggle" style={{ '--app-at': ".2" } as CSSProperties} aria-hidden="true" hidden />8:00</li>
                <li className="app__slot m-text-6" data-picked=""><span className="app__mark" data-8b-motion="mark" data-8b-enter="75% toggle" style={{ '--app-at': ".31" } as CSSProperties} aria-hidden="true" hidden />9:00</li>
                <li className="app__slot m-text-6">11:00</li>
                <li className="app__slot m-text-6" data-full="">13:00</li>
                <li className="app__slot m-text-6">15:30</li>
              </ul>
              <div className="app__repeat">
                <span className="m-text-6">Repeat</span>
                <span className="app__seg m-text-6">
                  <span>Weekly</span>
                  <span data-picked="">Every 2 weeks</span>
                  <span>Monthly</span>
                </span>
              </div>
              <div className="app__summary m-text-6">
                <span>Tue 14 Oct · 9:00</span>
                <span>5 rooms · about 3 h</span>
                <span className="m-text-5">$128</span>
              </div>
              <div className="app__crewline">
                <img src="https://images.unsplash.com/photo-1743807059766-9d3ca4f35b60?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8aG91c2VrZWVwZXIlMjBwb3J0cmFpdHxlbnwxfDF8fHwxNzkxNDQzOTY2fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=60&q=60" alt="" width="200" height="200" loading="lazy" />
                <span className="m-text-6">Rosa's crew is free Tuesday at 9:00</span>
              </div>
            </div>
            <div className="app__card-copy">
              <h3 className="m-text-5">Book in three taps</h3>
              <p className="m-text">Pick a day, pick a time, and see straight away which crew is coming. Your regular crew's free slots are always shown first.</p>
            </div>
          </article>
          <article className="app__card app__card--chat m-surface">
            <div className="app__ui m-surface-2">
              <ul className="app__chat m-text-6" data-8b-items="">
                <li className="app__bubble" data-8b-box="app-bubble"><span className="app__mark" data-8b-motion="mark" data-8b-enter="75% toggle" aria-hidden="true" hidden />On our way, about ten minutes out.</li>
                <li className="app__bubble" data-me="" data-8b-box="app-bubble"><span className="app__mark" data-8b-motion="mark" data-8b-enter="75% toggle" aria-hidden="true" hidden />Spare key is in the lock box, code as usual.</li>
                <li className="app__bubble" data-8b-box="app-bubble"><span className="app__mark" data-8b-motion="mark" data-8b-enter="75% toggle" aria-hidden="true" hidden />Kitchen's done. Starting the bathroom now.</li>
                <li className="app__bubble app__bubble--photo" data-8b-box="app-bubble">
                  <span className="app__mark" data-8b-motion="mark" data-8b-enter="75% toggle" aria-hidden="true" hidden />
                  <img src="https://images.unsplash.com/photo-1653427603178-9a5d1bc21086?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8YnJpZ2h0JTIwa2l0Y2hlbiUyMGludGVyaW9yfGVufDF8MXx8fDE3OTE0NDM5MzR8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=110&q=60" alt="Photo of the finished kitchen" width="200" height="200" loading="lazy" />
                  <img src="https://images.unsplash.com/photo-1723984790027-ffe34efb18f6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8YnJpZ2h0JTIwYmF0aHJvb20lMjBpbnRlcmlvcnxlbnwxfDF8fHwxNzkxNDQzOTM1fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=110&q=60" alt="Photo of the finished bathroom" width="200" height="200" loading="lazy" />
                </li>
              </ul>
            </div>
            <div className="app__card-copy">
              <h3 className="m-text-5">Talk to your crew</h3>
              <p className="m-text">Message the people in your home, not a call centre.</p>
            </div>
          </article>
          <article className="app__card app__card--rate m-surface">
            <div className="app__ui m-surface-2">
              <div className="app__stars" role="img" aria-label="Rated five out of five">
                <svg className="app__star" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 3.2l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 17l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8z" />
                </svg>
                <span className="app__mark" data-8b-motion="mark" data-8b-enter="75% toggle" aria-hidden="true" hidden />
                {" "}
                <svg className="app__star" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 3.2l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 17l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8z" />
                </svg>
                <span className="app__mark" data-8b-motion="mark" data-8b-enter="75% toggle" aria-hidden="true" hidden />
                {" "}
                <svg className="app__star" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 3.2l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 17l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8z" />
                </svg>
                <span className="app__mark" data-8b-motion="mark" data-8b-enter="75% toggle" aria-hidden="true" hidden />
                {" "}
                <svg className="app__star" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 3.2l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 17l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8z" />
                </svg>
                <span className="app__mark" data-8b-motion="mark" data-8b-enter="75% toggle" aria-hidden="true" hidden />
                {" "}
                <svg className="app__star" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 3.2l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 17l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8z" />
                </svg>
                <span className="app__mark" data-8b-motion="mark" data-8b-enter="75% toggle" aria-hidden="true" hidden />
              </div>
              <ul className="app__tips" data-8b-items="">
                <li className="app__tip m-text-6">No tip</li>
                <li className="app__tip m-text-6">$5</li>
                <li className="app__tip m-text-6" data-picked=""><span className="app__mark" data-8b-motion="mark" data-8b-enter="75% toggle" style={{ '--app-at': ".94" } as CSSProperties} aria-hidden="true" hidden />$10</li>
                <li className="app__tip m-text-6">$15</li>
              </ul>
            </div>
            <div className="app__card-copy">
              <h3 className="m-text-5">Rate and tip</h3>
              <p className="m-text">Every cent of a tip goes to the crew, the same evening.</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
