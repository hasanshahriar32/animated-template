import type { CSSProperties } from 'react';

/** the crew wall: heading, intro and button above a collage of six sticker portraits with taped name and print captions (animation: scene:crew-unpack) */
export default function Crew() {
  return (
    <section id="crew" data-8b-section="the crew wall">
      <div className="cw-head">
        <h2 className="cw-title m-text-2">The crew<br />draws it<svg viewBox="0 0 200 14" preserveAspectRatio="none" aria-hidden="true" data-8b-motion="scrawl" data-8b-enter="85.9%" style={{ '--scrawl-len': "197px" } as CSSProperties}><path d="M3 9c40-6 70 3 110-1s60-5 84 0" /></svg></h2>
        <p className="m-text-7">Skaters, students, nurses, bus drivers. Thousands of people sketch for us, and every print carries its artist's name.</p>
        {" "}
        <a className="m-btn" href="#contact">
          <span className="m-btn__label">Send a doodle</span>
          <svg className="m-btn__icon" viewBox="0 0 20 20" aria-hidden="true">
            <path d="M3 10h13M11 5l5 5-5 5" />
          </svg>
        </a>
      </div>
      <ul className="cw-wall" data-8b-items=":scope > li">
        <li className="cw-item" style={{ '--cw-x': "0%", '--cw-y': "3%", '--cw-w': "30%", '--cw-r': "-6deg", '--crew-li-cw-item-rotate-from': "-24deg", '--crew-li-cw-item-rotate-to': "-6deg" } as CSSProperties}>
          <figure className="m-sticker">
            <img src="https://images.unsplash.com/photo-1765560219979-f1056d3c752e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8c3RyZWV0JTIwc3R5bGUlMjBwb3J0cmFpdCUyMGZyaWVuZHN8ZW58MXwxfHx8MTc5MTIzNjQxN3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=290&q=60" alt="Two friends posing together outdoors, one in a white top, one in orange" width="700" height="932" loading="lazy" />
          </figure>
          <p className="m-tape">
            <span className="m-text-6">Ama &amp; Jo</span>
            <span className="m-text-5">drew Loud Weather</span>
          </p>
        </li>
        <li className="cw-item" style={{ '--cw-x': "34%", '--cw-y': "0%", '--cw-w': "27%", '--cw-r': "4deg", '--crew-li-cw-item-rotate-from': "18deg", '--crew-li-cw-item-rotate-to': "4deg" } as CSSProperties}>
          <figure className="m-sticker">
            <img src="https://images.unsplash.com/photo-1648249590658-ad7761bb9329?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8c2thdGVyJTIwcG9ydHJhaXQlMjB3aGl0ZSUyMGJhY2tncm91bmR8ZW58MXwxfHx8MTc5MTI3MjQ2M3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=270&q=60" alt="A young man in a cap and black jeans jumping with his arms spread against a white backdrop" width="700" height="1050" loading="lazy" />
          </figure>
          <p className="m-tape">
            <span className="m-text-6">Theo</span>
            <span className="m-text-5">drew Star Jump</span>
          </p>
        </li>
        <li className="cw-item" style={{ '--cw-x': "66%", '--cw-y': "6%", '--cw-w': "31%", '--cw-r': "-3deg", '--crew-li-cw-item-rotate-from': "-13deg", '--crew-li-cw-item-rotate-to': "-3deg" } as CSSProperties}>
          <figure className="m-sticker">
            <img src="https://images.unsplash.com/photo-1772521239395-3be2cbc05f80?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8c3RyZWV0JTIwc3R5bGUlMjBwb3J0cmFpdCUyMGZyaWVuZHN8ZW58MXwxfHx8MTc5MTIzNjQxN3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=260&q=60" alt="Three young men leaning on an orange wall in layered jackets" width="700" height="932" loading="lazy" />
          </figure>
          <p className="m-tape">
            <span className="m-text-6">Kofi, Dre &amp; Sam</span>
            <span className="m-text-5">drew Paper Planes</span>
          </p>
        </li>
        <li className="cw-item" style={{ '--cw-x': "4%", '--cw-y': "50%", '--cw-w': "27%", '--cw-r': "5deg", '--crew-li-cw-item-rotate-from': "21deg", '--crew-li-cw-item-rotate-to': "5deg" } as CSSProperties}>
          <figure className="m-sticker">
            <img src="https://images.unsplash.com/photo-1548535363-d4613b517a31?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8eW91bmclMjB3b21hbiUyMHBvcnRyYWl0JTIwYmVhbmllfGVufDF8MXx8fDE3OTEyMzY0MTh8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=280&q=60" alt="A young woman in a black beanie resting her head on her hand" width="700" height="1050" loading="lazy" />
          </figure>
          <p className="m-tape">
            <span className="m-text-6">Lena</span>
            <span className="m-text-5">drew Soft Static</span>
          </p>
        </li>
        <li className="cw-item" style={{ '--cw-x': "36%", '--cw-y': "45%", '--cw-w': "30%", '--cw-r': "-4deg", '--crew-li-cw-item-rotate-from': "-17deg", '--crew-li-cw-item-rotate-to': "-4deg" } as CSSProperties}>
          <figure className="m-sticker">
            <img src="https://images.unsplash.com/photo-1773236175367-4f4c525dc923?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8c3RyZWV0JTIwc3R5bGUlMjBwb3J0cmFpdCUyMGZyaWVuZHN8ZW58MXwxfHx8MTc5MTIzNjQxN3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=270&q=60" alt="Three friends in scarves and denim posing on a paved walkway" width="700" height="1050" loading="lazy" />
          </figure>
          <p className="m-tape">
            <span className="m-text-6">Nate, Ola &amp; Ty</span>
            <span className="m-text-5">drew Night Bus</span>
          </p>
        </li>
        <li className="cw-item" style={{ '--cw-x': "70%", '--cw-y': "53%", '--cw-w': "27%", '--cw-r': "7deg", '--crew-li-cw-item-rotate-from': "17deg", '--crew-li-cw-item-rotate-to': "7deg" } as CSSProperties}>
          <figure className="m-sticker">
            <img src="https://images.unsplash.com/photo-1723676537398-4e1c7ba6c17f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8c2thdGVyJTIwcG9ydHJhaXR8ZW58MXwxfHx8MTc5MTIzNjQxN3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=270&q=60" alt="A skater flying above his board against a bright sky" width="700" height="1050" loading="lazy" />
          </figure>
          <p className="m-tape">
            <span className="m-text-6">Rui</span>
            <span className="m-text-5">drew Halo Cap</span>
          </p>
        </li>
      </ul>
    </section>
  );
}
