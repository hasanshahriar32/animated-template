/** house: the building, seen from close to far, and a note about the shop (animation: scene:house) */
export default function House() {
  return (
    <section id="house" data-8b-section="house">
      <div className="house__lead hang wrap">
        <h2 className="hang__label m-label">The house</h2>
        <p className="hang__text m-text-2" data-8b-motion="rise" data-8b-enter="90%">We teach in a stone house of four floors on Exchange Street, a minute from the river: bread and fire on the ground floor, pastry and the Larder above, the long table under the roof. Downstairs, the shop sells the knives, pans, flour and salt we use in class, and the teachers will tell you which to buy and which to skip.</p>
      </div>
      <div className="house__view wrap">
        <div className="house__stage">
          <div className="house__under" />
          <figure className="house__frame">
            <img className="house__img" src="https://images.unsplash.com/photo-1788131529039-ce133e79c1c2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGdlb3JnaWFuJTIwdG93bmhvdXNlJTIwZWRpbmJ1cmdofGVufDF8MXx8fDE3OTE1NTI4NTB8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1200&amp;q=60" width="900" height="1350" alt="The grey stone front of the house with six white sash windows" loading="lazy" />
          </figure>
        </div>
        <div className="house__note">
          <p className="m-label">The shop</p>
          <p className="m-text-3">Open whenever classes run. Everything on the shelves is something we cook with, and anything you buy after a class is a tenth off.</p>
          {" "}
          <a className="m-btn-2" href="#contact">
            <span className="m-btn-2__label">Plan a visit</span>
          </a>
        </div>
      </div>
    </section>
  );
}
