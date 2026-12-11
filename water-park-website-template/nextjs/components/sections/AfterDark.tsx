/** after-dark: Friday night session: head with a serif line, text and button beside four hours (19:00 to 22:30), each with a photo, title and sentence (animation: scene:after-dark) */
export default function AfterDark() {
  return (
    <section id="after-dark" data-8b-section="after-dark">
      <div className="dark__run">
        <div className="dark__stage wrap">
          <div className="dark__head">
            <p className="m-text-4 dark__serif">Fridays—</p>
            <h2 className="m-text-2 dark__title">After Dark</h2>
            <p className="m-text dark__text">Seven till eleven, over-18s only. The roof slides open, the lights go down and the slides glow from the inside.</p>
            {" "}
            <a className="m-btn" href="#visit">
              <span className="m-btn__label">Book a Friday</span>
            </a>
          </div>
          <ol className="dark__hours" data-8b-items=":scope > li" data-8b-fixed="4">
            <li className="dark__hour">
              <figure className="dark__photo">
                <img src="https://images.unsplash.com/photo-1632533269739-68d109b5900c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8bmlnaHQlMjBzd2ltfGVufDF8MHx8fDE3OTE0NzE1MzV8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=720&amp;q=60" alt="Two swimmers with orange and yellow floats in deep blue water at dusk" width="1600" height="1067" loading="lazy" />
              </figure>
              <div className="dark__copy">
                <p className="m-text-5 dark__time">
                  <time dateTime="19:00">19:00</time>
                </p>
                <h3 className="m-text-7">Doors at dusk</h3>
                <p className="m-text">The lagoon turns the colour of the sky and the floats come out.</p>
              </div>
            </li>
            <li className="dark__hour">
              <figure className="dark__photo">
                <img src="https://images.unsplash.com/photo-1722599324357-749ede5411c5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8cG9vbCUyMHBhcnR5JTIwbmlnaHQlMjBuZW9ufGVufDF8MHx8fDE3OTE0NzE1MzR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=810&amp;q=60" alt="A long outdoor pool at nightfall with red and green lights scattered over the deck" width="1600" height="1200" loading="lazy" />
              </figure>
              <div className="dark__copy">
                <p className="m-text-5 dark__time">
                  <time dateTime="20:00">20:00</time>
                </p>
                <h3 className="m-text-7">Lights over the lagoon</h3>
                <p className="m-text">Lamps around the deck, waves every ten minutes, a DJ in the lifeguard tower.</p>
              </div>
            </li>
            <li className="dark__hour">
              <figure className="dark__photo">
                <img src="https://images.unsplash.com/photo-1696104282336-b9f5341c4a33?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fHN3aW1taW5nJTIwcG9vbCUyMG5pZ2h0JTIwbGlnaHRzfGVufDF8MHx8fDE3OTE0NzE1MzJ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=810&amp;q=60" alt="Looping slide tubes lit warm orange against the night sky" width="1600" height="1068" loading="lazy" />
              </figure>
              <div className="dark__copy">
                <p className="m-text-5 dark__time">
                  <time dateTime="21:00">21:00</time>
                </p>
                <h3 className="m-text-7">Slides lit from inside</h3>
                <p className="m-text">Every tube on the tower glows, and the Kraken runs in the dark.</p>
              </div>
            </li>
            <li className="dark__hour">
              <figure className="dark__photo">
                <img src="https://images.unsplash.com/photo-1631831216148-e5d8472dc51c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fG5pZ2h0JTIwc3dpbXxlbnwxfDB8fHwxNzkxNDcxNTM1fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=810&amp;q=60" alt="A woman floating on her back in dark, still water" width="1600" height="1063" loading="lazy" />
              </figure>
              <div className="dark__copy">
                <p className="m-text-5 dark__time">
                  <time dateTime="22:30">22:30</time>
                </p>
                <h3 className="m-text-7">Last float</h3>
                <p className="m-text">Music off, lights low, one slow loop of the lazy river before the doors.</p>
              </div>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
