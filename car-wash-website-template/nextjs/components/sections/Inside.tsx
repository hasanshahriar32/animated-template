/** interiors: a heading with a booking button held on the left while five interior photos slide across from the right (animation: scene:inside) */
export default function Inside() {
  return (
    <section id="inside" className="l-foam" data-8b-section="interiors" aria-labelledby="inside-title">
      <div className="inside__stage">
        <div className="inside__head">
          <h2 className="m-text-3" id="inside-title">Inside, too</h2>
          <p className="m-text-6">Valets happen in the covered bay, seat by seat and seam by seam. Your car comes back smelling of nothing at all.</p>
          {" "}
          <a className="m-btn" href="#book">
            <span className="m-btn__label">Book a valet</span>
            <svg className="m-btn__icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12h13M13 6l6 6-6 6" />
            </svg>
          </a>
        </div>
        <div className="inside__rail">
          <ul className="inside__track" data-8b-items=":scope > li">
            <li className="inside__card">
              <figure className="m-frame">
                <img src="https://images.unsplash.com/photo-1771491237209-b89bc7290588?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8Y2FyJTIwaW50ZXJpb3IlMjBjbGVhbmluZ3xlbnwxfDB8fHwxNzkxNTcwMzczfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1260&amp;q=60" alt="A detailing brush working dust out of a dashboard" width="1600" height="900" loading="lazy" />
              </figure>
              <h3 className="m-text-5">Dash and trims</h3>
              <p className="m-text">Brushed into every seam, vents steamed, plastics left matt rather than greasy.</p>
            </li>
            <li className="inside__card">
              <figure className="m-frame">
                <img src="https://images.unsplash.com/photo-1746079074522-2b14240d932c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Y2FyJTIwc2VhdCUyMGNsZWFuaW5nJTIwdXBob2xzdGVyeXxlbnwxfDB8fHwxNzkxNTcwNTA4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1060&amp;q=60" alt="A valeter cleaning a front seat from the open door" width="1600" height="1067" loading="lazy" />
              </figure>
              <h3 className="m-text-5">Front seats</h3>
              <p className="m-text">Fabric shampooed and extracted; leather cleaned, then fed so it doesn't crack.</p>
            </li>
            <li className="inside__card">
              <figure className="m-frame">
                <img src="https://images.unsplash.com/photo-1789122848497-1538bd70d8ca?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8Y2FyJTIwaW50ZXJpb3IlMjBjbGVhbmluZ3xlbnwxfDB8fHwxNzkxNTcwMzczfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1060&amp;q=60" alt="A gloved hand with a spray bottle beside a door card" width="1600" height="1067" loading="lazy" />
              </figure>
              <h3 className="m-text-5">Glass and door cards</h3>
              <p className="m-text">Streak-free inside glass, door pockets emptied, handles and switches wiped.</p>
            </li>
            <li className="inside__card">
              <figure className="m-frame">
                <img src="https://images.unsplash.com/photo-1602794351477-4b0a974fd386?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8Y2FyJTIwc2VhdCUyMGNsZWFuaW5nJTIwdXBob2xzdGVyeXxlbnwxfDB8fHwxNzkxNTcwNTA4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=950&amp;q=60" alt="A clean rear bench seat seen through the open door" width="1600" height="1200" loading="lazy" />
              </figure>
              <h3 className="m-text-5">Rear bench and child seats</h3>
              <p className="m-text">Crumbs out of every crease; child seats taken out, cleaned and refitted.</p>
            </li>
            <li className="inside__card">
              <figure className="m-frame">
                <img src="https://images.unsplash.com/photo-1672658074730-c09b9e739cf6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Y2FyJTIwc2VhdCUyMGNsZWFuaW5nJTIwdXBob2xzdGVyeXxlbnwxfDB8fHwxNzkxNTcwNTA4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1060&amp;q=60" alt="Steam rising inside a car with orange seats" width="1600" height="1067" loading="lazy" />
              </figure>
              <h3 className="m-text-5">Steam and odour</h3>
              <p className="m-text">Steam through the vents and footwells, then a treatment that removes smells rather than covering them.</p>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
