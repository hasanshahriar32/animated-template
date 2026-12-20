import type { CSSProperties } from 'react';

/** size-lineup: five capsules of growing height for ages 1 to 10, each gaining a red fold-down band (animation: scene:grow-lineup) */
export default function Sizes() {
  return (
    <section id="sizes" data-8b-section="size-lineup" aria-labelledby="sizes-title">
      <div className="sizes-head">
        <h2 id="sizes-title" className="m-text-3">Room to grow</h2>
        <p className="m-text-5 sizes-lead">Every hem and cuff hides a fold-down. Unpick one stitch and it is a size longer, so most pieces last two summers instead of one.</p>
      </div>
      <ol className="sizes-line" data-8b-items="" data-8b-fixed="5">
        <li className="size" style={{ '--size-h': ".5", '--size-focus': "50% 52%", '--sizes-div-size-bar-clippath-from': "58%" } as CSSProperties}>
          <div className="size__bar">
            <div className="m-capsule">
              <img src="https://images.unsplash.com/photo-1763013259109-098bf7856e08?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8dG9kZGxlciUyMG92ZXJhbGxzfGVufDF8MXx8fDE3OTE0NjI0ODZ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=290&q=60" alt="Baby in blue dungarees walking past a wooden stool" width="5464" height="8192" loading="lazy" />
            </div>
            <span className="size__fold" aria-hidden="true" />
          </div>
          <p className="size__text">
            <span className="m-text-6 size__age">1–2 years</span>
            <span className="m-text-4 size__height">80–92 cm</span>
          </p>
        </li>
        <li className="size" style={{ '--size-h': ".62", '--size-focus': "50% 24%", '--sizes-div-size-bar-clippath-from': "66.08%" } as CSSProperties}>
          <div className="size__bar">
            <div className="m-capsule">
              <img src="https://images.unsplash.com/photo-1759593218443-38dbd27056c6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8dG9kZGxlciUyMG92ZXJhbGxzfGVufDF8MXx8fDE3OTE0NjI0ODZ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=350&q=60" alt="Small girl in a black pinafore dress and white blouse beside a plant" width="2656" height="3541" loading="lazy" />
            </div>
            <span className="size__fold" aria-hidden="true" />
          </div>
          <p className="size__text">
            <span className="m-text-6 size__age">3–4 years</span>
            <span className="m-text-4 size__height">98–104 cm</span>
          </p>
        </li>
        <li className="size" style={{ '--size-h': ".74", '--size-focus': "50% 30%", '--sizes-div-size-bar-clippath-from': "71.63%" } as CSSProperties}>
          <div className="size__bar">
            <div className="m-capsule">
              <img src="https://images.unsplash.com/photo-1627470830696-9c01cdf0a949?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8Z2lybCUyMHN0cmlwZWQlMjBzaGlydCUyMGNoaWxkfGVufDF8MXx8fDE3OTE0NjI0ODZ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=420&q=60" alt="Girl in a red and white striped dress looking down in a garden" width="2048" height="3089" loading="lazy" />
            </div>
            <span className="size__fold" aria-hidden="true" />
          </div>
          <p className="size__text">
            <span className="m-text-6 size__age">5–6 years</span>
            <span className="m-text-4 size__height">110–116 cm</span>
          </p>
        </li>
        <li className="size" style={{ '--size-h': ".87", '--size-focus': "50% 40%", '--sizes-div-size-bar-clippath-from': "75.84%" } as CSSProperties}>
          <div className="size__bar">
            <div className="m-capsule">
              <img src="https://images.unsplash.com/photo-1655361603747-1c3c4b03215d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8Ym95JTIwZGVuaW0lMjBqYWNrZXQlMjBraWR8ZW58MXwxfHx8MTc5MTQ2MjQ2OHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=500&q=60" alt="Laughing boy in a denim jacket outside a shop" width="4000" height="6000" loading="lazy" />
            </div>
            <span className="size__fold" aria-hidden="true" />
          </div>
          <p className="size__text">
            <span className="m-text-6 size__age">7–8 years</span>
            <span className="m-text-4 size__height">122–128 cm</span>
          </p>
        </li>
        <li className="size" style={{ '--size-h': "1", '--size-focus': "50% 20%", '--sizes-div-size-bar-clippath-from': "79%" } as CSSProperties}>
          <div className="size__bar">
            <div className="m-capsule">
              <img src="https://images.unsplash.com/photo-1602762663710-dc73bf5dc5cf?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8bGl0dGxlJTIwYm95JTIwY2FwJTIwcG9ydHJhaXR8ZW58MXwxfHx8MTc5MTQ2MjQ4Nnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=570&q=60" alt="Boy in a cap and a striped shirt standing in the sun" width="4000" height="6000" loading="lazy" />
            </div>
            <span className="size__fold" aria-hidden="true" />
          </div>
          <p className="size__text">
            <span className="m-text-6 size__age">9–10 years</span>
            <span className="m-text-4 size__height">134–140 cm</span>
          </p>
        </li>
      </ol>
      <div className="sizes-note">
        <p className="m-text-4 sizes-note__key">The red band is the fold-down: one more size.</p>
        {" "}
        <a className="m-link" href="#faq">How to let a hem down</a>
      </div>
    </section>
  );
}
