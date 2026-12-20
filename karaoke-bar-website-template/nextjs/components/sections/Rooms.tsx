/** rooms: four private rooms as wide photo cards with name, size and price per hour (demo: Booth, Velvet, Neon, Ballroom) (animation: scene:rooms) */
export default function Rooms() {
  return (
    <section id="rooms" data-8b-section="rooms">
      <div className="rm-head">
        <h2 className="m-text-3 rm-title" data-8b-motion="sing" data-8b-split="words" data-sing-from="color-4">Rooms for two <span className="rm-red">to thirty</span></h2>
        <p className="m-text rm-lead">Every room is soundproofed, with its own screen, two radio mics, a tablet for the queue and a button for the bar. Bring your people; we never seat strangers with you.</p>
      </div>
      <ol className="rm-list" data-8b-items="">
        <li className="rm-card">
          <figure className="rm-photo">
            <img src="https://images.unsplash.com/photo-1752342895348-9ee07aa9cd9f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTR8fHJlZCUyMHZlbHZldCUyMGJvb3RoJTIwYmFyfGVufDF8MHx8fDE3OTE0Njc2OTV8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1200&amp;q=60" alt="A curved pink velvet booth against a dark green wall" width="1600" height="1067" loading="lazy" />
          </figure>
          <div className="rm-info">
            <h3 className="m-text-6">The Booth</h3>
            <p className="m-text-4 rm-note">Pink velvet, green walls and a first song with nobody watching.</p>
            <p className="m-text-4 rm-size">2–5 singers · from £24 an hour</p>
          </div>
        </li>
        <li className="rm-card">
          <figure className="rm-photo">
            <img src="https://images.unsplash.com/photo-1559745618-9f6d04bcc068?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8cmVkJTIwdmVsdmV0JTIwYm9vdGglMjBiYXJ8ZW58MXwwfHx8MTc5MTQ2NzY5NXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1200&amp;q=60" alt="Red velvet booths and low lamps in a dim lounge" width="1600" height="1067" loading="lazy" />
          </figure>
          <div className="rm-info">
            <h3 className="m-text-6">The Velvet</h3>
            <p className="m-text-4 rm-note">Red booths, one long table and enough floor for a backing dance.</p>
            <p className="m-text-4 rm-size">6–12 singers · from £44 an hour</p>
          </div>
        </li>
        <li className="rm-card">
          <figure className="rm-photo">
            <img src="https://images.unsplash.com/photo-1760598742492-7ad941e658e5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8a2FyYW9rZSUyMHJvb20lMjBpbnRlcmlvcnxlbnwxfDB8fHwxNzkxNDY3NjkzfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1200&amp;q=60" alt="A room with neon lines on the ceiling, a small bar and a glossy floor" width="1600" height="1067" loading="lazy" />
          </figure>
          <div className="rm-info">
            <h3 className="m-text-6">The Neon</h3>
            <p className="m-text-4 rm-note">Its own bar, a ceiling of light that follows the beat and a floor you can see yourself in.</p>
            <p className="m-text-4 rm-size">8–14 singers · from £56 an hour</p>
          </div>
        </li>
        <li className="rm-card">
          <figure className="rm-photo">
            <img src="https://images.unsplash.com/photo-1770541025973-dfc3c4c23fad?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fHJlZCUyMHZlbHZldCUyMGJvb3RoJTIwYmFyfGVufDF8MHx8fDE3OTE0Njc2OTV8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1200&amp;q=60" alt="A long bar with red sofas, plants and warm lights in a large room" width="1600" height="1000" loading="lazy" />
          </figure>
          <div className="rm-info">
            <h3 className="m-text-6">The Ballroom</h3>
            <p className="m-text-4 rm-note">A private bar, a low riser and two screens. Ours all week, yours for the night.</p>
            <p className="m-text-4 rm-size">14–30 singers · from £120 an hour</p>
          </div>
        </li>
      </ol>
    </section>
  );
}
