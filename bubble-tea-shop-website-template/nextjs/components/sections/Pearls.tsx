/** pearls: a scalloped photo frame with eight texture chips and a paragraph about the pearls (animation: scene:pearls) */
export default function Pearls() {
  return (
    <section id="pearls" data-8b-section="pearls" aria-labelledby="pearls-title">
      <div className="pearls__inner">
        <h2 className="m-text-2" id="pearls-title">Cooked every two hours</h2>
        <div className="pearls__stage">
          <figure className="pearls__frame">
            <img src="https://images.unsplash.com/photo-1557454797-9f817f449cbf?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8YnViYmxlJTIwdGVhJTIwc2hvcHxlbnwxfDB8fHwxNzkxNDcwOTY0fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=450&q=60" alt="An iced peach tea with dark pearls and a black straw on a blue table outdoors" width="1500" height="1000" loading="lazy" />
          </figure>
          <ul className="pearls__chips" data-8b-items=":scope > li" data-8b-fixed="8">
            <li>
              <span className="m-badge">Soft centre</span>
            </li>
            <li>
              <span className="m-badge">Brown-sugar glaze</span>
            </li>
            <li>
              <span className="m-badge">Bouncy</span>
            </li>
            <li>
              <span className="m-badge">Never fridge-cold</span>
            </li>
            <li>
              <span className="m-badge">Vegan</span>
            </li>
            <li>
              <span className="m-badge">Gluten-free</span>
            </li>
            <li>
              <span className="m-badge">First batch at 10:30</span>
            </li>
            <li>
              <span className="m-badge">Binned at two hours</span>
            </li>
          </ul>
        </div>
        <p className="pearls__text m-text-3">Rolled from cassava starch and dark brown sugar, simmered for twenty-five minutes and rested in syrup. After two hours whatever is left goes in the bin, so every cup gets pearls that are soft right through.</p>
      </div>
    </section>
  );
}
