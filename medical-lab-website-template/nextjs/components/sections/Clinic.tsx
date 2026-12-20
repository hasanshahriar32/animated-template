/** clinic: a wide clinic photo, then two ways to give blood: in the clinic or at home */
export default function Clinic() {
  return (
    <section id="clinic" data-8b-section="clinic">
      <div className="slab cl__slab">
        <div className="cl__photo">
          <img data-8b-motion="drift" src="https://images.unsplash.com/photo-1665231795856-769fb08a90bc?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8bW9kZXJuJTIwY2xpbmljJTIwaW50ZXJpb3J8ZW58MXwwfHx8MTc5MTQ3MTI0OXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60" alt="A calm treatment room with warm wood shelving, a wall light and a couch" width="1600" height="1064" loading="lazy" />
        </div>
        <div className="cl__head">
          <h2 className="m-text-2 cl__title">The clinic, or your kitchen table.</h2>
          <p className="m-text cl__intro">Two ways to give blood, the same lab and the same doctor afterwards. Choose whichever fits the week.</p>
        </div>
        <div className="cl__cards" data-8b-items="">
          <article className="cl__card m-surface">
            <div className="cl__card-text">
              <h3 className="m-text-5">In the clinic</h3>
              <p className="m-text">Walk in any day or book a ten-minute slot. Most draws take less time than the coffee you bring.</p>
              <a className="m-link" href="#contact">Book a clinic slot</a>
            </div>
            <div className="cl__thumb">
              <img src="https://images.unsplash.com/photo-1615461066159-fea0960485d5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8cGhsZWJvdG9taXN0JTIwYmxvb2QlMjBkcmF3JTIwYXJtfGVufDF8MHx8fDE3OTE0NzExNjN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=440&q=60" alt="A nurse in white gloves drawing blood from a patient's arm" width="1600" height="914" loading="lazy" />
            </div>
          </article>
          <article className="cl__card m-surface">
            <div className="cl__card-text">
              <h3 className="m-text-5">At home</h3>
              <p className="m-text">A nurse visits from £49 inside the M25, or a finger-prick kit comes by post for the panels that allow it.</p>
              <a className="m-link" href="#contact">Book a home visit</a>
            </div>
            <div className="cl__thumb">
              <img src="https://images.unsplash.com/photo-1685485276223-0bb0226dcca8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8ZmluZ2VyJTIwcHJpY2slMjBibG9vZCUyMHRlc3R8ZW58MXwwfHx8MTc5MTQ3MTI1MHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=440&q=60" alt="Hands using a finger-prick lancet at a wooden kitchen table" width="1600" height="1228" loading="lazy" />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
