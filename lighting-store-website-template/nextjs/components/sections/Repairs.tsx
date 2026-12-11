/** repairs: repair offer with a before and after photo of an old lamp and four numbered steps (animation: scene:repairs) */
export default function Repairs() {
  return (
    <section id="repairs" data-8b-section="repairs" aria-labelledby="repairs-title">
      <div className="rp-text">
        <h2 id="repairs-title" className="m-text-2">Bring us the lamp you cannot throw away</h2>
        <p className="m-text">A grandmother's brass reader, a market find, the lamp that came with the flat. We rewire it, replace what is unsafe, keep what is beautiful and test it before it goes home.</p>
        <p className="m-text-3 rp-price">Rewiring from £45, back in about ten days</p>
        {" "}
        <a className="m-btn" href="#contact">
          <span className="m-btn__label">Book a repair</span>
        </a>
      </div>
      <figure className="rp-frame">
        <img className="rp-before" src="https://images.unsplash.com/photo-1774916698642-258ea43637e9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8dmludGFnZSUyMGJyYXNzJTIwbGFtcHxlbnwxfDF8fHwxNzkxNDA3Nzg4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=560&amp;q=60" width="2989" height="4484" alt="A vintage brass lamp with a pleated shade glowing against a yellow wall" loading="lazy" />
        {" "}
        <div className="rp-after" aria-hidden="true">
          <div className="rp-after__in">
            <img src="https://images.unsplash.com/photo-1774916698642-258ea43637e9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8dmludGFnZSUyMGJyYXNzJTIwbGFtcHxlbnwxfDF8fHwxNzkxNDA3Nzg4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=560&amp;q=60" width="2989" height="4484" alt="" loading="lazy" />
          </div>
        </div>
      </figure>
      {" "}
      <span className="rp-line" aria-hidden="true" />
      {" "}
      <ol className="rp-steps" data-8b-items=":scope > li">
        <li className="rp-step">
          <span className="rp-step__no m-text-3">Step 1</span>
          <h3 className="m-text-4">Strip it down</h3>
          <p className="m-text-3">Old flex, perished rubber and the brittle lampholder come out.</p>
        </li>
        <li className="rp-step">
          <span className="rp-step__no m-text-3">Step 2</span>
          <h3 className="m-text-4">Rewire</h3>
          <p className="m-text-3">New cord, earthed wherever the metal needs it, with proper strain relief.</p>
        </li>
        <li className="rp-step">
          <span className="rp-step__no m-text-3">Step 3</span>
          <h3 className="m-text-4">Switch and plug</h3>
          <p className="m-text-3">A new switch where your hand expects it, and a fused plug.</p>
        </li>
        <li className="rp-step">
          <span className="rp-step__no m-text-3">Step 4</span>
          <h3 className="m-text-4">Shade and test</h3>
          <p className="m-text-3">The shade cleaned or remade, then a safety test and a dated label.</p>
        </li>
      </ol>
    </section>
  );
}
