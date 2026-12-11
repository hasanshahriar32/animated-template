/** collection: list of six lamp types with a price, a link and one photo frame beside the list that changes as each type is read (animation: scene:collection) */
export default function Collection() {
  return (
    <section id="collection" data-8b-section="collection" aria-labelledby="collection-title">
      <div className="cl-head">
        <h2 id="collection-title" className="m-text-2">Six ways to light a room</h2>
        <p className="m-text">Around six hundred lamps from small studios, sorted the way you look for them: by where the light comes from. Everything can be seen switched on in the showroom.</p>
      </div>
      <ol className="cl-list" data-8b-items=":scope > li" data-8b-fixed="6">
        <li className="cl-row">
          <span className="cl-row__lamp" aria-hidden="true" />
          {" "}
          <h3 className="m-text-2 cl-row__name">Pendants</h3>
          <p className="m-text cl-row__text">Glass, paper and spun metal, hung at the height we measure for your table or your stair.</p>
          <p className="cl-row__meta m-text-3">
            <span>From £85</span>
            <a className="m-link" href="#contact">Ask about pendants →</a>
          </p>
          <figure className="cl-shot">
            <div className="cl-shot__stick">
              <div className="cl-shot__move">
                <img src="https://images.unsplash.com/photo-1764757137717-78be1702848a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8cGVuZGFudCUyMGxhbXAlMjB3aGl0ZSUyMGNlaWxpbmd8ZW58MXwxfHx8MTc5MTQwNzgxMXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=210&amp;q=60" width="2729" height="4093" alt="A white globe pendant on a black rod hanging from a pale ceiling" loading="lazy" />
              </div>
            </div>
          </figure>
        </li>
        <li className="cl-row">
          <span className="cl-row__lamp" aria-hidden="true" />
          {" "}
          <h3 className="m-text-2 cl-row__name">Table lamps</h3>
          <p className="m-text cl-row__text">Ceramic, stone and brass bases, with linen shades made to order in three weeks.</p>
          <p className="cl-row__meta m-text-3">
            <span>From £64</span>
            <a className="m-link" href="#contact">Ask about table lamps →</a>
          </p>
          <figure className="cl-shot">
            <div className="cl-shot__stick">
              <div className="cl-shot__move">
                <img src="https://images.unsplash.com/photo-1655151418942-2bf9df1cfdf3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTV8fGNlcmFtaWMlMjB0YWJsZSUyMGxhbXB8ZW58MXwxfHx8MTc5MTQwNzg3M3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=210&amp;q=60" width="3876" height="6240" alt="A patterned ceramic table lamp with a white shade on a woven side table" loading="lazy" />
              </div>
            </div>
          </figure>
        </li>
        <li className="cl-row">
          <span className="cl-row__lamp" aria-hidden="true" />
          {" "}
          <h3 className="m-text-2 cl-row__name">Floor lamps</h3>
          <p className="m-text cl-row__text">Arcs, tripods and readers that stand where no ceiling point and no socket can reach.</p>
          <p className="cl-row__meta m-text-3">
            <span>From £140</span>
            <a className="m-link" href="#contact">Ask about floor lamps →</a>
          </p>
          <figure className="cl-shot">
            <div className="cl-shot__stick">
              <div className="cl-shot__move">
                <img src="https://images.unsplash.com/photo-1787676560635-2567cc0d6dd9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTl8fGxpdmluZyUyMHJvb20lMjBmbG9vciUyMGxhbXAlMjBtaW5pbWFsfGVufDF8MXx8fDE3OTE0MDc3ODZ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=210&amp;q=60" width="4672" height="6246" alt="A slim black floor lamp leaning over a pale chaise by tall curtains" loading="lazy" />
              </div>
            </div>
          </figure>
        </li>
        <li className="cl-row">
          <span className="cl-row__lamp" aria-hidden="true" />
          {" "}
          <h3 className="m-text-2 cl-row__name">Wall lights</h3>
          <p className="m-text cl-row__text">Plug-in or wired, for halls, bedheads and mirrors, with the cable tidied into the wall or a neat run.</p>
          <p className="cl-row__meta m-text-3">
            <span>From £58</span>
            <a className="m-link" href="#contact">Ask about wall lights →</a>
          </p>
          <figure className="cl-shot">
            <div className="cl-shot__stick">
              <div className="cl-shot__move">
                <img src="https://images.unsplash.com/photo-1655153382868-6f284ebd4aa9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8d2FsbCUyMHNjb25jZSUyMG1pbmltYWx8ZW58MXwxfHx8MTc5MTQwNzgxMnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=210&amp;q=60" width="3866" height="6240" alt="A pleated white fabric wall light with a brass frame on a white wall" loading="lazy" />
              </div>
            </div>
          </figure>
        </li>
        <li className="cl-row">
          <span className="cl-row__lamp" aria-hidden="true" />
          {" "}
          <h3 className="m-text-2 cl-row__name">Outdoor</h3>
          <p className="m-text cl-row__text">Lanterns for the door and posts for the path, rated for a Glasgow winter.</p>
          <p className="cl-row__meta m-text-3">
            <span>From £72</span>
            <a className="m-link" href="#contact">Ask about outdoor lights →</a>
          </p>
          <figure className="cl-shot">
            <div className="cl-shot__stick">
              <div className="cl-shot__move">
                <img src="https://images.unsplash.com/photo-1770394644068-c1fd69dda1c6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8b3V0ZG9vciUyMHdhbGwlMjBsYW50ZXJuJTIwZmFjYWRlfGVufDF8MXx8fDE3OTE0MDc4MTR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=210&amp;q=60" width="8736" height="11648" alt="An old black wall lantern on a scrolled bracket against a pale wall" loading="lazy" />
              </div>
            </div>
          </figure>
        </li>
        <li className="cl-row">
          <span className="cl-row__lamp" aria-hidden="true" />
          {" "}
          <h3 className="m-text-2 cl-row__name">Bulbs and dimmers</h3>
          <p className="m-text cl-row__text">Warm filament and LED bulbs in every fitting, and the dimmers that will not make them flicker.</p>
          <p className="cl-row__meta m-text-3">
            <span>From £6</span>
            <a className="m-link" href="#contact">Ask about bulbs →</a>
          </p>
          <figure className="cl-shot">
            <div className="cl-shot__stick">
              <div className="cl-shot__move">
                <img src="https://images.unsplash.com/photo-1749026731003-5ef32cf691a4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fGxpZ2h0JTIwYnVsYiUyMGZpbGFtZW50JTIwZGFya3xlbnwxfDF8fHwxNzkxNDA3ODEzfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=210&amp;q=60" width="3648" height="5472" alt="A clear bulb glowing under a brass shade against a dark background" loading="lazy" />
              </div>
            </div>
          </figure>
        </li>
      </ol>
    </section>
  );
}
