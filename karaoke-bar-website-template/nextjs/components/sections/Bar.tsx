/** bar: drinks and food menu as a list of six items with prices beside two sticky photos and a note */
export default function Bar() {
  return (
    <section id="bar" data-8b-section="bar">
      <div className="br-head">
        <h2 className="m-text-3" data-8b-motion="sing" data-8b-split="words" data-sing-from="color-4">A bar that takes requests</h2>
        <p className="m-text">Cocktails named after the parts of a song that make it, cold cans in the fridge and small plates until midnight. Order from your room’s tablet and it arrives between verses.</p>
      </div>
      <div className="br-grid">
        <dl className="br-menu" data-8b-items="">
          <div className="br-item">
            <dt className="m-text-6">Key Change</dt>
            <dd className="m-text">Gin, rhubarb and lemon, topped up with fizz halfway through.</dd>
            <dd className="m-text-4 br-price">£10.50</dd>
          </div>
          <div className="br-item">
            <dt className="m-text-6">The Bridge</dt>
            <dd className="m-text">Mezcal, pineapple, lime and a pinch of chilli to cross over on.</dd>
            <dd className="m-text-4 br-price">£11</dd>
          </div>
          <div className="br-item">
            <dt className="m-text-6">Falsetto</dt>
            <dd className="m-text">Vodka, elderflower and cucumber, very high and very cold.</dd>
            <dd className="m-text-4 br-price">£10</dd>
          </div>
          <div className="br-item">
            <dt className="m-text-6">Encore</dt>
            <dd className="m-text">Espresso, dark rum and coffee liqueur for the second wind.</dd>
            <dd className="m-text-4 br-price">£11</dd>
          </div>
          <div className="br-item">
            <dt className="m-text-6">Backing Vocals</dt>
            <dd className="m-text">Apple, ginger and lime with no alcohol and all of the harmony.</dd>
            <dd className="m-text-4 br-price">£6.50</dd>
          </div>
          <div className="br-item">
            <dt className="m-text-6">Loaded fries</dt>
            <dd className="m-text">Cheese sauce, pickled jalapeños and crispy onions, made to share.</dd>
            <dd className="m-text-4 br-price">£8</dd>
          </div>
        </dl>
        <div className="br-photos">
          <figure className="br-photo br-photo--a" data-8b-motion="level" data-8b-enter="86%">
            <img src="https://images.unsplash.com/photo-1695713437281-bfe51afa6bbc?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8Y29ja3RhaWwlMjBiYXIlMjByZWQlMjBsaWdodHxlbnwxfDB8fHwxNzkxNDY3NTgyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=640&amp;q=60" alt="A bartender pulling a drink behind a busy bar lit red" width="1600" height="1060" loading="lazy" />
          </figure>
          <p className="m-text-4 br-note">Kitchen until midnight, bar until close. Every list has vegan and gluten-free picks.</p>
          <figure className="br-photo br-photo--b" data-8b-motion="level" data-8b-enter="86%">
            <img src="https://images.unsplash.com/photo-1539693505828-6d5d0df51690?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8Y29ja3RhaWwlMjBiYXIlMjByZWQlMjBsaWdodHxlbnwxfDB8fHwxNzkxNDY3NTgyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=540&amp;q=60" alt="Bar stools glowing red from lights under the counter" width="1600" height="1067" loading="lazy" />
          </figure>
        </div>
      </div>
    </section>
  );
}
