import type { CSSProperties } from 'react';

/** cabinet: four extraits dealt one by one out of a stack while the two title words part to the edges (animation: scene:cabinet) */
export default function Cabinet() {
  return (
    <section id="cabinet" data-8b-section="cabinet" aria-labelledby="cabinet-title">
      <div className="cb-track">
        <div className="cb-stage">
          <h2 className="cb-title m-text-2" id="cabinet-title"><span className="cb-word">The</span> <span className="cb-word">Cabinet</span></h2>
          <p className="cb-lead m-text">Our own four extraits, made on the bench at the back of the room. Each one is still served unnamed first.</p>
          <ul className="cb-deck" data-8b-items=":scope > li" data-8b-fixed="4">
            <li className="cb-card" style={{ '--cabinet-li-cb-card-rotate-from': "-4deg" } as CSSProperties}>
              <figure className="cb-photo">
                <img src="https://images.unsplash.com/photo-1709660628819-c8f1cb5d818b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8cGVyZnVtZSUyMHRlc3RpbmclMjBzdHJpcHxlbnwxfDF8fHwxNzkxNDM5OTM1fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=320&q=60" width="1600" height="2169" alt="A square bottle of dark amber extrait under a pipette" loading="lazy" />
              </figure>
              <div className="cb-body">
                <p className="cb-no m-text-4">No. 11</p>
                <h3 className="m-text-6">Wet Cedar</h3>
                <dl className="cb-notes m-text-4">
                  <div>
                    <dt>Top</dt>
                    <dd>Bergamot, black pepper</dd>
                  </div>
                  <div>
                    <dt>Heart</dt>
                    <dd>Atlas cedar, vetiver</dd>
                  </div>
                  <div>
                    <dt>Base</dt>
                    <dd>Oakmoss, ambergris accord</dd>
                  </div>
                </dl>
                <p className="cb-price m-text-4">50 ml extrait · £148</p>
              </div>
            </li>
            <li className="cb-card" style={{ '--cabinet-li-cb-card-rotate-from': "3deg" } as CSSProperties}>
              <figure className="cb-photo">
                <img src="https://images.unsplash.com/photo-1709662369900-130507781728?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8cGVyZnVtZSUyMHRlc3RpbmclMjBzdHJpcHxlbnwxfDF8fHwxNzkxNDM5OTM1fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=310&q=60" width="1600" height="2155" alt="A tall clear bottle being filled in a cool grey workshop" loading="lazy" />
              </figure>
              <div className="cb-body">
                <p className="cb-no m-text-4">No. 23</p>
                <h3 className="m-text-6">Low Smoke</h3>
                <dl className="cb-notes m-text-4">
                  <div>
                    <dt>Top</dt>
                    <dd>Black tea, saffron</dd>
                  </div>
                  <div>
                    <dt>Heart</dt>
                    <dd>Birch tar, labdanum</dd>
                  </div>
                  <div>
                    <dt>Base</dt>
                    <dd>Benzoin, soft leather</dd>
                  </div>
                </dl>
                <p className="cb-price m-text-4">50 ml extrait · £156</p>
              </div>
            </li>
            <li className="cb-card" style={{ '--cabinet-li-cb-card-rotate-from': "-2deg" } as CSSProperties}>
              <figure className="cb-photo">
                <img src="https://images.unsplash.com/photo-1709662217788-6a8a1b31562a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8cGVyZnVtZSUyMHRlc3RpbmclMjBzdHJpcHxlbnwxfDF8fHwxNzkxNDM5OTM1fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=310&q=60" width="1600" height="2400" alt="A clear square bottle under a glass pipette, in black and white" loading="lazy" />
              </figure>
              <div className="cb-body">
                <p className="cb-no m-text-4">No. 37</p>
                <h3 className="m-text-6">Salt Iris</h3>
                <dl className="cb-notes m-text-4">
                  <div>
                    <dt>Top</dt>
                    <dd>Sea salt accord, pear</dd>
                  </div>
                  <div>
                    <dt>Heart</dt>
                    <dd>Orris butter, violet leaf</dd>
                  </div>
                  <div>
                    <dt>Base</dt>
                    <dd>Ambrette, clean musk</dd>
                  </div>
                </dl>
                <p className="cb-price m-text-4">50 ml extrait · £172</p>
              </div>
            </li>
            <li className="cb-card" style={{ '--cabinet-li-cb-card-rotate-from': "5deg" } as CSSProperties}>
              <figure className="cb-photo">
                <img src="https://images.unsplash.com/photo-1709662074619-a3f1e0da6b4c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8cGVyZnVtZSUyMHRlc3RpbmclMjBzdHJpcHxlbnwxfDF8fHwxNzkxNDM5OTM1fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=320&q=60" width="1600" height="2132" alt="A gloved hand holding a square bottle as it is filled" loading="lazy" />
              </figure>
              <div className="cb-body">
                <p className="cb-no m-text-4">No. 40</p>
                <h3 className="m-text-6">Night Jasmine</h3>
                <dl className="cb-notes m-text-4">
                  <div>
                    <dt>Top</dt>
                    <dd>Green mandarin</dd>
                  </div>
                  <div>
                    <dt>Heart</dt>
                    <dd>Jasmine sambac, tobacco leaf</dd>
                  </div>
                  <div>
                    <dt>Base</dt>
                    <dd>Benzoin, sandalwood</dd>
                  </div>
                </dl>
                <p className="cb-price m-text-4">50 ml extrait · £164</p>
              </div>
            </li>
          </ul>
          {" "}
          <a className="cb-more m-link m-text-4" href="#blind-set">Smell all four at home first: the Blind Set</a>
        </div>
      </div>
    </section>
  );
}
