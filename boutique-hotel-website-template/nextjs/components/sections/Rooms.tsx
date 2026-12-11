/** rooms: a held full-screen stage of three room kinds: the next panel wipes in over the previous one while the heading line of room names slides and lights the current one (animation: scene:rooms) */
export default function Rooms() {
  return (
    <section id="rooms" className="rooms" data-8b-section="rooms">
      <p className="m-text-3 rooms__lede">Eleven rooms, no two alike, in three kinds of quiet.</p>
      <div className="rooms__track">
        <div className="rooms__stage">
          <h2 className="m-text-2 rooms__line"><span className="rooms__name">The sea rooms,</span> <span className="rooms__name">the harbour rooms,</span> <span className="rooms__name">the tower.</span></h2>
          <div className="rooms__panels" data-8b-items=":scope > article" data-8b-fixed="3">
            <article className="rooms__panel">
              <div className="rooms__ph">
                <picture>
                  <source media="(max-width: 640px)" srcSet="https://images.unsplash.com/photo-1783176337084-b1a3142cc55f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8YmVkJTIwYnklMjB0aGUlMjB3aW5kb3clMjBzZWF8ZW58MXwwfHx8MTc5MTM4MTI2MHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=640&amp;h=1386&amp;q=60" width="640" height="1386" />
                  <img src="https://images.unsplash.com/photo-1783176337084-b1a3142cc55f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8YmVkJTIwYnklMjB0aGUlMjB3aW5kb3clMjBzZWF8ZW58MXwwfHx8MTc5MTM4MTI2MHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="A long window seat with white cushions under a wide window onto the open sea at dusk" width="1600" height="1092" loading="lazy" />
                </picture>
              </div>
              <div className="rooms__facts m-surface">
                <h3 className="m-text-4 rooms__kind">Sea rooms · six</h3>
                <p className="m-text">A window seat as wide as the room and the open sea in it, from the pillows to the horizon. Shutters, linen, a shower in lime plaster.</p>
                <dl className="rooms__dl">
                  <div>
                    <dt className="m-text-4">Size</dt>
                    <dd>24–30 m²</dd>
                  </div>
                  <div>
                    <dt className="m-text-4">Sleeps</dt>
                    <dd>Two</dd>
                  </div>
                  <div>
                    <dt className="m-text-4">From</dt>
                    <dd>€240 a night</dd>
                  </div>
                </dl>
                {" "}
                <a className="m-link" href="#contact">Ask for a sea room</a>
              </div>
            </article>
            <article className="rooms__panel">
              <div className="rooms__ph">
                <picture>
                  <source media="(max-width: 640px)" srcSet="https://images.unsplash.com/photo-1765421617367-4b6f88423be9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8bWVkaXRlcnJhbmVhbiUyMGJlZHJvb218ZW58MXwwfHx8MTc5MTM4MTI1OHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=640&amp;h=1386&amp;q=60" width="640" height="1386" />
                  <img src="https://images.unsplash.com/photo-1765421617367-4b6f88423be9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8bWVkaXRlcnJhbmVhbiUyMGJlZHJvb218ZW58MXwwfHx8MTc5MTM4MTI1OHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="A reading corner with a blue armchair, framed photographs and an arched window onto the water" width="1600" height="1067" loading="lazy" />
                </picture>
              </div>
              <div className="rooms__facts m-surface">
                <h3 className="m-text-4 rooms__kind">Harbour rooms · four</h3>
                <p className="m-text">Arched windows over the basin and the boats, a reading corner, floors laid from the old roof. The livelier side of the house until about ten at night.</p>
                <dl className="rooms__dl">
                  <div>
                    <dt className="m-text-4">Size</dt>
                    <dd>22–26 m²</dd>
                  </div>
                  <div>
                    <dt className="m-text-4">Sleeps</dt>
                    <dd>Two, or three</dd>
                  </div>
                  <div>
                    <dt className="m-text-4">From</dt>
                    <dd>€190 a night</dd>
                  </div>
                </dl>
                {" "}
                <a className="m-link" href="#contact">Ask for a harbour room</a>
              </div>
            </article>
            <article className="rooms__panel">
              <div className="rooms__ph">
                <picture>
                  <source media="(max-width: 640px)" srcSet="https://images.unsplash.com/photo-1621626802138-544f167e2c7f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8cnVzdGljJTIwaG90ZWwlMjBzdWl0ZSUyMHN0b25lfGVufDF8MHx8fDE3OTEzODEyOTR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=640&amp;h=1386&amp;q=60" width="640" height="1386" />
                  <img src="https://images.unsplash.com/photo-1621626802138-544f167e2c7f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8cnVzdGljJTIwaG90ZWwlMjBzdWl0ZSUyMHN0b25lfGVufDF8MHx8fDE3OTEzODEyOTR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="A round stone bath under a skylight between walls of irregular limestone" width="1600" height="1067" loading="lazy" />
                </picture>
              </div>
              <div className="rooms__facts m-surface">
                <h3 className="m-text-4 rooms__kind">The tower · one suite</h3>
                <p className="m-text">The old weighing tower on two floors: a bed under the beams upstairs, a stone bath under the skylight below. Breakfast is carried up.</p>
                <dl className="rooms__dl">
                  <div>
                    <dt className="m-text-4">Size</dt>
                    <dd>48 m²</dd>
                  </div>
                  <div>
                    <dt className="m-text-4">Sleeps</dt>
                    <dd>Two</dd>
                  </div>
                  <div>
                    <dt className="m-text-4">From</dt>
                    <dd>€420 a night</dd>
                  </div>
                </dl>
                {" "}
                <a className="m-link" href="#contact">Ask for the tower</a>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
