/** bar: "The bar opens an hour early": two tilted bar photos and a five-line menu with sizes and prices */
export default function Bar() {
  return (
    <section id="bar" data-8b-section="bar" aria-labelledby="bar-title">
      <div className="bar__photos">
        <div className="m-window bar__window" data-8b-motion="keystone">
          <div className="m-window__pane">
            <img src="https://images.unsplash.com/photo-1724396344968-87e8cd5024e8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8Y29ja3RhaWwlMjBiYXIlMjBjb3VudGVyJTIwYmxhY2slMjBhbmQlMjB3aGl0ZXxlbnwxfDB8fHwxNzkxNDA1MTIxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=620&amp;q=60" alt="Wine glasses hang above the bar counter" width="1600" height="1061" loading="lazy" />
          </div>
        </div>
        <div className="m-window bar__window bar__window--small" data-8b-motion="keystone">
          <div className="m-window__pane">
            <img src="https://images.unsplash.com/photo-1664428373812-e68f80e3069a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Y29ja3RhaWwlMjBiYXIlMjBjb3VudGVyJTIwYmxhY2slMjBhbmQlMjB3aGl0ZXxlbnwxfDB8fHwxNzkxNDA1MTIxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=320&amp;q=60" alt="The bar counter with bottles on the back shelves" width="1600" height="1065" loading="lazy" />
          </div>
        </div>
      </div>
      <div className="bar__text">
        <h2 className="m-text-3" id="bar-title">The bar opens<br />an hour early</h2>
        <p className="m-text">From five every evening: local beer, natural wine, proper coffee and toasties until the last film starts. Take your glass in with you, just bring it back.</p>
        <ul className="bar__menu" data-8b-items=":scope > li" data-8b-motion="lift">
          <li className="bar__item">
            <span className="m-text-4">Leith pale ale</span>
            <span className="m-text-5">Pint</span>
            <span className="m-text-4">£5.80</span>
          </li>
          <li className="bar__item">
            <span className="m-text-4">Natural red or white</span>
            <span className="m-text-5">Glass</span>
            <span className="m-text-4">£7.50</span>
          </li>
          <li className="bar__item">
            <span className="m-text-4">Espresso tonic</span>
            <span className="m-text-5">Tall</span>
            <span className="m-text-4">£4.20</span>
          </li>
          <li className="bar__item">
            <span className="m-text-4">Cheese and kimchi toastie</span>
            <span className="m-text-5">Hot</span>
            <span className="m-text-4">£6.50</span>
          </li>
          <li className="bar__item">
            <span className="m-text-4">Salted popcorn</span>
            <span className="m-text-5">Made upstairs</span>
            <span className="m-text-4">£3.00</span>
          </li>
        </ul>
        <p className="m-text-5 bar__note">Open from 17:00 until the last film starts, and from 10:30 at weekends.</p>
      </div>
    </section>
  );
}
