/** cakes-and-catering: pink frame around a celebration cake card with two quotes and an office platter photo (animation: scene:frame) */
export default function Cakes() {
  return (
    <section id="cakes" data-8b-section="cakes-and-catering">
      <div className="ck__head">
        <h2 className="m-text-2" data-8b-motion="pop" data-8b-split="chars">Cakes that make the room go quiet</h2>
        <p className="m-text ck__lead">Birthdays, weddings, a Tuesday that needs it. Any cake with 48 hours’ notice; office platters for 10 to 80 people with a day’s notice.</p>
      </div>
      <div className="ck__frame">
        <div className="ck__fill" aria-hidden="true" />
        <p className="m-text-4 ck__quote ck__quote--a">“The rainbow cake made a six-year-old cry, in the good way.” Jess</p>
        <article className="ck__card">
          <div className="ck__photo">
            <img src="https://images.unsplash.com/photo-1617922784605-041e1e1a5d8e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fGxheWVyJTIwY2FrZXxlbnwxfDF8fHwxNzkxMzY1NjM2fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=480&amp;q=60" alt="A round celebration cake piped with rainbow frosting" width="800" height="1000" loading="lazy" />
          </div>
          {" "}
          <span className="m-burst ck__burst" data-8b-motion="stamp">48h notice</span>
          {" "}
          <h3 className="m-text-3">Celebration cakes</h3>
          <p className="m-text">Three layers, your flavors, your words piped on top. From $48 for a six-inch.</p>
          {" "}
          <a className="m-btn" href="#visit">
            <span className="m-btn__label">Order a cake</span>
            <span className="m-btn__lid" aria-hidden="true">
              <svg viewBox="0 0 16 16">
                <path d="M2 8h11M9 3.5 13.5 8 9 12.5" />
              </svg>
            </span>
          </a>
        </article>
        <p className="m-text-4 ck__quote ck__quote--b">“Fed sixty people at our launch. Not one crumb left on the boards.” Omar</p>
        <figure className="ck__platter">
          <img src="https://images.unsplash.com/photo-1773450970933-1e03603d8fba?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8cGFzdHJ5JTIwYm94fGVufDF8MXx8fDE3OTEzNjU2NjR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=200&amp;q=60" alt="An open catering box of pastries, waffles and sweets" width="600" height="600" loading="lazy" />
          <figcaption className="m-text-5">Office platters from $65</figcaption>
        </figure>
      </div>
    </section>
  );
}
