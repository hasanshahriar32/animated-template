/** notes: six guestbook notes as frosted cards drifting at three speeds over a night photo (animation: scene:notes) */
export default function Notes() {
  return (
    <section id="notes" data-8b-section="notes" aria-labelledby="notes-title">
      <div className="notes__stage">
        <img className="notes__photo" src="https://images.unsplash.com/photo-1675889336585-a50144866e5f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8YmVkJTIwd2luZG93JTIwbW91bnRhaW4lMjB2aWV3fGVufDF8MHx8fDE3OTE0MTMzNDl8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="" width="1600" height="1067" loading="lazy" />
        {" "}
        <div className="notes__head">
          <h2 className="m-text-3" id="notes-title">Left In<br /> The Guestbook</h2>
          <p className="m-text-6">Every stay has a paper guestbook by the bed. A few of the things people wrote in it this year.</p>
        </div>
        <ul className="notes__list" data-8b-items=":scope > li">
          <li className="m-surface-2 note">
            <blockquote>
              <p className="m-text">We meant to read. We lay on the deck until two and never opened a book.</p>
            </blockquote>
            <p className="m-text-5">Ines and Tom · Red Bench, February</p>
          </li>
          <li className="m-surface-2 note">
            <blockquote>
              <p className="m-text">My daughter asked why the sky at home is broken. I did not have a good answer.</p>
            </blockquote>
            <p className="m-text-5">Priya · Juniper Mesa, October</p>
          </li>
          <li className="m-surface-2 note">
            <blockquote>
              <p className="m-text">Snowed in for a day with a stove, a bath and Mara's soup. Best day of the year.</p>
            </blockquote>
            <p className="m-text-5">Daniel · Snowline, January</p>
          </li>
          <li className="m-surface-2 note">
            <blockquote>
              <p className="m-text">The sunset went on for so long over the salt that we ran out of things to say, which was the point.</p>
            </blockquote>
            <p className="m-text-5">Ruth and Ola · Salt Rim, May</p>
          </li>
          <li className="m-surface-2 note">
            <blockquote>
              <p className="m-text">Walt showed us Saturn's rings at midnight and then went to bed like it was nothing.</p>
            </blockquote>
            <p className="m-text-5">The Haddad family · Salt Rim, August</p>
          </li>
          <li className="m-surface-2 note">
            <blockquote>
              <p className="m-text">Third visit. I still do not know the wifi password and I am not asking.</p>
            </blockquote>
            <p className="m-text-5">Marcus · Snowline, March</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
