import type { CSSProperties } from 'react';

/** cutters: three portrait stickers with name, role and one line each */
export default function Cutters() {
  return (
    <section id="cutters" className="cu" data-8b-section="cutters">
      <div className="m-rule cu-rule" aria-hidden="true" data-8b-motion="rule" data-8b-enter="92%">
        <span className="m-rule__line" />
        <span className="m-spark" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <path d="M12 0C12.7 7.3 16.7 11.3 24 12 16.7 12.7 12.7 16.7 12 24 11.3 16.7 7.3 12.7 0 12 7.3 11.3 11.3 7.3 12 0Z" />
          </svg>
        </span>
      </div>
      <div className="u-head cu-head">
        <h2 className="m-text-5" data-8b-motion="rise" data-8b-enter="90%" data-8b-split="lines">Three pairs of hands in every coat</h2>
        <div>
          <p className="m-text">You meet your cutter at every fitting. The coatmaker and the finisher never see you, but they sign the inside pocket.</p>
        </div>
      </div>
      <ul className="cu-list" data-8b-items=":scope > .cu-person">
        <li className="cu-person">
          <figure className="m-sticker cu-card" data-8b-motion="pin" style={{ '--pin-rotate-to': "-8deg" } as CSSProperties} data-8b-enter="81.5%">
            <span className="m-sticker__img">
              <img src="https://images.unsplash.com/photo-1764298493231-59ae059cdc7e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fHRhaWxvciUyMGF0JTIwd29ya3xlbnwxfDF8fHwxNzkxNDA1MTA5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=430&amp;q=60" alt="Isla Rennie leaning over the cutting table with shears" width="4160" height="6240" loading="lazy" />
            </span>
            <figcaption className="m-sticker__cap">Isla Rennie, head cutter</figcaption>
          </figure>
          <p className="m-text-7 cu-note">Drafts every pattern by hand and runs all three fittings; twenty-two years at the board.</p>
        </li>
        <li className="cu-person">
          <figure className="m-sticker cu-card" data-8b-motion="pin" style={{ '--pin-rotate-to': "6deg" } as CSSProperties} data-8b-enter="81.5%">
            <span className="m-sticker__img">
              <img src="https://images.unsplash.com/photo-1772333388975-6c5b969d7a2b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8dGFpbG9yJTIwYXQlMjB3b3JrfGVufDF8MXx8fDE3OTE0MDUxMDl8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=430&amp;q=60" alt="Morag Duthie at her sewing machine by the workroom window" width="2557" height="3836" loading="lazy" />
            </span>
            <figcaption className="m-sticker__cap">Morag Duthie, coatmaker</figcaption>
          </figure>
          <p className="m-text-7 cu-note">Builds the canvas and shapes the chest of each coat, mostly by hand.</p>
        </li>
        <li className="cu-person">
          <figure className="m-sticker cu-card" data-8b-motion="pin" style={{ '--pin-rotate-to': "-3deg" } as CSSProperties} data-8b-enter="81.5%">
            <span className="m-sticker__img">
              <img src="https://images.unsplash.com/photo-1788033955883-e7e938162658?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8c2VhbXN0cmVzcyUyMHBvcnRyYWl0JTIwd29ya3Nob3B8ZW58MXwxfHx8MTc5MTQwNTEzNHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=430&amp;q=60" alt="Anh Tran hand-sewing at her bench" width="2268" height="4032" loading="lazy" />
            </span>
            <figcaption className="m-sticker__cap">Anh Tran, finisher</figcaption>
          </figure>
          <p className="m-text-7 cu-note">Sews the buttonholes, the pick stitching and the linings, one coat at a time.</p>
        </li>
      </ul>
    </section>
  );
}
