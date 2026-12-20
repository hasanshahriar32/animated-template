import type { CSSProperties } from 'react';

/** opening: first screen: the club name held large over an aerial photo, three captions, a short description and a twilight card; then the club statement and two links (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening">
      <div className="op-hold" data-8b-box="op-hold">
        <h1 className="m-name op-name" id="opening-name" style={{ '--len': "7" } as CSSProperties} data-8b-box="op-name@section">Sandlow</h1>
        <div className="op-field" data-8b-box="op-field">
          <div className="op-photo">
            <div className="op-cam">
              <div className="op-drift">
                <img src="https://images.unsplash.com/photo-1605144156546-91acf5e4cffd?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Z29sZiUyMGNvdXJzZSUyMGFlcmlhbHxlbnwxfDB8fHwxNzkxNTcxMDc5fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60" width="1600" height="1066" alt="The links at Sandlow from the air at evening: fairways and greens winding between grassy dunes, sand paths and bunkers" fetchPriority="high" />
              </div>
            </div>
            <div className="op-shade" aria-hidden="true" />
            <div className="op-veil" aria-hidden="true" />
          </div>
          <div className="op-ghost-wrap" aria-hidden="true" style={{ '--len': "7" } as CSSProperties}>
            <span className="m-name op-ghost" data-copy-of="opening-name">Sandlow</span>
          </div>
          <ul className="op-caps m-text-2" data-8b-items="" data-8b-fixed="3">
            <li>Links golf since 1897</li>
            <li>Eighteen holes on the dunes</li>
            <li>Open to visitors every day</li>
          </ul>
          <div className="op-foot">
            <p className="op-desc m-text-2">Sandlow Golf Club plays across the dunes of Sandlow Bay — fescue fairways, sea wind and greens cut from the land as the sea left it. Members' club, visitors welcome.</p>
            <article className="op-card m-surface">
              <img src="https://images.unsplash.com/photo-1654227651884-99af2fdab3cb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Z29sZiUyMGZsYWd8ZW58MXwxfHx8MTc5MTU3MTE2OHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=570&q=60" width="1600" height="2400" alt="A green guarded by bunkers in late light, the dunes behind it" />
              {" "}
              <div>
                <h2 className="op-card__title m-text-5">Twilight round</h2>
                <p className="op-card__text m-text-2">Eighteen holes from 4 pm, May to August, and a pint in the clubhouse after.</p>
              </div>
              <div className="op-card__foot">
                <p className="op-price m-text-2"><b>£65</b> <s>£95</s></p>
                {" "}
                <a className="m-link" href="#visitors">Book twilight</a>
              </div>
            </article>
          </div>
        </div>
        <div className="op-land" aria-hidden="true" />
      </div>
      <div className="op-about">
        <h2 className="op-label m-text-2">The club</h2>
        <p className="op-statement m-text-3" data-8b-split="lines" data-8b-box="op-statement">At Sandlow we believe golf is best played on land the sea has shaped. Every hole follows the dunes as they lie, every green is native fescue, and the wind decides the rest.</p>
        <p className="op-body m-text-2">Fishermen and a schoolmaster laid out the first nine holes in 1897. The club has kept its first tee open to visitors ever since: play it once in a calm and once in a gale, and you will have played two courses.</p>
        <p className="op-more"><a className="m-link" href="#course">Walk the eighteen holes</a> <a className="m-link" href="#membership">Become a member</a></p>
      </div>
    </section>
  );
}
