import type { CSSProperties } from 'react';

/** street: a full-bleed street photo with the heading closes into the centre of a six-photo grid (animation: scene:street) */
export default function Street() {
  return (
    <section id="street" data-8b-section="street" data-ground="dark">
      <div className="street__track">
        <div className="street__stage" data-8b-items="" data-8b-fixed="6">
          <figure className="street__tile street__tile--a" style={{ '--street-figure-street-tile-translate-from': "0px", '--street-figure-street-tile-translate-from-2': "-115%" } as CSSProperties}>
            <img src="https://images.unsplash.com/photo-1624353656309-8be1a6c457be?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8c3RyZWV0JTIwc3R5bGUlMjBmYXNoaW9uJTIwY2l0eXxlbnwxfDF8fHwxNzkxMzIxODAxfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=630&q=60" width="1200" height="800" loading="lazy" alt="Woman in an orange and white pyjama set walking down a sunny pavement" />
          </figure>
          <figure className="street__tile street__tile--b" style={{ '--street-figure-street-tile-translate-from': "0px", '--street-figure-street-tile-translate-from-2': "-115%" } as CSSProperties}>
            <img src="https://images.unsplash.com/photo-1683721122008-48427eb5fec1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8c3RyZWV0JTIwc3R5bGUlMjBmYXNoaW9uJTIwY2l0eXxlbnwxfDF8fHwxNzkxMzIxODAxfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=630&q=60" width="1200" height="800" loading="lazy" alt="Woman with a small gold bag crossing a street past a black car" />
          </figure>
          <figure className="street__tile street__tile--c" style={{ '--street-figure-street-tile-translate-from': "-115%", '--street-figure-street-tile-translate-from-2': "0px" } as CSSProperties}>
            <img src="https://images.unsplash.com/photo-1647244569229-cff4b90a1de8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTl8fHN0cmVldCUyMHN0eWxlJTIwZmFzaGlvbiUyMGNpdHl8ZW58MXwxfHx8MTc5MTMyMTgwMXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=380&q=60" width="800" height="1200" loading="lazy" alt="Woman in a sheer black top and flared trousers on a pavement" />
          </figure>
          <figure className="street__tile street__tile--d" style={{ '--street-figure-street-tile-translate-from': "115%", '--street-figure-street-tile-translate-from-2': "0px" } as CSSProperties}>
            <img src="https://images.unsplash.com/photo-1561398007-f3da3dc9d02f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fHN0cmVldCUyMHN0eWxlJTIwZmFzaGlvbiUyMGNpdHl8ZW58MXwxfHx8MTc5MTMyMTgwMXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=380&q=60" width="800" height="1200" loading="lazy" alt="Woman in a long brown dress on a zebra crossing" />
          </figure>
          <figure className="street__tile street__tile--e" style={{ '--street-figure-street-tile-translate-from': "0px", '--street-figure-street-tile-translate-from-2': "115%" } as CSSProperties}>
            <img src="https://images.unsplash.com/photo-1551779173-06846cc70010?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8c3RyZWV0JTIwc3R5bGUlMjBmYXNoaW9ufGVufDF8MHx8fDE3OTE0NzExMDB8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=630&q=60" width="1200" height="800" loading="lazy" alt="Wide floral trousers mid-stride on a zebra crossing" />
          </figure>
          <figure className="street__tile street__tile--f" style={{ '--street-figure-street-tile-translate-from': "0px", '--street-figure-street-tile-translate-from-2': "115%" } as CSSProperties}>
            <img src="https://images.unsplash.com/photo-1730075427603-311a7f95fbd1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTR8fHN0cmVldCUyMHN0eWxlJTIwZmFzaGlvbnxlbnwxfDB8fHwxNzkxNDcxMTAwfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=630&q=60" width="1200" height="800" loading="lazy" alt="Woman in a yellow embroidered jacket and black sunglasses" />
          </figure>
          <div className="street__hero">
            <img src="https://images.unsplash.com/photo-1676808409254-a6849dc10ffe?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fHN0cmVldCUyMHN0eWxlJTIwZmFzaGlvbnxlbnwxfDB8fHwxNzkxNDcxMTAwfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1800&q=60" width="1800" height="1200" loading="lazy" alt="Purple dress and orange boots walking past on a city street" />
            {" "}
            <h2 className="street__title m-text-3">The street is the second runway</h2>
          </div>
        </div>
      </div>
      <div className="street__copy l-wrap">
        <p className="m-text-6">Between shows the quays fill with what Rotterdam actually wears. Our photographers shoot the best of it every day, and by evening the pictures are on the big screen at Silo Hall.</p>
        {" "}
        <a className="m-link" href="#contact">Send us your look</a>
      </div>
      <div className="lip" data-8b-motion="lip" aria-hidden="true" />
    </section>
  );
}
