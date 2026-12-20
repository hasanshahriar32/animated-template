/** rooms: four rooms on one pinned screen: each photo wipes up over the last, with a caption and a marker beside its name in a list (animation: scene:rooms) */
export default function Rooms() {
  return (
    <section id="rooms" className="rooms" data-8b-section="rooms">
      <div className="rooms__stage">
        <div className="rooms__head">
          <h2 className="m-text-3">Where you sleep</h2>
          <p className="m-text-6">Every room is plain, warm and quiet. Linen, towels and a hot-water bottle are on the bed when you arrive.</p>
        </div>
        <ol className="rooms__list" data-8b-items="" data-8b-fixed="4">
          <li className="room">
            <figure className="room__media">
              <img src="https://images.unsplash.com/photo-1766050298155-c3ac96e98df1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8c21hbGwlMjBodXQlMjBieSUyMGxha2V8ZW58MXwwfHx8MTc5MTQ2Mjk0OXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60" alt="A small timber boathouse on stilts over a still lake, autumn woods behind" width="1600" height="900" loading="lazy" />
            </figure>
            <h3 className="m-text-5 room__name">
              <span className="room__mark" aria-hidden="true" />
              <span className="room__label">The Boathouse</span>
            </h3>
            <div className="room__text">
              <p className="m-text-2">Sleeps two, shared bathroom</p>
              <p className="m-text-4">Two single rooms over the water, with the tarn moving under the floorboards.</p>
            </div>
          </li>
          <li className="room">
            <figure className="room__media">
              <img src="https://images.unsplash.com/photo-1743388443637-b594b855afbb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8c2ltcGxlJTIwd29vZGVuJTIwYmVkcm9vbSUyMGNhYmluJTIwd2luZG93fGVufDF8MHx8fDE3OTE0NjI5NDR8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60" alt="A white bed under a wide window full of bare trees" width="1600" height="1067" loading="lazy" />
            </figure>
            <h3 className="m-text-5 room__name">
              <span className="room__mark" aria-hidden="true" />
              <span className="room__label">Forest Rooms</span>
            </h3>
            <div className="room__text">
              <p className="m-text-2">Eight single rooms, basin in each</p>
              <p className="m-text-4">A row of small rooms facing the trees, each with a bed, a chair and a window you can open.</p>
            </div>
          </li>
          <li className="room">
            <figure className="room__media">
              <img src="https://images.unsplash.com/photo-1761551250944-b415df375483?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8c2ltcGxlJTIwd29vZGVuJTIwYmVkcm9vbSUyMGNhYmluJTIwd2luZG93fGVufDF8MHx8fDE3OTE0NjI5NDR8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60" alt="An attic room of warm pine boards, low sun coming through a gable window" width="1600" height="1195" loading="lazy" />
            </figure>
            <h3 className="m-text-5 room__name">
              <span className="room__mark" aria-hidden="true" />
              <span className="room__label">The Loft</span>
            </h3>
            <div className="room__text">
              <p className="m-text-2">Sleeps six, for friends or groups</p>
              <p className="m-text-4">A long attic under the beams, with six beds and the morning sun at the gable end.</p>
            </div>
          </li>
          <li className="room">
            <figure className="room__media">
              <img src="https://images.unsplash.com/photo-1661698050269-6aa330158146?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8c2ltcGxlJTIwd29vZGVuJTIwYmVkcm9vbSUyMGNhYmluJTIwd2luZG93fGVufDF8MHx8fDE3OTE0NjI5NDR8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60" alt="A dark log room with a hanging lamp and a window onto a lake shore" width="1600" height="1067" loading="lazy" />
            </figure>
            <h3 className="m-text-5 room__name">
              <span className="room__mark" aria-hidden="true" />
              <span className="room__label">The Barn Room</span>
            </h3>
            <div className="room__text">
              <p className="m-text-2">Our only double, with a stove</p>
              <p className="m-text-4">Thick log walls, a stove and one window onto the lake. Booked first, every season.</p>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
