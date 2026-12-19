import type { CSSProperties } from 'react';

/** promise: six promise tiles in a bento grid: warranty, photo, builder's number chat, test report, yearly service, return window (animation: scene:promise-assemble) */
export default function Promise() {
  return (
    <section id="promise" data-8b-section="promise">
      <div className="l-wrap">
        <div className="pm-head" data-8b-motion="lift">
          <div className="m-head">
            <p className="m-head__label">The promise</p>
            <p className="m-head__meta">For as long as you own it</p>
          </div>
          <div className="l-intro">
            <h2 className="m-text-3">It stays our rig after it ships</h2>
            <p className="m-text pm-lead">A custom PC shouldn't turn into a mystery box. These come with every Caldera, whatever the tier.</p>
          </div>
        </div>
        <div className="pm-grid" data-8b-items="">
          <article className="pm-tile pm-tile--warranty" style={{ '--promise-article-pm-tile-translate-from': "-90px", '--promise-article-pm-tile-translate-from-2': "180px", '--promise-article-pm-tile-rotate-from': "-6deg", '--promise-article-pm-tile-translate-from-m': "-31.5px", '--promise-article-pm-tile-translate-from-2-m': "90px", '--promise-article-pm-tile-rotate-from-m': "-3deg" } as CSSProperties}>
            <h3 className="m-text-5">Three years on parts and labour</h3>
            <p className="m-text-7">If anything fails, we collect it, fix it and send it back. You never deal with a manufacturer's helpline.</p>
          </article>
          <div className="pm-tile pm-tile--photo" data-8b-motion="drift" style={{ '--promise-article-pm-tile-translate-from': "137px", '--promise-article-pm-tile-translate-from-2': "247px", '--promise-article-pm-tile-rotate-from': "11deg", '--promise-article-pm-tile-translate-from-m': "47.95px", '--promise-article-pm-tile-translate-from-2-m': "123.5px", '--promise-article-pm-tile-rotate-from-m': "5.5deg" } as CSSProperties}>
            <img src="https://images.unsplash.com/photo-1738598763539-227fded84bf1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8aGFuZHMlMjBhc3NlbWJsaW5nJTIwY29tcHV0ZXJ8ZW58MXwwfHx8MTc5MTQ2MjQ5OXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=640&amp;q=60" alt="A builder working on a PC at the workshop bench" width="900" height="900" loading="lazy" />
          </div>
          <article className="pm-tile pm-tile--line" style={{ '--promise-article-pm-tile-translate-from': "-184px", '--promise-article-pm-tile-translate-from-2': "314px", '--promise-article-pm-tile-rotate-from': "-8deg", '--promise-article-pm-tile-translate-from-m': "-64.4px", '--promise-article-pm-tile-translate-from-2-m': "157px", '--promise-article-pm-tile-rotate-from-m': "-4deg" } as CSSProperties}>
            <h3 className="m-text-6">The builder's own number</h3>
            <ul className="pm-line m-text-7" data-8b-items="">
              <li>New driver broke my frame rate?</li>
              <li>Rolling it back now. Two minutes.</li>
            </ul>
          </article>
          <article className="pm-tile pm-tile--report" style={{ '--promise-article-pm-tile-translate-from': "121px", '--promise-article-pm-tile-translate-from-2': "221px", '--promise-article-pm-tile-rotate-from': "13deg", '--promise-article-pm-tile-translate-from-m': "42.35px", '--promise-article-pm-tile-translate-from-2-m': "110.5px", '--promise-article-pm-tile-rotate-from-m': "6.5deg" } as CSSProperties}>
            <h3 className="m-text-6">A report in the box</h3>
            <ul className="pm-report m-text-7" data-8b-items="">
              <li>
                <span>CPU under load</span>
                <span>71 °C</span>
              </li>
              <li>
                <span>GPU hotspot</span>
                <span>78 °C</span>
              </li>
              <li>
                <span>Noise at idle</span>
                <span>24 dB</span>
              </li>
            </ul>
          </article>
          <article className="pm-tile pm-tile--service" style={{ '--promise-article-pm-tile-translate-from': "-168px", '--promise-article-pm-tile-translate-from-2': "288px", '--promise-article-pm-tile-rotate-from': "-10deg", '--promise-article-pm-tile-translate-from-m': "-58.8px", '--promise-article-pm-tile-translate-from-2-m': "144px", '--promise-article-pm-tile-rotate-from-m': "-5deg" } as CSSProperties}>
            <h3 className="m-text-6">A yearly service</h3>
            <p className="m-text-7">Dust-out, fresh thermal paste and a driver tidy, free every year. Around Austin we pick it up.</p>
          </article>
          <article className="pm-tile pm-tile--return" style={{ '--promise-article-pm-tile-translate-from': "105px", '--promise-article-pm-tile-translate-from-2': "195px", '--promise-article-pm-tile-rotate-from': "7deg", '--promise-article-pm-tile-translate-from-m': "36.75px", '--promise-article-pm-tile-translate-from-2-m': "97.5px", '--promise-article-pm-tile-rotate-from-m': "3.5deg" } as CSSProperties}>
            <h3 className="m-text-6">Thirty days to change your mind</h3>
            <p className="m-text-7">Not what you hoped? Send it back for a refund, less return shipping.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
