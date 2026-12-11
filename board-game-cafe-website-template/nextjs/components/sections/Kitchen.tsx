import type { CSSProperties } from 'react';

/** kitchen: menu in four groups with prices and two photos */
export default function Kitchen() {
  return (
    <section id="kitchen" data-8b-section="kitchen" aria-labelledby="kitchen-title">
      <div className="kt-head">
        <p className="m-echo" style={{ '--len': "11" } as CSSProperties} data-8b-motion="slice" data-8b-enter="85%">The kitchen</p>
        <h2 className="m-text-4" id="kitchen-title">Food you can eat with one hand</h2>
        <p className="m-text-6">Nothing drips, nothing needs a knife, and it comes to the table between turns. The cards stay clean; so do you.</p>
      </div>
      <div className="kt-menu" data-8b-items=":scope > .kt-group">
        <span className="m-shape-3 kt-photo kt-photo--1">
          <img src="https://images.unsplash.com/photo-1712746784291-e29d5d2694d4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8dG9hc3RlZCUyMHNhbmR3aWNoJTIwcGxhdGV8ZW58MXwwfHx8MTc5MTQ1NDE5OXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=570&amp;q=60" width="1600" height="1067" alt="A toasted club sandwich cut in half with salad" loading="lazy" style={{ objectPosition: "50% 45%" }} />
        </span>
        {" "}
        <div className="kt-group kt-group--1" data-8b-motion="deal" data-8b-enter="90%">
          <span className="kt-mark" aria-hidden="true">
            <span className="m-shape" data-corner="br" data-8b-motion="turn" style={{ '--turn-rotate-from': "-90deg" } as CSSProperties} />
          </span>
          {" "}
          <h3 className="m-text-5">One-hand plates</h3>
          <ul data-8b-items=":scope > li">
            <li>
              <span>Toastie of the day</span>
              <span className="m-text-2">£7.50</span>
            </li>
            <li>
              <span>Club sandwich, quartered</span>
              <span className="m-text-2">£9.00</span>
            </li>
            <li>
              <span>Flatbread wedges and hummus</span>
              <span className="m-text-2">£6.50</span>
            </li>
            <li>
              <span>Fries in a cone</span>
              <span className="m-text-2">£4.00</span>
            </li>
          </ul>
        </div>
        <div className="kt-group kt-group--2" data-8b-motion="deal" data-8b-enter="90%" data-side="right">
          <span className="kt-mark" aria-hidden="true">
            <span className="m-shape" data-corner="bl" data-8b-motion="turn" style={{ '--turn-rotate-from': "90deg" } as CSSProperties} />
          </span>
          {" "}
          <h3 className="m-text-5">Middle of the table</h3>
          <ul data-8b-items=":scope > li">
            <li>
              <span>Nachos for four</span>
              <span className="m-text-2">£12.00</span>
            </li>
            <li>
              <span>Popcorn by the bucket</span>
              <span className="m-text-2">£5.00</span>
            </li>
            <li>
              <span>Pretzel bites, cheese dip</span>
              <span className="m-text-2">£6.00</span>
            </li>
            <li>
              <span>Crudités and three dips</span>
              <span className="m-text-2">£5.50</span>
            </li>
          </ul>
        </div>
        <div className="kt-group kt-group--3" data-8b-motion="deal" data-8b-enter="90%">
          <span className="kt-mark" aria-hidden="true">
            <span className="m-shape" data-corner="tr" data-8b-motion="turn" style={{ '--turn-rotate-from': "-90deg" } as CSSProperties} />
          </span>
          {" "}
          <h3 className="m-text-5">Coffee and tea</h3>
          <ul data-8b-items=":scope > li">
            <li>
              <span>Flat white</span>
              <span className="m-text-2">£3.40</span>
            </li>
            <li>
              <span>Oat latte</span>
              <span className="m-text-2">£3.60</span>
            </li>
            <li>
              <span>Pot of tea for two</span>
              <span className="m-text-2">£4.20</span>
            </li>
            <li>
              <span>Hot chocolate</span>
              <span className="m-text-2">£3.80</span>
            </li>
          </ul>
        </div>
        <div className="kt-group kt-group--4" data-8b-motion="deal" data-8b-enter="90%" data-side="right">
          <span className="kt-mark" aria-hidden="true">
            <span className="m-shape" data-corner="tl" data-8b-motion="turn" style={{ '--turn-rotate-from': "90deg" } as CSSProperties} />
          </span>
          {" "}
          <h3 className="m-text-5">Pints and pours</h3>
          <ul data-8b-items=":scope > li">
            <li>
              <span>Sheffield pale ale</span>
              <span className="m-text-2">£5.60</span>
            </li>
            <li>
              <span>Pilsner</span>
              <span className="m-text-2">£5.20</span>
            </li>
            <li>
              <span>House wine, glass</span>
              <span className="m-text-2">£6.00</span>
            </li>
            <li>
              <span>Alcohol-free IPA</span>
              <span className="m-text-2">£4.50</span>
            </li>
          </ul>
        </div>
        {" "}
        <span className="m-shape-2 kt-photo kt-photo--2">
          <img src="https://images.unsplash.com/photo-1630021439100-74a32ab42d3e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8bGF0dGUlMjBjb2ZmZWUlMjB0YWJsZSUyMHRvcCUyMHZpZXd8ZW58MXwyfHx8MTc5MTQ1NDE5OHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=290&amp;q=60" width="1600" height="1772" alt="A latte with leaf-shaped foam art seen from above" loading="lazy" style={{ objectPosition: "40% 42%" }} />
        </span>
      </div>
    </section>
  );
}
