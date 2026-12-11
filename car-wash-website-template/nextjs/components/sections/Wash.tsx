/** opening: one screen: the h1 with a short paragraph and two actions on the left, a tall rounded photo of a snow-foamed car on the right (animation: scene:wash) */
export default function Wash() {
  return (
    <section id="wash" data-8b-section="opening" aria-labelledby="wash-title">
      <div className="wash__two">
        <div className="wash__statement">
          <h1 className="m-text-2" id="wash-title"><span className="wash__line">Two buckets.</span> <span className="wash__line">Zero swirls.</span></h1>
          <p className="m-text-6">One bucket holds the shampoo, the other clean water over a grit guard. The mitt goes back into the rinse after every panel, so grit from your sills never gets dragged across your bonnet. No brushes, no tunnel, no rush: about forty minutes a car.</p>
          <div className="wash__cta">
            <a className="m-btn" href="#book">
              <span className="m-btn__label">Book a slot</span>
              <svg className="m-btn__icon" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h13M13 6l6 6-6 6" />
              </svg>
            </a>
            <a className="m-link" href="#method">See how a wash goes</a>
          </div>
        </div>
        <figure className="wash__soap m-frame">
          <img src="https://images.unsplash.com/photo-1781890290050-4138ef5afc97?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8c25vdyUyMGZvYW0lMjBjYXJ8ZW58MXwxfHx8MTc5MTU3MDM3NHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=570&amp;q=60" alt="A car covered in thick snow foam on wet cobblestones" width="1067" height="1600" fetchPriority="high" />
        </figure>
      </div>
    </section>
  );
}
