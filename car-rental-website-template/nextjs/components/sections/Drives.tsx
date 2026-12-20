import type { CSSProperties } from 'react';

/** drives: three suggested drives that take turns in a held centre while nine photos drift past (demo: Lavaux, Great St Bernard, three passes) (animation: scene:drives-field) */
export default function Drives() {
  return (
    <section id="drives" data-8b-section="drives" aria-labelledby="drives-title">
      <div className="drives__stage">
        <h2 className="m-text-4 drives__title" id="drives-title">Three drives we would take this week</h2>
        <ol className="drives__list" data-8b-items="" data-8b-fixed="3">
          <li className="drives__item">
            <h3 className="m-text-3 drives__name">Lavaux and the lake shore</h3>
            <p className="m-text-8 drives__meta">Half a day · roof down</p>
            <p className="m-text drives__desc">Out along the lake to Cully, up through the terraced vineyards to Chexbres, lunch above the water and home on the corniche road.</p>
          </li>
          <li className="drives__item">
            <h3 className="m-text-3 drives__name">Over the Great St Bernard</h3>
            <p className="m-text-8 drives__meta">A day · into Italy</p>
            <p className="m-text drives__desc">Up the Val d'Entremont and over the pass at 2,469 metres, down to Aosta for lunch, back through the tunnel before dark.</p>
          </li>
          <li className="drives__item">
            <h3 className="m-text-3 drives__name">Grimsel, Furka and Susten</h3>
            <p className="m-text-8 drives__meta">A weekend · three passes</p>
            <p className="m-text drives__desc">Three passes and a night at the top. Load the bags on Friday, leave the car at your door on Sunday evening and we collect it.</p>
          </li>
        </ol>
        <div className="drives__field" data-8b-items="">
          <figure className="drives__shot" data-depth="0.9" style={{ '--drives-figure-drives-shot-translate-from-2': "55.8vh", '--drives-figure-drives-shot-translate-to-2': "-55.8vh", '--drives-figure-drives-shot-translate-from': "145.161%", '--drives-figure-drives-shot-translate-to': "-145.161%", '--drives-band-left': "2%", '--drives-band-top': "calc(var(--nav-h, 72px) + 116px)" } as CSSProperties}>
            <img src="https://images.unsplash.com/photo-1668719771152-3ce06e932f46?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8bGF2YXV4JTIwdmluZXlhcmQlMjB0ZXJyYWNlc3xlbnwxfDB8fHwxNzkxNDYyNjUzfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=250&amp;q=60" alt="Terraced vineyards falling to a blue lake below snowy mountains" width="1600" height="1067" loading="lazy" />
          </figure>
          <figure className="drives__shot" data-depth="0.6" style={{ '--drives-figure-drives-shot-translate-from-2': "37.2vh", '--drives-figure-drives-shot-translate-to-2': "-37.2vh", '--drives-figure-drives-shot-translate-from': "96.774%", '--drives-figure-drives-shot-translate-to': "-96.774%", '--drives-band-left': "34.5%", '--drives-band-top': "calc(var(--nav-h, 72px) + 116px)" } as CSSProperties}>
            <img src="https://images.unsplash.com/photo-1662103185262-b0b11b0f3008?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8Y2FyJTIwZHJpdmluZyUyMG1vdW50YWluJTIwcGFzcyUyMHN3aXR6ZXJsYW5kfGVufDF8MHx8fDE3OTE0NjI3MDF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=220&amp;q=60" alt="A road winding through a green valley under low cloud" width="1600" height="1066" loading="lazy" />
          </figure>
          <figure className="drives__shot" data-depth="1.3" style={{ '--drives-figure-drives-shot-translate-from-2': "80.6vh", '--drives-figure-drives-shot-translate-to-2': "-80.6vh", '--drives-figure-drives-shot-translate-from': "209.677%", '--drives-figure-drives-shot-translate-to': "-209.677%", '--drives-band-left': "67%", '--drives-band-top': "calc(var(--nav-h, 72px) + 116px)" } as CSSProperties}>
            <img src="https://images.unsplash.com/photo-1721492089594-ea729eb287b3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8cm9hZCUyMHRyaXAlMjBjYXIlMjB3aW5kb3clMjB2aWV3JTIwbW91bnRhaW5zfGVufDF8MHx8fDE3OTE0NjI3MDV8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=200&amp;q=60" alt="Mountains framed by a car's side window" width="1600" height="1067" loading="lazy" />
          </figure>
          <figure className="drives__shot" data-depth="0.8" style={{ '--drives-figure-drives-shot-translate-from-2': "49.6vh", '--drives-figure-drives-shot-translate-to-2': "-49.6vh", '--drives-figure-drives-shot-translate-from': "40vw", '--drives-figure-drives-shot-translate-to': "-40vw", '--drives-band-display': "none" } as CSSProperties}>
            <img src="https://images.unsplash.com/photo-1757677048902-a2fede1fea7a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8Y2FyJTIwZHJpdmluZyUyMG1vdW50YWluJTIwcGFzcyUyMHN3aXR6ZXJsYW5kfGVufDF8MHx8fDE3OTE0NjI3MDF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=260&amp;q=60" alt="A red sports car climbing a mountain road" width="1600" height="1067" loading="lazy" />
          </figure>
          <figure className="drives__shot" data-depth="1.1" style={{ '--drives-figure-drives-shot-translate-from-2': "68.2vh", '--drives-figure-drives-shot-translate-to-2': "-68.2vh", '--drives-figure-drives-shot-translate-from': "55vw", '--drives-figure-drives-shot-translate-to': "-55vw", '--drives-band-display': "none" } as CSSProperties}>
            <img src="https://images.unsplash.com/photo-1773869910099-cde5de88a71a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8ZnVya2ElMjBwYXNzJTIwcm9hZHxlbnwxfDB8fHwxNzkxNDYyNzAwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=220&amp;q=60" alt="An old hotel standing in a hairpin bend of a mountain road" width="1600" height="1067" loading="lazy" />
          </figure>
          <figure className="drives__shot" data-depth="1.4" style={{ '--drives-figure-drives-shot-translate-from-2': "86.8vh", '--drives-figure-drives-shot-translate-to-2': "-86.8vh", '--drives-figure-drives-shot-translate-from': "-225.806%", '--drives-figure-drives-shot-translate-to': "225.806%", '--drives-band-left': "12%", '--drives-band-bottom': "7%" } as CSSProperties}>
            <img src="https://images.unsplash.com/photo-1757677048488-cb47f4eefd8f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8ZnVya2ElMjBwYXNzJTIwcm9hZHxlbnwxfDB8fHwxNzkxNDYyNzAwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=200&amp;q=60" alt="A pale green vintage coupé on a mountain road" width="1600" height="1067" loading="lazy" />
          </figure>
          <figure className="drives__shot" data-depth="0.7" style={{ '--drives-figure-drives-shot-translate-from-2': "43.4vh", '--drives-figure-drives-shot-translate-to-2': "-43.4vh", '--drives-figure-drives-shot-translate-from': "-112.903%", '--drives-figure-drives-shot-translate-to': "112.903%", '--drives-band-left': "57%", '--drives-band-bottom': "7%" } as CSSProperties}>
            <img src="https://images.unsplash.com/photo-1625858678354-c442a147b0f6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Y2FyJTIwZHJpdmluZyUyMG1vdW50YWluJTIwcGFzcyUyMHN3aXR6ZXJsYW5kfGVufDF8MHx8fDE3OTE0NjI3MDF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=210&amp;q=60" alt="Hairpin bends cut into a green mountainside seen from above" width="1600" height="1200" loading="lazy" />
          </figure>
          <figure className="drives__shot" data-depth="1.2" style={{ '--drives-figure-drives-shot-translate-from-2': "74.4vh", '--drives-figure-drives-shot-translate-to-2': "-74.4vh", '--drives-figure-drives-shot-translate-from': "-60vw", '--drives-figure-drives-shot-translate-to': "60vw", '--drives-band-display': "none" } as CSSProperties}>
            <img src="https://images.unsplash.com/photo-1551272394-72f925f90ff4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8ZnVya2ElMjBwYXNzJTIwcm9hZHxlbnwxfDB8fHwxNzkxNDYyNzAwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=210&amp;q=60" alt="A pass road zigzagging down a wide alpine valley" width="1600" height="1068" loading="lazy" />
          </figure>
          <figure className="drives__shot" data-depth="0.5" style={{ '--drives-figure-drives-shot-translate-from-2': "31vh", '--drives-figure-drives-shot-translate-to-2': "-31vh", '--drives-figure-drives-shot-translate-from': "-25vw", '--drives-figure-drives-shot-translate-to': "25vw", '--drives-band-display': "none" } as CSSProperties}>
            <img src="https://images.unsplash.com/photo-1760365570140-6a853add79fa?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8YWxwaW5lJTIwbGFrZSUyMHJvYWQlMjBjYXJ8ZW58MXwwfHx8MTc5MTQ2Mjg5NXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=200&amp;q=60" alt="A long range of snowy peaks above green slopes" width="1600" height="899" loading="lazy" />
          </figure>
        </div>
      </div>
    </section>
  );
}
