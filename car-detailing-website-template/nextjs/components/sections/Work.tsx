import type { CSSProperties } from 'react';

/** work: an offset grid of five recent cars, each with two tags on the photo, a name and a description (animation: scene:work-drift) */
export default function Work() {
  return (
    <section id="work" className="work" data-8b-section="work">
      <div className="work__head">
        <div className="work__head-text">
          <p className="m-cap" data-8b-motion="bracket" data-8b-enter="90%">
            <span className="m-cap__bracket" aria-hidden="true">[</span>
            <span className="m-cap__label">Recent cars</span>
            <span className="m-cap__bracket" aria-hidden="true">]</span>
          </p>
          <h2 className="m-text-2 work__title">Cars that left the studio this season.</h2>
        </div>
        {" "}
        <a className="m-link" href="#contact">
          <span className="m-link__label">Book a slot</span>
        </a>
      </div>
      <div className="work__grid" data-8b-items=":scope > .work__item" data-8b-fixed="5">
        <article className="work__item" style={{ '--work-article-work-item-translate-from-2': "-67.5px", '--work-article-work-item-translate-from-2-m': "-22.5px" } as CSSProperties}>
          <figure className="work__media" data-8b-motion="clarify" data-8b-enter="78%">
            <img src="https://images.unsplash.com/photo-1784379926533-c84b04e6e808?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8Z3JlZW4lMjBjbGFzc2ljJTIwY2FyfGVufDF8MHx8fDE3OTEzODEwNDR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=680&amp;q=60" alt="A light green 1970s 911 parked on cobblestones" width="1600" height="1200" loading="lazy" />
            <ul className="work__tags">
              <li className="m-tag">Two-stage correction</li>
              <li className="m-tag">Ceramic</li>
            </ul>
          </figure>
          <h3 className="m-text-4 work__name"><span className="work__mark" aria-hidden="true" />1973 911 T, light green</h3>
          <p className="m-text work__desc">Original paint, soft and thin in places. Eighteen microns taken off at most; every panel stayed above ninety-five.</p>
        </article>
        <article className="work__item" style={{ '--work-article-work-item-translate-from-2': "150px", '--work-article-work-item-translate-from-2-m': "50px" } as CSSProperties}>
          <figure className="work__media" data-8b-motion="clarify" data-8b-enter="78%">
            <img src="https://images.unsplash.com/photo-1645400379459-f6fd3d963fd4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8ZGFyayUyMGNhciUyMGJvZHklMjByZWZsZWN0aW9uJTIwaGlnaGxpZ2h0c3xlbnwxfDB8fHwxNzkxMzgxMDE4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=840&amp;q=60" alt="A black sports car lit from above in a dark room" width="1600" height="914" loading="lazy" />
            <ul className="work__tags">
              <li className="m-tag">New-car prep</li>
              <li className="m-tag">Ceramic</li>
            </ul>
          </figure>
          <h3 className="m-text-4 work__name"><span className="work__mark" aria-hidden="true" />2023 coupé, black on black</h3>
          <p className="m-text work__desc">Dealer swirls on a car with three hundred miles. One-step polish, two coats, and a cover for the drive home.</p>
        </article>
        <article className="work__item" style={{ '--work-article-work-item-translate-from-2': "75px", '--work-article-work-item-translate-from-2-m': "25px" } as CSSProperties}>
          <figure className="work__media" data-8b-motion="clarify" data-8b-enter="78%">
            <img src="https://images.unsplash.com/photo-1786561047822-f4010b9b5a25?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8Y2xhc3NpYyUyMHNwb3J0cyUyMGNhciUyMGdhcmFnZXxlbnwxfDB8fHwxNzkxMzgxMDM5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1070&amp;q=60" alt="A blue 1960s convertible with a black soft top in a white garage" width="1600" height="1228" loading="lazy" />
            <ul className="work__tags">
              <li className="m-tag">Single-stage polish</li>
              <li className="m-tag">Interior</li>
            </ul>
          </figure>
          <h3 className="m-text-4 work__name"><span className="work__mark" aria-hidden="true" />1966 convertible, Nassau blue</h3>
          <p className="m-text work__desc">Lacquer that had not seen a polisher in decades, on a bonnet that had seen too much sun. Finished by hand, the hood cleaned and proofed.</p>
        </article>
        <article className="work__item" style={{ '--work-article-work-item-translate-from-2': "-67.5px", '--work-article-work-item-translate-from-2-m': "-22.5px" } as CSSProperties}>
          <figure className="work__media" data-8b-motion="clarify" data-8b-enter="78%">
            <img src="https://images.unsplash.com/photo-1783108884066-fa83b4b4612f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8Y2xhc3NpYyUyMHNwb3J0cyUyMGNhciUyMGdhcmFnZXxlbnwxfDB8fHwxNzkxMzgxMDM5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=720&amp;q=60" alt="A black vintage roadster parked in an underground garage" width="1600" height="1067" loading="lazy" />
            <ul className="work__tags">
              <li className="m-tag">Hand refinement</li>
              <li className="m-tag">Leather</li>
            </ul>
          </figure>
          <h3 className="m-text-4 work__name"><span className="work__mark" aria-hidden="true" />1952 roadster, black</h3>
          <p className="m-text work__desc">No machine near seventy-year-old paint. Refined by hand over three days; the leather cleaned and fed twice.</p>
        </article>
        <article className="work__item" style={{ '--work-article-work-item-translate-from-2': "150px", '--work-article-work-item-translate-from-2-m': "50px" } as CSSProperties}>
          <figure className="work__media" data-8b-motion="clarify" data-8b-enter="78%">
            <img src="https://images.unsplash.com/photo-1667878604760-ea68d0fd321f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Y2xhc3NpYyUyMHNwb3J0cyUyMGNhciUyMGdhcmFnZXxlbnwxfDB8fHwxNzkxMzgxMDM5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=650&amp;q=60" alt="An olive 911 alone in a wide concrete garage, seen from above" width="1600" height="1067" loading="lazy" />
            <ul className="work__tags">
              <li className="m-tag">Wet sanding</li>
              <li className="m-tag">Three-stage</li>
            </ul>
          </figure>
          <h3 className="m-text-4 work__name"><span className="work__mark" aria-hidden="true" />1979 911 SC, olive</h3>
          <p className="m-text work__desc">A respray full of orange peel from a previous owner. Flatted, corrected and coated — the reflection now runs straight.</p>
        </article>
      </div>
    </section>
  );
}
