/** storage: heading Here / In between / There, a photo, a lead line, a paragraph, three facts and a button */
export default function Storage() {
  return (
    <section id="storage" data-8b-section="storage">
      <h2 className="st__title"><span className="st__here m-text-3" data-8b-motion="carry">Here</span> <span className="st__mid m-text-2">In between</span> <span className="st__there m-text-3" data-8b-motion="carry">There</span></h2>
      <div className="st__body">
        <figure className="st__photo" data-8b-motion="slashIn">
          <img src="https://images.unsplash.com/photo-1790707683657-707040ecd487?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8c2VsZiUyMHN0b3JhZ2UlMjB1bml0cyUyMGNvcnJpZG9yfGVufDF8MXx8fDE3OTE0NDM4MTJ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=570&amp;q=60" alt="A row of red storage units with white roofs under a hillside" width="800" height="1000" loading="lazy" />
        </figure>
        <div className="st__copy">
          <p className="m-text-2">Keys on Friday, new place on the 28th?</p>
          <p className="m-text">We keep everything in between: dry, alarmed units, priced by the week, collected and delivered by the same crew that packed it.</p>
          <ul className="st__facts m-text">
            <li>From £18 a week</li>
            <li>Insured to £50,000 as standard</li>
            <li>Visits by appointment, seven days</li>
          </ul>
          {" "}
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Ask about storage</span>
          </a>
        </div>
      </div>
    </section>
  );
}
