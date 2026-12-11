import type { CSSProperties } from 'react';

/** pies: four pies dealt out of a pile, each with a photo, a description, a tag and a price (animation: scene:pies) */
export default function Pies() {
  return (
    <section id="pies" data-8b-section="pies" data-ground="light" aria-labelledby="pies-title">
      <div className="m-wave" aria-hidden="true" data-8b-motion="swell">
        <svg viewBox="0 0 2880 120" preserveAspectRatio="none">
          <path d="M0 60Q180 8 360 60T720 60T1080 60T1440 60T1800 60T2160 60T2520 60T2880 60V120H0Z" />
        </svg>
      </div>
      <div className="pies__head">
        <h2 className="m-text-2" id="pies-title">My pies</h2>
        <p className="m-text">Some days spicier, some days softer. The dough never changes. Four that never leave the menu, and a special on the board most nights.</p>
      </div>
      <ul className="pies__list" data-8b-items=":scope > li">
        <li className="pie" style={{ '--pies-li-pie-rotate-from': "-15.6deg", '--pies-li-pie-rotate-at38': "-15.6deg" } as CSSProperties}>
          <figure className="pie__photo">
            <img src="https://images.unsplash.com/photo-1680405620826-83b0f0f61b28?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8bWFyZ2hlcml0YSUyMHBpenphfGVufDF8MXx8fDE3OTE0NDA4NDV8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=590&amp;q=60" alt="A margherita with torn basil and grated cheese, seen from above" width="900" height="1350" loading="lazy" />
          </figure>
          <div className="pie__body">
            <h3 className="pie__name m-text-2">The Monella</h3>
            <p className="m-text">Tomato, fior di latte, basil and far too much olive oil. The one I'm named for.</p>
          </div>
          <p className="pie__foot">
            <span className="m-text-4">Vegetarian</span>
            <span className="m-badge">£11</span>
          </p>
        </li>
        <li className="pie" style={{ '--pies-li-pie-rotate-from': "9.1deg", '--pies-li-pie-rotate-at38': "9.1deg" } as CSSProperties}>
          <figure className="pie__photo">
            <img src="https://images.unsplash.com/photo-1716237387578-11ac7842b31e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fHBlcHBlcm9uaSUyMHBpenphfGVufDF8MXx8fDE3OTE0NDA4NDZ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=590&amp;q=60" alt="A pepperoni pizza covered edge to edge in cups of pepperoni" width="900" height="1350" loading="lazy" />
          </figure>
          <div className="pie__body">
            <h3 className="pie__name m-text-2">Big Mouth</h3>
            <p className="m-text">Tomato, pepperoni, chilli honey, and then more pepperoni on top of that.</p>
          </div>
          <p className="pie__foot">
            <span className="m-text-4">Hot</span>
            <span className="m-badge">£13</span>
          </p>
        </li>
        <li className="pie" style={{ '--pies-li-pie-rotate-from': "-5.2deg", '--pies-li-pie-rotate-at38': "-5.2deg" } as CSSProperties}>
          <figure className="pie__photo">
            <img src="https://images.unsplash.com/photo-1754047166193-bbab382fcf25?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8bXVzaHJvb20lMjBwaXp6YXxlbnwxfDF8fHwxNzkxNDQwODM0fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=590&amp;q=60" alt="A white pizza with mushrooms and herbs on a dark board" width="900" height="1350" loading="lazy" />
          </figure>
          <div className="pie__body">
            <h3 className="pie__name m-text-2">Night Shift</h3>
            <p className="m-text">No tomato. Mushrooms, garlic cream, thyme and black pepper, for after dark.</p>
          </div>
          <p className="pie__foot">
            <span className="m-text-4">Vegetarian</span>
            <span className="m-badge">£12</span>
          </p>
        </li>
        <li className="pie" style={{ '--pies-li-pie-rotate-from': "16.9deg", '--pies-li-pie-rotate-at38': "16.9deg" } as CSSProperties}>
          <figure className="pie__photo">
            <img src="https://images.unsplash.com/photo-1596818532151-94f23db18997?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8dmVnZXRhYmxlJTIwcGl6emF8ZW58MXwxfHx8MTc5MTQ0MDg0N3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=590&amp;q=60" alt="A pizza with peppers, olives and soft cheese" width="900" height="1350" loading="lazy" />
          </figure>
          <div className="pie__body">
            <h3 className="pie__name m-text-2">Garden Gossip</h3>
            <p className="m-text">Courgette, peppers, olives, ricotta and whatever the market had that morning.</p>
          </div>
          <p className="pie__foot">
            <span className="m-text-4">Vegetarian</span>
            <span className="m-badge">£12</span>
          </p>
        </li>
      </ul>
      <div className="pies__more">
        <a data-8b-placeholder="phone" className="m-btn" href="tel:+442000000000">
          <span className="m-btn__label">Call to order</span>
        </a>
        {" "}
        <a className="m-text-4 m-link" href="#slices">Or grab a slice at the window</a>
      </div>
    </section>
  );
}
