/** clubhouse: a large photo and the clubhouse text with bar and kitchen hours, which swap sides as you scroll (animation: scene:clubhouse) */
export default function Clubhouse() {
  return (
    <section id="clubhouse" data-8b-section="clubhouse" aria-labelledby="clubhouse-title">
      <div className="ch-grid" data-8b-box="clubhouse-m2@section">
        <figure className="ch-photo" data-8b-box="clubhouse-m1@section">
          <img src="https://images.unsplash.com/photo-1750858285986-0b757674b0d4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8dGVubmlzJTIwY291cnQlMjBzd2VlcGluZyUyMGJydXNoJTIwY2xheXxlbnwxfDB8fHwxNzkxNDY2ODQzfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1060&amp;q=60" width="1600" height="1067" alt="A member sweeping the white lines of a clay court with a wide broom" loading="lazy" />
        </figure>
        <div className="ch-copy" data-8b-box="clubhouse-m3@section">
          <h2 className="m-text-2" id="clubhouse-title">The kiln house</h2>
          <p className="m-text-4">The brickworks office is now our bar, kitchen and changing rooms, with a terrace that faces The Chimney.</p>
          <p className="m-text">At nine every evening the last players drag their court and sweep its lines. It is the club's oldest rule, and somehow the best part of the night.</p>
          <dl className="ch-hours">
            <div>
              <dt className="m-text">Bar, Mon–Thu</dt>
              <dd className="m-text">17:00–22:30</dd>
            </div>
            <div>
              <dt className="m-text">Bar, Fri</dt>
              <dd className="m-text">16:00–23:00</dd>
            </div>
            <div>
              <dt className="m-text">Bar, Sat–Sun</dt>
              <dd className="m-text">10:00–22:00</dd>
            </div>
            <div>
              <dt className="m-text">Kitchen</dt>
              <dd className="m-text">Until 21:00 daily</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
