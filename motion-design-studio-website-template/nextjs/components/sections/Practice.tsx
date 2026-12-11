import type { CSSProperties } from 'react';

/** practice: four tall cards in a staggered row: a dark card, two photo cards and a light card (animation: scene:practice-deal) */
export default function Practice() {
  return (
    <section id="practice" data-8b-section="practice" aria-label="What we do">
      <div className="wrap pr-row" data-8b-items=":scope > .pr-card" data-8b-fixed="4">
        <article className="pr-card m-surface" style={{ '--practice-article-pr-card-translate-from': "-60vw", '--practice-article-pr-card-rotate-from': "-8deg" } as CSSProperties}>
          <span className="m-badge">Systems</span>
          {" "}
          <div className="pr-foot">
            <span className="m-dot" aria-hidden="true" />
            {" "}
            <h3 className="m-text-5">Motion systems that shape identities</h3>
            <p className="m-text-7">Easing, rhythm and transitions written down as rules your own team can reuse.</p>
          </div>
        </article>
        <article className="pr-card m-surface-3" style={{ '--practice-article-pr-card-translate-from': "60vw", '--practice-article-pr-card-rotate-from': "8deg" } as CSSProperties}>
          <img className="m-surface-3__img" src="https://images.unsplash.com/photo-1502214380024-fec72aa40e76?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8YWJzdHJhY3QlMjBvcmFuZ2UlMjBsaWdodCUyMHN0cmVhayUyMGJsdXJ8ZW58MXwwfHx8MTc5MTIzMjEwOXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=600&amp;q=60" alt="Orange light trails streaking across a dark night" width="3072" height="2304" />
          {" "}
          <div className="m-surface-3__body">
            <span className="m-badge-2">Launch</span>
            {" "}
            <div className="pr-foot">
              <span className="m-dot" aria-hidden="true" />
              {" "}
              <h3 className="m-text-5">Launch films that make the first second count</h3>
              <p className="m-text-7">Short films cut for the feed first and the big screen second.</p>
            </div>
          </div>
        </article>
        <article className="pr-card m-surface-3" style={{ '--practice-article-pr-card-translate-from': "-60vw", '--practice-article-pr-card-rotate-from': "-8deg" } as CSSProperties}>
          <img loading="lazy" className="m-surface-3__img" src="https://images.unsplash.com/photo-1759051980916-7ef4987c18ce?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8Y2FyJTIwbW90aW9uJTIwYmx1ciUyMGdyZXl8ZW58MXwwfHx8MTc5MTIzMjE0NHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=600&amp;q=60" alt="A silver car driving fast past a blurred city street" width="6000" height="4000" />
          {" "}
          <div className="m-surface-3__body">
            <span className="m-badge-2">Social</span>
            {" "}
            <div className="pr-foot">
              <span className="m-dot" aria-hidden="true" />
              {" "}
              <h3 className="m-text-5">Social content at the speed of the feed</h3>
              <p className="m-text-7">Weekly loops, cutdowns and stories that still look like you on day ninety.</p>
            </div>
          </div>
        </article>
        <article className="pr-card m-surface-2" style={{ '--practice-article-pr-card-translate-from': "60vw", '--practice-article-pr-card-rotate-from': "8deg" } as CSSProperties}>
          <span className="m-badge">Team</span>
          {" "}
          <div className="pr-foot">
            <span className="m-dot" aria-hidden="true" />
            {" "}
            <h3 className="m-text-5">One room from storyboard to final cut</h3>
            <p className="m-text-2">The people who sketch your film also animate and edit it. Nothing gets lost in a hand-off.</p>
          </div>
        </article>
      </div>
    </section>
  );
}
