/** kitchen: a menu of five dishes with prices drawn between hairlines, beside three photos */
export default function Table() {
  return (
    <section id="table" className="l-sec" data-8b-section="kitchen" aria-labelledby="table-title">
      <p className="m-rail">The table</p>
      <div className="tb-wrap">
        <div className="tb-copy">
          <h2 id="table-title" className="m-text-3">
            <span>The long table</span>
            <span>by the stove</span>
          </h2>
          <p className="m-text" data-8b-motion="steam">Food here is simple and warm: what grows around the lake, what our smokehouse makes, and what the baker in Holm sends over at seven.</p>
          <ul className="tb-menu" data-8b-items=":scope > .tb-dish">
            <li className="tb-dish">
              <span className="tb-rule" data-8b-motion="rule" data-8b-enter="94%" />
              <h3 className="m-text-5">Soup of the day</h3>
              <p className="m-text-6">Mushroom, nettle or roots, with rye and cultured butter</p>
              <p className="tb-price m-text-5">£9</p>
            </li>
            <li className="tb-dish">
              <span className="tb-rule" data-8b-motion="rule" data-8b-enter="94%" />
              <h3 className="m-text-5">Smoked trout</h3>
              <p className="m-text-6">From our smokehouse, with new potatoes and dill</p>
              <p className="tb-price m-text-5">£14</p>
            </li>
            <li className="tb-dish">
              <span className="tb-rule" data-8b-motion="rule" data-8b-enter="94%" />
              <h3 className="m-text-5">Rye and butter</h3>
              <p className="m-text-6">Dark rye baked in Holm, salted butter, pickled cucumber</p>
              <p className="tb-price m-text-5">£5</p>
            </li>
            <li className="tb-dish">
              <span className="tb-rule" data-8b-motion="rule" data-8b-enter="94%" />
              <h3 className="m-text-5">Birch-leaf tea</h3>
              <p className="m-text-6">With nettle and honey, poured all day by the stove</p>
              <p className="tb-price m-text-5">£3</p>
            </li>
            <li className="tb-dish">
              <span className="tb-rule" data-8b-motion="rule" data-8b-enter="94%" />
              <h3 className="m-text-5">Sea-buckthorn tonic</h3>
              <p className="m-text-6">Sharp, cold and orange, for after the lake</p>
              <p className="tb-price m-text-5">£4</p>
            </li>
          </ul>
        </div>
        <div className="tb-photos">
          <figure className="m-photo tb-photo--bread" data-8b-motion="depth">
            <img src="https://images.unsplash.com/photo-1789152952866-6104d8837566?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8c291cCUyMGJvd2wlMjBkYXJrJTIwdGFibGV8ZW58MXwwfHx8MTc5MTM4NDIzM3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=580&q=60" alt="Slices of dark rye in a wooden bowl beside butter and seeds" width="1600" height="1067" loading="lazy" />
          </figure>
          <figure className="m-photo tb-photo--tea" data-8b-motion="depth">
            <img src="https://images.unsplash.com/photo-1674707429029-9de78da14b6b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8aGVyYmFsJTIwdGVhJTIwcG90JTIwd29vZGVuJTIwdGFibGV8ZW58MXwxfHx8MTc5MTM4NDIzNHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=250&q=60" alt="A black iron teapot on a wooden table in low sun" width="1600" height="2400" loading="lazy" />
          </figure>
          <figure className="m-photo tb-photo--soup" data-8b-motion="depth">
            <img src="https://images.unsplash.com/photo-1625940947631-908aa92ef5e7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8bXVzaHJvb20lMjBzb3VwJTIwYm93bHxlbnwxfDB8fHwxNzkxMzg0MjU1fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=660&q=60" alt="A bowl of mushroom soup held in both hands" width="1600" height="900" loading="lazy" />
          </figure>
        </div>
      </div>
    </section>
  );
}
