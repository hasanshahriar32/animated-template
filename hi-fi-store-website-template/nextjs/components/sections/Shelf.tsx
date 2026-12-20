/** shelf: product categories as a list beside one panel: Turntables, Amplifiers, Loudspeakers, Headphones, Phono stages, each with a text line and a from price (animation: scene:shelf) */
export default function Shelf() {
  return (
    <section id="shelf" className="section" data-8b-section="shelf" aria-labelledby="shelf-title">
      <div className="wrap sh-stage">
        <div className="sh-head">
          <h2 className="m-text-3" id="shelf-title">The shelf</h2>
          <p className="m-text-6">Fewer brands than most shops, every one heard in our room first. Prices include setup within twenty miles of Leeds.</p>
        </div>
        <ol className="sh-list" data-8b-items="" data-8b-fixed="5">
          <li className="sh-item">
            <div className="sh-item__text">
              <h3 className="m-text-5 sh-item__name">Turntables</h3>
              <p className="m-text">Belt and direct drive decks, levelled and aligned before they leave.</p>
              <p className="sh-price">From £320</p>
            </div>
            <div className="sh-item__panel m-panel">
              <img className="m-photo-2 sh-item__img" src="https://images.unsplash.com/photo-1523740755356-1665b9a25d77?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fHR1cm50YWJsZSUyMHdoaXRlJTIwYmFja2dyb3VuZHxlbnwxfDB8fHwxNzkxNDQ1ODAxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=580&amp;q=60" alt="A blue-grey belt-drive turntable with a record on the platter" width="1600" height="1067" loading="lazy" />
            </div>
          </li>
          <li className="sh-item">
            <div className="sh-item__text">
              <h3 className="m-text-5 sh-item__name">Amplifiers</h3>
              <p className="m-text">Integrated amps with honest power and a proper phono input.</p>
              <p className="sh-price">From £540</p>
            </div>
            <div className="sh-item__panel m-panel">
              <img className="m-photo-2 sh-item__img" src="https://images.unsplash.com/photo-1558590987-5331428c4b17?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8YXVkaW8lMjBhbXBsaWZpZXIlMjB3aGl0ZSUyMGJhY2tncm91bmR8ZW58MXwwfHx8MTc5MTQ0NjEwMnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=580&amp;q=60" alt="A compact amplifier with a black case and a brushed silver front" width="1600" height="1368" loading="lazy" />
            </div>
          </li>
          <li className="sh-item">
            <div className="sh-item__text">
              <h3 className="m-text-5 sh-item__name">Loudspeakers</h3>
              <p className="m-text">Standmounts and towers, placed to the centimetre in your room.</p>
              <p className="sh-price">From £450</p>
            </div>
            <div className="sh-item__panel m-panel">
              <img className="m-photo-2 sh-item__img" src="https://images.unsplash.com/photo-1599474857723-b166d634dcb3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8bG91ZHNwZWFrZXIlMjBpc29sYXRlZCUyMHdoaXRlJTIwYmFja2dyb3VuZHxlbnwxfDB8fHwxNzkxNDQ2MTAxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1070&amp;q=60" alt="Two pairs of black floorstanding loudspeakers, one pair with white horns" width="1600" height="1067" />
            </div>
          </li>
          <li className="sh-item">
            <div className="sh-item__text">
              <h3 className="m-text-5 sh-item__name">Headphones</h3>
              <p className="m-text">Open and closed backs for late nights and thin walls.</p>
              <p className="sh-price">From £180</p>
            </div>
            <div className="sh-item__panel m-panel">
              <img className="m-photo-2 sh-item__img sh-item__img--bright" src="https://images.unsplash.com/photo-1572536147248-ac59a8abfa4b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTR8fGhlYWRwaG9uZXMlMjB3aGl0ZSUyMGJhY2tncm91bmR8ZW58MXwwfHx8MTc5MTQ0NjEwM3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=580&amp;q=60" alt="Black over-ear headphones with a coiled cable" width="1600" height="1074" loading="lazy" />
            </div>
          </li>
          <li className="sh-item">
            <div className="sh-item__text">
              <h3 className="m-text-5 sh-item__name">Phono stages</h3>
              <p className="m-text">Quiet boxes that lift a cartridge's whisper to line level.</p>
              <p className="sh-price">From £140</p>
            </div>
            <div className="sh-item__panel m-panel">
              <img className="m-photo-2 sh-item__img" src="https://images.unsplash.com/photo-1558590987-fec611c944de?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8YXVkaW8lMjBhbXBsaWZpZXIlMjB3aGl0ZSUyMGJhY2tncm91bmR8ZW58MXwwfHx8MTc5MTQ0NjEwMnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=580&amp;q=60" alt="A small black phono stage with a silver front panel and one knob" width="1600" height="1434" loading="lazy" />
            </div>
          </li>
        </ol>
        <p className="sh-cta">
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Ask about a system</span>
            <span className="m-btn__disc" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </span>
          </a>
        </p>
      </div>
    </section>
  );
}
