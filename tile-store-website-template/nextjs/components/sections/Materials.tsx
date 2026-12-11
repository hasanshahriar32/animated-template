/** materials: a table of six tile materials with where each can go and a price per square metre */
export default function Materials() {
  return (
    <section id="materials" data-8b-section="materials" aria-labelledby="materials-title">
      <div className="mt__edge" aria-hidden="true" />
      <div className="mt__head">
        <h2 id="materials-title" className="mt__title m-text-3" data-8b-motion="bond"><span className="line">What a tile</span> <span className="line">is made of</span></h2>
        <p className="m-text">Six bodies, six behaviours. The table says where each can go; the showroom lets you stand on them.</p>
      </div>
      <div className="mt__red" aria-hidden="true">
        <span className="fill" data-8b-motion="field" data-from="left" />
      </div>
      <div className="mt__table" role="table" aria-label="Tile materials and where they can go" data-8b-motion="bond" data-bond-rows=".mt__row" data-8b-items=":scope > .mt__row:not(.mt__row--head)">
        <div className="mt__row mt__row--head m-text-2" role="row">
          <span role="columnheader">Material</span>
          <span role="columnheader">Walls</span>
          <span role="columnheader">Floors</span>
          <span role="columnheader">Wet rooms</span>
          <span role="columnheader">Outdoors</span>
          <span role="columnheader">From, per m²</span>
        </div>
        <div className="mt__row" role="row">
          <div className="mt__mat" role="cell">
            <img src="https://images.unsplash.com/photo-1693854774132-19e3ba70e0f3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8dGlsZSUyMHNob3B8ZW58MXwwfHx8MTc5MTU2Nzg1NHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=160&amp;q=60" alt="A basket of handmade glazed tiles in green, orange, white and patterned blue" width="6303" height="4206" loading="lazy" />
            <div className="mt__mat-text">
              <h3 className="m-text-6">Glazed ceramic</h3>
              <p className="m-text-4">Hand-dipped and kiln-fired; colours no print can match.</p>
            </div>
          </div>
          <span className="mt__use mt__yes" role="cell" data-label="Walls">Yes</span>
          <span className="mt__use mt__no" role="cell" data-label="Floors">No</span>
          <span className="mt__use mt__yes" role="cell" data-label="Wet rooms">Yes</span>
          <span className="mt__use mt__no" role="cell" data-label="Outdoors">No</span>
          <span className="mt__price" role="cell">£38</span>
        </div>
        <div className="mt__row" role="row">
          <div className="mt__mat" role="cell">
            <img src="https://images.unsplash.com/photo-1692606742904-5e840d84e448?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8d2hpdGUlMjBzcXVhcmUlMjB0aWxlc3xlbnwxfDJ8fHwxNzkxNTY3OTcwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=110&amp;q=60" alt="Close view of small white and grey porcelain mosaic squares" width="4096" height="4096" loading="lazy" />
            <div className="mt__mat-text">
              <h3 className="m-text-6">Porcelain</h3>
              <p className="m-text-4">Fired harder and denser, it barely drinks water. The workhorse.</p>
            </div>
          </div>
          <span className="mt__use mt__yes" role="cell" data-label="Walls">Yes</span>
          <span className="mt__use mt__yes" role="cell" data-label="Floors">Yes</span>
          <span className="mt__use mt__yes" role="cell" data-label="Wet rooms">Yes</span>
          <span className="mt__use mt__yes" role="cell" data-label="Outdoors">Yes</span>
          <span className="mt__price" role="cell">£29</span>
        </div>
        <div className="mt__row" role="row">
          <div className="mt__mat" role="cell">
            <img src="https://images.unsplash.com/photo-1691966650465-d309a9084e80?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8ZW5jYXVzdGljJTIwY2VtZW50JTIwdGlsZXN8ZW58MXwyfHx8MTc5MTU2Nzg1NHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=110&amp;q=60" alt="Patterned cement tiles in blue, yellow, red and green laid edge to edge" width="3024" height="3024" loading="lazy" />
            <div className="mt__mat-text">
              <h3 className="m-text-6">Encaustic cement</h3>
              <p className="m-text-4">Pattern pressed into coloured cement, not printed on top.</p>
            </div>
          </div>
          <span className="mt__use mt__yes" role="cell" data-label="Walls">Yes</span>
          <span className="mt__use mt__yes" role="cell" data-label="Floors">Yes</span>
          <span className="mt__use mt__yes" role="cell" data-label="Wet rooms">Yes</span>
          <span className="mt__use mt__no" role="cell" data-label="Outdoors">No</span>
          <span className="mt__price" role="cell">£96</span>
        </div>
        <div className="mt__row" role="row">
          <div className="mt__mat" role="cell">
            <img src="https://images.unsplash.com/photo-1737034165288-c263c2a61788?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8dGVycmF6em98ZW58MXwyfHx8MTc5MTU2Nzg1M3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=110&amp;q=60" alt="A grey terrazzo surface flecked with white and black stone chips" width="4096" height="4096" loading="lazy" />
            <div className="mt__mat-text">
              <h3 className="m-text-6">Terrazzo</h3>
              <p className="m-text-4">Stone chips set in a cement base and ground flat.</p>
            </div>
          </div>
          <span className="mt__use mt__yes" role="cell" data-label="Walls">Yes</span>
          <span className="mt__use mt__yes" role="cell" data-label="Floors">Yes</span>
          <span className="mt__use mt__yes" role="cell" data-label="Wet rooms">Yes</span>
          <span className="mt__use mt__no" role="cell" data-label="Outdoors">No</span>
          <span className="mt__price" role="cell">£84</span>
        </div>
        <div className="mt__row" role="row">
          <div className="mt__mat" role="cell">
            <img src="https://images.unsplash.com/photo-1708919268852-7e55fa1a6f42?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Z3JvdXR8ZW58MXwwfHx8MTc5MTU2Nzk3MHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=150&amp;q=60" alt="White marble hexagon tiles with dark grout lines" width="4032" height="3024" loading="lazy" />
            <div className="mt__mat-text">
              <h3 className="m-text-6">Marble</h3>
              <p className="m-text-4">Every tile its own veining. Honed for floors, polished for walls.</p>
            </div>
          </div>
          <span className="mt__use mt__yes" role="cell" data-label="Walls">Yes</span>
          <span className="mt__use mt__yes" role="cell" data-label="Floors">Yes</span>
          <span className="mt__use mt__yes" role="cell" data-label="Wet rooms">Yes</span>
          <span className="mt__use mt__no" role="cell" data-label="Outdoors">No</span>
          <span className="mt__price" role="cell">£110</span>
        </div>
        <div className="mt__row" role="row">
          <div className="mt__mat" role="cell">
            <img src="https://images.unsplash.com/photo-1672255877539-e26c7edf1972?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fHRlcnJhY290dGElMjBmbG9vciUyMHRpbGVzfGVufDF8Mnx8fDE3OTE1Njc4NTN8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=110&amp;q=60" alt="Small terracotta-coloured tiles with a pressed square pattern" width="2400" height="2400" loading="lazy" />
            <div className="mt__mat-text">
              <h3 className="m-text-6">Terracotta</h3>
              <p className="m-text-4">Fired clay, warm underfoot, darker with every oiling.</p>
            </div>
          </div>
          <span className="mt__use mt__no" role="cell" data-label="Walls">No</span>
          <span className="mt__use mt__yes" role="cell" data-label="Floors">Yes</span>
          <span className="mt__use mt__no" role="cell" data-label="Wet rooms">No</span>
          <span className="mt__use mt__yes" role="cell" data-label="Outdoors">Yes</span>
          <span className="mt__price" role="cell">£45</span>
        </div>
      </div>
      <div className="mt__right" aria-hidden="true" />
    </section>
  );
}
