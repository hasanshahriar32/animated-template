/** onboard: a heading split around a photo chip that grows into a picture filling the panel, then four notes about comfort (animation: scene:onboard) */
export default function Onboard() {
  return (
    <section id="onboard" className="onboard" data-8b-section="onboard">
      <div className="onboard__panel u-panel">
        <div className="onboard__room">
          <div className="onboard__stage">
            <h2 className="m-text-2 onboard__title">
              <span className="onboard__line onboard__line--a">Everything you need</span>
              {" "}
              <span className="onboard__window m-photo" aria-hidden="true">
                <img src="https://images.unsplash.com/photo-1575328517132-d7f6d028ee4a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8aGFyYm91ciUyMHRvdXIlMjBib2F0JTIwcGFzc2VuZ2Vyc3xlbnwxfDB8fHwxNzkxNDYyNzI5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1800&amp;q=60" alt="" width="1800" height="1200" loading="lazy" />
              </span>
              {" "}
              <span className="onboard__line onboard__line--b">is already on board</span>
            </h2>
          </div>
        </div>
        <ul className="onboard__notes" data-8b-items=":scope > li">
          <li>
            <h3 className="m-text-4">Blankets under every bench</h3>
            <p className="m-text-7">Wool, and washed after every trip. The wind is always colder once you are out past the light.</p>
          </li>
          <li>
            <h3 className="m-text-4">Tea, coffee and a small bar</h3>
            <p className="m-text-7">Hot drinks on every boat; local beer, wine and cider on Kittiwake and Hesper.</p>
          </li>
          <li>
            <h3 className="m-text-4">A warm saloon</h3>
            <p className="m-text-7">When the weather turns, Kittiwake seats thirty inside behind wide windows.</p>
          </li>
          <li>
            <h3 className="m-text-4">Step-free at Pier 3</h3>
            <p className="m-text-7">Tell us when you book and we will keep the seats nearest the ramp for you.</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
