/** doors: two photo doors: public classes and private kitchen hire (animation: scene:doors) */
export default function Doors() {
  return (
    <section id="doors" data-8b-section="doors">
      <div className="doors__pair wrap">
        <article className="doors__door">
          <a className="doors__photo" href="#term">
            <img className="doors__img" src="https://images.unsplash.com/photo-1683624328172-88fb24625ec1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Y29va2luZyUyMGNsYXNzJTIwa2l0Y2hlbnxlbnwxfDB8fHwxNzkxNTUyNzc1fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1200&amp;q=60" width="900" height="600" alt="Four people cooking together at a steel counter" loading="lazy" />
            <span className="doors__label m-label">Join a class</span>
          </a>
          {" "}
          <p className="doors__text m-text" data-8b-motion="rise" data-8b-enter="90%">Public classes run from Tuesday to Saturday, eight cooks to a kitchen, with every knife, pan and ingredient laid out at your place.</p>
        </article>
        <article className="doors__door">
          <a className="doors__photo" href="#contact">
            <img className="doors__img" src="https://images.unsplash.com/photo-1597733817043-e673d01e884c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8bG9uZyUyMGRpbm5lciUyMHRhYmxlJTIwZ3Vlc3RzfGVufDF8MHx8fDE3OTE1NTI4MTJ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1200&amp;q=60" width="900" height="601" alt="A long table laid with glasses and flowers in a warm room" loading="lazy" />
            <span className="doors__label m-label">Hire the kitchen</span>
          </a>
          {" "}
          <p className="doors__text m-text" data-8b-motion="rise" data-8b-enter="90%">Book a kitchen for a birthday, a team or a supper of your own: a teacher cooks with you, then the long table is laid at the top of the house.</p>
        </article>
      </div>
    </section>
  );
}
