/** method: four project steps with photos that run under a fixed orange playhead as you scroll (animation: scene:method-timeline) */
export default function Method() {
  return (
    <section id="method" data-8b-section="method" aria-labelledby="method-title">
      <div className="mt-stage">
        <div className="wrap mt-head">
          <h2 id="method-title" className="m-text-3">From first call to final frame</h2>
          <p className="m-text">Four steps, about six weeks for a launch film. The tempo is set in step one and every frame after it is checked against it.</p>
        </div>
        <div className="mt-rail">
          <span className="mt-playhead" aria-hidden="true" />
          {" "}
          <ol className="mt-track" data-8b-items=":scope > .mt-step">
            <li className="mt-step">
              <figure className="mt-shot">
                <img src="https://images.unsplash.com/photo-1614598390314-802838c3ad73?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8dmlkZW8lMjBlZGl0b3IlMjBhdCUyMGRlc2slMjBtb25pdG9yc3xlbnwxfDB8fHwxNzkxMjMyMTY0fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=600&amp;q=60" alt="A designer standing at a screen reviewing frames" width="3093" height="2062" loading="lazy" />
              </figure>
              <div className="mt-text">
                <span className="m-badge mt-num">01</span>
                <h3 className="m-text-5">Listen</h3>
                <p className="m-text-2">Two workshops with your team. We leave with the tempo of your brand written down in one page.</p>
              </div>
            </li>
            <li className="mt-step">
              <figure className="mt-shot">
                <img src="https://images.unsplash.com/photo-1726831662572-ea2bb962dc4f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fGFuaW1hdG9yJTIwc2tldGNoaW5nJTIwZnJhbWVzfGVufDF8MHx8fDE3OTEyNzIzNTR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=660&amp;q=60" alt="A hand drawing storyboard frames in a spiral sketchbook" width="7008" height="3942" loading="lazy" />
              </figure>
              <div className="mt-text">
                <span className="m-badge mt-num">02</span>
                <h3 className="m-text-5">Frame</h3>
                <p className="m-text-2">Storyboards and motion tests: the key moves animated rough, before anything is polished.</p>
              </div>
            </li>
            <li className="mt-step">
              <figure className="mt-shot">
                <img src="https://images.unsplash.com/photo-1611784728558-6c7d9b409cdf?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8ZmlsbSUyMGNyZXclMjBjYW1lcmElMjBiZWhpbmQlMjB0aGUlMjBzY2VuZXN8ZW58MXwwfHx8MTc5MTIzMjE2NXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=600&amp;q=60" alt="A camera operator lit in red light checking a shot" width="2792" height="1861" loading="lazy" />
              </figure>
              <div className="mt-text">
                <span className="m-badge mt-num">03</span>
                <h3 className="m-text-5">Move</h3>
                <p className="m-text-2">Shoot, animate and edit in one room, with weekly reviews you can join from anywhere.</p>
              </div>
            </li>
            <li className="mt-step">
              <figure className="mt-shot">
                <img src="https://images.unsplash.com/photo-1766642793344-34196c406643?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8dmlkZW8lMjBlZGl0b3IlMjBhdCUyMGRlc2slMjBtb25pdG9yc3xlbnwxfDB8fHwxNzkxMjMyMTY0fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=660&amp;q=60" alt="A desk with a large monitor in a bright room, the film ready to ship" width="6048" height="3402" loading="lazy" />
              </figure>
              <div className="mt-text">
                <span className="m-badge mt-num">04</span>
                <h3 className="m-text-5">Ship</h3>
                <p className="m-text-2">Masters, cutdowns for every channel and the motion rules, handed to your team.</p>
              </div>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
