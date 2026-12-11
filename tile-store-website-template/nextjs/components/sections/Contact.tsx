/** contact: "Come and stand on them" with a showroom photo, address with directions, hours, phone and email on a grid with yellow and red fields (animation: scene:contact) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact" aria-labelledby="contact-title">
      <div className="ct__edge" aria-hidden="true" />
      <div className="ct__head">
        <h2 id="contact-title" className="ct__title m-text-3"><span className="line">Come and</span> <span className="line">stand on them</span></h2>
        <p className="m-text">Every tile we sell is laid on a wall or a floor in the showroom, next to a table of squared paper and a kettle.</p>
      </div>
      <figure className="ct__photo">
        <img src="https://images.unsplash.com/photo-1720414574239-19b692165d47?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fHRpbGUlMjBzYW1wbGVzfGVufDF8MHx8fDE3OTE1Njc4NTN8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=860&amp;q=60" alt="A showroom wall of tile panels: metro, hexagon and herringbone in blues, greys, black and terracotta" width="5472" height="3648" loading="lazy" />
      </figure>
      <address className="ct__addr m-text">
        <span className="m-text-2">Showroom</span>
        <span>1 Example Street<br />Belfast BT1 0ZZ</span>
        <a data-8b-placeholder="map" className="m-link" href="https://www.google.com/maps/search/?api=1&amp;query=Belfast">Directions</a>
      </address>
      <dl className="ct__hours m-text">
        <dt>Mon–Fri</dt>
        <dd>9:00–17:30</dd>
        <dt>Saturday</dt>
        <dd>9:00–16:00</dd>
        <dt>Sunday</dt>
        <dd>Closed</dd>
      </dl>
      <div className="ct__call m-text">
        <a data-8b-placeholder="phone" className="m-link" href="tel:+442890000000">028 9000 0000</a>
        <a data-8b-placeholder="email" className="m-link" href="mailto:hello@tegel.example">hello@tegel.example</a>
      </div>
      <div className="ct__yellow" aria-hidden="true">
        <span className="fill" />
      </div>
      <div className="ct__red" aria-hidden="true">
        <span className="fill" />
      </div>
    </section>
  );
}
