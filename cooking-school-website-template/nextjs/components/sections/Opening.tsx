/** opening: a blue screen: label, the h1, a line, two buttons and four kitchen photos with captions (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening">
      <div className="opening__second" id="kitchens">
        <div className="opening__intro hang wrap">
          <p className="hang__label m-label">The kitchens</p>
          <h1 className="hang__text m-text-2" id="opening-title">Four kitchens under one roof, each kept for one kind of cooking and for the cooks who love it most.</h1>
        </div>
        <div className="opening__bar wrap">
          <p className="opening__line m-label">A cookery school on Exchange Street, Dundee, since 1924</p>
          <div className="opening__actions">
            <a className="m-btn" href="#term">
              <span className="m-btn__label">Book a class</span>
            </a>
            {" "}
            <a className="m-btn-2" href="#courses">
              <span className="m-btn-2__label">See the catalogue</span>
            </a>
          </div>
        </div>
        <div className="opening__cols" data-8b-items=":scope > .opening__col" data-8b-fixed="4">
          <figure className="opening__col">
            <div className="opening__frame">
              <img fetchPriority="high" className="opening__photo" src="https://images.unsplash.com/photo-1638788449271-9bb9121c1bfc?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MjN8fHNvdXJkb3VnaCUyMGJyZWFkJTIwbG9hZnxlbnwxfDF8fHwxNzkxNTUyNzc3fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=550&q=60" width="900" height="1195" alt="A scored round loaf cooling on a wire rack" />
            </div>
            <figcaption className="opening__cap">
              <span className="m-title">The Bread Room</span>
              <span className="m-text-3">Flour, water, salt and the long, slow rise.</span>
            </figcaption>
          </figure>
          <figure className="opening__col">
            <div className="opening__frame">
              <img className="opening__photo" src="https://images.unsplash.com/photo-1603779702182-7985c97f72d9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8cm9sbGluZyUyMHBhc3RyeSUyMGRvdWdofGVufDF8MXx8fDE3OTE1NTI3Nzh8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=490&q=60" width="900" height="1349" alt="Hands rolling a sheet of pastry with a wooden pin" />
            </div>
            <figcaption className="opening__cap">
              <span className="m-title">The Pastry Room</span>
              <span className="m-text-3">A cold marble bench and butter kept colder.</span>
            </figcaption>
          </figure>
          <figure className="opening__col">
            <div className="opening__frame">
              <img className="opening__photo" src="https://images.unsplash.com/photo-1779117864496-51ca27f1221b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGNvb2tpbmclMjBvdmVyJTIwb3BlbiUyMGZpcmV8ZW58MXwxfHx8MTc5MTU1Mjc4MHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=490&q=60" width="900" height="1350" alt="Logs burning with tall orange flames" />
            </div>
            <figcaption className="opening__cap">
              <span className="m-title">The Hearth</span>
              <span className="m-text-3">Wood fire, iron pans and a little patience.</span>
            </figcaption>
          </figure>
          <figure className="opening__col">
            <div className="opening__frame">
              <img className="opening__photo" src="https://images.unsplash.com/photo-1786046873392-fac519ea6fa7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8ZmVybWVudGluZyUyMGphcnMlMjBwaWNrbGVzfGVufDF8MXx8fDE3OTE1NTI3ODJ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=580&q=60" width="900" height="1140" alt="Two jars of pickled red onions" />
            </div>
            <figcaption className="opening__cap">
              <span className="m-title">The Larder</span>
              <span className="m-text-3">Pickles, brines, cures and whatever keeps.</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
