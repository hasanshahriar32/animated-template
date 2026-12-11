/** for-groups: "Run a community group? Post an hour in five minutes.": a photo of a circle of chairs, a pitch, three points and a button */
export default function Groups() {
  return (
    <section id="groups" data-8b-section="for-groups">
      <div className="wrap groups__grid">
        <figure className="m-tab-2 groups__photo" data-8b-motion="rise" data-8b-enter="86%">
          <img loading="lazy" src="https://images.unsplash.com/photo-1555069855-e580a9adbf43?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Y29tbXVuaXR5JTIwbWVldGluZyUyMGNpcmNsZSUyMGNoYWlyc3xlbnwxfDB8fHwxNzkxNDU1NDM4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1380&amp;q=60" width="5640" height="3328" alt="A community group meeting on chairs in a circle on the grass" />
        </figure>
        <div className="groups__text">
          <h2 className="m-text-2">Run a community group? <span className="m-mark" data-8b-motion="highlight" data-8b-enter="86%">Post an hour</span> in five minutes.</h2>
          <p className="m-text-7">Tell us what needs doing, when and for how long. We send people who have said yes to exactly that, and we follow up so they come back.</p>
          <ul className="groups__points" data-8b-items=":scope > li">
            <li>
              <h3 className="m-text-3">Free for every group</h3>
              <p className="m-text">Registered charities, tenants' associations and three neighbours with a shed all post for free.</p>
            </li>
            <li>
              <h3 className="m-text-3">Checks done for you</h3>
              <p className="m-text">Where your work needs a PVG check, we arrange and pay for it before the first hour.</p>
            </li>
            <li>
              <h3 className="m-text-3">One named contact</h3>
              <p className="m-text">Morag, Dev or Shona answers your calls, not a ticketing system.</p>
            </li>
          </ul>
          {" "}
          <a data-8b-placeholder="email" className="m-btn" href="mailto:groups@sparehour.example">
            <span className="m-btn__label">Post an hour</span>
            <svg className="m-btn__icon" viewBox="0 0 12 12" aria-hidden="true">
              <path d="M3 9 9 3M4 3h5v5" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
