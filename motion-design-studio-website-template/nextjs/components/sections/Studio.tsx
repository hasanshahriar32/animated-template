import type { CSSProperties } from 'react';

/** studio: a wide crew photo that lines up from four shifted columns, and four portraits with names and roles (animation: scene:studio-register) */
export default function Studio() {
  return (
    <section id="studio" data-8b-section="studio" aria-labelledby="studio-title">
      <div className="wrap">
        <div className="st-head">
          <h2 id="studio-title" className="m-text-3" data-8b-motion="brake">One room in Rotterdam</h2>
          <p className="m-text">The person who storyboards your film sits next to the person who cuts it. Four of the fourteen who will work on yours:</p>
        </div>
        <figure className="st-room">
          <img className="st-room__img" src="https://images.unsplash.com/photo-1741388502526-b19ca96a9b4d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8Y3JlYXRpdmUlMjB0ZWFtJTIwc3R1ZGlvJTIwYmxhY2slMjBhbmQlMjB3aGl0ZXxlbnwxfDB8fHwxNzkxMjMyMTY2fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1220&amp;q=60" alt="The crew setting up lights and a camera in the studio" width="5952" height="3968" loading="lazy" />
        </figure>
        <ul className="st-team" data-8b-items=":scope > .st-person" data-8b-fixed="4">
          <li className="st-person" style={{ '--studio-li-st-person-translate-from-2': "90px" } as CSSProperties}>
            <figure className="st-face">
              <img src="https://images.unsplash.com/photo-1644718847151-fff2271484a1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8cG9ydHJhaXQlMjB3b21hbiUyMGJsYWNrJTIwYW5kJTIwd2hpdGUlMjBzdHVkaW98ZW58MXwxfHx8MTc5MTIzMjE2Nnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=290&amp;q=60" alt="Portrait of Noor Visser" width="4160" height="5200" loading="lazy" />
            </figure>
            <p className="m-text-5">Noor Visser</p>
            <p className="m-text-2">Creative director</p>
          </li>
          <li className="st-person" style={{ '--studio-li-st-person-translate-from-2': "150px" } as CSSProperties}>
            <figure className="st-face">
              <img src="https://images.unsplash.com/photo-1617746652908-91e66c07499a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8bWFuJTIwcG9ydHJhaXQlMjBibGFjayUyMGFuZCUyMHdoaXRlfGVufDF8MXx8fDE3OTEyMzIxODR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=290&amp;q=60" alt="Portrait of Joris de Wit" width="3328" height="4992" loading="lazy" />
            </figure>
            <p className="m-text-5">Joris de Wit</p>
            <p className="m-text-2">Animation lead</p>
          </li>
          <li className="st-person" style={{ '--studio-li-st-person-translate-from-2': "70px" } as CSSProperties}>
            <figure className="st-face">
              <img src="https://images.unsplash.com/photo-1598897516650-e4dc73d8e417?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8cG9ydHJhaXQlMjB3b21hbiUyMGJsYWNrJTIwYW5kJTIwd2hpdGUlMjBzdHVkaW98ZW58MXwxfHx8MTc5MTIzMjE2Nnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=290&amp;q=60" alt="Portrait of Lena Okafor" width="2871" height="3589" loading="lazy" />
            </figure>
            <p className="m-text-5">Lena Okafor</p>
            <p className="m-text-2">Motion designer</p>
          </li>
          <li className="st-person" style={{ '--studio-li-st-person-translate-from-2': "130px" } as CSSProperties}>
            <figure className="st-face">
              <img src="https://images.unsplash.com/photo-1587397845856-e6cf49176c70?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8bWFuJTIwcG9ydHJhaXQlMjBibGFjayUyMGFuZCUyMHdoaXRlfGVufDF8MXx8fDE3OTEyMzIxODR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=290&amp;q=60" alt="Portrait of Tomas Brandt" width="2965" height="4448" loading="lazy" />
            </figure>
            <p className="m-text-5">Tomas Brandt</p>
            <p className="m-text-2">Editor</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
