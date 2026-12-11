import type { CSSProperties } from 'react';

/** sessions: "A day in the water": five lanes, one per session, each with time, name, line and price, and a round swimmer photo on its lane (animation: scene:sessions) */
export default function Sessions() {
  return (
    <section id="sessions" data-8b-section="sessions" aria-labelledby="sessions-title">
      <div className="ss-room">
        <div className="ss-pin u-wrap">
          <div className="ss-head">
            <h2 className="m-text-3" id="sessions-title">A day in the water</h2>
            <p className="m-text-7">Every day is split into sessions, so you know before you come whether you'll get a lane to yourself or a pool full of inflatables.</p>
          </div>
          <ol className="ss-lanes" data-8b-items=":scope > .ss-lane">
            <li className="ss-lane" style={{ '--ss-tone': "var(--color-4)" } as CSSProperties}>
              <div className="ss-info m-surface">
                <p className="ss-time m-text-8"><time dateTime="06:30">6:30</time>–<time dateTime="09:00">9:00</time></p>
                <h3 className="m-text-4">Early lengths</h3>
                <p className="m-text-5">Roped lanes in slow, medium and fast. The kiosk opens at seven.</p>
                <p className="ss-price m-text-8">£4.50</p>
              </div>
              <div className="ss-track" aria-hidden="true">
                <span className="ss-fill" />
                <span className="ss-rope" />
                <span className="ss-swimmer m-photo-2">
                  <img loading="lazy" src="https://images.unsplash.com/photo-1603980399352-18a3b0cdf1e0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MjV8fHN3aW0lMjBpbnN0cnVjdG9yfGVufDF8MHx8fDE3OTE0NTQzNzF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=110&amp;q=60" width="300" height="200" alt="" />
                </span>
              </div>
            </li>
            <li className="ss-lane" style={{ '--ss-tone': "var(--color-5)" } as CSSProperties}>
              <div className="ss-info m-surface">
                <p className="ss-time m-text-8"><time dateTime="12:00">12:00</time>–<time dateTime="13:30">13:30</time></p>
                <h3 className="m-text-4">Lunch laps</h3>
                <p className="m-text-5">Forty minutes is plenty. Lockers take a pound and give it back.</p>
                <p className="ss-price m-text-8">£4.50</p>
              </div>
              <div className="ss-track" aria-hidden="true">
                <span className="ss-fill" />
                <span className="ss-rope" />
                <span className="ss-swimmer m-photo-2">
                  <img loading="lazy" src="https://images.unsplash.com/photo-1617456661334-7bde5d043ac6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MjR8fHN3aW0lMjBpbnN0cnVjdG9yfGVufDF8MHx8fDE3OTE0NTQzNzF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=110&amp;q=60" width="300" height="200" alt="" />
                </span>
              </div>
            </li>
            <li className="ss-lane" style={{ '--ss-tone': "var(--color-6)" } as CSSProperties}>
              <div className="ss-info m-surface">
                <p className="ss-time m-text-8"><time dateTime="13:30">13:30</time>–<time dateTime="17:00">17:00</time></p>
                <h3 className="m-text-4">Family splash</h3>
                <p className="m-text-5">Ropes out, floats in. Under-eights swim with a grown-up in the water.</p>
                <p className="ss-price m-text-8">£12 family</p>
              </div>
              <div className="ss-track" aria-hidden="true">
                <span className="ss-fill" />
                <span className="ss-rope" />
                <span className="ss-swimmer m-photo-2">
                  <img loading="lazy" src="https://images.unsplash.com/photo-1778145241562-08537f24ee8e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8cGVvcGxlJTIwc2l0dGluZyUyMHBvb2wlMjBlZGdlfGVufDF8MHx8fDE3OTE0NTQ0MDF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=110&amp;q=60" width="300" height="200" alt="" />
                </span>
              </div>
            </li>
            <li className="ss-lane" style={{ '--ss-tone': "var(--color-4)" } as CSSProperties}>
              <div className="ss-info m-surface">
                <p className="ss-time m-text-8"><time dateTime="17:00">17:00</time>–<time dateTime="18:30">18:30</time></p>
                <h3 className="m-text-4">Quiet hour</h3>
                <p className="m-text-5">Adults only: no music, no inflatables, just the sound of the water.</p>
                <p className="ss-price m-text-8">£4.50</p>
              </div>
              <div className="ss-track" aria-hidden="true">
                <span className="ss-fill" />
                <span className="ss-rope" />
                <span className="ss-swimmer m-photo-2">
                  <img loading="lazy" src="https://images.unsplash.com/photo-1782573174937-dbb84b3714f3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8b2xkZXIlMjB3b21hbiUyMHN3aW1taW5nfGVufDF8MHx8fDE3OTE0NTQ0Njl8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=110&amp;q=60" width="300" height="200" alt="" />
                </span>
              </div>
            </li>
            <li className="ss-lane" style={{ '--ss-tone': "var(--color-5)" } as CSSProperties}>
              <div className="ss-info m-surface">
                <p className="ss-time m-text-8"><time dateTime="19:00">19:00</time>–<time dateTime="21:00">21:00</time></p>
                <h3 className="m-text-4">Sunset swim</h3>
                <p className="m-text-5">The underwater lights come on and the kiosk serves until the end.</p>
                <p className="ss-price m-text-8">£6</p>
              </div>
              <div className="ss-track" aria-hidden="true">
                <span className="ss-fill" />
                <span className="ss-rope" />
                <span className="ss-swimmer m-photo-2">
                  <img loading="lazy" src="https://images.unsplash.com/photo-1775589805702-1bc62e544d9b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8cG9vbCUyMGF0JTIwbmlnaHQlMjBsaWdodHN8ZW58MXwwfHx8MTc5MTQ1NDM5OXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=100&amp;q=60" width="300" height="225" alt="" />
                </span>
              </div>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
