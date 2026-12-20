import type { CSSProperties } from 'react';

/** members: four member quotes as cards that pile up under a sticky heading, each with a portrait, a quote, a name and a role (animation: scene:members) */
export default function Members() {
  return (
    <section id="members" data-8b-section="members" aria-labelledby="members-title">
      <div className="members__head">
        <h2 className="m-text-2" id="members-title">Who you’ll be sitting next to</h2>
        <p className="members__lead m-text-4">A hundred and forty people from about thirty trades. A few of them, in their own words.</p>
      </div>
      <ol className="members__stack" data-8b-items="" data-8b-fixed="4">
        <li className="member m-surface" style={{ '--members-n': "0" } as CSSProperties}>
          <figure className="member__photo m-leaf">
            <img src="https://images.unsplash.com/photo-1732210038531-9cefab37885a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8d29tYW4lMjBmcmVlbGFuY2VyJTIwcG9ydHJhaXQlMjBvZmZpY2V8ZW58MXwxfHx8MTc5MTQ2Mjc1OHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=520&q=60" alt="Nadia at her laptop by a brick wall" width="4128" height="6192" loading="lazy" />
          </figure>
          <div className="member__text">
            <blockquote className="member__quote m-text-4">
              <p>“I came for the quiet floor and stayed for lunch at the long table. Three of my last five clients sat within ten metres of my desk.”</p>
            </blockquote>
            <div>
              <p className="m-text-5">Nadia Haddad</p>
              <p className="member__role m-text">Type designer, resident desk since 2023</p>
            </div>
          </div>
        </li>
        <li className="member m-surface" style={{ '--members-n': "1" } as CSSProperties}>
          <figure className="member__photo m-leaf">
            <img src="https://images.unsplash.com/photo-1781715779182-a27c05d8fc62?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8cG9ydHJhaXQlMjBtYW4lMjBjYXN1YWwlMjBzbWlsaW5nJTIwaW5kb29yfGVufDF8MXx8fDE3OTE0NjI1NDF8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=520&q=60" alt="Omar in a white T-shirt sitting on a wooden chair" width="3472" height="5208" loading="lazy" />
          </figure>
          <div className="member__text">
            <blockquote className="member__quote m-text-4">
              <p>“We outgrew the spare room in a month. Here we have a door we can close and a kitchen we don’t have to clean.”</p>
            </blockquote>
            <div>
              <p className="m-text-5">Omar Ruiz</p>
              <p className="member__role m-text">Runs a two-person app studio, second floor</p>
            </div>
          </div>
        </li>
        <li className="member m-surface" style={{ '--members-n': "2" } as CSSProperties}>
          <figure className="member__photo m-leaf">
            <img src="https://images.unsplash.com/photo-1703143021879-4a14809c777e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8ZGVzaWduZXIlMjBwb3J0cmFpdCUyMHdvbWFuJTIwc21pbGluZyUyMGRlc2t8ZW58MXwxfHx8MTc5MTQ2Mjc1OXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=520&q=60" alt="Lena leaning on a wooden table and smiling" width="2738" height="4096" loading="lazy" />
          </figure>
          <div className="member__text">
            <blockquote className="member__quote m-text-4">
              <p>“I come in twice a week to remember that I’m somebody’s colleague as well as a freelancer.”</p>
            </blockquote>
            <div>
              <p className="m-text-5">Lena Kowalczyk</p>
              <p className="member__role m-text">Translator, on a ten-day pass</p>
            </div>
          </div>
        </li>
        <li className="member m-surface" style={{ '--members-n': "3" } as CSSProperties}>
          <figure className="member__photo m-leaf">
            <img src="https://images.unsplash.com/photo-1625402117899-5c7a3fea62d1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fHBvcnRyYWl0JTIwbWFuJTIwY2FzdWFsJTIwc21pbGluZyUyMGluZG9vcnxlbnwxfDF8fHwxNzkxNDYyNTQxfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=520&q=60" alt="Sam in a green jacket and a cap against an orange wall" width="3757" height="5677" loading="lazy" />
          </figure>
          <div className="member__text">
            <blockquote className="member__quote m-text-4">
              <p>“The windows are the size of my old flat. I draw better here, and I go home at six.”</p>
            </blockquote>
            <div>
              <p className="m-text-5">Sam Adeyemi</p>
              <p className="member__role m-text">Architect, resident desk since 2022</p>
            </div>
          </div>
        </li>
      </ol>
    </section>
  );
}
