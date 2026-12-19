import type { CSSProperties } from 'react';

/** process: six folder-like steps that stack under the navigation, each with a number tab, a photo, a title, a line and a duration badge (animation: scene:process) */
export default function Process() {
  return (
    <section id="process" data-8b-section="process">
      <div className="pr-head l-wrap">
        <h2 className="m-weave pr-title" data-8b-motion="weave" data-8b-enter="86%">
          <span className="m-weave__line"><span className="m-weave__big">six steps</span> <span className="m-weave__small">from a felt cone to your initials inside,</span></span>
          {" "}
          <span className="m-weave__line"><span className="m-weave__small">all on</span> <span className="m-weave__big">one bench</span></span>
        </h2>
      </div>
      <ol className="pr-stack l-wrap" data-8b-items="" data-8b-fixed="6">
        <li className="pr-step" style={{ '--pr-i': "0" } as CSSProperties}>
          <p className="pr-step__tab"><span className="pr-step__num">01</span> <span className="pr-step__name">Measure</span></p>
          <div className="pr-step__body">
            <div className="pr-step__inner">
              <figure className="pr-step__photo">
                <img src="https://images.unsplash.com/photo-1666037747214-ca1e8d0a4616?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8d29vZGVuJTIwaGF0JTIwYmxvY2t8ZW58MXwwfHx8MTc5MTczNTcxOHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=810&q=60" alt="A pale wooden form with a curved cut-out, lit from the side" width="1600" height="1066" loading="lazy" />
              </figure>
              <div className="pr-step__copy">
                <h3 className="m-title">the oval goes on a card</h3>
                <p className="m-text">Length, width and the slope at the back of your head go onto your card in ink. It takes ten minutes, and the card is what every block for you is turned from.</p>
                <span className="m-badge">10 minutes</span>
              </div>
            </div>
          </div>
        </li>
        <li className="pr-step" style={{ '--pr-i': "1" } as CSSProperties}>
          <p className="pr-step__tab"><span className="pr-step__num">02</span> <span className="pr-step__name">Choose</span></p>
          <div className="pr-step__body">
            <div className="pr-step__inner">
              <figure className="pr-step__photo">
                <img src="https://images.unsplash.com/photo-1672262103314-7ac4db3563ef?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8ZmVsdCUyMGhhdHxlbnwxfDF8fHwxNzkxNzM1NzIzfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=600&q=60" alt="Felt hats in brown, grey and cream on a dark metal shelf" width="1600" height="2048" loading="lazy" />
              </figure>
              <div className="pr-step__copy">
                <h3 className="m-title">shape, body and band</h3>
                <p className="m-text">Pick a house shape or bring a photograph. Then the body: rabbit or beaver felt, toquilla or sennit straw, and a band from the drawer of grosgrain ribbons.</p>
                <span className="m-badge">one visit</span>
              </div>
            </div>
          </div>
        </li>
        <li className="pr-step" style={{ '--pr-i': "2" } as CSSProperties}>
          <p className="pr-step__tab"><span className="pr-step__num">03</span> <span className="pr-step__name">Block</span></p>
          <div className="pr-step__body">
            <div className="pr-step__inner">
              <figure className="pr-step__photo">
                <img src="https://images.unsplash.com/photo-1646650604502-66d88ccc454f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8d29vZGVuJTIwaGF0JTIwYmxvY2t8ZW58MXwwfHx8MTc5MTczNTcxOHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=890&q=60" alt="A round wooden crown block with deep grain against an orange wall" width="1600" height="1067" loading="lazy" />
              </figure>
              <div className="pr-step__copy">
                <h3 className="m-title">steam it over beech</h3>
                <p className="m-text">The body is steamed soft and pulled down over a beech block turned to the outline on your card, then tied tight along the band line.</p>
                <span className="m-badge">1 day</span>
              </div>
            </div>
          </div>
        </li>
        <li className="pr-step" style={{ '--pr-i': "3" } as CSSProperties}>
          <p className="pr-step__tab"><span className="pr-step__num">04</span> <span className="pr-step__name">Shape</span></p>
          <div className="pr-step__body">
            <div className="pr-step__inner">
              <figure className="pr-step__photo">
                <img src="https://images.unsplash.com/photo-1749224549447-b256cd753054?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fHdvb2RlbiUyMGhhdCUyMGJsb2NrfGVufDF8MHx8fDE3OTE3MzU3MTh8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=790&q=60" alt="Hands pressing a grey felt hat flat with an old iron on a wooden board" width="1600" height="1200" loading="lazy" />
              </figure>
              <div className="pr-step__copy">
                <h3 className="m-title">iron the brim flat</h3>
                <p className="m-text">The crown dries on its block for two days by the window. Then the brim is ironed through a damp cloth and given its curl by hand, a little at a time.</p>
                <span className="m-badge">2 days</span>
              </div>
            </div>
          </div>
        </li>
        <li className="pr-step" style={{ '--pr-i': "4" } as CSSProperties}>
          <p className="pr-step__tab"><span className="pr-step__num">05</span> <span className="pr-step__name">Sew</span></p>
          <div className="pr-step__body">
            <div className="pr-step__inner">
              <figure className="pr-step__photo">
                <img src="https://images.unsplash.com/photo-1743049755958-00221eab097f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8c2V3aW5nJTIwYnklMjBoYW5kJTIwbmVlZGxlJTIwdGhyZWFkfGVufDF8MHx8fDE3OTE3MzU3Mzh8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=810&q=60" alt="Two hands sewing a dark blue fabric with needle and thread" width="1600" height="1067" loading="lazy" />
              </figure>
              <div className="pr-step__copy">
                <h3 className="m-title">leather on the inside</h3>
                <p className="m-text">A leather sweatband, a silk lining and your initials pressed in gold. The brim edge is cut to its final width and bound with ribbon by hand.</p>
                <span className="m-badge">3 days</span>
              </div>
            </div>
          </div>
        </li>
        <li className="pr-step" style={{ '--pr-i': "5" } as CSSProperties}>
          <p className="pr-step__tab"><span className="pr-step__num">06</span> <span className="pr-step__name">Fit</span></p>
          <div className="pr-step__body">
            <div className="pr-step__inner">
              <figure className="pr-step__photo">
                <img src="https://images.unsplash.com/photo-1780277516345-7397c1b35834?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8dmludGFnZSUyMGhhdHxlbnwxfDB8fHwxNzkxNzM1Nzk3fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=810&q=60" alt="A blue felt fedora with a feather on a stand in a shop window" width="1600" height="1068" loading="lazy" />
              </figure>
              <div className="pr-step__copy">
                <h3 className="m-title">the last ten minutes</h3>
                <p className="m-text">You try it on in front of the long mirror. We set the line of the brim to the way you tilt your head, and send you out into the drizzle.</p>
                <span className="m-badge">one fitting</span>
              </div>
            </div>
          </div>
        </li>
      </ol>
    </section>
  );
}
