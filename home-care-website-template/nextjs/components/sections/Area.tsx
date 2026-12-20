import type { CSSProperties } from 'react';

/** neighbourhoods: dark section with six huge neighbourhood names that drift past from alternate sides, each with a carer count (animation: scene:area) */
export default function Area() {
  return (
    <section id="area" data-8b-section="neighbourhoods" className="on-dark">
      <div className="wrap">
        <div className="area-head">
          <h2 className="m-text-3" data-8b-motion="hush" style={{ '--hush-color-1-from': "255", '--hush-color-2-from': "255", '--hush-color-3-from': "255", '--hush-color-1-to': "169", '--hush-color-2-to': "169", '--hush-color-3-to': "165" } as CSSProperties}>Never far <span className="m-hush">from your door.</span></h2>
          <p className="m-text">Our carers live in the neighbourhoods they visit. A visit is a short walk or one bus stop away, so nobody arrives out of breath from the other side of the city.</p>
        </div>
        <ul className="area-list" data-8b-items="" data-8b-fixed="6">
          <li className="area-row">
            <span className="area-name">Leith</span>
            <span className="area-note m-text-4">Eleven carers live here</span>
          </li>
          <li className="area-row">
            <span className="area-name">Portobello</span>
            <span className="area-note m-text-4">Seven carers live here</span>
          </li>
          <li className="area-row">
            <span className="area-name">Morningside</span>
            <span className="area-note m-text-4">Nine carers live here</span>
          </li>
          <li className="area-row">
            <span className="area-name">Stockbridge</span>
            <span className="area-note m-text-4">Six carers live here</span>
          </li>
          <li className="area-row">
            <span className="area-name">Corstorphine</span>
            <span className="area-note m-text-4">Eight carers live here</span>
          </li>
          <li className="area-row">
            <span className="area-name">Newington</span>
            <span className="area-note m-text-4">Five carers live here</span>
          </li>
        </ul>
      </div>
    </section>
  );
}
