/** rooms: four finished bathrooms in a four-cell stage that recomposes so each takes the large cell in turn, with a yellow marker on its caption (animation: scene:rooms) */
export default function Rooms() {
  return (
    <section id="rooms" data-8b-section="rooms" aria-labelledby="rooms-title">
      <div className="rm__track">
        <div className="rm__stage">
          <div className="rm__side">
            <div className="rm__head">
              <h2 id="rooms-title" className="rm__title m-text-3"><span className="line">Four rooms,</span> <span className="line">one grid</span></h2>
              <p className="m-text">Bathrooms we drew, supplied and tiled this year. Each began as a setting-out plan on squared paper.</p>
            </div>
            <div className="rm__listwrap">
              <span className="rm__marker" aria-hidden="true" />
              {" "}
              <ol className="rm__list" data-8b-items=":scope > .rm__item">
                <li className="rm__item">
                  <h3 className="m-text-6">Stranmillis</h3>
                  <p className="rm__note m-text-4">Blue chevron in the shower, hexagon cement on the floor.</p>
                </li>
                <li className="rm__item">
                  <h3 className="m-text-6">Holywood</h3>
                  <p className="rm__note m-text-4">A 1930s room kept whole; its floor re-laid in blue and white.</p>
                </li>
                <li className="rm__item">
                  <h3 className="m-text-6">Lisburn Road</h3>
                  <p className="rm__note m-text-4">Slate-grey porcelain in third bond around one marble basin.</p>
                </li>
                <li className="rm__item">
                  <h3 className="m-text-6">Cregagh</h3>
                  <p className="rm__note m-text-4">White metro in half bond, black grout, a floor of small squares.</p>
                </li>
              </ol>
            </div>
          </div>
          <div className="rm__frame">
            <div className="rm__room rm__room--1">
              <img src="https://images.unsplash.com/photo-1782805180032-8d11f057a8dd?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MjF8fHNob3dlciUyMHRpbGVzfGVufDF8MXx8fDE3OTE1Njc4NTN8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=920&amp;q=60" alt="A shower with blue and white chevron wall tiles and a geometric cement-tile floor" width="5113" height="7666" loading="lazy" />
            </div>
            <div className="rm__room rm__room--2">
              <img src="https://images.unsplash.com/photo-1783685633414-a32b931e5b97?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fHRpbGVkJTIwYmF0aHJvb20lMjB3YWxsfGVufDF8MXx8fDE3OTE1Njc4NTR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=920&amp;q=60" alt="A vintage bathroom with green walls, a pedestal basin, a round mirror and a patterned tiled floor" width="3984" height="5976" loading="lazy" />
            </div>
            <div className="rm__room rm__room--3">
              <img src="https://images.unsplash.com/photo-1732279533376-42694016e100?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fGJsYWNrJTIwdGlsZXN8ZW58MXwyfHx8MTc5MTU2Nzg1NHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=920&amp;q=60" alt="Dark slate-grey wall tiles behind a white marble shelf and a black basin" width="3160" height="3160" loading="lazy" />
            </div>
            <div className="rm__room rm__room--4">
              <img src="https://images.unsplash.com/photo-1585412727362-3abb5d23bc31?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8c2hvd2VyJTIwdGlsZXN8ZW58MXwxfHx8MTc5MTU2Nzg1M3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=920&amp;q=60" alt="A shower tiled in white metro tiles with black grout and small square floor tiles" width="2624" height="3936" loading="lazy" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
