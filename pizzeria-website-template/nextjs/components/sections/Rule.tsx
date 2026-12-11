import type { CSSProperties } from 'react';

/** rule: the house rule: a huge slab line that enters at nearly three times its size and shrinks to fit, beside a pill photo (animation: scene:rule) */
export default function Rule() {
  return (
    <section id="rule" data-8b-section="rule" aria-labelledby="rule-title">
      <div className="rule__track">
        <div className="rule__stage">
          <div className="rule__rings" aria-hidden="true">
            <span className="rule__ring m-ring" />
            <span className="rule__ring m-ring" />
            <span className="rule__ring m-ring" />
            <span className="rule__ring m-ring" />
            {" "}
            <span className="rule__ring m-ring" />
            <span className="rule__ring m-ring" />
            <span className="rule__ring m-ring" />
            <span className="rule__ring m-ring" />
            {" "}
            <span className="rule__ring m-ring" />
            <span className="rule__ring m-ring" />
            <span className="rule__ring m-ring" />
            <span className="rule__ring m-ring" />
          </div>
          <div className="rule__top">
            <h2 className="m-text-4" id="rule-title">The house rule</h2>
            <p className="rule__say m-text-5">Nobody leaves my tables <span className="m-lift">still</span> hungry. If you're wavering, the answer is <span className="m-lift">always</span> yes.</p>
          </div>
          <p className="rule__line m-text-3" style={{ '--len': "14" } as CSSProperties} data-8b-items=":scope > .rule__word"><span className="rule__word">One</span> <span className="rule__word">more</span> <span className="rule__word">slice</span></p>
          <div className="rule__pill">
            <div className="m-pill">
              <img src="https://images.unsplash.com/photo-1689793605149-8c5c4b6db1cf?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MjN8fHBpenphJTIwc2xpY2V8ZW58MXwxfHx8MTc5MTQ0MDc4N3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=300&amp;q=60" alt="A slice of pepperoni pizza held up against a blue wall" width="900" height="1125" loading="lazy" />
            </div>
          </div>
          <p className="rule__note m-text-4">After ten at night the last slice on the table is on the house.</p>
        </div>
      </div>
    </section>
  );
}
