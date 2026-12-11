/** makers: three potters as portraits that deal out of a fanned stack (animation: scene:makers) */
export default function Makers() {
  return (
    <section id="makers" data-8b-section="makers" aria-labelledby="makers-title">
      <div className="mk-grid cols">
        <div className="mk-head">
          <h2 className="mk-title m-text-2" id="makers-title">Three pairs of hands</h2>
          <p className="m-text">Fettle is three potters and a kiln. Whoever answers your email is also the one who will make your plates.</p>
        </div>
        <ul className="mk-list" data-8b-items=":scope > .mk-person" data-8b-fixed="3">
          <li className="mk-person">
            <div className="mk-photo">
              <img src="https://images.unsplash.com/photo-1699391197134-fa0235ac22d5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fGNlcmFtaWNpc3QlMjBzdHVkaW8lMjBwb3J0cmFpdHxlbnwxfDF8fHwxNzkxNDE0NDc4fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=290&q=60" alt="Ruth Ainsley painting a white vase at her bench" width="1600" height="2400" loading="lazy" />
            </div>
            <div className="mk-text">
              <p className="m-text-4">Founder, thrower</p>
              <h3 className="m-text-6">Ruth Ainsley</h3>
              <p className="m-text-5">Ten years making for other people's restaurants before opening Fettle. Throws every dinner plate we sell.</p>
            </div>
          </li>
          <li className="mk-person">
            <div className="mk-photo">
              <img src="https://images.unsplash.com/photo-1713652463814-545a8f6c9cfe?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGNlcmFtaWNpc3QlMjBzdHVkaW8lMjBwb3J0cmFpdHxlbnwxfDF8fHwxNzkxNDE0NDc4fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=260&q=60" alt="Dev Mistry shaping a clay piece in the studio" width="1600" height="2397" loading="lazy" />
            </div>
            <div className="mk-text">
              <p className="m-text-4">Glazes and kilns</p>
              <h3 className="m-text-6">Dev Mistry</h3>
              <p className="m-text-5">A chemist by training. Mixes our four glazes and loads every firing, and is still chasing the perfect red.</p>
            </div>
          </li>
          <li className="mk-person">
            <div className="mk-photo">
              <img src="https://images.unsplash.com/photo-1673252413454-162352c3df01?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8Y2VyYW1pY2lzdCUyMHN0dWRpbyUyMHBvcnRyYWl0fGVufDF8MXx8fDE3OTE0MTQ0Nzh8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=290&q=60" alt="Hana Kowalska in an apron at a table full of pieces" width="1600" height="2400" loading="lazy" />
            </div>
            <div className="mk-text">
              <p className="m-text-4">Classes</p>
              <h3 className="m-text-6">Hana Kowalska</h3>
              <p className="m-text-5">Runs the evening classes and the open studio. Has taught more than two thousand people to centre clay.</p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
