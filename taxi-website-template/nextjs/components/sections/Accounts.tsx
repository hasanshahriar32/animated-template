/** accounts: business accounts: a hotel photo with four points and an Open an account button */
export default function Accounts() {
  return (
    <section id="accounts" data-8b-section="accounts">
      <figure className="ac-photo" data-8b-motion="stairReveal" data-8b-enter="82%">
        <img src="https://images.unsplash.com/photo-1772468237159-674f05233185?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8c3VpdGNhc2UlMjBjYXIlMjBib290fGVufDF8MHx8fDE3OTE1NzEwMTN8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=670&amp;q=60" width="1600" height="1067" alt="A driver lifts the boot for a guest with a suitcase outside a hotel" loading="lazy" />
      </figure>
      <div className="ac-text">
        <h2 className="m-text-2" data-8b-motion="stepRise" data-8b-enter="90%">Accounts for Offices, Hotels and Venues</h2>
        <p className="m-text-3" data-8b-motion="stepRise" data-8b-enter="90%">Book for staff and guests from one login, see every trip on one monthly invoice, and give reception a number that always answers.</p>
        <ul className="ac-list" data-8b-items="">
          <li data-8b-motion="stepRise" data-8b-enter="90%">
            <span className="ac-mark" aria-hidden="true" />
            <span className="m-text">Monthly invoices split by cost centre, project or room.</span>
          </li>
          <li data-8b-motion="stepRise" data-8b-enter="90%">
            <span className="ac-mark" aria-hidden="true" />
            <span className="m-text">Guests met at arrivals in their own name, the same way.</span>
          </li>
          <li data-8b-motion="stepRise" data-8b-enter="90%">
            <span className="ac-mark" aria-hidden="true" />
            <span className="m-text">A direct line for concierges and front desks.</span>
          </li>
          <li data-8b-motion="stepRise" data-8b-enter="90%">
            <span className="ac-mark" aria-hidden="true" />
            <span className="m-text">No minimum spend; open within two working days.</span>
          </li>
        </ul>
        {" "}
        <a className="m-btn" href="#contact">
          <span className="m-btn__label">Open an account</span>
        </a>
      </div>
    </section>
  );
}
