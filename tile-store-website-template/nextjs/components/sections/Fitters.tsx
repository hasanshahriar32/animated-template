/** fitters: three fitter cards with photo, name and speciality, a guarantee on a yellow field */
export default function Fitters() {
  return (
    <section id="fitters" data-8b-section="fitters" aria-labelledby="fitters-title">
      <div className="fi__edge" aria-hidden="true" />
      <div className="fi__head">
        <h2 id="fitters-title" className="fi__title m-text-3" data-8b-motion="bond"><span className="line">Laid by</span> <span className="line">our own</span> <span className="line">fitters</span></h2>
        <p className="m-text">Five fitters on the books and no subcontractors. They work from the same setting-out plan you saw in the showroom, so the cuts at both ends of a wall match.</p>
        <p>
          <a className="m-link" href="#service">How a job runs</a>
        </p>
      </div>
      <ul className="fi__photos" data-8b-motion="lay" data-8b-items=":scope > li">
        <li className="fi__card">
          <div className="fi__pic">
            <img src="https://images.unsplash.com/photo-1747729495579-b26ab7b9c3a6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8dGlsZXIlMjB3b3JraW5nfGVufDF8MHx8fDE3OTE1Njc4NTR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=710&amp;q=60" alt="A fitter working grout into the joints of a terracotta floor with a rubber float" width="5132" height="3394" loading="lazy" />
          </div>
          <div className="fi__cap">
            <h3 className="m-text-6">Ruth Kerr</h3>
            <p className="m-text-4">Floors and grout, eleven years with us.</p>
          </div>
        </li>
        <li className="fi__card">
          <div className="fi__pic">
            <img src="https://images.unsplash.com/photo-1723124280643-f883fd318ce5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8dGlsZXIlMjB3b3JraW5nfGVufDF8MHx8fDE3OTE1Njc4NTR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=730&amp;q=60" alt="A fitter in green work trousers spreading adhesive on a floor before laying tiles" width="5947" height="3346" loading="lazy" />
          </div>
          <div className="fi__cap">
            <h3 className="m-text-6">Declan Moore</h3>
            <p className="m-text-4">Wet rooms, screeds and level floors.</p>
          </div>
        </li>
        <li className="fi__card">
          <div className="fi__pic">
            <img src="https://images.unsplash.com/photo-1738817628118-ad34f40733ee?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8dGlsZXIlMjB3b3JraW5nfGVufDF8MHx8fDE3OTE1Njc4NTR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=620&amp;q=60" alt="A fitter in a high-visibility vest cutting a tile with a power saw" width="5964" height="3976" loading="lazy" />
          </div>
          <div className="fi__cap">
            <h3 className="m-text-6">Tomasz Nowak</h3>
            <p className="m-text-4">Large-format porcelain and stone.</p>
          </div>
        </li>
      </ul>
      <div className="fi__yellow">
        <span className="fill" data-8b-motion="field" data-from="right" aria-hidden="true" />
        <p className="fi__promise m-text-6">Two years' guarantee on every wall and floor we lay.</p>
      </div>
      <div className="fi__right" aria-hidden="true" />
    </section>
  );
}
