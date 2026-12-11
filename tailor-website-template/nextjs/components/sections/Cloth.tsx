import type { CSSProperties } from 'react';

/** cloth: six cloth swatches arrive scattered like stickers, straighten into a row and open into tall pill bolts (animation: scene:cloth-board) */
export default function Cloth() {
  return (
    <section id="cloth" className="cl" data-8b-section="cloth">
      <div className="u-head cl-head">
        <h2 className="m-text-5" data-8b-motion="rise" data-8b-enter="90%" data-8b-split="lines">Four hundred cloths. One of them is yours.</h2>
        <div>
          <p className="m-text">The library holds bunches from mills in the Scottish Borders, Huddersfield and Biella: flannels, worsteds, tweeds and the odd bolt bought because it was beautiful. Handle them in the workroom, or have cuttings posted before your first fitting.</p>
          {" "}
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Order cuttings by post</span>
          </a>
        </div>
      </div>
      <div className="cl-stage">
        <div className="cl-board">
          <ul className="cl-row" data-8b-items=":scope > .cl-item" data-8b-fixed="6">
            <li className="cl-item" style={{ '--cloth-div-cl-sticker-translate-from': "7.736vw", '--cloth-div-cl-sticker-translate-from-2': "-16.044vh", '--cloth-div-cl-sticker-rotate-from': "-4.486deg", '--cloth-div-cl-sticker-scale-from': "1.0276", '--cloth-div-cl-sticker-translate-from-m': "26.332%" } as CSSProperties}>
              <div className="cl-sticker">
                <figure className="m-pill cl-bolt">
                  <img src="https://images.unsplash.com/photo-1699245111017-658557db0abb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8d29vbCUyMHN1aXRpbmclMjBmYWJyaWN8ZW58MXwwfHx8MTc5MTQwNTA3MHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=670&amp;q=60" alt="Close weave of mid-grey flannel" width="6720" height="4480" loading="lazy" />
                </figure>
                <p className="m-text-2 cl-name">Grey flannel</p>
                <p className="m-text-7 cl-mill">Yorkshire · 13 oz</p>
              </div>
            </li>
            <li className="cl-item" style={{ '--cloth-div-cl-sticker-translate-from': "14.509%", '--cloth-div-cl-sticker-translate-from-2': "9.569vh", '--cloth-div-cl-sticker-rotate-from': "-11.398deg", '--cloth-div-cl-sticker-scale-from': "0.9416", '--cloth-div-cl-sticker-translate-from-m': "7.063%" } as CSSProperties}>
              <div className="cl-sticker">
                <figure className="m-pill cl-bolt">
                  <img src="https://images.unsplash.com/photo-1611331347660-9a4e98549588?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8d29vbCUyMHN1aXRpbmclMjBmYWJyaWN8ZW58MXwwfHx8MTc5MTQwNTA3MHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=630&amp;q=60" alt="Folds of navy worsted with a pinked edge" width="6000" height="4000" loading="lazy" />
                </figure>
                <p className="m-text-2 cl-name">Navy worsted</p>
                <p className="m-text-7 cl-mill">Huddersfield · 9 oz</p>
              </div>
            </li>
            <li className="cl-item" style={{ '--cloth-div-cl-sticker-translate-from': "-10.195%", '--cloth-div-cl-sticker-translate-from-2': "-5.592vh", '--cloth-div-cl-sticker-rotate-from': "22.584deg", '--cloth-div-cl-sticker-scale-from': "0.7903", '--cloth-div-cl-sticker-translate-from-m': "-4.962%" } as CSSProperties}>
              <div className="cl-sticker">
                <figure className="m-pill cl-bolt">
                  <img src="https://images.unsplash.com/photo-1601307511525-b6c29f24c2e3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fGdyZWVuJTIwd29vbCUyMGZhYnJpY3xlbnwxfDB8fHwxNzkxNDA1MDcyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=540&amp;q=60" alt="Soft folds of bottle-green twill" width="6000" height="4000" loading="lazy" />
                </figure>
                <p className="m-text-2 cl-name">Bottle-green twill</p>
                <p className="m-text-7 cl-mill">Scottish Borders · 11 oz</p>
              </div>
            </li>
            <li className="cl-item" style={{ '--cloth-div-cl-sticker-translate-from': "-7.333vw", '--cloth-div-cl-sticker-translate-from-2': "32.631vh", '--cloth-div-cl-sticker-rotate-from': "6.594deg", '--cloth-div-cl-sticker-scale-from': "0.8121", '--cloth-div-cl-sticker-translate-from-m': "-24.963%" } as CSSProperties}>
              <div className="cl-sticker">
                <figure className="m-pill cl-bolt">
                  <img src="https://images.unsplash.com/photo-1673173042717-085e70ce2c34?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8dHdlZWQlMjBmYWJyaWMlMjB0ZXh0dXJlfGVufDF8MHx8fDE3OTE0MDUwNjl8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=470&amp;q=60" alt="Black and white houndstooth check" width="4032" height="3024" loading="lazy" />
                </figure>
                <p className="m-text-2 cl-name">Houndstooth</p>
                <p className="m-text-7 cl-mill">Scottish Borders · 12 oz</p>
              </div>
            </li>
            <li className="cl-item" style={{ '--cloth-div-cl-sticker-translate-from': "10.422vw", '--cloth-div-cl-sticker-translate-from-2': "2.514vh", '--cloth-div-cl-sticker-rotate-from': "22.762deg", '--cloth-div-cl-sticker-scale-from': "0.8602", '--cloth-div-cl-sticker-translate-from-m': "35.476%" } as CSSProperties}>
              <div className="cl-sticker">
                <figure className="m-pill cl-bolt">
                  <img src="https://images.unsplash.com/photo-1748792311943-7b654e3a9c8e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8dHdlZWQlMjBmYWJyaWMlMjB0ZXh0dXJlfGVufDF8MHx8fDE3OTE0MDUwNjl8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=590&amp;q=60" alt="Coarse brown tweed weave" width="6000" height="4000" loading="lazy" />
                </figure>
                <p className="m-text-2 cl-name">Brown island tweed</p>
                <p className="m-text-7 cl-mill">Outer Hebrides · 15 oz</p>
              </div>
            </li>
            <li className="cl-item" style={{ '--cloth-div-cl-sticker-translate-from': "8.147vw", '--cloth-div-cl-sticker-translate-from-2': "17.75vh", '--cloth-div-cl-sticker-rotate-from': "10.533deg", '--cloth-div-cl-sticker-scale-from': "1.0722", '--cloth-div-cl-sticker-translate-from-m': "27.728%" } as CSSProperties}>
              <div className="cl-sticker">
                <figure className="m-pill cl-bolt">
                  <img src="https://images.unsplash.com/photo-1627051895303-eceeb8b3f80f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8d29vbCUyMHN1aXRpbmclMjBmYWJyaWN8ZW58MXwwfHx8MTc5MTQwNTA3MHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=720&amp;q=60" alt="Charcoal cloth with a pale windowpane check" width="6000" height="4000" loading="lazy" />
                </figure>
                <p className="m-text-2 cl-name">Windowpane check</p>
                <p className="m-text-7 cl-mill">Biella · 10 oz</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
