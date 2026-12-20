import type { CSSProperties } from 'react';

/** opening: two screens: a wall of word slabs, polaroid and stickers under the headline and two buttons, then a vermilion screen with a wave, a framed photo and a manifesto (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening">
      <div className="op-a g-dark l-chevrons">
        <p className="op-logo">
          <svg aria-hidden="true" viewBox="0 0 40 40">
            <path fill="currentColor" d="M20 2a18 18 0 1 0 17.3 23A10 10 0 0 1 25.4 13 10 10 0 0 1 28 4 18 18 0 0 0 20 2Z" />
          </svg>
          <span>Moonbite</span>
        </p>
        <h1 className="m-text-3 op-title">A street-food night market that lights forty grills under the viaduct every weekend</h1>
        <div className="op-actions">
          <a className="m-btn" href="#visit">
            <span className="m-btn__label">Plan your visit</span>
          </a>
          {" "}
          <a className="m-link" href="#lineup">See this weekend's stalls</a>
        </div>
        <div className="op-stage">
          <ul className="op-wall" aria-label="Cooking tonight" data-8b-items="">
            <li className="op-row">
              <ul className="op-track" style={{ '--len': "39" } as CSSProperties} data-8b-items="">
                <li className="m-slab">Charcoal skewers</li>
                <li className="m-slab">Pulled noodles</li>
                <li className="m-slab">Al pastor</li>
              </ul>
            </li>
            <li className="op-row">
              <ul className="op-track" style={{ '--len': "37" } as CSSProperties} data-8b-items="">
                <li className="m-slab">Steamed bao</li>
                <li className="m-slab">Dumplings</li>
                <li className="m-slab">Churros</li>
                <li className="m-slab">Mochi</li>
                <li className="m-slab">Satay</li>
              </ul>
            </li>
            <li className="op-row">
              <ul className="op-track" style={{ '--len': "36" } as CSSProperties} data-8b-items="">
                <li className="m-slab">Fri–Sat 5pm–12am</li>
                <li className="m-slab">Sun 4–10pm</li>
                <li className="m-slab">Free entry</li>
              </ul>
            </li>
          </ul>
          <figure className="op-polaroid">
            <div className="op-polaroid-in">
              <img fetchPriority="high" src="https://images.unsplash.com/photo-1718942900361-d01a1ee8d077?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8ZnJpZW5kcyUyMGVhdGluZyUyMHN0cmVldCUyMGZvb2QlMjBuaWdodHxlbnwxfDB8fHwxNzkxNDY2NzkxfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=260&q=60" width="1600" height="1067" alt="A crowded night market street with people eating at small tables under the stall lights" />
            </div>
          </figure>
          <div className="op-oval">
            <p className="m-sticker">Open till late</p>
          </div>
          <div className="op-burst">
            <p className="m-sticker-2">Since 2019</p>
          </div>
        </div>
      </div>
      <div className="op-b g-accent">
        <svg className="op-wave" aria-hidden="true" viewBox="0 0 1440 100" preserveAspectRatio="none">
          <path d="M0 100 V62 C60 62 60 40 120 40 S180 62 240 62 S300 40 360 40 S420 62 480 62 S540 40 600 40 S660 62 720 62 S780 40 840 40 S900 62 960 62 S1020 40 1080 40 S1140 62 1200 62 S1260 40 1320 40 S1380 62 1440 62 V100 Z" />
        </svg>
        {" "}
        <div className="op-b-media">
          <h2 className="m-text-3 op-b-head">A town that only exists after dark</h2>
          <figure className="op-frame">
            <img src="https://images.unsplash.com/photo-1768511813756-fbcd895a4225?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8ZnJpZW5kcyUyMGVhdGluZyUyMHN0cmVldCUyMGZvb2QlMjBuaWdodHxlbnwxfDB8fHwxNzkxNDY2NzkxfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=790&q=60" width="1600" height="1067" loading="lazy" alt="People eating at a busy night market stall under red lanterns" />
            {" "}
            <p className="m-sticker">Eat loud</p>
          </figure>
        </div>
        <div className="op-b-text">
          <p className="m-text-5 op-manifesto" data-8b-split="words">Every Friday the barriers lift on Lot 9. By five the grills, woks and fryers are lit; by seven the long tables are full of strangers trading bites; by midnight we sweep up and the car park goes back to being a car park. Nothing about it is permanent except the queue for the dumplings.</p>
          {" "}
          <a className="m-btn-2" href="#lineup">
            <span className="m-btn__label">Meet the stalls</span>
          </a>
        </div>
      </div>
    </section>
  );
}
