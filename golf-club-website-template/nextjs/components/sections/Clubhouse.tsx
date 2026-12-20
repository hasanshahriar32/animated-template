/** clubhouse: three photo cards (dining room, bar, rooms upstairs) and a row of opening hours */
export default function Clubhouse() {
  return (
    <section id="clubhouse" data-8b-section="clubhouse">
      <div className="ch-head grid12 wrap">
        <h2 className="ch-label m-text-2">Clubhouse</h2>
        <p className="ch-lead m-text-3" data-8b-motion="rise" data-8b-split="lines">The Long Room looks straight down the eighteenth. Lunch from noon, supper on Fridays, and the bar stays open until the last group is in.</p>
      </div>
      <ul className="ch-rooms grid12 wrap" data-8b-items="" data-8b-fixed="3">
        <li className="ch-room">
          <figure className="ch-frame" data-8b-motion="unroll">
            <img src="https://images.unsplash.com/photo-1660488460871-af2f3b11cb49?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Y2x1YmhvdXNlJTIwaW50ZXJpb3IlMjB3b29kfGVufDF8MHx8fDE3OTE1NzExNDB8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1040&q=60" width="1600" height="1048" alt="A long timber-roofed room with a hanging fireplace, low sofas and tall windows along one side" loading="lazy" />
          </figure>
          <div className="ch-cap">
            <h3 className="m-text-5">The Long Room</h3>
            <p className="m-text-2">Breakfast from seven, lunch from noon, supper on Friday evenings. Sixty seats along the window.</p>
          </div>
        </li>
        <li className="ch-room">
          <figure className="ch-frame" data-8b-motion="unroll">
            <img src="https://images.unsplash.com/photo-1629808222864-282aa0cb3ae0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8cGludCUyMGJlZXIlMjBwdWJ8ZW58MXwxfHx8MTc5MTU3MTE3NHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=410&q=60" width="1600" height="2400" alt="A pint glass filling under a brass beer tap" loading="lazy" />
          </figure>
          <div className="ch-cap">
            <h3 className="m-text-5">The bar</h3>
            <p className="m-text-2">Three cask ales, one brewed for the club down the coast. Open until the last group is in.</p>
          </div>
        </li>
        <li className="ch-room">
          <figure className="ch-frame" data-8b-motion="unroll">
            <img src="https://images.unsplash.com/photo-1712824253095-208f18f8c313?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8Y2x1YmhvdXNlJTIwaW50ZXJpb3IlMjB3b29kfGVufDF8MHx8fDE3OTE1NzExNDB8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=740&q=60" width="1600" height="1052" alt="A wood-panelled room with a table, chairs and a row of windows letting in low sun" loading="lazy" />
          </figure>
          <div className="ch-cap">
            <h3 className="m-text-5">Rooms upstairs</h3>
            <p className="m-text-2">Four rooms for golfers staying the weekend, from £95 a night with breakfast.</p>
          </div>
        </li>
      </ul>
      <dl className="ch-hours grid12 wrap m-text-2" data-8b-items="">
        <div>
          <dt>Clubhouse</dt>
          <dd>7:00 – 21:00 daily</dd>
        </div>
        <div>
          <dt>Kitchen</dt>
          <dd>8:00 – 16:00, Fridays until 21:00</dd>
        </div>
        <div>
          <dt>Pro shop</dt>
          <dd>7:00 – 18:00 daily</dd>
        </div>
      </dl>
    </section>
  );
}
