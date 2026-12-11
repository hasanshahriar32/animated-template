import type { CSSProperties } from 'react';

/** table: the supper box: a photo, a frosted Fire Kitchen card and a Tonight's Box list with a price */
export default function Table() {
  return (
    <section id="table" data-8b-section="table" aria-labelledby="table-title">
      <div className="table__head">
        <h2 className="m-text-3" id="table-title" data-8b-motion="rise" data-8b-enter="86%" data-8b-split="lines">Supper Comes<br /> Up The Ridge</h2>
        <p className="m-text-6">No restaurant and no dining room. At six a host drives up with a box from the camp kitchen: something to grill, something for the coals, bread from the valley and breakfast for the morning.</p>
      </div>
      <div className="table__stage">
        <div className="m-frame table__frame" data-8b-motion="horizon" data-8b-enter="86%">
          <img src="https://images.unsplash.com/photo-1784034751882-3db1bb6095a4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8b3V0ZG9vciUyMGRpbm5lciUyMHRhYmxlJTIwZHVza3xlbnwxfDB8fHwxNzkxNDEzMzQ4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1360&amp;q=60" alt="Hosts setting out food on a long outdoor table on a deck above the hills" width="1600" height="1200" loading="lazy" />
        </div>
        <article className="m-surface table__kitchen" data-8b-motion="frost" style={{ '--frost-translate-x-from': "-56px" } as CSSProperties} data-8b-enter="86%">
          <h3 className="m-text-4">The Fire Kitchen</h3>
          <p className="m-text">Cooked on each ridge from what the valley farms bring up that week. Tell us what you do not eat when you book.</p>
          <div className="table__count">
            <p>
              <span className="table__figure">6 pm</span>
              <span className="m-text-5">delivered to your deck</span>
            </p>
            <ul className="table__thumbs" data-8b-items=":scope > li">
              <li>
                <img src="https://images.unsplash.com/photo-1750271328328-64ebf9c6e0b0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8b3V0ZG9vciUyMGRpbm5lciUyMHRhYmxlJTIwZHVza3xlbnwxfDB8fHwxNzkxNDEzMzQ4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=100&amp;q=60" alt="Grilled sausages and a lantern on a table at night" width="1600" height="1067" loading="lazy" />
              </li>
              <li>
                <img src="https://images.unsplash.com/photo-1696347826892-8012bbaa55f9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8Y2FtcGZpcmUlMjBuaWdodCUyMGRlc2VydHxlbnwxfDB8fHwxNzkxNDEzMzQ0fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=720&amp;q=60" alt="A fire burning under a rock at dusk" width="1600" height="1021" loading="lazy" />
              </li>
            </ul>
            {" "}
            <a className="m-icon" href="#contact">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
              <span className="sr-only">Add supper to a stay</span>
            </a>
          </div>
        </article>
        <article className="m-surface-2 table__box" data-8b-motion="frost" style={{ '--frost-translate-x-from': "56px" } as CSSProperties} data-8b-enter="86%">
          <h3 className="m-text-4">Tonight's Box</h3>
          <ul className="table__items" data-8b-items=":scope > li">
            <li>
              <span>Lamb and rosemary skewers for the fire</span>
              <span>Grill</span>
            </li>
            <li>
              <span>Squash baked in the coals, chili butter</span>
              <span>Coals</span>
            </li>
            <li>
              <span>Sourdough and greens from the valley</span>
              <span>Table</span>
            </li>
            <li>
              <span>Piñon cookies and a flask of cocoa</span>
              <span>Deck</span>
            </li>
            <li>
              <span>Eggs, bacon and ground coffee</span>
              <span>Morning</span>
            </li>
          </ul>
          <p className="table__price">
            <span className="m-text-5">For two, with the wood</span>
            <strong>$64</strong>
          </p>
        </article>
      </div>
    </section>
  );
}
