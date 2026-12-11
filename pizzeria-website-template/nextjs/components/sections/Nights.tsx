/** nights: three weekly nights with a day, a time and a photo */
export default function Nights() {
  return (
    <section id="nights" data-8b-section="nights" aria-labelledby="nights-title">
      <div className="m-wave" aria-hidden="true" data-8b-motion="swell">
        <svg viewBox="0 0 2880 120" preserveAspectRatio="none">
          <path d="M0 60Q180 8 360 60T720 60T1080 60T1440 60T1800 60T2160 60T2520 60T2880 60V120H0Z" />
        </svg>
      </div>
      <div className="nights__head">
        <h2 className="m-text-2" id="nights-title" data-8b-motion="lift" data-8b-enter="82%" data-8b-items=":scope > .m-lift">Every <span className="m-lift">single</span> week</h2>
        <p className="m-text">Three nights when the room turns into something else. Come early, there are never enough chairs.</p>
      </div>
      <ul className="nights__list" data-8b-items=":scope > li">
        <li className="night">
          <p className="night__day m-text-3">Tue</p>
          <div className="night__text">
            <h3 className="night__title m-text-2">Dough school</h3>
            <p className="m-text">Kids from six to twelve stretch, sauce and bake their own pie. Flour everywhere, parents on the bench.</p>
            <p className="m-badge">4.30 pm</p>
          </div>
          <figure className="night__photo" data-8b-motion="float">
            <img src="https://images.unsplash.com/photo-1764226801347-caa55b91c449?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8a2lkcyUyMGNvb2tpbmclMjBjbGFzc3xlbnwxfDB8fHwxNzkxNDQwODcyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=560&amp;q=60" alt="A child covered in flour playing with dough" width="1200" height="800" loading="lazy" />
          </figure>
        </li>
        <li className="night">
          <p className="night__day m-text-3">Thu</p>
          <div className="night__text">
            <h3 className="night__title m-text-2">The long table</h3>
            <p className="m-text">One table down the middle of the room, strangers sat together, pies passed from hand to hand.</p>
            <p className="m-badge">7 pm</p>
          </div>
          <figure className="night__photo" data-8b-motion="float">
            <img src="https://images.unsplash.com/photo-1714978444570-729693fde1f3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8ZnJpZW5kcyUyMGVhdGluZyUyMHBpenphfGVufDF8MHx8fDE3OTE0NDA4MTJ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=620&amp;q=60" alt="Friends laughing round a table covered in pizza boxes" width="1200" height="675" loading="lazy" />
          </figure>
        </li>
        <li className="night">
          <p className="night__day m-text-3">Sun</p>
          <div className="night__text">
            <h3 className="night__title m-text-2">Quiz &amp; a pie</h3>
            <p className="m-text">Six rounds, one pie per team. The winners choose next week's special and get to name it.</p>
            <p className="m-badge">6 pm</p>
          </div>
          <figure className="night__photo" data-8b-motion="float">
            <img src="https://images.unsplash.com/photo-1622455331494-966b1b4eda44?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8ZnJpZW5kcyUyMGVhdGluZyUyMHBpenphfGVufDF8MHx8fDE3OTE0NDA4MTJ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=560&amp;q=60" alt="Two friends sharing pizza and laughing on a sofa" width="1200" height="800" loading="lazy" />
          </figure>
        </li>
      </ul>
    </section>
  );
}
