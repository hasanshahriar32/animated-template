/** nights: four weekly nights as rows with big day names, beside a photo and a sticker */
export default function Nights() {
  return (
    <section id="nights" className="nt" data-8b-section="nights" aria-labelledby="nights-title">
      <div className="nt-head">
        <h2 id="nights-title" className="m-text-2" data-8b-motion="slam" data-8b-enter="82%">Every night has a thing.</h2>
        <div className="nt-photo-wrap">
          <figure className="nt-photo" data-8b-motion="checks" data-8b-enter="85%">
            <img src="https://images.unsplash.com/photo-1671116810331-894618e447b8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8ZnJpZW5kcyUyMGxhdWdoaW5nJTIwYmFyJTIwbmlnaHR8ZW58MXwwfHx8MTc5MTU1MjczMHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=560&q=60" alt="Four friends laughing over burgers, bowls and drinks at a bar table" width="1600" height="1067" loading="lazy" />
          </figure>
          <div className="nt-sticker m-badge" data-8b-motion="stamp" data-8b-enter="82%">
            <span className="m-badge__back" aria-hidden="true" />
            <span className="m-badge__edge" aria-hidden="true" />
            <span className="m-badge__label">
              <span>No</span>
              <span>booking</span>
              <span>needed</span>
            </span>
          </div>
        </div>
      </div>
      <ul className="nt-list" data-8b-items=":scope > li">
        <li className="nt-night">
          <p className="m-text-9 nt-day">Mon</p>
          <div>
            <h3 className="m-text-4">Pickle Club</h3>
            <p className="m-text">The new jar from upstairs goes round the room. You taste, you vote, and the winner goes on the menu.</p>
          </div>
        </li>
        <li className="nt-night">
          <p className="m-text-9 nt-day">Wed</p>
          <div>
            <h3 className="m-text-4">Two for twelve</h3>
            <p className="m-text">Two Little Smashes for twelve pounds from five till close. Bring someone, or don't.</p>
          </div>
        </li>
        <li className="nt-night">
          <p className="m-text-9 nt-day">Fri</p>
          <div>
            <h3 className="m-text-4">Late hatch</h3>
            <p className="m-text">The street window stays open till one in the morning. Burgers in check paper, nothing fancy.</p>
          </div>
        </li>
        <li className="nt-night">
          <p className="m-text-9 nt-day">Sun</p>
          <div>
            <h3 className="m-text-4">Small people</h3>
            <p className="m-text">Kids eat free with every grown-up burger, from noon till six.</p>
          </div>
        </li>
      </ul>
    </section>
  );
}
