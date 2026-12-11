/** journey: the history as four years on a horizontal track over a red rule (animation: scene:journey) */
export default function Journey() {
  return (
    <section id="journey" data-8b-section="journey" className="l-rules l-rules--dark" aria-labelledby="journey-title">
      <div className="l-wrap jr-head">
        <h2 id="journey-title" className="m-text-2">Where the fire came from <span className="m-ko" lang="ko">걸어온 길</span></h2>
        <p className="jr-lead m-text">From one borrowed grill in a car park to fourteen tables on Blossom Street.</p>
      </div>
      <div className="jr-stage">
        <div className="jr-sticky">
          <div className="l-wrap jr-rail" aria-hidden="true">
            <span className="jr-rail__fill" />
          </div>
          <ol className="l-wrap jr-track" data-8b-items=":scope > .jr-year">
            <li className="jr-year">
              <p className="jr-when m-text-4">2016</p>
              <h3 className="m-text-3">A grill in a car park</h3>
              <p className="m-text-7">Saturday nights behind a tyre shop in Ancoats: one grill, two cuts and a queue that went round the block by the third week.</p>
              <figure className="jr-ph">
                <img src="https://images.unsplash.com/photo-1674788851120-c32360e4168c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Z3JpbGwlMjBzbW9rZSUyMGRhcmt8ZW58MXwwfHx8MTc5MTQ3MTEwNHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=520&amp;q=60" alt="A cook standing in thick smoke over an outdoor grill" width="1600" height="1049" loading="lazy" />
              </figure>
            </li>
            <li className="jr-year">
              <p className="jr-when m-text-4">2018</p>
              <h3 className="m-text-3">Thirty covers on Blossom Street</h3>
              <p className="m-text-7">A former print shop, six tables with grills dropped into them, and extraction that took a whole winter to get right.</p>
              <figure className="jr-ph">
                <img src="https://images.unsplash.com/photo-1639450430961-ab006ffcae87?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8a29yZWFuJTIwcmVzdGF1cmFudCUyMGludGVyaW9yJTIwbmlnaHR8ZW58MXwwfHx8MTc5MTQ3MTA5Mnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=530&amp;q=60" alt="A restaurant window glowing warm at night" width="1600" height="1067" loading="lazy" />
              </figure>
            </li>
            <li className="jr-year">
              <p className="jr-when m-text-4">2021</p>
              <h3 className="m-text-3">The ageing room</h3>
              <p className="m-text-7">A glass room for whole loins behind the counter, and a butcher who came for a month and stayed.</p>
              <figure className="jr-ph">
                <img src="https://images.unsplash.com/photo-1781934909002-e2df1f0caf76?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8YnV0Y2hlciUyMGNvdW50ZXIlMjBtZWF0JTIwZGlzcGxheXxlbnwxfDB8fHwxNzkxNDcxMTAwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=570&amp;q=60" alt="Black-and-white photo of a butcher's display case full of cuts" width="1600" height="1305" loading="lazy" />
              </figure>
            </li>
            <li className="jr-year">
              <p className="jr-when m-text-4">2024</p>
              <h3 className="m-text-3">Upstairs and the soju bar</h3>
              <p className="m-text-7">The floor above became the back room, the old storeroom a bar, and the restaurant 62 covers on a busy night.</p>
              <figure className="jr-ph">
                <img src="https://images.unsplash.com/photo-1566705474094-5bf047ce2754?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8a29yZWFuJTIwYmJxJTIwZ3JpbGx8ZW58MXwwfHx8MTc5MTQ3MTAyOHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=590&amp;q=60" alt="A table seen from above with two grills and many small dishes" width="1600" height="1152" loading="lazy" />
              </figure>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
