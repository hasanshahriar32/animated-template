import type { CSSProperties } from 'react';

export default function Orthotics() {
  return (
    <section id="orthotics" data-8b-section="orthotics" aria-labelledby="orthotics-title">
      <div className="or-intro cell cell--lime">
        <div className="or-intro__text">
          <h2 className="m-text-2" id="orthotics-title">Insoles made from your own feet</h2>
          <p className="m-text">Shop insoles are built for an average foot. Ours start from a scan of yours, are shaped by the podiatrist who watched you walk and are milled in our workshop behind the clinic, ready in nine working days.</p>
        </div>
        {" "}
        <a className="m-btn-2" href="#prices">Insole prices</a>
      </div>
      <ol className="or-stages" data-8b-items=":scope > li" data-8b-fixed="4">
        <li className="or-stage cell cell--pale" data-8b-motion="stride" style={{ '--stride-translate-x-from': "-36px", '--stride-rotate-from': "-1.5deg" } as CSSProperties} data-8b-enter="92%">
          <img src="https://images.unsplash.com/photo-1706777387154-ab5bf204a5bf?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8b3J0aG90aWN8ZW58MXwwfHx8MTc5MTU3MDMzNHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=620&amp;q=60" alt="A finger pointing at a scan of a lower leg on a tablet" width="800" height="533" loading="lazy" />
          <p className="m-text-4 or-day">Day 1</p>
          <h3 className="m-text-3">Scan</h3>
          <p className="m-text">A shape and pressure scan while you stand and walk. Ten minutes, no plaster.</p>
        </li>
        <li className="or-stage cell cell--pale" data-8b-motion="stride" style={{ '--stride-translate-x-from': "36px", '--stride-rotate-from': "1.5deg" } as CSSProperties} data-8b-enter="92%">
          <img src="https://images.unsplash.com/photo-1706777268519-f7aa1898b823?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8b3J0aG90aWN8ZW58MXwwfHx8MTc5MTU3MDMzNHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=620&amp;q=60" alt="A clinician adjusting a design on a tablet beside a patient wearing a blue brace" width="800" height="533" loading="lazy" />
          <p className="m-text-4 or-day">Days 2 to 3</p>
          <h3 className="m-text-3">Shape</h3>
          <p className="m-text">Your podiatrist sets arch height, heel cup and wedges on screen from the gait video.</p>
        </li>
        <li className="or-stage cell cell--pale" data-8b-motion="stride" style={{ '--stride-translate-x-from': "-36px", '--stride-rotate-from': "-1.5deg" } as CSSProperties} data-8b-enter="92%">
          <img src="https://images.unsplash.com/photo-1600428199494-a231094a2268?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTZ8fHBoeXNpb3RoZXJhcGlzdCUyMHBvcnRyYWl0fGVufDF8MXx8fDE3OTE0NDA3Nzh8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=540&amp;q=60" alt="A technician smiling as he measures a moulded support in the workshop" width="800" height="1200" loading="lazy" />
          <p className="m-text-4 or-day">Days 4 to 8</p>
          <h3 className="m-text-3">Mill</h3>
          <p className="m-text">Each pair is milled from layered foam and finished by hand in the workshop.</p>
        </li>
        <li className="or-stage cell cell--pale" data-8b-motion="stride" style={{ '--stride-translate-x-from': "36px", '--stride-rotate-from': "1.5deg" } as CSSProperties} data-8b-enter="92%">
          <img src="https://images.unsplash.com/photo-1662135426497-eaa054ba53a3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8b3J0aG90aWN8ZW58MXwwfHx8MTc5MTU3MDMzNHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=620&amp;q=60" alt="A pair of yellow and grey insoles on a white table" width="800" height="533" loading="lazy" />
          <p className="m-text-4 or-day">Day 9</p>
          <h3 className="m-text-3">Fit</h3>
          <p className="m-text">We fit them in your own shoes, watch you walk again and adjust before you leave.</p>
        </li>
      </ol>
    </section>
  );
}
