import type { CSSProperties } from 'react';

/** morning: "Before you’re up, we’re at it.": one big sentence with three photo chips, then four numbered sticker steps */
export default function Morning() {
  return (
    <section id="morning" data-8b-section="morning" className="morning">
      <p className="m-text-3 morning__lead">Before you’re up, we’re at it.</p>
      <h2 className="m-text-2 morning__sentence">At six we buy <span className="m-chip morning__chip" data-8b-motion="pop" style={{ '--pop-delay': "0s" } as CSSProperties} data-8b-enter="90%"><img src="https://images.unsplash.com/photo-1790582173354-07bbc1f6d4a1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8cGx1bSUyMGZydWl0fGVufDF8Mnx8fDE3OTE0NDAwNDF8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60" alt="Dark plums and nectarines from the market laid out on a white table" width="600" height="400" loading="lazy" /></span> what the market has, cook it into a base <span className="m-chip morning__chip" data-8b-motion="pop" style={{ '--pop-delay': "0.06s" } as CSSProperties} data-8b-enter="90%"><img src="https://images.unsplash.com/photo-1595378832755-c17df85d7925?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8bWFraW5nJTIwaWNlJTIwY3JlYW0lMjBraXRjaGVufGVufDF8MHx8fDE3OTE0NDAxMzB8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60" alt="Fresh ice cream turning in the bowl of a churn" width="600" height="400" loading="lazy" /></span>, churn it cold and scoop it <span className="m-chip morning__chip" data-8b-motion="pop" style={{ '--pop-delay': "0.12s" } as CSSProperties} data-8b-enter="90%"><img src="https://images.unsplash.com/photo-1629385742818-32909d7b45a2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8aWNlJTIwY3JlYW0lMjBjbGFzcyUyMHdvcmtzaG9wfGVufDF8MHx8fDE3OTE0NDAxMzZ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60" alt="Five fresh scoops in small bowls, seen from above" width="600" height="400" loading="lazy" /></span> by noon.</h2>
      <ol className="morning__steps" data-8b-items=":scope > li">
        <li className="morning__step m-surface" data-8b-motion="stick" style={{ '--stick-rotate-to': "-1.6deg", '--stick-translate-y-to': "0px", '--stick-delay': "0s" } as CSSProperties} data-8b-enter="90%">
          <span className="m-step">1</span>
          <h3 className="m-text-4">Market at six</h3>
          <p className="m-text">Stall 14 keeps the ripest, ugliest fruit aside for us. Ugly is sweeter.</p>
        </li>
        <li className="morning__step m-surface" data-8b-motion="stick" style={{ '--stick-rotate-to': "1.4deg", '--stick-translate-y-to': "26px", '--stick-delay': "0.06s" } as CSSProperties} data-8b-enter="90%">
          <span className="m-step">2</span>
          <h3 className="m-text-4">Cook the base</h3>
          <p className="m-text">Milk from Hollow Lane, warmed with the fruit or nuts until it smells like the flavour should.</p>
        </li>
        <li className="morning__step m-surface" data-8b-motion="stick" style={{ '--stick-rotate-to': "-1.6deg", '--stick-translate-y-to': "0px", '--stick-delay': "0.12s" } as CSSProperties} data-8b-enter="90%">
          <span className="m-step">3</span>
          <h3 className="m-text-4">Churn it cold</h3>
          <p className="m-text">One small machine, six litres at a time, twelve runs before eleven.</p>
        </li>
        <li className="morning__step m-surface" data-8b-motion="stick" style={{ '--stick-rotate-to': "1.4deg", '--stick-translate-y-to': "26px", '--stick-delay': "0.18s" } as CSSProperties} data-8b-enter="90%">
          <span className="m-step">4</span>
          <h3 className="m-text-4">Rest till noon</h3>
          <p className="m-text">Two hours at minus fourteen so it scoops clean. Then the shutter goes up.</p>
        </li>
      </ol>
    </section>
  );
}
