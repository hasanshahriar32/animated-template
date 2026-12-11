import type { CSSProperties } from 'react';

export default function Team() {
  return (
    <section id="team" data-8b-section="team" aria-labelledby="team-title">
      <div className="te-head cell cell--green">
        <h2 className="m-text-2" id="team-title">Three podiatrists, one standard</h2>
        <p className="m-text">Every patient sees a registered podiatrist, never an assistant, and the same one from the first visit to the last.</p>
      </div>
      <ul className="te-list" data-8b-items=":scope > li">
        <li className="te-person cell cell--pale" data-8b-motion="stride" style={{ '--stride-translate-x-from': "-36px", '--stride-rotate-from': "-1.5deg" } as CSSProperties} data-8b-enter="92%">
          <figure className="te-photo">
            <div className="te-photo__mask">
              <img src="https://images.unsplash.com/photo-1578412004271-7e243181f657?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fHBoeXNpb3RoZXJhcGlzdCUyMHBvcnRyYWl0fGVufDF8MXx8fDE3OTE0NDA3Nzh8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=550&amp;q=60" alt="Portrait of Imogen Hale" width="800" height="1200" loading="lazy" />
            </div>
          </figure>
          <h3 className="m-text-3">Imogen Hale</h3>
          <p className="m-text-4">Clinical lead · biomechanics and running injuries</p>
          <p className="m-text">Ask her about heel pain that has lasted longer than it should, and about insoles for sport.</p>
        </li>
        <li className="te-person cell cell--pale" data-8b-motion="stride" style={{ '--stride-translate-x-from': "36px", '--stride-rotate-from': "1.5deg" } as CSSProperties} data-8b-enter="92%">
          <figure className="te-photo">
            <div className="te-photo__mask">
              <img src="https://images.unsplash.com/photo-1706859935646-4b4ced0b0542?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MjB8fHBoeXNpb3RoZXJhcGlzdCUyMHBvcnRyYWl0fGVufDF8MXx8fDE3OTE0NDA3Nzh8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=550&amp;q=60" alt="Portrait of Tom Achebe" width="800" height="1200" loading="lazy" />
            </div>
          </figure>
          <h3 className="m-text-3">Tom Achebe</h3>
          <p className="m-text-4">Nail surgery and diabetic foot care</p>
          <p className="m-text">Ask him about ingrown toenails, wounds that are slow to heal and the yearly diabetic check.</p>
        </li>
        <li className="te-person cell cell--pale" data-8b-motion="stride" style={{ '--stride-translate-x-from': "-36px", '--stride-rotate-from': "-1.5deg" } as CSSProperties} data-8b-enter="92%">
          <figure className="te-photo">
            <div className="te-photo__mask">
              <img src="https://images.unsplash.com/photo-1691177418473-8df169e0cbc6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTd8fG51cnNlJTIwcG9ydHJhaXQlMjBzbWlsaW5nfGVufDF8MXx8fDE3OTE1NzAzMDl8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=550&amp;q=60" alt="Portrait of Mei Lin Park" width="800" height="1200" loading="lazy" />
            </div>
          </figure>
          <h3 className="m-text-3">Mei Lin Park</h3>
          <p className="m-text-4">Children's feet and home visits</p>
          <p className="m-text">Ask her about toddlers who walk on their toes, growing pains and visits for anyone housebound.</p>
        </li>
      </ul>
    </section>
  );
}
