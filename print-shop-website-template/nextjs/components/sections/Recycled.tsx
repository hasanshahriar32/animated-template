import type { CSSProperties } from 'react';

/** recycled: a pledge about recycled paper with three fact tiles and a photo */
export default function Recycled() {
  return (
    <section id="recycled" data-8b-section="recycled" aria-labelledby="recycled-title">
      <div className="rc-grid">
        <div className="rc-text">
          <h2 className="m-text-3" id="recycled-title">
            <span className="rc-sel" data-8b-motion="select">Paper with a past.</span>
          </h2>
          <p className="m-text-5">Most of what we sell is recycled or FSC-certified. Toner cartridges go back to the maker, misprints come back as free notepads at the till, and offcuts go to the primary school round the corner.</p>
          <ul className="rc-facts" data-8b-items=":scope > li">
            <li className="m-surface" data-8b-motion="stamp" style={{ '--stamp-delay': "0s" } as CSSProperties}>
              <strong className="m-text-6">Recycled by default</strong>
              <span className="m-text">House stock is recycled unless you ask for something else.</span>
            </li>
            <li className="m-surface" data-8b-motion="stamp" style={{ '--stamp-delay': "0.07s" } as CSSProperties}>
              <strong className="m-text-6">Notepads from misprints</strong>
              <span className="m-text">Glued in pads of fifty, free with any order.</span>
            </li>
            <li className="m-surface" data-8b-motion="stamp" style={{ '--stamp-delay': "0.14s" } as CSSProperties}>
              <strong className="m-text-6">Offcuts to the art room</strong>
              <span className="m-text">Collected every Friday by the school next door.</span>
            </li>
          </ul>
        </div>
        <figure className="rc-photo" data-8b-motion="crop">
          <img src="https://images.unsplash.com/photo-1526314339866-9c8fead21545?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8cGFwZXIlMjBzdGFjayUyMGNvbG9yZnVsfGVufDF8MHx8fDE3OTE1Njc2NjB8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1010&amp;q=60" alt="Sheets of yellow and green paper fanned out in soft focus" width="1200" height="800" loading="lazy" />
        </figure>
      </div>
    </section>
  );
}
