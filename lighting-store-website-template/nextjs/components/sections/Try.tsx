/** try: loan offer: heading, paragraph, button and note beside a large photo, then three day columns (Friday, The weekend, Monday) */
export default function Try() {
  return (
    <section id="try" data-8b-section="try" aria-labelledby="try-title">
      <div className="tr-intro">
        <div data-8b-motion="rise" data-8b-items=":scope > *">
          <h2 id="try-title" className="m-text-2">Borrow a lamp for the weekend</h2>
          <p className="m-text">A lamp looks different at home, at night, next to your own sofa. So take it home first and decide there.</p>
        </div>
        {" "}
        <a className="m-btn" href="#contact">
          <span className="m-btn__label">Borrow a lamp</span>
        </a>
        {" "}
        <p className="tr-note m-text-3">One lamp at a time per household, Glasgow addresses only.</p>
      </div>
      <div className="tr-stage">
        <span className="tr-strip" aria-hidden="true" />
        {" "}
        <figure className="tr-media">
          <img src="https://images.unsplash.com/photo-1785535573662-417e82193598?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8Y2VyYW1pYyUyMHRhYmxlJTIwbGFtcHxlbnwxfDF8fHwxNzkxNDA3ODczfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=790&amp;q=60" width="4000" height="6000" alt="A white ceramic table lamp beside an armchair in front of a marble wall" loading="lazy" data-8b-motion="switchOn" />
        </figure>
      </div>
      <ol className="tr-days" data-8b-items=":scope > li" data-8b-fixed="3">
        <li className="tr-day" data-8b-motion="rule">
          <h3 className="m-text-2 tr-day__name">Friday</h3>
          <p className="m-text">Choose any table or floor lamp in the showroom. We pack it and lend you the right bulb.</p>
        </li>
        <li className="tr-day" data-8b-motion="rule">
          <h3 className="m-text-2 tr-day__name">The weekend</h3>
          <p className="m-text">Live with it. Try it by the chair, on the dresser, and after dark, when it matters.</p>
        </li>
        <li className="tr-day" data-8b-motion="rule">
          <h3 className="m-text-2 tr-day__name">Monday</h3>
          <p className="m-text">Bring it back and the £20 deposit comes back too, or keep it and the deposit comes off the price.</p>
        </li>
      </ol>
    </section>
  );
}
