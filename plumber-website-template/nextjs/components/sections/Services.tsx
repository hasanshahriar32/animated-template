import type { CSSProperties } from 'react';

/** services: index of seven services as giant words, each with a note, a price tag and a panoramic photo strip (animation: scene:services) */
export default function Services() {
  return (
    <section id="services" className="l-clip" data-8b-section="services" aria-labelledby="services-title">
      <div className="sv__head">
        <h2 className="sv__title m-text-2" id="services-title" data-8b-motion="relay" data-8b-items=":scope > span">
          <span style={{ '--len': "11" } as CSSProperties}>What we fix</span>
          <span style={{ '--len': "7" } as CSSProperties}>and fit</span>
        </h2>
        <p className="sv__lead m-text-6">Seven kinds of work, one firm and one phone number. Each one starts with a survey and a quote in writing.</p>
      </div>
      <ol className="sv__list" data-8b-items=":scope > li">
        <li className="sv__row">
          <h3 className="sv__word m-text-2" style={{ '--len': "7" } as CSSProperties}>
            <span>Boilers</span>
          </h3>
          <div className="sv__info">
            <p className="m-text-4">Combi, system and regular boilers fitted, serviced and repaired, with the manufacturer's warranty registered for you.</p>
            <span className="m-badge">From £2,450 fitted</span>
          </div>
          <figure className="sv__pic m-band">
            <img src="https://images.unsplash.com/photo-1667264921635-0fdd6bab6174?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8Ym9pbGVyJTIwaW5zdGFsbGF0aW9ufGVufDF8MHx8fDE3OTE0MDUwOTN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=720&q=60" width="1600" height="1067" alt="Copper flow and return pipes packed around a boiler's pump" loading="lazy" />
          </figure>
        </li>
        <li className="sv__row">
          <h3 className="sv__word m-text-2" style={{ '--len': "9" } as CSSProperties}>
            <span>Radiators</span>
          </h3>
          <div className="sv__info">
            <p className="m-text-4">New radiators and valves, cold spots chased down, systems balanced so every room warms at the same pace.</p>
            <span className="m-badge">From £190 a swap</span>
          </div>
          <figure className="sv__pic m-band">
            <img src="https://images.unsplash.com/photo-1669725341213-7379ff6c90d5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8cmFkaWF0b3J8ZW58MXwwfHx8MTc5MTQwNjE2MXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=720&q=60" width="1600" height="1065" alt="A white panel radiator under a window in a quiet room" loading="lazy" />
          </figure>
        </li>
        <li className="sv__row">
          <h3 className="sv__word m-text-2" style={{ '--len': "10" } as CSSProperties}>
            <span>Underfloor</span>
          </h3>
          <div className="sv__info">
            <p className="m-text-4">Wet underfloor heating laid in screed or on overlay boards, with a thermostat for every room.</p>
            <span className="m-badge">Priced per room</span>
          </div>
          <figure className="sv__pic m-band">
            <img src="https://images.unsplash.com/photo-1667491295131-c6ccecd35f65?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8dW5kZXJmbG9vciUyMGhlYXRpbmclMjBwaXBlc3xlbnwxfDB8fHwxNzkxNDA1MDEzfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=720&q=60" width="1600" height="1067" alt="Blue and red underfloor heating pipes clipped across a floor before the screed" loading="lazy" />
          </figure>
        </li>
        <li className="sv__row">
          <h3 className="sv__word m-text-2" style={{ '--len': "5" } as CSSProperties}>
            <span>Leaks</span>
          </h3>
          <div className="sv__info">
            <p className="m-text-4">From a dripping trap to a burst main: traced, isolated and fixed, usually on the first visit.</p>
            <span className="m-badge">From £140</span>
          </div>
          <figure className="sv__pic m-band">
            <img src="https://images.unsplash.com/photo-1637939157381-fe0d03755314?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8ZHJpcHBpbmclMjB0YXB8ZW58MXwwfHx8MTc5MTQwNjE2Mnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=720&q=60" width="1600" height="1067" alt="A drop of water hanging from a chrome tap against a brick wall" loading="lazy" data-pos="top" />
          </figure>
        </li>
        <li className="sv__row">
          <h3 className="sv__word m-text-2" style={{ '--len': "9" } as CSSProperties}>
            <span>Bathrooms</span>
          </h3>
          <div className="sv__info">
            <p className="m-text-4">Showers, baths, toilets and full refits, with the pipework finished before the tiler arrives.</p>
            <span className="m-badge">Quoted after a survey</span>
          </div>
          <figure className="sv__pic m-band">
            <img src="https://images.unsplash.com/photo-1685949546169-0d6e2505acae?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8d2Fsay1pbiUyMHNob3dlcnxlbnwxfDB8fHwxNzkxNDA2MTYzfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=720&q=60" width="1600" height="1067" alt="A brass hand shower spraying water across a tiled wall" loading="lazy" />
          </figure>
        </li>
        <li className="sv__row">
          <h3 className="sv__word m-text-2" style={{ '--len': "9" } as CSSProperties}>
            <span>Cylinders</span>
          </h3>
          <div className="sv__info">
            <p className="m-text-4">Vented and unvented hot water cylinders swapped in a day, with the G3 paperwork done.</p>
            <span className="m-badge">From £1,650</span>
          </div>
          <figure className="sv__pic m-band">
            <img src="https://images.unsplash.com/photo-1594233078955-e1f73a02ebb2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Ym9pbGVyfGVufDF8MXx8fDE3OTE0MDUwNjR8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=720&q=60" width="1600" height="2000" alt="A copper hot water cylinder mounted on a pale wall" loading="lazy" />
          </figure>
        </li>
        <li className="sv__row">
          <h3 className="sv__word m-text-2" style={{ '--len': "10" } as CSSProperties}>
            <span>Heat pumps</span>
          </h3>
          <div className="sv__info">
            <p className="m-text-4">Air source surveys and installs, sized room by room, with the £7,500 grant application handled.</p>
            <span className="m-badge">Survey free</span>
          </div>
          <figure className="sv__pic m-band">
            <img src="https://images.unsplash.com/photo-1776860150272-653efc74193c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8aGVhdCUyMHB1bXAlMjBvdXRkb29yJTIwdW5pdHxlbnwxfDB8fHwxNzkxNDA0OTk0fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=720&q=60" width="1600" height="1203" alt="An air source heat pump on the lawn beside a modern stone-clad house" loading="lazy" />
          </figure>
        </li>
      </ol>
    </section>
  );
}
