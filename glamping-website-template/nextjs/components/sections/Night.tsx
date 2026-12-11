/** night: one night in five stages; the section ground follows the sky from last light to first light (animation: scene:night) */
export default function Night() {
  return (
    <section id="night" data-8b-section="night" aria-labelledby="night-title">
      <div className="night__ground" aria-hidden="true" />
      <div className="night__head">
        <h2 className="m-text-3" id="night-title" data-8b-motion="rise" data-8b-enter="86%" data-8b-split="lines">One Night,<br /> Five Lights</h2>
        <p className="m-text-6">A night on a ridge is not dark all at once. It goes in stages, and we built the stay around them, from the hour you arrive to the coffee on the deck.</p>
      </div>
      <ol className="night__list" data-8b-items=":scope > li">
        <li className="moment" data-light="dusk">
          <div className="m-frame moment__frame">
            <img src="https://images.unsplash.com/photo-1532260159992-05862a94e27f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fGdsYW1waW5nJTIwZHVza3xlbnwxfDB8fHwxNzkxNDEzMjcwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=690&amp;q=60" alt="Two tents on a grassy ridge above a valley at dusk" width="1600" height="1067" loading="lazy" />
          </div>
          <div className="moment__copy">
            <p className="m-text-5">Arrival, around four</p>
            <h3 className="moment__name">Last light</h3>
            <p className="m-text">Your host meets you at the gate, walks your bags up and lights the stove. You get keys, a map and no wifi password.</p>
          </div>
        </li>
        <li className="moment" data-light="blue">
          <div className="m-frame moment__frame">
            <img src="https://images.unsplash.com/photo-1714229727637-a5d2520320a0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Y2FtcGZpcmUlMjBuaWdodCUyMGRlc2VydHxlbnwxfDB8fHwxNzkxNDEzMzQ0fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=600&amp;q=60" alt="A car, a small fire and a red tent on a dune under a deep blue evening sky" width="1600" height="1067" loading="lazy" />
          </div>
          <div className="moment__copy">
            <p className="m-text-5">The sky goes blue</p>
            <h3 className="moment__name">Blue hour</h3>
            <p className="m-text">The ridge goes quiet and the first planets come out. The best twenty minutes for photographs and for not taking any.</p>
          </div>
        </li>
        <li className="moment" data-light="fire">
          <div className="m-frame moment__frame">
            <img src="https://images.unsplash.com/photo-1696347826892-8012bbaa55f9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8Y2FtcGZpcmUlMjBuaWdodCUyMGRlc2VydHxlbnwxfDB8fHwxNzkxNDEzMzQ0fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=720&amp;q=60" alt="A campfire under an overhanging rock glowing orange against the blue night" width="1600" height="1021" loading="lazy" />
          </div>
          <div className="moment__copy">
            <p className="m-text-5">Supper outside</p>
            <h3 className="moment__name">Firelight</h3>
            <p className="m-text">The supper box arrives with the wood. Grill on the fire pit, bake in the coals, keep the blanket close.</p>
          </div>
        </li>
        <li className="moment" data-light="star">
          <div className="m-frame moment__frame">
            <img src="https://images.unsplash.com/photo-1604728890708-631078e3eab7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8dGVsZXNjb3BlJTIwbmlnaHQlMjBza3l8ZW58MXwwfHx8MTc5MTQxMzM0NXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=600&amp;q=60" alt="The Milky Way rising over a snowy ridge with a camera on a tripod" width="1600" height="1067" loading="lazy" />
          </div>
          <div className="moment__copy">
            <p className="m-text-5">Lamps off at ten</p>
            <h3 className="moment__name">Starlight</h3>
            <p className="m-text">Give your eyes twenty minutes. Then the Milky Way needs no help, and the telescope on the deck is yours until morning.</p>
          </div>
        </li>
        <li className="moment" data-light="dawn">
          <div className="m-frame moment__frame">
            <img src="https://images.unsplash.com/photo-1622224945973-10de93e0e710?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGNvZmZlZSUyMGNhbXBpbmclMjBtb3JuaW5nfGVufDF8MHx8fDE3OTE0MTMzNDd8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=690&amp;q=60" alt="Two people sitting in a tent doorway watching a pink sunrise over hills" width="1600" height="1068" loading="lazy" />
          </div>
          <div className="moment__copy">
            <p className="m-text-5">Coffee on the deck</p>
            <h3 className="moment__name">First light</h3>
            <p className="m-text">The ridge turns pink before anything else does. Breakfast comes up at eight; checkout is when you are ready.</p>
          </div>
        </li>
      </ol>
    </section>
  );
}
