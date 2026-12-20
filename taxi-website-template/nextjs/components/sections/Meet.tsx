/** meet: full-screen arrivals photo with a red name board that grows into the red ground of the meeting points (animation: scene:meet) */
export default function Meet() {
  return (
    <section id="meet" data-8b-section="meet">
      <div className="mt-stage">
        <figure className="mt-photo">
          <img src="https://images.unsplash.com/photo-1653795163859-9ee39ecc6d62?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8YWlycG9ydCUyMGFycml2YWxzJTIwd2FpdGluZ3xlbnwxfDB8fHwxNzkxNTcxMDA0fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1450&amp;q=60" width="1600" height="1067" alt="Travellers wheeling their cases through a bright arrivals hall" loading="lazy" />
        </figure>
        <div className="mt-board" aria-hidden="true">
          <span className="mt-board__name">Mr D. Haddad</span>
        </div>
      </div>
      <div className="mt-panel">
        <h2 className="m-text-2">Look for the Red Square</h2>
        <div className="mt-side">
          <p className="m-text-3">Your driver waits just past the doors, holding a red square with your name on it. Text them from the carousel and they will come to you.</p>
          <dl className="mt-points" data-8b-items="">
            <div>
              <dt className="m-text-4">T2 International</dt>
              <dd className="m-text">Arrivals hall, beside the café at door 4, under the clock.</dd>
            </div>
            <div>
              <dt className="m-text-4">T1 Qantas</dt>
              <dd className="m-text">Ground floor past baggage claim 6, at the pillar marked Landside.</dd>
            </div>
            <div>
              <dt className="m-text-4">T3 Virgin Australia</dt>
              <dd className="m-text">Inside the doors, opposite carousel 2.</dd>
            </div>
            <div>
              <dt className="m-text-4">T4 Jetstar &amp; Rex</dt>
              <dd className="m-text">Outside the terminal at the pickup bay, lane B.</dd>
            </div>
            <div>
              <dt className="m-text-4">Avalon</dt>
              <dd className="m-text">At the single arrivals door, beside the information desk.</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
