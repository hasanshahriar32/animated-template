import type { CSSProperties } from 'react';

/** coaches: three coach portraits with name, role and one line each, the middle one set lower */
export default function Coaches() {
  return (
    <section id="coaches" data-8b-section="coaches" aria-labelledby="coaches-title">
      <div className="l-head">
        <h2 className="m-text-2" id="coaches-title">Coaches on court</h2>
        <p className="m-text">Three of our four coaches grew up on clay. All of them still play the Tuesday league, and lose sometimes.</p>
      </div>
      <ul className="co-list" data-8b-items="">
        <li className="co-person" data-8b-motion="rally" style={{ '--rally-translate-x-from': "70px" } as CSSProperties} data-8b-enter="90%">
          <figure className="co-photo">
            <img data-8b-motion="drift" src="https://images.unsplash.com/photo-1758887253250-597a8888f6be?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8aW5kb29yJTIwdGVubmlzJTIwY291cnR8ZW58MXwwfHx8MTc5MTQ2Njc5Mnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1260&amp;q=60" width="1600" height="1067" alt="Tomasz crouching beside the net of an indoor clay court, racket in hand" loading="lazy" />
          </figure>
          <h3 className="m-text-5">Tomasz Wierzbicki</h3>
          <p className="co-role m-text-3">Head coach</p>
          <p className="co-line m-text">Former Polish junior champion. A forehand like a door slamming and the patience of a saint.</p>
        </li>
        <li className="co-person" data-8b-motion="rally" style={{ '--rally-translate-x-from': "-70px" } as CSSProperties} data-8b-enter="90%">
          <figure className="co-photo">
            <img data-8b-motion="drift" src="https://images.unsplash.com/photo-1605395630162-1c7cc7a34590?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8dGVubmlzJTIwcmFja2V0JTIwcGxheWVyJTIwcG9ydHJhaXR8ZW58MXwxfHx8MTc5MTQ2Njc5NXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=670&amp;q=60" width="1600" height="2400" alt="Hana leaning on the net with a racket over her shoulder and a ball in her hand" loading="lazy" />
          </figure>
          <h3 className="m-text-5">Hana Okafor</h3>
          <p className="co-role m-text-3">Juniors lead</p>
          <p className="co-line m-text">Runs Saturday mornings and the county squad. Plays left-handed, teaches with both.</p>
        </li>
        <li className="co-person" data-8b-motion="rally" style={{ '--rally-translate-x-from': "70px" } as CSSProperties} data-8b-enter="90%">
          <figure className="co-photo">
            <img data-8b-motion="drift" src="https://images.unsplash.com/photo-1758887248736-f72d9eb3b6ad?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8aW5kb29yJTIwdGVubmlzJTIwY291cnR8ZW58MXwwfHx8MTc5MTQ2Njc5Mnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1260&amp;q=60" width="1600" height="1067" alt="Dev kneeling by the net on a clay court, smiling, racket resting on his knee" loading="lazy" />
          </figure>
          <h3 className="m-text-5">Dev Malhotra</h3>
          <p className="co-role m-text-3">Performance coach</p>
          <p className="co-line m-text">Works with league players on footwork and the serve, and keeps a notebook on everyone.</p>
        </li>
      </ul>
    </section>
  );
}
