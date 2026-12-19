import type { CSSProperties } from 'react';

/** txapela: dark section with a giant split word, a photo, a paragraph, three facts and an order link (animation: scene:txapela) */
export default function Txapela() {
  return (
    <section id="txapela" data-8b-section="txapela">
      <div className="l-wrap">
        <h2 className="m-weave tx-title">
          <span className="m-weave__line"><span className="m-weave__small tx-lead">Bilbao wears its</span> <span className="m-weave__big tx-word" style={{ '--len': "7" } as CSSProperties} data-8b-split="chars">txapela</span> <span className="m-weave__small tx-tail">a little wider than anyone else</span></span>
        </h2>
        <div className="tx-grid">
          <figure className="m-card tx-photo" data-8b-motion="rise" data-8b-enter="86%">
            <img src="https://images.unsplash.com/photo-1778865575946-4d26642a0323?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8cmVkJTIwYmVyZXR8ZW58MXwxfHx8MTc5MTczNTgwMXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=580&q=60" alt="A red wool beret on a black mannequin head against a black ground" width="1600" height="1920" loading="lazy" />
          </figure>
          <div className="tx-copy">
            <p className="m-text">Ours starts as a knitted wool circle almost twice its finished size. It is fulled in hot water until it shrinks into dense felt, stretched over a wooden disc and finished with the short stalk on top. The widest of our three is the one the old men on the Arenal still swear by.</p>
            <dl className="tx-facts">
              <div>
                <dt className="m-text-2">Widths</dt>
                <dd className="m-title">27, 29 or 31 cm</dd>
              </div>
              <div>
                <dt className="m-text-2">Colours</dt>
                <dd className="m-title">black, navy, bottle green, red</dd>
              </div>
              <div>
                <dt className="m-text-2">Price</dt>
                <dd className="m-title">from €85</dd>
              </div>
            </dl>
            {" "}
            <a className="m-link" href="#contact">Order a txapela</a>
          </div>
        </div>
      </div>
    </section>
  );
}
