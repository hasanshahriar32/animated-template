/** studio: a pile of four studio photos that spreads to the corners, with address, opening days and a Plan a visit button (animation: scene:studio) */
export default function Studio() {
  return (
    <section id="studio" data-8b-section="studio">
      <div className="st-hold">
        <div className="st-stage">
          <ul className="st-photos" data-8b-items="" data-8b-fixed="4">
            <li className="st-photo m-photo">
              <img src="https://images.unsplash.com/photo-1790655570668-14c3ee11e93a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGFydGlzdCUyMHN0dWRpbyUyMHBhaW50JTIwYnJ1c2hlcyUyMGphcnN8ZW58MXwwfHx8MTc5MTU1NzA2MXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=420&amp;q=60" alt="Brushes of every size standing in two cups against a white wall" width="1600" height="1200" loading="lazy" />
            </li>
            <li className="st-photo m-photo">
              <img src="https://images.unsplash.com/photo-1785088561832-bc34d7ba0c58?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fGFydGlzdCUyMHN0dWRpbyUyMHBhaW50JTIwYnJ1c2hlcyUyMGphcnN8ZW58MXwwfHx8MTc5MTU1NzA2MXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=360&amp;q=60" alt="Jars of dark and red paint with wooden stirrers on a workbench" width="1600" height="1067" loading="lazy" />
            </li>
            <li className="st-photo m-photo">
              <img src="https://images.unsplash.com/photo-1766320635692-b4169023fe5a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fGFydGlzdCUyMHN0dWRpbyUyMHBhaW50JTIwYnJ1c2hlcyUyMGphcnN8ZW58MXwwfHx8MTc5MTU1NzA2MXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=350&amp;q=60" alt="Worn paintbrushes tied together with a red ribbon" width="1600" height="1067" loading="lazy" />
            </li>
            <li className="st-photo m-photo">
              <img src="https://images.unsplash.com/photo-1575904073279-976a6aeae57c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTZ8fHBvaW50ZWQlMjBwZW4lMjBjYWxsaWdyYXBoeXxlbnwxfDB8fHwxNzkxNTU3MDU4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=470&amp;q=60" alt="Calligraphy written in a circle on cream paper beside ink bottles" width="1600" height="1067" loading="lazy" />
            </li>
          </ul>
          <div className="st-copy">
            <h2 className="m-text-3" data-8b-motion="shade">Come round the workshop</h2>
            <p className="m-text-5">1 Example Street, a minute up from the Stade. Open Thursday to Saturday, ten till five, or by appointment. The kettle is usually on.</p>
            {" "}
            <a className="m-btn-3" href="#contact">
              <span className="m-btn__label">Plan a visit</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
