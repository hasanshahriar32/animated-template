/** oven-list: magenta panel with the heading "Out of the oven by 7", a handwritten note and a list of ten bakes in huge type (animation: scene:oven-dial) */
export default function Oven() {
  return (
    <section id="oven" data-8b-section="oven-list">
      <div className="m-surface ov">
        <h2 className="m-text-2 ov__title" data-8b-motion="pop" data-8b-split="chars">Out of the oven by 7</h2>
        <p className="m-text-4 ov__note" data-8b-motion="scribble">Everything on this list is baked before the doors open.</p>
        <ul className="ov__list" data-8b-items=":scope > li" data-8b-fixed="10">
          <li className="m-text-6 ov__item">Sourdough loaves</li>
          <li className="m-text-6 ov__item">Butter croissants</li>
          <li className="m-text-6 ov__item">Cardamom knots</li>
          <li className="m-text-6 ov__item">Chocolate babka</li>
          <li className="m-text-6 ov__item">Rosemary focaccia</li>
          <li className="m-text-6 ov__item">Salted cookies</li>
          <li className="m-text-6 ov__item">Seasonal galettes</li>
          <li className="m-text-6 ov__item">Morning buns</li>
          <li className="m-text-6 ov__item">Birthday cakes</li>
          <li className="m-text-6 ov__item">&amp; strong coffee</li>
        </ul>
      </div>
    </section>
  );
}
