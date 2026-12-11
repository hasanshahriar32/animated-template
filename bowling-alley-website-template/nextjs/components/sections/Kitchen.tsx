/** menu: a round photo stage where four dish photos roll in one after another, beside the menu in four groups (animation: scene:kitchen) */
export default function Kitchen() {
  return (
    <section id="kitchen" data-8b-section="menu">
      <div className="kt-grid">
        <div className="kt-stage">
          <div className="kt-disc">
            <img className="kt-photo" src="https://images.unsplash.com/photo-1639020715088-e7afebe6cb25?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8c21hc2glMjBidXJnZXJ8ZW58MXwwfHx8MTc5MTU2Nzc5OXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=730&q=60" alt="A double smash burger with cheese and onions" width="1200" height="800" loading="lazy" />
            {" "}
            <img className="kt-photo" src="https://images.unsplash.com/photo-1568226189293-77924f3f10c6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8bG9hZGVkJTIwZnJpZXN8ZW58MXwwfHx8MTc5MTU2NzgwMXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=1120&q=60" alt="Fries with salt on brown paper" width="1200" height="675" loading="lazy" />
            {" "}
            <img className="kt-photo" src="https://images.unsplash.com/photo-1678712803863-6cd22f6b9dba?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8bWlsa3NoYWtlJTIwZGluZXJ8ZW58MXwwfHx8MTc5MTU2NzgwM3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=940&q=60" alt="A milkshake with a cherry on a red diner table" width="1200" height="800" loading="lazy" />
            {" "}
            <img className="kt-photo" src="https://images.unsplash.com/photo-1570204865352-934c744d682c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8Y29ja3RhaWwlMjBiYXIlMjBuZW9ufGVufDF8MHx8fDE3OTE0NzQ3MzJ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=940&q=60" alt="A red cocktail in a short glass under purple light" width="1200" height="801" loading="lazy" />
          </div>
        </div>
        <div className="kt-menu">
          <div className="kt-intro">
            <h2 className="m-text" data-8b-motion="rise" data-8b-enter="90%">Lane-side<br />kitchen</h2>
            <p className="m-text-3">Order from the screen at your lane and we bring it to your seat before your next frame.</p>
          </div>
          <div className="kt-groups" data-8b-items=":scope > .kt-group" data-8b-fixed="4">
            <div className="kt-group">
              <h3 className="m-text-5">Burgers</h3>
              <ul className="kt-items" data-8b-items=":scope > li">
                <li>
                  <span className="m-text-2 kt-dish">Double Strike</span>
                  <span className="kt-price">£11.50</span>
                  <span className="kt-note">Two smashed patties, American cheese, pickles, burger sauce</span>
                </li>
                <li>
                  <span className="m-text-2 kt-dish">The Spare</span>
                  <span className="kt-price">£10.50</span>
                  <span className="kt-note">Crispy chicken thigh, hot honey, slaw</span>
                </li>
                <li>
                  <span className="m-text-2 kt-dish">Gutter Garden</span>
                  <span className="kt-price">£10</span>
                  <span className="kt-note">Smoked mushroom patty, vegan cheese, onions</span>
                </li>
              </ul>
            </div>
            <div className="kt-group">
              <h3 className="m-text-5">Fries and sides</h3>
              <ul className="kt-items" data-8b-items=":scope > li">
                <li>
                  <span className="m-text-2 kt-dish">Loaded fries</span>
                  <span className="kt-price">£6.50</span>
                  <span className="kt-note">Cheese sauce, crispy onions, jalapeños</span>
                </li>
                <li>
                  <span className="m-text-2 kt-dish">Seven-Ten dog</span>
                  <span className="kt-price">£7.50</span>
                  <span className="kt-note">A long beef frank, mustard, pickled onions</span>
                </li>
                <li>
                  <span className="m-text-2 kt-dish">Pickle chips</span>
                  <span className="kt-price">£4</span>
                  <span className="kt-note">Fried dill pickles, ranch to dip</span>
                </li>
              </ul>
            </div>
            <div className="kt-group">
              <h3 className="m-text-5">Shakes</h3>
              <ul className="kt-items" data-8b-items=":scope > li">
                <li>
                  <span className="m-text-2 kt-dish">Cherry bomb</span>
                  <span className="kt-price">£5.50</span>
                  <span className="kt-note">Vanilla, cherry ripple, a cherry on top</span>
                </li>
                <li>
                  <span className="m-text-2 kt-dish">Peanut butter</span>
                  <span className="kt-price">£5.50</span>
                  <span className="kt-note">Salted peanut butter and chocolate</span>
                </li>
                <li>
                  <span className="m-text-2 kt-dish">Malted vanilla</span>
                  <span className="kt-price">£5</span>
                  <span className="kt-note">Old-school malt, whipped cream</span>
                </li>
              </ul>
            </div>
            <div className="kt-group">
              <h3 className="m-text-5">From the bar</h3>
              <ul className="kt-items" data-8b-items=":scope > li">
                <li>
                  <span className="m-text-2 kt-dish">Neon slushie</span>
                  <span className="kt-price">£8</span>
                  <span className="kt-note">Frozen cherry and lime with vodka, or without</span>
                </li>
                <li>
                  <span className="m-text-2 kt-dish">Furnace pale ale</span>
                  <span className="kt-price">£5.80</span>
                  <span className="kt-note">A pint from the brewery two streets away</span>
                </li>
                <li>
                  <span className="m-text-2 kt-dish">Cola float</span>
                  <span className="kt-price">£4.50</span>
                  <span className="kt-note">Cola with a scoop of vanilla</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
