import type { CSSProperties } from 'react';

/** day-of-visits: six timed visit cards in a row held on screen while the ground turns from grey to pale yellow to night ink (demo: 08:00 to 21:00) (animation: scene:day) */
export default function Day() {
  return (
    <section id="day" data-8b-section="day-of-visits">
      <div className="day-head wrap">
        <h2 className="m-text-3" data-8b-motion="hush" style={{ '--hush-color-1-from': "35", '--hush-color-2-from': "35", '--hush-color-3-from': "35", '--hush-color-1-to': "104", '--hush-color-2-to': "104", '--hush-color-3-to': "104" } as CSSProperties}>A day at home, <span className="m-hush">visit by visit.</span></h2>
        <p className="m-text">Most people need us for an hour or two at a time. We fit around the day that’s already there, not the other way round.</p>
      </div>
      <div className="day-stage-room">
        <div className="day-stage">
          <div className="day-sun" aria-hidden="true" />
          <div className="day-dusk" aria-hidden="true" />
          <ol className="day-track" data-8b-items="" data-8b-box="day-track@section">
            <li className="day-card m-surface">
              <div className="m-frame">
                <img src="https://images.unsplash.com/photo-1758874960868-eebf9d36d5d5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8ZWxkZXJseSUyMHdvbWFuJTIwY2FyZWdpdmVyJTIwaG9tZSUyMGtpdGNoZW58ZW58MXwwfHx8MTc5MTQ3MTE4OHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=700&q=60" alt="An older woman in an apron smiling at her kitchen table" width="1600" height="900" loading="lazy" />
              </div>
              <p className="m-badge">08:00</p>
              <h3 className="m-text-5">Up and dressed</h3>
              <p className="m-text">A wash, clothes laid out the night before, and the first cup of tea made the way you like it.</p>
            </li>
            <li className="day-card m-surface">
              <div className="m-frame">
                <img src="https://images.unsplash.com/photo-1764072955216-547f731d176d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8ZWxkZXJseSUyMG1hbiUyMHdhbGtpbmclMjBwYXJrfGVufDF8MHx8fDE3OTE0NzExOTJ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=590&q=60" alt="An older man with a shoulder bag walking beside a lake in a park" width="1600" height="1061" loading="lazy" />
              </div>
              <p className="m-badge">10:30</p>
              <h3 className="m-text-5">Out for the paper</h3>
              <p className="m-text">A walk to the shop, the library or the bench by the water, at whatever pace the day allows.</p>
            </li>
            <li className="day-card m-surface">
              <div className="m-frame">
                <img src="https://images.unsplash.com/photo-1675179181679-f636d0a7c629?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8ZWxkZXJseSUyMHdvbWFuJTIwY2FyZWdpdmVyJTIwaG9tZSUyMGtpdGNoZW58ZW58MXwwfHx8MTc5MTQ3MTE4OHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=590&q=60" alt="An older woman preparing vegetables in her own kitchen" width="1600" height="1067" loading="lazy" />
              </div>
              <p className="m-badge">12:30</p>
              <h3 className="m-text-5">Lunch and tablets</h3>
              <p className="m-text">Cooked from what’s in the fridge, eaten together. Medicines given and written down.</p>
            </li>
            <li className="day-card m-surface">
              <div className="m-frame">
                <img src="https://images.unsplash.com/photo-1762955911431-4c44c7c3f408?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Y2FyZXIlMjBoZWxwaW5nJTIwZWxkZXJseSUyMG1hbiUyMGF0JTIwaG9tZXxlbnwxfDB8fHwxNzkxNDcxMjA3fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=560&q=60" alt="A carer leaning in to help an older couple with a colouring game at the table" width="1600" height="1131" loading="lazy" />
              </div>
              <p className="m-badge">15:00</p>
              <h3 className="m-text-5">Company</h3>
              <p className="m-text">A game at the table, the radio, the photographs from the drawer, or just a chat.</p>
            </li>
            <li className="day-card m-surface">
              <div className="m-frame">
                <img src="https://images.unsplash.com/photo-1762186541075-c9d28c5a7507?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8a2l0Y2hlbiUyMHRhYmxlJTIwdGVhJTIwd2luZG93JTIwbGlnaHR8ZW58MXwwfHx8MTc5MTQ3MTI1Mnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=590&q=60" alt="A table laid by a window in the early evening light" width="1600" height="1067" loading="lazy" />
              </div>
              <p className="m-badge">18:00</p>
              <h3 className="m-text-5">Supper</h3>
              <p className="m-text">Something warm, the dishes done, the heating checked before the evening draws in.</p>
            </li>
            <li className="day-card m-surface">
              <div className="m-frame">
                <img src="https://images.unsplash.com/photo-1782906155268-684752155ed9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8YmVkc2lkZSUyMGxhbXAlMjBldmVuaW5nJTIwYmVkcm9vbXxlbnwxfDB8fHwxNzkxNDcxMjUwfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1040&q=60" alt="An older man reading in bed by the light of a bedside lamp" width="1600" height="600" loading="lazy" />
              </div>
              <p className="m-badge">21:00</p>
              <h3 className="m-text-5">Settled for the night</h3>
              <p className="m-text">Into bed with a book, the hall light on, the door locked behind us.</p>
            </li>
          </ol>
        </div>
        <div className="day-stage-room-space" aria-hidden="true" hidden />
      </div>
    </section>
  );
}
