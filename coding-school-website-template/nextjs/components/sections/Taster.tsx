/** taster: a red disc that grows into a panel listing four taster evenings (animation: scene:taster) */
export default function Taster() {
  return (
    <section id="taster" data-8b-section="taster" aria-labelledby="taster-title">
      <div className="wrap">
        <div className="taster__head">
          <h2 id="taster-title" className="m-text-3">Not sure yet? Sit in on a real class first.</h2>
          <p className="m-text-6">Taster evenings are free, last two hours and are taught by the mentors you would learn from. Bring nothing; we lend laptops.</p>
        </div>
        <div className="taster__stage">
          <div className="taster__panel">
            <svg className="taster__mark" viewBox="0 0 40 16" aria-hidden="true">
              <path d="M0 8h37M30 1l7 7-7 7" />
            </svg>
            {" "}
            <div className="taster__content">
              <h3 className="m-text-7">Next taster evenings</h3>
              <ul className="dates" data-8b-items=":scope > li">
                <li className="date">
                  <p className="m-text-7 date__day">Tue 20 Oct</p>
                  <p className="m-text">18:30 on campus · Foundations with Dev</p>
                  {" "}
                  <a className="m-btn-2" href="#contact" aria-label="Book Tuesday 20 October">
                    <span className="m-btn-2__label">Book</span>
                  </a>
                </li>
                <li className="date">
                  <p className="m-text-7 date__day">Thu 29 Oct</p>
                  <p className="m-text">18:30 online · Interfaces with Ruth</p>
                  {" "}
                  <a className="m-btn-2" href="#contact" aria-label="Book Thursday 29 October">
                    <span className="m-btn-2__label">Book</span>
                  </a>
                </li>
                <li className="date">
                  <p className="m-text-7 date__day">Tue 10 Nov</p>
                  <p className="m-text">18:30 on campus · Data &amp; servers with Martin</p>
                  {" "}
                  <a className="m-btn-2" href="#contact" aria-label="Book Tuesday 10 November">
                    <span className="m-btn-2__label">Book</span>
                  </a>
                </li>
                <li className="date">
                  <p className="m-text-7 date__day">Sat 21 Nov</p>
                  <p className="m-text">10:00 studio morning · bring the kids</p>
                  {" "}
                  <a className="m-btn-2" href="#contact" aria-label="Book Saturday 21 November">
                    <span className="m-btn-2__label">Book</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
