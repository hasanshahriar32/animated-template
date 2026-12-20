import type { CSSProperties } from 'react';

/** code: eight house rules as stickers that start piled in the middle of the board and are dealt out to a grid (animation: scene:code) */
export default function Code() {
  return (
    <section id="code" className="g-light" data-8b-section="code">
      <div className="cd-head l-wrap">
        <h2 className="m-text-2 cd-title">The Moonbite code</h2>
        <p className="m-text cd-lede">Eight house rules, painted on the gate and mostly followed.</p>
      </div>
      <div className="cd-board l-wrap">
        <div className="l-dots cd-dots" aria-hidden="true" />
        <ul className="cd-patches" data-8b-items="" data-8b-box="code-board">
          <li className="m-sticker-3" data-8b-box="code-patch" style={{ '--code-jx': "-30px", '--code-jy': "10px", '--code-turn': "-26deg" } as CSSProperties}>
            <span className="m-sticker-3__title">Bring a box</span>
            <span className="m-sticker-3__note">10p off at every stall when you bring your own container.</span>
          </li>
          <li className="m-sticker-3" data-8b-box="code-patch" style={{ '--code-jx': "24px", '--code-jy': "-18px", '--code-turn': "19deg" } as CSSProperties}>
            <span className="m-sticker-3__title">Card only</span>
            <span className="m-sticker-3__note">Every stall takes cards and phones; there is no cash on the lot.</span>
          </li>
          <li className="m-sticker-3" data-8b-box="code-patch" style={{ '--code-jx': "-8px", '--code-jy': "26px", '--code-turn': "-8deg" } as CSSProperties}>
            <span className="m-sticker-3__title">Share the bench</span>
            <span className="m-sticker-3__note">If there is a gap, it is yours. Shuffle up.</span>
          </li>
          <li className="m-sticker-3" data-8b-box="code-patch" style={{ '--code-jx': "36px", '--code-jy': "4px", '--code-turn': "31deg" } as CSSProperties}>
            <span className="m-sticker-3__title">Dogs on leads</span>
            <span className="m-sticker-3__note">Water bowls at the arches, no paws on the tables.</span>
          </li>
          <li className="m-sticker-3" data-8b-box="code-patch" style={{ '--code-jx': "-22px", '--code-jy': "-24px", '--code-turn': "-17deg" } as CSSProperties}>
            <span className="m-sticker-3__title">One queue at a time</span>
            <span className="m-sticker-3__note">Order, collect, then join the next one.</span>
          </li>
          <li className="m-sticker-3" data-8b-box="code-patch" style={{ '--code-jx': "14px", '--code-jy': "30px", '--code-turn': "12deg" } as CSSProperties}>
            <span className="m-sticker-3__title">Water is free</span>
            <span className="m-sticker-3__note">Refill taps by every exit, all night.</span>
          </li>
          <li className="m-sticker-3" data-8b-box="code-patch" style={{ '--code-jx': "-38px", '--code-jy': "-6px", '--code-turn': "-34deg" } as CSSProperties}>
            <span className="m-sticker-3__title">Last orders 11:30</span>
            <span className="m-sticker-3__note">Sundays at 9:30. The grills cool down before we do.</span>
          </li>
          <li className="m-sticker-3" data-8b-box="code-patch" style={{ '--code-jx': "28px", '--code-jy': "18px", '--code-turn': "6deg" } as CSSProperties}>
            <span className="m-sticker-3__title">Take the bus</span>
            <span className="m-sticker-3__note">The lot is full of stalls, so there is nowhere to park.</span>
          </li>
        </ul>
      </div>
    </section>
  );
}
