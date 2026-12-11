/** drawers: a cabinet of four drawers whose trays slide out as you scroll, with a drawer-tour button (animation: scene:drawers) */
export default function Drawers() {
  return (
    <section id="drawers" data-8b-section="drawers">
      <div className="dr-intro">
        <h2 className="m-text-4">Ninety-seven in every hundred specimens never go on show.</h2>
        <p className="m-text-5">The halls hold three per cent of Wrenfield. The rest lives in 41,000 drawers on four floors of stores, catalogued and lent to researchers in thirty countries.</p>
        <div className="dr-act">
          <a className="m-btn-2" href="#visit">
            <span className="m-btn-2__icon" aria-hidden="true">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4">
                <path d="M2 8h11M9 4l4 4-4 4" />
              </svg>
            </span>
            <span className="m-btn-2__label">Book a drawer tour</span>
          </a>
          {" "}
          <p className="m-text">Saturdays at 11:00 and 14:00 · £8 · a curator opens the drawer you choose</p>
        </div>
      </div>
      <ol className="dr-cabinet" data-8b-items=":scope > .dr-drawer">
        <li className="dr-drawer">
          <div className="dr-front">
            <span className="m-stroke" aria-hidden="true" />
            <div>
              <h3 className="m-text-4">Hoverflies, 1,906 pinned</h3>
              <p className="m-text">Drawer D-0412 · collected on the chalk downs, 1921 to 1974</p>
            </div>
          </div>
          <div className="dr-slot">
            <figure className="dr-tray">
              <img src="https://images.unsplash.com/photo-1628977184160-b759279be99a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8aW5zZWN0JTIwY29sbGVjdGlvbiUyMHBpbm5lZHxlbnwxfDB8fHwxNzkxNDU1NTgwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=790&amp;q=60" alt="Drawer of pinned hoverflies in rows, each above a handwritten label" width="1600" height="1067" loading="lazy" />
            </figure>
          </div>
        </li>
        <li className="dr-drawer">
          <div className="dr-front">
            <span className="m-stroke" aria-hidden="true" />
            <div>
              <h3 className="m-text-4">Night moths, sorted by family</h3>
              <p className="m-text">Drawer L-2207 · light-trapped in Kingsbridge gardens since 1950</p>
            </div>
          </div>
          <div className="dr-slot">
            <figure className="dr-tray">
              <img src="https://images.unsplash.com/photo-1628977185416-dddc8f82aa03?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8aW5zZWN0JTIwY29sbGVjdGlvbiUyMHBpbm5lZHxlbnwxfDB8fHwxNzkxNDU1NTgwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=790&amp;q=60" alt="Drawer of pinned moths and wasps arranged in labelled rows" width="1600" height="1067" loading="lazy" />
            </figure>
          </div>
        </li>
        <li className="dr-drawer">
          <div className="dr-front">
            <span className="m-stroke" aria-hidden="true" />
            <div>
              <h3 className="m-text-4">Swallowtails and admirals</h3>
              <p className="m-text">Drawer L-0090 · the Pembury bequest, 1888</p>
            </div>
          </div>
          <div className="dr-slot">
            <figure className="dr-tray">
              <img src="https://images.unsplash.com/photo-1682289497815-b1b3805c7359?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8aW5zZWN0JTIwY29sbGVjdGlvbiUyMHBpbm5lZHxlbnwxfDB8fHwxNzkxNDU1NTgwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=790&amp;q=60" alt="Butterflies of many colours pinned close together on white" width="1600" height="1067" loading="lazy" />
            </figure>
          </div>
        </li>
        <li className="dr-drawer">
          <div className="dr-front">
            <span className="m-stroke" aria-hidden="true" />
            <div>
              <h3 className="m-text-4">A summer of the hedgerow</h3>
              <p className="m-text">Herbarium sheet H-31877 · pressed by a school class in 2019</p>
            </div>
          </div>
          <div className="dr-slot">
            <figure className="dr-tray">
              <img src="https://images.unsplash.com/photo-1783268498499-cd65ae6e9542?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8aGVyYmFyaXVtJTIwc3BlY2ltZW58ZW58MXwwfHx8MTc5MTQ1NTgzNXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=790&amp;q=60" alt="Pressed leaves, petals and flowers laid out on a blue sheet" width="1600" height="1275" loading="lazy" />
            </figure>
          </div>
        </li>
      </ol>
    </section>
  );
}
