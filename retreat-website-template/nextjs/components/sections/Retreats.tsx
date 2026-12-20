/** retreats: a horizontal track of five retreat cards with photo, kind, name, text, dates and price, after an intro (animation: scene:retreats) */
export default function Retreats() {
  return (
    <section id="retreats" className="retreats" data-8b-section="retreats" data-8b-box="retreats">
      <div className="retreats__stage">
        <div className="retreats__track" data-8b-items="" data-8b-box="retreats-track@section">
          <div className="retreats__intro">
            <h2 className="m-text-3">Retreats, 2026–27</h2>
            <p className="m-text-4">From a weekend to ten days, all taught in plain English.</p>
            <p className="m-text-6 retreats__note">A third of the places each season go at whatever you can pay. Prices cover your room, every meal and the teaching.</p>
          </div>
          <article className="retreat">
            <figure className="retreat__photo">
              <img src="https://images.unsplash.com/photo-1660304267177-43b753da427c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8bWVkaXRhdGlvbiUyMGN1c2hpb24lMjB3aW5kb3clMjBsaWdodHxlbnwxfDF8fHwxNzkxNDYyODg5fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=560&q=60" alt="A single round meditation cushion on a woven floor in front of a low window" width="1600" height="2356" loading="lazy" />
            </figure>
            <div className="m-surface retreat__card">
              <p className="m-text-2 retreat__kind">A weekend for beginners</p>
              <h3 className="m-text-5">First Sit</h3>
              <p className="m-text-6">Instructions from the very beginning, short sittings, long walks and a teacher to ask anything.</p>
              <ul className="m-text-6 retreat__facts">
                <li>2 nights, Friday to Sunday</li>
                <li>6–8 Nov, 4–6 Dec, 15–17 Jan</li>
                <li>from £240 with all meals</li>
              </ul>
              {" "}
              <a className="m-link" href="#enquiry">Book First Sit</a>
            </div>
          </article>
          <article className="retreat">
            <figure className="retreat__photo">
              <img src="https://images.unsplash.com/photo-1673083636122-107bf34f8db7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8bWlzdHklMjBmb3Jlc3QlMjBtb3JuaW5nfGVufDF8MXx8fDE3OTE0NjI4OTR8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=560&q=60" alt="Bare trees standing in thick fog in a quiet wood" width="1600" height="2133" loading="lazy" />
            </figure>
            <div className="m-surface retreat__card">
              <p className="m-text-2 retreat__kind">Silent retreat</p>
              <h3 className="m-text-5">Five Days Quiet</h3>
              <p className="m-text-6">Silence from the first evening, a short talk with a teacher each day and the lake at every break.</p>
              <ul className="m-text-6 retreat__facts">
                <li>5 nights, Sunday to Friday</li>
                <li>22–27 Nov, 21–26 Feb</li>
                <li>from £620, room and board</li>
              </ul>
              {" "}
              <a className="m-link" href="#enquiry">Book Five Days Quiet</a>
            </div>
          </article>
          <article className="retreat">
            <figure className="retreat__photo">
              <img src="https://images.unsplash.com/photo-1760406312450-7385637877f8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8d2Fsa2luZyUyMGFsb25lJTIwbGFrZSUyMHNob3JlJTIwZm9nfGVufDF8MXx8fDE3OTE0NjI4OTl8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=560&q=60" alt="A woman walking alone along a pebble shore towards mountains" width="1600" height="2400" loading="lazy" />
            </figure>
            <div className="m-surface retreat__card">
              <p className="m-text-2 retreat__kind">Walking practice</p>
              <h3 className="m-text-5">Lake Walks</h3>
              <p className="m-text-6">Slow walking on the shore path and the fell above it. On dry days we sit outdoors.</p>
              <ul className="m-text-6 retreat__facts">
                <li>3 nights, Thursday to Sunday</li>
                <li>11–14 Mar, 8–11 Apr</li>
                <li>from £380, packed lunches too</li>
              </ul>
              {" "}
              <a className="m-link" href="#enquiry">Book Lake Walks</a>
            </div>
          </article>
          <article className="retreat">
            <figure className="retreat__photo">
              <img src="https://images.unsplash.com/photo-1739379930431-fb710a7ffc09?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8c25vd3klMjBtb3VudGFpbiUyMGh1dCUyMHdpbnRlcnxlbnwxfDF8fHwxNzkxNDYyOTA1fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=560&q=60" alt="A log cabin deep in snow, a single lit window under the drifted roof" width="1600" height="2240" loading="lazy" />
            </figure>
            <div className="m-surface retreat__card">
              <p className="m-text-2 retreat__kind">For those who have sat before</p>
              <h3 className="m-text-5">The Long Quiet</h3>
              <p className="m-text-6">Ten days, one timetable and the house snowed in more years than not.</p>
              <ul className="m-text-6 retreat__facts">
                <li>10 nights in deep winter</li>
                <li>2–12 Jan 2027</li>
                <li>from £1,150, everything included</li>
              </ul>
              {" "}
              <a className="m-link" href="#enquiry">Book The Long Quiet</a>
            </div>
          </article>
          <article className="retreat">
            <figure className="retreat__photo">
              <img src="https://images.unsplash.com/photo-1730619359232-44be13a71b9a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8dGVhJTIwYm93bCUyMGhhbmRzfGVufDF8MXx8fDE3OTE0NjI5MTB8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=560&q=60" alt="Two hands holding a glazed green tea bowl against a dark jumper" width="1600" height="2843" loading="lazy" />
            </figure>
            <div className="m-surface retreat__card">
              <p className="m-text-2 retreat__kind">A day, no stay</p>
              <h3 className="m-text-5">Saturday Practice</h3>
              <p className="m-text-6">Come up for the day: two sittings, a talk and lunch at the long table.</p>
              <ul className="m-text-6 retreat__facts">
                <li>10:00 to 16:00</li>
                <li>first Saturday of each month</li>
                <li>£45, lunch included</li>
              </ul>
              {" "}
              <a className="m-link" href="#enquiry">Book Saturday Practice</a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
