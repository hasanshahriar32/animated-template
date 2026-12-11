/** people: a photo of the two owners that assembles from slats, with a short bio each (animation: scene:people) */
export default function People() {
  return (
    <section id="people" data-8b-section="people" className="people">
      <div className="people__head">
        <h2 className="lockup lockup--left" data-8b-motion="lockup" data-8b-items=":scope > *">
          <span className="m-text-3">Two people</span>
          <span className="m-text-2">One drum</span>
          <span className="m-text-3">Kelham Island since 2019</span>
        </h2>
        <p className="people__intro m-text">Little Drum started as a five-kilo roaster in a garage on Neepsend Lane. The drum is bigger now; the two of us are the same.</p>
      </div>
      <div className="people__photo">
        <img src="https://images.unsplash.com/photo-1753351052277-a7ff634f0bd5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fGJhcmlzdGElMjBwb3J0cmFpdHxlbnwxfDB8fHwxNzkxNTY3Nzk2fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1060&q=60" alt="Tom and Hana in their aprons behind the counter" width="1600" height="900" loading="lazy" />
      </div>
      <div className="people__bios" data-8b-items=":scope > .people__bio">
        <div className="people__bio">
          <h3 className="m-text-2">Tom Ashworth</h3>
          <p className="m-text-3">The counter</p>
          <p className="m-text">Ten years behind other people's espresso machines before this one. Knows every regular's grind by heart.</p>
        </div>
        <div className="people__bio">
          <h3 className="m-text-2">Hana Pryce</h3>
          <p className="m-text-3">The roaster</p>
          <p className="m-text">Roasts every batch herself on Thursday mornings and visits the farms each harvest.</p>
        </div>
      </div>
    </section>
  );
}
