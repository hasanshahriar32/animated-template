import type { CSSProperties } from 'react';

/** opening: two screens: a black first screen with an intro line, two actions, the giant brand title and a sliding strip of five photo pairs; then an orange screen with a statement and three cards (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening">
      <div className="op__first">
        <div className="op__bg" aria-hidden="true">
          <img fetchPriority="high" className="op__silk" src="https://images.unsplash.com/photo-1654184886744-c7f6590dc756?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8bWVsdGVkJTIwY2hvY29sYXRlfGVufDF8MXx8fDE3OTE0NjI2MzV8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1200&amp;q=60" width="3508" height="4961" alt="" />
        </div>
        <div className="op__inner">
          <div className="op__head">
            <p className="op__lede m-text-4">Single-origin chocolate, roasted, ground and tempered by hand in an old sail loft in Leith.</p>
            <div className="op__actions">
              <a className="m-btn" href="#seasons">
                <span className="m-btn__label">Order a box</span>
                <span className="m-btn__tile" aria-hidden="true">
                  <svg viewBox="0 0 16 16" width="14" height="14">
                    <path d="M4 12 12 4M6 4h6v6" />
                  </svg>
                </span>
              </a>
              {" "}
              <a className="m-link" href="#classes">Book a tasting</a>
            </div>
          </div>
          {" "}
          <span className="op__rule" aria-hidden="true">
            <span className="op__spark" />
          </span>
          {" "}
          <h1 className="op__title m-text" style={{ '--len': "11" } as CSSProperties}>
            <span className="op__title-in">Merle Cacao</span>
          </h1>
        </div>
        <div className="op__strip">
          <div className="op__strip-in">
            <div className="op__track" data-8b-items="">
              <figure className="op__pair">
                <img className="op__half" src="https://images.unsplash.com/photo-1745879985223-cdcab3afd5bf?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTV8fGNhY2FvJTIwcG9kfGVufDF8MXx8fDE3OTE0NjI2MTV8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=230&amp;q=60" width="3855" height="5783" alt="A chocolatier holding a ripe red cacao pod" />
                <img className="op__half" src="https://images.unsplash.com/photo-1746932713783-36207b8d1192?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTR8fGNhY2FvJTIwcG9kfGVufDF8MXx8fDE3OTE0NjI2MTV8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=230&amp;q=60" width="4000" height="6000" alt="Hands splitting open a yellow cacao pod" />
              </figure>
              <figure className="op__pair">
                <img className="op__half" src="https://images.unsplash.com/photo-1617628229483-d1808dc3c130?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fGNob2NvbGF0ZSUyMGJhciUyMGJyb2tlbnxlbnwxfDF8fHwxNzkxNDYyNjkxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=230&amp;q=60" width="3376" height="6000" alt="Broken dark chocolate stacked on red velvet" />
                <img className="op__half" src="https://images.unsplash.com/photo-1589552950457-90dd56ef4413?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fGNob2NvbGF0ZSUyMGJhciUyMGJyb2tlbnxlbnwxfDF8fHwxNzkxNDYyNjkxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=230&amp;q=60" width="3156" height="4419" alt="Pieces of a snapped dark chocolate bar" />
              </figure>
              <figure className="op__pair">
                <img className="op__half" src="https://images.unsplash.com/photo-1666160526419-123132f19682?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8Y29jb2ElMjBiZWFuc3xlbnwxfDF8fHwxNzkxNDYyNjI4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=230&amp;q=60" width="2000" height="3000" alt="Pink cacao pods ripening on the tree" />
                <img className="op__half" src="https://images.unsplash.com/photo-1637491017128-1f9b5968fcc8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTZ8fGNvY29hJTIwYmVhbnN8ZW58MXwxfHx8MTc5MTQ2MjYyOHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=230&amp;q=60" width="4000" height="6000" alt="A grower holding a yellow cacao pod" />
              </figure>
              <figure className="op__pair">
                <img className="op__half" src="https://images.unsplash.com/photo-1648754414700-b58a4719a686?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTV8fGNob2NvbGF0ZSUyMHRydWZmbGVzfGVufDF8MXx8fDE3OTE0NjI3MzN8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=230&amp;q=60" width="4016" height="6016" alt="Truffles stacked beside old books" />
                <img className="op__half" src="https://images.unsplash.com/photo-1689511327380-065440a857b1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGNob2NvbGF0ZSUyMHRydWZmbGVzfGVufDF8MXx8fDE3OTE0NjI3MzN8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=230&amp;q=60" width="3002" height="5332" alt="A tray of truffles rolled in chocolate" />
              </figure>
              <figure className="op__pair">
                <img className="op__half" src="https://images.unsplash.com/photo-1628781302008-e88d70f724a3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGhvdCUyMGNob2NvbGF0ZSUyMGRhcmslMjBtb29keXxlbnwxfDF8fHwxNzkxNDYyNzU2fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=230&amp;q=60" width="3648" height="5472" alt="Dark cherries shining in low light" />
                <img className="op__half" src="https://images.unsplash.com/photo-1678879425633-c74836db52ab?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fGNob2NvbGF0ZSUyMHRydWZmbGVzfGVufDF8MXx8fDE3OTE0NjI3MzN8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=240&amp;q=60" width="4000" height="5502" alt="Chocolate-coated nuts in white porcelain" />
              </figure>
            </div>
          </div>
        </div>
      </div>
      <div className="op__second">
        <div className="op__story">
          <h2 className="op__statement m-text-3" data-8b-split="words">We buy cacao from six farms we have stood in, roast it in eleven-kilo batches and grind it for three days. Nothing else goes in but cane sugar, and sometimes milk.</h2>
          {" "}
          <a className="m-btn-2" href="#rooms">
            <span className="m-btn__label">How a bar is made</span>
            <span className="m-btn__tile" aria-hidden="true">
              <svg viewBox="0 0 16 16" width="14" height="14">
                <path d="M4 12 12 4M6 4h6v6" />
              </svg>
            </span>
          </a>
        </div>
        <ul className="op__cards" data-8b-items="">
          <li className="op__card m-surface">
            <h3 className="m-text-2">Cacao</h3>
            <p className="m-text-5">From six named farms, paid for before the harvest at three times the market price.</p>
          </li>
          <li className="op__card m-surface">
            <h3 className="m-text-2">Sugar</h3>
            <p className="m-text-5">Unrefined cane from one estate in Malawi, and never more than a third of the bar.</p>
          </li>
          <li className="op__card m-surface">
            <h3 className="m-text-2">Time</h3>
            <p className="m-text-5">Seventy-two hours under granite wheels, then six weeks of rest before a bar is wrapped.</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
