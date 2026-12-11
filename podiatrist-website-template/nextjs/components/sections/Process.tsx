export default function Process() {
  return (
    <section id="visit" className="cell cell--lime" data-8b-section="process" aria-labelledby="visit-title">
      <div className="vi-head">
        <h2 className="m-text-2" id="visit-title">Your first visit, step by step</h2>
        <p className="m-text">No jargon and no surprises. This is exactly what happens in the hour you spend with us, and what you take home afterwards.</p>
      </div>
      <div className="vi-grid">
        <figure className="vi-photo">
          <img src="https://images.unsplash.com/photo-1706777227772-629b1cdb8a9f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8b3J0aG90aWN8ZW58MXwwfHx8MTc5MTU3MDMzNHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=920&amp;q=60" alt="A podiatrist kneeling to fit a support to a seated patient's foot" width="1200" height="800" loading="lazy" />
        </figure>
        <ol className="vi-steps" data-8b-items=":scope > li" data-8b-fixed="4">
          <li className="vi-step vi-step--1 m-surface">
            <span className="m-text-6">01</span>
            {" "}
            <div className="vi-step__body">
              <h3 className="m-text-3">Tell us where it hurts</h3>
              <p className="m-text">Fifteen unhurried minutes on your history, your shoes and what a normal week asks of your feet.</p>
            </div>
          </li>
          <li className="vi-step vi-step--2 m-surface">
            <div className="vi-circle">
              <img src="https://images.unsplash.com/photo-1746806942505-7215c07810ae?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8ZG9jdG9yJTIwZXhhbWluaW5nJTIwcGF0aWVudCUyMGxlZ3xlbnwxfDB8fHwxNzkxNTcwMjc4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=270&amp;q=60" alt="A podiatrist's hands checking both of a patient's feet" width="600" height="600" loading="lazy" />
            </div>
            {" "}
            <span className="m-text-6">02</span>
            {" "}
            <h3 className="m-text-3">We look, press and watch you walk</h3>
            <p className="m-text">A hands-on examination of joints, skin and circulation, then a short walk on the gait track so we see the problem under load.</p>
          </li>
          <li className="vi-step vi-step--3 m-surface">
            <div className="vi-circle">
              <img src="https://images.unsplash.com/photo-1633526543913-d30e3c230d1f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8cG9kaWF0cmlzdCUyMGV4YW1pbmluZyUyMGZvb3R8ZW58MXwwfHx8MTc5MTU3MDUyOXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=270&amp;q=60" alt="Cream being applied to a patient's foot on a treatment couch" width="600" height="600" loading="lazy" />
            </div>
            {" "}
            <span className="m-text-6">03</span>
            {" "}
            <h3 className="m-text-3">Treatment on the same day</h3>
            <p className="m-text">Nails, corns, calluses and most verrucas are treated in the same appointment, so you leave lighter on your feet than you arrived.</p>
          </li>
          <li className="vi-step vi-step--4 m-surface">
            <span className="m-text-6">04</span>
            {" "}
            <div className="vi-step__body">
              <h3 className="m-text-3">A plan you can keep up at home</h3>
              <p className="m-text">Exercises, footwear notes and a review in six weeks, written down and emailed the same evening.</p>
            </div>
          </li>
        </ol>
      </div>
      <div className="actions">
        <a className="m-btn" href="#contact">
          <span className="m-btn__label">Book an assessment</span>
          <span className="m-btn__cap" aria-hidden="true">
            <svg viewBox="0 0 16 16">
              <path d="M4 12 12 4M5 4h7v7" />
            </svg>
          </span>
        </a>
        {" "}
        <a className="m-btn-2" href="#prices">See the prices</a>
      </div>
    </section>
  );
}
