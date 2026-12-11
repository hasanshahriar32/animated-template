import type { CSSProperties } from 'react';

/** cut: a photo of a wheel being cut beside a heading and four ruled tips */
export default function Cut() {
  return (
    <section id="cut" data-8b-section="cut" aria-labelledby="cut-title">
      <div className="cut__grid">
        <figure className="cut__photo" data-8b-motion="step">
          <img src="https://images.unsplash.com/photo-1590672173485-27900f8f3082?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Y3V0dGluZyUyMGNoZWVzZSUyMHdoZWVsJTIwa25pZmV8ZW58MXwwfHx8MTc5MTQxMTgzOHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1040&amp;q=60" alt="A cheesemonger cutting into a large wheel of hard cheese" width="7360" height="4912" loading="lazy" />
        </figure>
        <div className="cut__text">
          <h2 className="m-text-3" id="cut-title" data-8b-motion="rise" data-8b-split="lines">Cut to order, wrapped in paper</h2>
          <p className="m-text-5">We cut from the wheel while you watch, weigh it in front of you and wrap it in waxed paper. Cling film suffocates a rind; paper lets it breathe.</p>
          <dl className="cut__list m-text" data-8b-items=":scope > .cut__item">
            <div className="cut__item">
              <span className="cut__rule" aria-hidden="true" data-8b-motion="rule" style={{ '--rule-delay': "0s" } as CSSProperties} />
              <dt>For a board</dt>
              <dd>Around 100 g a person, across three cheeses.</dd>
            </div>
            <div className="cut__item">
              <span className="cut__rule" aria-hidden="true" data-8b-motion="rule" style={{ '--rule-delay': "0.08s" } as CSSProperties} />
              <dt>As the main event</dt>
              <dd>150 g a person, with bread and something sharp.</dd>
            </div>
            <div className="cut__item">
              <span className="cut__rule" aria-hidden="true" data-8b-motion="rule" style={{ '--rule-delay': "0.16s" } as CSSProperties} />
              <dt>At home</dt>
              <dd>In its paper, in the salad drawer, for up to two weeks.</dd>
            </div>
            <div className="cut__item">
              <span className="cut__rule" aria-hidden="true" data-8b-motion="rule" style={{ '--rule-delay': "0.24s" } as CSSProperties} />
              <dt>Before eating</dt>
              <dd>Out of the fridge an hour ahead, still wrapped.</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
