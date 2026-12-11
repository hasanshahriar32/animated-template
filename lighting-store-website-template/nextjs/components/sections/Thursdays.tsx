/** thursdays: dark section about late opening: a two-part heading, a round photo, hours and a link (animation: scene:thursdays) */
export default function Thursdays() {
  return (
    <section id="thursdays" data-8b-section="thursdays" aria-labelledby="thursdays-title">
      <h2 id="thursdays-title" className="m-text-2 th-title"><span className="th-line th-line--a">Open till nine</span> <span className="th-line th-line--b">on Thursdays</span></h2>
      <p className="th-side m-text-3">Thursdays 17:00 to 21:00. Tea on the counter and a lighting planner on the floor.</p>
      <div className="th-disc">
        <span className="th-ring th-ring--a" aria-hidden="true" />
        {" "}
        <span className="th-ring th-ring--b" aria-hidden="true" />
        {" "}
        <figure className="th-media">
          <img src="https://images.unsplash.com/photo-1578490343589-ec110a8694b5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8bGlnaHRpbmclMjBzaG9wJTIwc2hvd3Jvb20lMjBsYW1wc3xlbnwxfDB8fHwxNzkxNDA3Nzg5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=950&amp;q=60" width="3126" height="2192" alt="Glass and brass pendant lamps lit in a dark showroom" loading="lazy" />
        </figure>
      </div>
      <div className="th-info">
        <p className="m-text">Every Thursday the showroom stays open into the evening, with the daylight gone and every lamp switched on. It is the honest way to see how a shade throws its light: after dark, the way you will use it.</p>
        {" "}
        <a className="m-link-2 m-text" href="#contact">Plan a Thursday visit →</a>
      </div>
    </section>
  );
}
