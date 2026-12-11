/** capstones: three project cards that stack as you scroll (animation: scene:projects) */
export default function Projects() {
  return (
    <section id="projects" data-8b-section="capstones" aria-labelledby="projects-title">
      <div className="wrap">
        <div className="projects__head">
          <h2 id="projects-title" className="m-text-3">Capstones that are still running.</h2>
          <p className="m-text-6">In the last five weeks, four graduates take on one real client from Sheffield. Three from last year, all still in daily use:</p>
        </div>
        <div className="proj-stack" data-8b-items=":scope > .proj" data-8b-fixed="3">
          <article className="proj proj--1">
            <figure className="proj__photo">
              <img src="https://images.unsplash.com/photo-1732194438313-40cb4261f49b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGZvb2QlMjBiYW5rJTIwdm9sdW50ZWVyc3xlbnwxfDB8fHwxNzkxNTcxMDg3fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=910&q=60" width="7079" height="4722" alt="Volunteers sort tins and fresh food at a food bank table" loading="lazy" />
            </figure>
            <div className="proj__text">
              <p className="m-text-4">Abbeydale Food Bank · capstone 2025</p>
              <h3 className="m-text-7">A volunteer rota that fills itself</h3>
              <p className="m-text">Volunteers swap shifts from their phones, and the coordinator hears about a gap only when nobody has taken it. She got her Sunday evenings back.</p>
              <p className="m-text-4 proj__still">Used by 140 volunteers</p>
            </div>
          </article>
          <article className="proj proj--2">
            <figure className="proj__photo">
              <img src="https://images.unsplash.com/photo-1785225490748-61f2199534e1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8Y29tbXVuaXR5JTIwY2hvaXIlMjByZWhlYXJzYWx8ZW58MXwwfHx8MTc5MTU3MTA4OXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=910&q=60" width="8256" height="5504" alt="A male voice choir in blue blazers sings beside an organ" loading="lazy" />
            </figure>
            <div className="proj__text">
              <p className="m-text-4">Heeley Male Voice Choir · capstone 2025</p>
              <h3 className="m-text-7">Concert tickets without the spreadsheet</h3>
              <p className="m-text">Seats picked on a plan of the chapel, payments that reconcile themselves and a door list the treasurer can print. Forty-two singers, no complaints so far.</p>
              <p className="m-text-4 proj__still">Sold out three concerts</p>
            </div>
          </article>
          <article className="proj proj--3">
            <figure className="proj__photo">
              <img src="https://images.unsplash.com/photo-1627730328093-f65d41a74f56?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MjF8fGFsbG90bWVudCUyMHZlZ2V0YWJsZSUyMHBsb3QlMjBnYXJkZW5lcnxlbnwxfDB8fHwxNzkxNTcyNDE1fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=910&q=60" width="6240" height="4160" alt="Bean poles and raised beds on an allotment beside a small shed" loading="lazy" />
            </figure>
            <div className="proj__text">
              <p className="m-text-4">Ridgeway Road Allotments · capstone 2025</p>
              <h3 className="m-text-7">A waiting list anyone can check</h3>
              <p className="m-text">Two hundred households on a list that used to live in one man's notebook. Everyone can now see where they stand, and the notebook has retired too.</p>
              <p className="m-text-4 proj__still">Checked weekly by 200 households</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
