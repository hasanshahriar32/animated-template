/** bench: six finished watches in three staggered columns, each with a photo, an age and a came-in and went-home log (animation: scene:bench) */
export default function Bench() {
  return (
    <section id="bench" className="l-cut" data-8b-section="bench">
      <div className="l-wrap l-grid">
        <div className="bench__head">
          <h2 className="bench__title m-text-3" data-8b-motion="rise" data-8b-items=""><span>On the bench</span> <span className="m-tone">this season.</span></h2>
          <p className="bench__note m-text">Six watches that came in stopped, fogged or forgotten, and what went home with them. Photographed the day they left.</p>
        </div>
        <div className="bench__cols">
          <ul className="bench__col" data-8b-items="" data-8b-fixed="2">
            <li className="bench__item m-surface">
              <figure className="bench__photo bench__photo--tall">
                <img src="https://images.unsplash.com/photo-1603303895535-83b77d40796e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8b2xkJTIwd2F0Y2glMjBkaWFsfGVufDF8MXx8fDE3OTE0NzExMjN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=550&q=60" alt="Black-dial field chronometer with luminous numerals on a black cloth" width="1200" height="1600" loading="lazy" />
              </figure>
              <div className="bench__meta">
                <h3 className="m-text-5">Field chronometer</h3>
                <span className="m-text-6 m-tone">c. 1944</span>
              </div>
              <dl className="bench__log m-text-6">
                <div>
                  <dt>Came in</dt>
                  <dd>Seized balance, cracked crystal</dd>
                </div>
                <div>
                  <dt>Went home</dt>
                  <dd>New balance staff, period crystal, +3 s a day</dd>
                </div>
              </dl>
            </li>
            <li className="bench__item m-surface">
              <figure className="bench__photo">
                <img src="https://images.unsplash.com/photo-1726258895076-b217276b2539?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8d2F0Y2glMjBtb3ZlbWVudCUyMG1hY3JvfGVufDF8Mnx8fDE3OTE0NzEwODV8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=680&q=60" alt="Silver-dial chronograph seen close up from the side" width="1600" height="1621" loading="lazy" />
              </figure>
              <div className="bench__meta">
                <h3 className="m-text-5">Silver chronograph</h3>
                <span className="m-text-6 m-tone">1998</span>
              </div>
              <dl className="bench__log m-text-6">
                <div>
                  <dt>Came in</dt>
                  <dd>Running 40 seconds fast a day</dd>
                </div>
                <div>
                  <dt>Went home</dt>
                  <dd>Demagnetised and regulated, +2 s a day</dd>
                </div>
              </dl>
            </li>
          </ul>
          <ul className="bench__col" data-8b-items="" data-8b-fixed="2">
            <li className="bench__item m-surface">
              <figure className="bench__photo">
                <img src="https://images.unsplash.com/photo-1756412066727-65ea6e81e0e0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fG9sZCUyMHdhdGNoJTIwZGlhbHxlbnwxfDF8fHwxNzkxNDcxMTIzfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=550&q=60" alt="Rectangular chronograph with a cream dial and red seconds hand" width="1200" height="1800" loading="lazy" />
              </figure>
              <div className="bench__meta">
                <h3 className="m-text-5">Tonneau chronograph</h3>
                <span className="m-text-6 m-tone">1972</span>
              </div>
              <dl className="bench__log m-text-6">
                <div>
                  <dt>Came in</dt>
                  <dd>Pushers stuck, a water mark on the dial</dd>
                </div>
                <div>
                  <dt>Went home</dt>
                  <dd>Full service, new gaskets, dial left as found</dd>
                </div>
              </dl>
            </li>
            <li className="bench__item m-surface">
              <figure className="bench__photo bench__photo--tall">
                <img src="https://images.unsplash.com/photo-1732926975514-8e26bc0bc46e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fHBvY2tldCUyMHdhdGNofGVufDF8MXx8fDE3OTE0NzEwOTl8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=590&q=60" alt="Open-face pocket watch hanging from its chain in a dark room" width="1280" height="1600" loading="lazy" />
              </figure>
              <div className="bench__meta">
                <h3 className="m-text-5">Railway pocket watch</h3>
                <span className="m-text-6 m-tone">1911</span>
              </div>
              <dl className="bench__log m-text-6">
                <div>
                  <dt>Came in</dt>
                  <dd>Broken mainspring, worn chain</dd>
                </div>
                <div>
                  <dt>Went home</dt>
                  <dd>New spring, chain relinked, +4 s a day</dd>
                </div>
              </dl>
            </li>
          </ul>
          <ul className="bench__col" data-8b-items="" data-8b-fixed="2">
            <li className="bench__item m-surface">
              <figure className="bench__photo bench__photo--square">
                <img src="https://images.unsplash.com/photo-1682510306438-d2ead349aab3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8b2xkJTIwd2F0Y2glMjBkaWFsfGVufDF8MXx8fDE3OTE0NzExMjN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=550&q=60" alt="Gold dress watch catching warm light on a dark table" width="1200" height="1800" loading="lazy" />
              </figure>
              <div className="bench__meta">
                <h3 className="m-text-5">Gold dress watch</h3>
                <span className="m-text-6 m-tone">1958</span>
              </div>
              <dl className="bench__log m-text-6">
                <div>
                  <dt>Came in</dt>
                  <dd>Stopped in a drawer for twenty years</dd>
                </div>
                <div>
                  <dt>Went home</dt>
                  <dd>Full service, new crown, worn every day</dd>
                </div>
              </dl>
            </li>
            <li className="bench__item m-surface">
              <figure className="bench__photo">
                <img src="https://images.unsplash.com/photo-1730628801130-61ca50004a48?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8ZGl2ZXIlMjB3YXRjaHxlbnwxfDF8fHwxNzkxNDcxMTI1fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=550&q=60" alt="Steel diver's watch with a red and blue bezel on a dark surface" width="1200" height="1800" loading="lazy" />
              </figure>
              <div className="bench__meta">
                <h3 className="m-text-5">Steel diver</h3>
                <span className="m-text-6 m-tone">2004</span>
              </div>
              <dl className="bench__log m-text-6">
                <div>
                  <dt>Came in</dt>
                  <dd>Fogged under the crystal after a swim</dd>
                </div>
                <div>
                  <dt>Went home</dt>
                  <dd>Dried, resealed, tested to 20 bar</dd>
                </div>
              </dl>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
