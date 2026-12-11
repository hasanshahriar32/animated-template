/** advisers: four adviser portraits on a dark ground, each opening from a narrow pill to a full frame (animation: scene:advisers) */
export default function Advisers() {
  return (
    <section id="advisers" className="advisers" data-8b-section="advisers" data-ground="dark" aria-labelledby="advisers-title">
      <div className="container">
        <div className="advisers__head">
          <h2 id="advisers-title" className="m-text-3">The adviser on your first call is the one who hands you the keys.</h2>
          <p className="m-text-7">Four advisers, 61 years of mortgages between them, and a speciality each. No call centre and no hand-offs.</p>
        </div>
        <ul className="advisers__list" role="list" data-8b-items=":scope > li">
          <li className="adviser">
            <div className="adviser__frame">
              <img src="https://images.unsplash.com/photo-1635366898830-b5d48950e4f6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8cG9ydHJhaXQlMjB3b21hbiUyMG5hdHVyYWwlMjBsaWdodCUyMG9mZmljZSUyMHNtaWxpbmd8ZW58MXwxfHx8MTc5MTQ0MzU5Mnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=340&amp;q=60" alt="Portrait of Hannah Moorcroft" width="1600" height="2400" loading="lazy" />
            </div>
            <div className="adviser__text">
              <h3 className="m-text-4 adviser__name">Hannah Moorcroft</h3>
              <p className="m-text-5 adviser__role">First-time buyers</p>
              <p className="m-text-7">Has walked more than 900 first-time buyers through their first offer.</p>
            </div>
          </li>
          <li className="adviser">
            <div className="adviser__frame">
              <img src="https://images.unsplash.com/photo-1719536342328-1ed261a77652?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fHBvcnRyYWl0JTIwbWFuJTIwbmF0dXJhbCUyMHdpbmRvdyUyMGxpZ2h0JTIwZnJpZW5kbHl8ZW58MXwxfHx8MTc5MTQ0MzU5M3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=340&amp;q=60" alt="Portrait of Daniel Okafor" width="1600" height="2377" loading="lazy" />
            </div>
            <div className="adviser__text">
              <h3 className="m-text-4 adviser__name">Daniel Okafor</h3>
              <p className="m-text-5 adviser__role">Self-employed and contractors</p>
              <p className="m-text-7">Reads tax calculations and company accounts the way underwriters do.</p>
            </div>
          </li>
          <li className="adviser">
            <div className="adviser__frame">
              <img src="https://images.unsplash.com/photo-1758336011136-343678e4fc05?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8b2xkZXIlMjBtYW4lMjBwb3J0cmFpdCUyMG5hdHVyYWwlMjBsaWdodCUyMHNtaWxpbmd8ZW58MXwxfHx8MTc5MTQ0MzY0MHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=340&amp;q=60" alt="Portrait of Raj Mistry" width="1600" height="2400" loading="lazy" />
            </div>
            <div className="adviser__text">
              <h3 className="m-text-4 adviser__name">Raj Mistry</h3>
              <p className="m-text-5 adviser__role">Remortgages and later life</p>
              <p className="m-text-7">Twenty-two years of fixed rates ending, and not one client left on a standard rate.</p>
            </div>
          </li>
          <li className="adviser">
            <div className="adviser__frame">
              <img src="https://images.unsplash.com/photo-1759352675002-958a2cddf291?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8cG9ydHJhaXQlMjB3b21hbiUyMG5hdHVyYWwlMjBsaWdodCUyMG9mZmljZSUyMHNtaWxpbmd8ZW58MXwxfHx8MTc5MTQ0MzU5Mnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=340&amp;q=60" alt="Portrait of Ellie Varga" width="1600" height="2133" loading="lazy" />
            </div>
            <div className="adviser__text">
              <h3 className="m-text-4 adviser__name">Ellie Varga</h3>
              <p className="m-text-5 adviser__role">Buy-to-let and landlords</p>
              <p className="m-text-7">Knows which lenders still take portfolio landlords and shared houses this quarter.</p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
