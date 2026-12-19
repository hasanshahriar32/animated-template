/** growers: three growers, each with a photo, a line and four facts (animation: scene:growers) */
export default function Growers() {
  return (
    <section id="growers" className="x-wrap" data-8b-section="growers">
      <span className="g-drop" aria-hidden="true" data-8b-motion="drip">
        <span className="m-drop" />
      </span>
      {" "}
      <div className="g-head">
        <h2 className="m-text-2" data-8b-motion="ink">Who grew it</h2>
        <p className="m-text">Three growers send most of what we press. We know their fields, their weather and the week their fruit turns, and the board changes when they say so.</p>
      </div>
      <div className="g-list" data-8b-items="">
        <article className="g-row">
          <figure className="g-photo">
            <img src="https://images.unsplash.com/photo-1774244764206-97b9736e7786?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Y2l0cnVzJTIwb3JjaGFyZHxlbnwxfDF8fHwxNzkxNTY3Nzk5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=560&amp;q=60" width="1600" height="2187" alt="Ripe oranges among dark green leaves on the tree" loading="lazy" data-8b-copies="5" />
          </figure>
          <div className="g-text">
            <h3 className="g-name m-text-2">Sette Pini</h3>
            <p className="m-text-6">Eleven families on the slopes above Lentini, picking blood oranges the week the cold nights turn them red.</p>
            <dl className="m-spec">
              <div className="m-spec__row">
                <dt className="m-text-3">Grows</dt>
                <dd className="m-text-4">Blood oranges, lemons</dd>
              </div>
              <div className="m-spec__row">
                <dt className="m-text-3">Place</dt>
                <dd className="m-text-4">Lentini, Sicily</dd>
              </div>
              <div className="m-spec__row">
                <dt className="m-text-3">Sends</dt>
                <dd className="m-text-4">December to April</dd>
              </div>
              <div className="m-spec__row">
                <dt className="m-text-3">With us since</dt>
                <dd className="m-text-4">2021</dd>
              </div>
            </dl>
          </div>
        </article>
        <article className="g-row g-row--flip">
          <figure className="g-photo">
            <img src="https://images.unsplash.com/photo-1595801128643-b0bcb0241aee?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Y2Fycm90JTIwaGFydmVzdHxlbnwxfDF8fHwxNzkxNTY3ODAxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=600&amp;q=60" width="1600" height="2400" alt="A hand holding a bunch of just-pulled carrots above a dry field" loading="lazy" data-8b-copies="5" />
          </figure>
          <div className="g-text">
            <h3 className="g-name m-text-2">Whitekirk Roots</h3>
            <p className="m-text-6">A sandy field near the East Lothian coast. Carrots and beetroot are pulled on Monday and pressed on Tuesday.</p>
            <dl className="m-spec">
              <div className="m-spec__row">
                <dt className="m-text-3">Grows</dt>
                <dd className="m-text-4">Carrots, beetroot, kale</dd>
              </div>
              <div className="m-spec__row">
                <dt className="m-text-3">Place</dt>
                <dd className="m-text-4">East Lothian</dd>
              </div>
              <div className="m-spec__row">
                <dt className="m-text-3">Sends</dt>
                <dd className="m-text-4">Every week of the year</dd>
              </div>
              <div className="m-spec__row">
                <dt className="m-text-3">With us since</dt>
                <dd className="m-text-4">2019</dd>
              </div>
            </dl>
          </div>
        </article>
        <article className="g-row">
          <figure className="g-photo">
            <img src="https://images.unsplash.com/photo-1787218645202-a420179f18b5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8cmFzcGJlcnJ5JTIwZmFybXxlbnwxfDF8fHwxNzkxNTY3ODAyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=560&amp;q=60" width="1600" height="2400" alt="A row of raspberry canes heavy with fruit along a wire, a grass path beside it" loading="lazy" data-8b-copies="5" />
          </figure>
          <div className="g-text">
            <h3 className="g-name m-text-2">Ericht Bank</h3>
            <p className="m-text-6">Raspberries and strawberries from the valley north of Blairgowrie, in the boxes they were picked into.</p>
            <dl className="m-spec">
              <div className="m-spec__row">
                <dt className="m-text-3">Grows</dt>
                <dd className="m-text-4">Raspberries, strawberries, rhubarb</dd>
              </div>
              <div className="m-spec__row">
                <dt className="m-text-3">Place</dt>
                <dd className="m-text-4">Blairgowrie, Perthshire</dd>
              </div>
              <div className="m-spec__row">
                <dt className="m-text-3">Sends</dt>
                <dd className="m-text-4">March to September</dd>
              </div>
              <div className="m-spec__row">
                <dt className="m-text-3">With us since</dt>
                <dd className="m-text-4">2020</dd>
              </div>
            </dl>
          </div>
        </article>
      </div>
    </section>
  );
}
