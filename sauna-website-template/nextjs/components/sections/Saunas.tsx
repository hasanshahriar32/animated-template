import type { CSSProperties } from 'react';

/** rooms: four rooms coldest to hottest as rows, each with a temperature, a line that runs out to it, text, facts and a photo (animation: scene:saunas-heat) */
export default function Saunas() {
  return (
    <section id="saunas" className="l-sec" data-8b-section="rooms" aria-labelledby="saunas-title">
      <p className="m-rail">Saunas</p>
      <div className="sa-head">
        <h2 id="saunas-title" className="m-text-3">
          <span>Four rooms,</span>
          <span>coldest to hottest</span>
        </h2>
        <p className="m-text-5" data-8b-motion="steam">Each room keeps its own heat and its own pace. Start low; the smoke sauna is for the third round.</p>
      </div>
      <ol className="sa-list" data-8b-items=":scope > .sa-row">
        <li className="sa-row" data-tone="cold" style={{ '--saunas-span-sa-line-clippath-to-2': "84%", '--cut': "84%" } as CSSProperties}>
          <div className="sa-scale">
            <data className="sa-temp m-text-5" value="16">4–16 °C</data>
            {" "}
            <div className="sa-track" aria-hidden="true">
              <span className="sa-line" />
            </div>
          </div>
          <div className="sa-text">
            <h3 className="m-text-7">The jetty</h3>
            <p className="m-text">Open lake water off our own jetty, with a ladder and a rope line out to the buoys. In winter we keep a channel open through the ice.</p>
            <dl className="sa-facts m-text-6">
              <div>
                <dt>Stay</dt>
                <dd>1–2 minutes</dd>
              </div>
              <div>
                <dt>Depth</dt>
                <dd>3.5 m at the ladder</dd>
              </div>
            </dl>
          </div>
          <figure className="m-photo sa-photo">
            <img src="https://images.unsplash.com/photo-1649178690667-e519628c015e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8aWNlJTIwaG9sZSUyMGZyb3plbiUyMGxha2UlMjBzd2ltbWluZ3xlbnwxfDF8fHwxNzkxMzg0MTkwfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=200&q=60" alt="Two swimmers in an ice channel on the lake at dusk" width="1600" height="2463" loading="lazy" />
          </figure>
        </li>
        <li className="sa-row" data-tone="warm" style={{ '--saunas-span-sa-line-clippath-to-2': "52%", '--cut': "52%" } as CSSProperties}>
          <div className="sa-scale">
            <data className="sa-temp m-text-5" value="48">48 °C</data>
            {" "}
            <div className="sa-track" aria-hidden="true">
              <span className="sa-line" />
            </div>
          </div>
          <div className="sa-text">
            <h3 className="m-text-7">Herb steam</h3>
            <p className="m-text">A tiled steam room scented with birch and juniper from the shore. Soft and wet, gentle enough for a first round.</p>
            <dl className="sa-facts m-text-6">
              <div>
                <dt>Stay</dt>
                <dd>10–15 minutes</dd>
              </div>
              <div>
                <dt>Seats</dt>
                <dd>10</dd>
              </div>
            </dl>
          </div>
          <figure className="m-photo sa-photo">
            <img src="https://images.unsplash.com/photo-1660735699345-acf9a94cb271?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8c21va2UlMjBzYXVuYSUyMGRhcmt8ZW58MXwwfHx8MTc5MTM4NDIxMnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=360&q=60" alt="A cloud of steam rolling off the stove in a pine-lined room" width="1600" height="1067" loading="lazy" />
          </figure>
        </li>
        <li className="sa-row" data-tone="hot" style={{ '--saunas-span-sa-line-clippath-to-2': "20%", '--cut': "20%" } as CSSProperties}>
          <div className="sa-scale">
            <data className="sa-temp m-text-5" value="80">80 °C</data>
            {" "}
            <div className="sa-track" aria-hidden="true">
              <span className="sa-line" />
            </div>
          </div>
          <div className="sa-text">
            <h3 className="m-text-7">Window sauna</h3>
            <p className="m-text">A long glass wall faces the lake, so you watch the water you are about to walk into. Dry heat, three tiers, room for a conversation in whispers.</p>
            <dl className="sa-facts m-text-6">
              <div>
                <dt>Stay</dt>
                <dd>8–12 minutes</dd>
              </div>
              <div>
                <dt>Seats</dt>
                <dd>14</dd>
              </div>
            </dl>
          </div>
          <figure className="m-photo sa-photo">
            <img src="https://images.unsplash.com/photo-1712659601630-df4ad47defc8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8c21va2UlMjBzYXVuYSUyMGRhcmt8ZW58MXwwfHx8MTc5MTM4NDIxMnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=360&q=60" alt="Pale wooden benches beside a tall window onto the frozen lake" width="1600" height="1067" loading="lazy" />
          </figure>
        </li>
        <li className="sa-row" data-tone="hot" style={{ '--saunas-span-sa-line-clippath-to-2': "5%", '--cut': "5%" } as CSSProperties}>
          <div className="sa-scale">
            <data className="sa-temp m-text-5" value="95">95 °C</data>
            {" "}
            <div className="sa-track" aria-hidden="true">
              <span className="sa-line" />
            </div>
          </div>
          <div className="sa-text">
            <h3 className="m-text-7">Smoke sauna</h3>
            <p className="m-text">Heated for six hours with alder, aired, then sealed. A soft, deep heat and the smell of smoke on your skin all evening. Thursday to Sunday from three.</p>
            <dl className="sa-facts m-text-6">
              <div>
                <dt>Stay</dt>
                <dd>As you can</dd>
              </div>
              <div>
                <dt>Seats</dt>
                <dd>8</dd>
              </div>
            </dl>
          </div>
          <figure className="m-photo sa-photo">
            <img src="https://images.unsplash.com/photo-1743286159555-ea765c1bc5e6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8c21va2UlMjBzYXVuYSUyMGRhcmt8ZW58MXwwfHx8MTc5MTM4NDIxMnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=360&q=60" alt="Dark log walls, hot stones and a water bucket in the smoke sauna" width="1600" height="1067" loading="lazy" />
          </figure>
        </li>
      </ol>
    </section>
  );
}
