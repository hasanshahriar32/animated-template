/** coaches: four coaches as rows: first name and surname either side of a portrait, role and a quote (animation: scene:coaches) */
export default function Coaches() {
  return (
    <section id="coaches" data-8b-section="coaches" aria-labelledby="coaches-title">
      <div className="coaches__head">
        <h2 className="m-text-2" id="coaches-title" data-8b-motion="shift"><span className="line">The</span> <span className="line">coaches</span></h2>
        <p className="m-text coaches__intro">Thirty-two volunteers, every one with an FA coaching badge, a safeguarding certificate and a DBS check. Here are four of them.</p>
      </div>
      <ul className="coaches__list" data-8b-items=":scope > .coaches__row" data-8b-fixed="4">
        <li className="coaches__row">
          <h3 className="coaches__name"><span className="coaches__first">Karim</span> <span className="coaches__last">Haddad</span></h3>
          <figure className="coaches__photo">
            <img src="https://images.unsplash.com/photo-1652400744403-8f29705bd6a5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8Zm9vdGJhbGwlMjBjb2FjaCUyMHBvcnRyYWl0fGVufDF8MXx8fDE3OTE0NjI1Nzh8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=200&q=60" alt="Portrait of Karim Haddad, a bearded coach in a grey training top, arms folded" width="6336" height="9504" loading="lazy" />
          </figure>
          <p className="m-text-6 coaches__role">Head of youth football · UEFA C licence · coaching here since 2009</p>
          <p className="m-text coaches__quote">I want them still loving Saturday mornings when they’re forty.</p>
        </li>
        <li className="coaches__row">
          <h3 className="coaches__name"><span className="coaches__first">Sam</span> <span className="coaches__last">Hartley</span></h3>
          <figure className="coaches__photo">
            <img src="https://images.unsplash.com/photo-1595165386661-a1157d171638?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Zm9vdGJhbGwlMjBjb2FjaCUyMHBvcnRyYWl0fGVufDF8MXx8fDE3OTE0NjI1Nzh8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=200&q=60" alt="Portrait of Sam Hartley in a white polo shirt, standing in front of a goal" width="3347" height="4331" loading="lazy" />
          </figure>
          <p className="m-text-6 coaches__role">Mini Colts lead · FA Introduction to Coaching</p>
          <p className="m-text coaches__quote">Nobody queues at my sessions. If a child is waiting, I planned it wrong.</p>
        </li>
        <li className="coaches__row">
          <h3 className="coaches__name"><span className="coaches__first">Megan</span> <span className="coaches__last">Price</span></h3>
          <figure className="coaches__photo">
            <img src="https://images.unsplash.com/photo-1660542533997-3ded9fc480f1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8d29tYW4lMjBjb2FjaCUyMHNwb3J0c3xlbnwxfDF8fHwxNzkxNDYyNTc5fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=200&q=60" alt="Portrait of Megan Price in a blue sports top" width="4016" height="6016" loading="lazy" />
          </figure>
          <p className="m-text-6 coaches__role">Girls’ section lead · UEFA B licence</p>
          <p className="m-text coaches__quote">The loudest touchline in Leeds belongs to the girls, and they earned it.</p>
        </li>
        <li className="coaches__row">
          <h3 className="coaches__name"><span className="coaches__first">Tom</span> <span className="coaches__last">Ashworth</span></h3>
          <figure className="coaches__photo">
            <img src="https://images.unsplash.com/photo-1581093685913-6a6fcad6ea5c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8Zm9vdGJhbGwlMjBjb2FjaCUyMHBvcnRyYWl0fGVufDF8MXx8fDE3OTE0NjI1Nzh8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=200&q=60" alt="Portrait of Tom Ashworth in a red jumper, leaning on the pitch fence" width="3485" height="5228" loading="lazy" />
          </figure>
          <p className="m-text-6 coaches__role">Goalkeeper coach · FA Level 2 goalkeeping</p>
          <p className="m-text coaches__quote">Every keeper gets a proper warm-up, even the under 9s on a wet Tuesday.</p>
        </li>
      </ul>
    </section>
  );
}
