/** materials: a swatch book of five materials that fans out from a stack into a row (animation: scene:materials) */
export default function Materials() {
  return (
    <section id="materials" data-8b-section="materials">
      <div className="wrap">
        <div className="materials__head cols">
          <p className="m-text-3">The swatch book</p>
          <div>
            <h2 className="m-text-2">Five materials. Nothing you can't recycle.</h2>
            <p className="m-text">Every board is FSC certified, every ink is soy or water based and our tape is paper. All of it goes in the household paper bin.</p>
          </div>
        </div>
        <ul className="materials__book" data-8b-items="" data-8b-box="materials-book" data-8b-fixed="5">
          <li className="materials__swatch" data-8b-box="materials-card materials-lead@section">
            <div className="materials__pic">
              <img src="https://images.unsplash.com/photo-1763030861291-b7e65ae261c9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8a3JhZnQlMjBwYXBlciUyMHRleHR1cmV8ZW58MXwwfHx8MTc5MTQ3NDQ5NHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=250&amp;q=60" width="360" height="480" alt="Crinkled brown kraft paper with soft shadows" loading="lazy" />
            </div>
            <h3 className="m-text-4">Kraft board</h3>
            <p className="m-text-5">100% recycled and unbleached. Prints darker and warmer.</p>
          </li>
          <li className="materials__swatch" data-8b-box="materials-card">
            <div className="materials__pic">
              <img src="https://images.unsplash.com/photo-1786540479491-c5c210e57945?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Y29ycnVnYXRlZCUyMGNhcmRib2FyZCUyMHRleHR1cmV8ZW58MXwwfHx8MTc5MTQ3NDQ5Nnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=250&amp;q=60" width="360" height="480" alt="Stacked sheets of corrugated board with rough edges" loading="lazy" />
            </div>
            <h3 className="m-text-4">E-flute board</h3>
            <p className="m-text-5">1.5 mm fluted board for mailers that travel far.</p>
          </li>
          <li className="materials__swatch" data-8b-box="materials-card">
            <div className="materials__pic">
              <img src="https://images.unsplash.com/photo-1737276718920-7b2f7022056f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8a3JhZnQlMjBwYXBlciUyMHRleHR1cmV8ZW58MXwwfHx8MTc5MTQ3NDQ5NHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=250&amp;q=60" width="360" height="480" alt="Pale recycled board with small dark specks" loading="lazy" />
            </div>
            <h3 className="m-text-4">Grey board</h3>
            <p className="m-text-5">Speckled and stiff, for trays and inserts.</p>
          </li>
          <li className="materials__swatch" data-8b-box="materials-card">
            <div className="materials__pic">
              <img src="https://images.unsplash.com/photo-1603189777956-8dc89a114143?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8dGlzc3VlJTIwcGFwZXIlMjBwYWNrYWdpbmd8ZW58MXwwfHx8MTc5MTQ3NDQ3MXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=250&amp;q=60" width="360" height="480" alt="Soft white tissue paper lying in folds" loading="lazy" />
            </div>
            <h3 className="m-text-4">Plain tissue</h3>
            <p className="m-text-5">Acid-free 17 gsm, in white, black and kraft.</p>
          </li>
          <li className="materials__swatch" data-8b-box="materials-card">
            <div className="materials__pic">
              <img src="https://images.unsplash.com/photo-1603383774393-a38f7c957974?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTR8fHRpc3N1ZSUyMHBhcGVyJTIwcGFja2FnaW5nfGVufDF8MHx8fDE3OTE0NzQ0NzF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=250&amp;q=60" width="360" height="480" alt="Tissue printed edge to edge with a black cross pattern" loading="lazy" />
            </div>
            <h3 className="m-text-4">Printed tissue</h3>
            <p className="m-text-5">Your pattern in one colour, edge to edge.</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
