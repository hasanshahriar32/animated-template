/** teachers: sticky intro beside a list of three teachers, each with a black-and-white portrait, name, role and text */
export default function Teachers() {
  return (
    <section id="teachers" className="teachers" data-8b-section="teachers">
      <div className="teachers__intro" data-8b-motion="settle" data-8b-enter="86%" data-8b-items="">
        <h2 className="m-text-3">Who sits with you</h2>
        <p className="m-text-4">Three teachers, all of them still students.</p>
        <p className="m-text">None of us wears robes. We teach what we were taught, in the plainest words we can find, and we sit every sitting with you.</p>
      </div>
      <ul className="teachers__list" data-8b-items="">
        <li className="teacher">
          <span className="m-rule" data-8b-motion="line" aria-hidden="true" data-8b-enter="90%" />
          {" "}
          <figure className="teacher__photo" data-8b-motion="open" data-8b-enter="85%">
            <img src="https://images.unsplash.com/photo-1588186064534-9579a3dbe364?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8cG9ydHJhaXQlMjBvbGRlciUyMHdvbWFuJTIwY2FsbSUyMG5hdHVyYWwlMjBsaWdodHxlbnwxfDF8fHwxNzkxNDYyOTMxfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=190&q=60" alt="Black-and-white portrait of a woman with her eyes closed" width="1600" height="2405" loading="lazy" />
          </figure>
          <div className="teacher__text">
            <h3 className="m-text-5">Marian Holt</h3>
            <p className="m-text-2 teacher__role">Founder, guiding teacher</p>
            <p className="m-text">Sat her first long retreat in 1987 and has not stopped since. Leads the winter retreat and most of the questions.</p>
          </div>
        </li>
        <li className="teacher">
          <span className="m-rule" data-8b-motion="line" aria-hidden="true" data-8b-enter="90%" />
          {" "}
          <figure className="teacher__photo" data-8b-motion="open" data-8b-enter="85%">
            <img src="https://images.unsplash.com/photo-1648899054961-d33d425a4ced?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8YmxhY2slMjBhbmQlMjB3aGl0ZSUyMHBvcnRyYWl0JTIwb2xkZXIlMjBtYW4lMjBleWVzJTIwY2xvc2VkfGVufDF8MXx8fDE3OTE0NjI5OTJ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=190&q=60" alt="Profile of a grey-bearded man looking into soft light" width="1600" height="2400" loading="lazy" />
          </figure>
          <div className="teacher__text">
            <h3 className="m-text-5">Tomás Reyes</h3>
            <p className="m-text-2 teacher__role">Walking and work practice</p>
            <p className="m-text">A joiner by trade, he built half the hall. Teaches walking meditation and runs the work period.</p>
          </div>
        </li>
        <li className="teacher">
          <span className="m-rule" data-8b-motion="line" aria-hidden="true" data-8b-enter="90%" />
          {" "}
          <figure className="teacher__photo" data-8b-motion="open" data-8b-enter="85%">
            <img src="https://images.unsplash.com/photo-1746410848313-2b3e7c180977?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8cG9ydHJhaXQlMjBvbGRlciUyMHdvbWFuJTIwY2FsbSUyMG5hdHVyYWwlMjBsaWdodHxlbnwxfDF8fHwxNzkxNDYyOTMxfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=190&q=60" alt="A woman in profile by a window, looking away" width="1600" height="2400" loading="lazy" />
          </figure>
          <div className="teacher__text">
            <h3 className="m-text-5">Ines Adeyemi</h3>
            <p className="m-text-2 teacher__role">Beginners and Saturday days</p>
            <p className="m-text">Psychotherapist and meditation teacher. Leads First Sit and makes the instructions sound like common sense.</p>
          </div>
        </li>
      </ul>
    </section>
  );
}
