/** hosts: a car park photo cut into slats beside a pitch for hosts: three points and a survey button (animation: scene:hosts) */
export default function Hosts() {
  return (
    <section id="hosts" data-8b-section="hosts">
      <div className="l-wrap l-bento ho__grid">
        <figure className="ho__photo">
          <img src="https://images.unsplash.com/photo-1623504840130-26bfc6381460?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fHBhcmtpbmclMjBsb3QlMjBhZXJpYWx8ZW58MXwwfHx8MTc5MTQ3MDk5Nnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=1350&q=60" width="1400" height="788" alt="A car park seen from directly above, rows of marked bays between lamp posts" loading="lazy" data-8b-copies="6" />
        </figure>
        <div className="m-surface ho__head">
          <h2 className="m-text-2">Host a hub</h2>
          <p className="m-text-5">Supermarkets, gyms, hotels and councils: we turn the bays you already have into a reason to visit.</p>
        </div>
        <div className="m-surface ho__point ho__point--a">
          <h3 className="m-text-3">Visitors who stay</h3>
          <p className="m-text">Drivers stay twenty to forty minutes and spend while they wait.</p>
        </div>
        <div className="m-surface ho__point ho__point--b">
          <h3 className="m-text-3">We fund it</h3>
          <p className="m-text">Grid connection, build, insurance and upkeep are ours, on a fifteen-year lease.</p>
        </div>
        <div className="m-surface ho__point ho__point--c">
          <h3 className="m-text-3">A share of every kWh</h3>
          <p className="m-text">Paid monthly, with a live view of every bay on your site.</p>
        </div>
        <div className="m-surface-2 ho__cta">
          <p className="m-text">A site survey takes one visit and costs you nothing.</p>
          <a className="m-btn-2" href="#contact">
            <span className="m-btn-2__label">Book a site survey</span>
          </a>
        </div>
      </div>
    </section>
  );
}
