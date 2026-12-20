import type { CSSProperties } from 'react';

/** counter: drinking chocolate menu with six drinks and prices beside an intro and a tilted photo */
export default function Counter() {
  return (
    <section id="counter" data-8b-section="counter">
      <div className="co__aside">
        <h2 className="m-text-2" data-8b-motion="light" data-8b-split="words">The counter</h2>
        <p className="co__intro m-text-5">Drinking chocolate made from the same bars, melted to order. Sit by the window or take a cup along the Shore.</p>
        <figure className="co__photo" data-8b-motion="tilt" style={{ '--tilt-rotate-from': "-11deg", '--tilt-rotate-to': "-3deg" } as CSSProperties}>
          <img src="https://images.unsplash.com/photo-1593963372393-dd4e4c7861d4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8aG90JTIwY2hvY29sYXRlJTIwZGFyayUyMG1vb2R5fGVufDF8MXx8fDE3OTE0NjI3NTZ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=470&amp;q=60" width="3456" height="5184" alt="A cup of drinking chocolate with walnuts on a dark table" loading="lazy" />
        </figure>
      </div>
      <div className="co__board">
        <ul className="co__menu" data-8b-items="">
          <li className="co__item">
            <span className="co__drink m-text-3">Tumaco, with water</span>
            <span className="co__price m-text-3">£4.20</span>
            <span className="co__note m-text-5">Thick and dark with a pinch of salt, in a small cup.</span>
          </li>
          <li className="co__item">
            <span className="co__drink m-text-3">Sambirano, oat milk</span>
            <span className="co__price m-text-3">£4.60</span>
            <span className="co__note m-text-5">Raspberry-bright; the one we pour on a first visit.</span>
          </li>
          <li className="co__item">
            <span className="co__drink m-text-3">Piura white, cardamom</span>
            <span className="co__price m-text-3">£4.60</span>
            <span className="co__note m-text-5">Honey and spice, gentle enough for children.</span>
          </li>
          <li className="co__item">
            <span className="co__drink m-text-3">Kilombero mocha</span>
            <span className="co__price m-text-3">£4.90</span>
            <span className="co__note m-text-5">With a shot from the coffee roastery next door.</span>
          </li>
          <li className="co__item">
            <span className="co__drink m-text-3">Tabasco, stone-ground</span>
            <span className="co__price m-text-3">£4.40</span>
            <span className="co__note m-text-5">Grainy and cinnamon-warm, whisked with water the old way.</span>
          </li>
          <li className="co__item">
            <span className="co__drink m-text-3">A flight of three</span>
            <span className="co__price m-text-3">£8.50</span>
            <span className="co__note m-text-5">Three small cups of the day's origins, side by side.</span>
          </li>
        </ul>
        <p className="co__hours m-text-5">Pouring Tuesday to Sunday, 10:00 to 17:30. Oat or whole milk, or water for any cup you like.</p>
      </div>
    </section>
  );
}
