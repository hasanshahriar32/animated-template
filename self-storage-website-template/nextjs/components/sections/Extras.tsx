/** extras: a dark panel with a drum of nine extra services that spins and unrolls into a list over a corridor photo (animation: scene:extras-drum) */
export default function Extras() {
  return (
    <section id="extras" className="m-surface-2" data-8b-section="extras">
      <img className="ex__bg" src="https://images.unsplash.com/photo-1586251695359-0739256d25c2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8ZW1wdHklMjBoYWxsd2F5JTIwZmx1b3Jlc2NlbnQlMjBsaWdodHxlbnwxfDB8fHwxNzkxNDQzNzUzfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60" alt="" width="1600" height="1060" loading="lazy" />
      {" "}
      <div className="ex__stage">
        <div className="ex__head">
          <h2 className="m-text-6">Everything besides the room</h2>
          <p className="m-text">“Ask at the desk. If we don't do it, we know who does.”</p>
        </div>
        <ul className="ex__drum" data-8b-items=":scope > .ex__item">
          <li className="ex__item">
            <span className="ex__word m-text-4">Boxes</span>
            <span className="ex__desc m-text-2">Five sizes, sold singly. Unused ones bought back.</span>
          </li>
          <li className="ex__item">
            <span className="ex__word m-text-4">Wrap</span>
            <span className="ex__desc m-text-2">Bubble wrap, paper, mattress bags and sofa covers.</span>
          </li>
          <li className="ex__item">
            <span className="ex__word m-text-4">Van</span>
            <span className="ex__desc m-text-2">A van and two movers, from £49 inside the M60.</span>
          </li>
          <li className="ex__item">
            <span className="ex__word m-text-4">Parcels</span>
            <span className="ex__desc m-text-2">We sign for deliveries and put them in your unit.</span>
          </li>
          <li className="ex__item">
            <span className="ex__word m-text-4">Shelving</span>
            <span className="ex__desc m-text-2">Racking fitted inside your unit in a day, from £35.</span>
          </li>
          <li className="ex__item">
            <span className="ex__word m-text-4">Students</span>
            <span className="ex__desc m-text-2">Summer storage collected from halls in June.</span>
          </li>
          <li className="ex__item">
            <span className="ex__word m-text-4">Stock</span>
            <span className="ex__desc m-text-2">Stock rooms for traders, invoiced, by the loading bay.</span>
          </li>
          <li className="ex__item">
            <span className="ex__word m-text-4">Cover</span>
            <span className="ex__desc m-text-2">Contents insurance up to £50,000, from £1 a week.</span>
          </li>
          <li className="ex__item">
            <span className="ex__word m-text-4">Locks</span>
            <span className="ex__desc m-text-2">Disc padlocks at the desk. We never keep a key.</span>
          </li>
        </ul>
      </div>
    </section>
  );
}
