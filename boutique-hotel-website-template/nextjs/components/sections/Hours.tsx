import type { CSSProperties } from 'react';

/** hours: six hours of the day as tall rows; the whole section takes each hour's colour as it reaches the middle of the screen (animation: scene:hours) */
export default function Hours() {
  return (
    <section id="hours" className="hours" data-8b-section="hours">
      <h2 className="m-text-2 hours__title" data-8b-motion="tide" data-8b-split="lines">A day kept by the sea</h2>
      <ol className="hours__list" data-8b-items=":scope > li">
        <li className="hours__row" style={{ '--hours-ground': "var(--color-1)", '--hours-ink': "var(--color-2)" } as CSSProperties}>
          <time className="m-text-4 hours__time" dateTime="07:00">07:00</time>
          {" "}
          <p className="m-text-2 hours__what">The shutters open</p>
          <p className="m-text hours__note">The first ferry sounds once. Coffee, ricotta and bread from the oven on Via del Forno wait under the vaults until noon; nobody asks when you came down.</p>
        </li>
        <li className="hours__row" style={{ '--hours-ground': "var(--color-5)", '--hours-ink': "var(--color-2)" } as CSSProperties}>
          <time className="m-text-4 hours__time" dateTime="09:30">09:30</time>
          {" "}
          <p className="m-text-2 hours__what">The boats come in</p>
          <p className="m-text hours__note">The Maria Grazia ties up under the sea rooms. Rosa walks the mole with a crate and decides what lunch will be.</p>
        </li>
        <li className="hours__row" style={{ '--hours-ground': "color-mix(in srgb, var(--color-3) 16%, var(--color-5))", '--hours-ink': "var(--color-2)" } as CSSProperties}>
          <time className="m-text-4 hours__time" dateTime="12:00">12:00</time>
          {" "}
          <p className="m-text-2 hours__what">Down the ladder</p>
          <p className="m-text hours__note">An iron ladder goes down the harbour wall into eight metres of clear water. Towels wait on the landing; the sea is warmest at noon.</p>
        </li>
        <li className="hours__row" style={{ '--hours-ground': "var(--color-3)", '--hours-ink': "var(--color-5)" } as CSSProperties}>
          <time className="m-text-4 hours__time" dateTime="15:00">15:00</time>
          {" "}
          <p className="m-text-2 hours__what">The long hour</p>
          <p className="m-text hours__note">Awnings come down, the town closes and so does the house. A hammock on the roof, a book from the ledger shelves, the key to the cold cellar.</p>
        </li>
        <li className="hours__row" style={{ '--hours-ground': "color-mix(in srgb, var(--color-3) 45%, var(--color-2))", '--hours-ink': "var(--color-5)" } as CSSProperties}>
          <time className="m-text-4 hours__time" dateTime="18:30">18:30</time>
          {" "}
          <p className="m-text-2 hours__what">The wind turns</p>
          <p className="m-text hours__note">The ostro drops at dusk and the swallows come out. Cold white wine on the roof, olives from the hill behind the town.</p>
        </li>
        <li className="hours__row" style={{ '--hours-ground': "var(--color-2)", '--hours-ink': "var(--color-5)" } as CSSProperties}>
          <time className="m-text-4 hours__time" dateTime="21:00">21:00</time>
          {" "}
          <p className="m-text-2 hours__what">Lamps on the mole</p>
          <p className="m-text hours__note">Eleven tables along the harbour wall, one lamp each. The kitchen closes when the last table is ready to go, not before.</p>
        </li>
      </ol>
    </section>
  );
}
