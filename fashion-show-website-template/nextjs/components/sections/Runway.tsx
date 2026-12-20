/** runway: five shows come down a held stage one after another, each with its name, time, place and note (animation: scene:runway) */
export default function Runway() {
  return (
    <section id="runway" data-8b-section="runway">
      <div className="runway__head l-wrap l-head">
        <h2 className="m-text-3">Five shows to walk into</h2>
        <p className="m-text">Every runway opens its doors to the public: half the front row goes on sale and the standing room is free. These are the five the city will still be talking about on Monday.</p>
      </div>
      <div className="runway__track">
        <ol className="runway__stage" data-8b-items="" data-8b-fixed="5">
          <li className="show">
            <div className="show__name">
              <h3 className="m-text-3">Halyard</h3>
              <p className="m-text-4">Monday 8 March · 20:00</p>
            </div>
            <figure className="show__look">
              <img src="https://images.unsplash.com/photo-1733322980454-62a1d5727460?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fHJ1bndheSUyMG1vZGVsJTIwZmFzaGlvbiUyMHNob3d8ZW58MXwxfHx8MTc5MTQ3MTA1MXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=430&q=60" width="800" height="1200" loading="lazy" alt="Model in a long grey fur coat on a white runway, in black and white" />
            </figure>
            <div className="show__note">
              <p className="m-text-4">Silo Hall, Maashaven</p>
              <p className="m-text">Coats cut long and heavy for the wind off the Maas.</p>
            </div>
          </li>
          <li className="show">
            <div className="show__name">
              <h3 className="m-text-3">Noor Vos</h3>
              <p className="m-text-4">Tuesday 9 March · 19:30</p>
            </div>
            <figure className="show__look">
              <img src="https://images.unsplash.com/photo-1733322987025-ab3d2d96e347?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fHJ1bndheSUyMG1vZGVsJTIwZmFzaGlvbiUyMHNob3d8ZW58MXwxfHx8MTc5MTQ3MTA1MXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=430&q=60" width="800" height="1200" loading="lazy" alt="Model in a long blue silk dress walking the runway past the front row" />
            </figure>
            <div className="show__note">
              <p className="m-text-4">The Ropewalk, Katendrecht</p>
              <p className="m-text">Silk in the blues of a container yard, cut on the bias.</p>
            </div>
          </li>
          <li className="show">
            <div className="show__name">
              <h3 className="m-text-3">Studio Eb</h3>
              <p className="m-text-4">Wednesday 10 March · 21:00</p>
            </div>
            <figure className="show__look">
              <img src="https://images.unsplash.com/photo-1733324961657-8c60ff1e7c1c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8cnVud2F5JTIwbW9kZWwlMjBmYXNoaW9uJTIwc2hvd3xlbnwxfDF8fHwxNzkxNDcxMDUxfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=430&q=60" width="800" height="1200" loading="lazy" alt="Model in an orange shirt and shorts walking towards the camera" />
            </figure>
            <div className="show__note">
              <p className="m-text-4">Pier 4 Cold Store, Rijnhaven</p>
              <p className="m-text">Boiler suits rebuilt as evening wear, in harbour orange.</p>
            </div>
          </li>
          <li className="show">
            <div className="show__name">
              <h3 className="m-text-3">Oudehaven</h3>
              <p className="m-text-4">Thursday 11 March · 20:30</p>
            </div>
            <figure className="show__look">
              <img src="https://images.unsplash.com/photo-1650057947130-9d465d4f240f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fHJ1bndheSUyMG1vZGVsJTIwZmFzaGlvbiUyMHNob3d8ZW58MXwxfHx8MTc5MTQ3MTA1MXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=430&q=60" width="800" height="1200" loading="lazy" alt="Model in a sheer layered dress walking the runway" />
            </figure>
            <div className="show__note">
              <p className="m-text-4">Under the Bridge, Willemsbrug</p>
              <p className="m-text">Rainwear you can see through, for a city that is always a little wet.</p>
            </div>
          </li>
          <li className="show">
            <div className="show__name">
              <h3 className="m-text-3">Lyra Mensah</h3>
              <p className="m-text-4">Saturday 13 March · 18:00</p>
            </div>
            <figure className="show__look">
              <img src="https://images.unsplash.com/photo-1784850350615-a253454e1f34?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTl8fHJ1bndheSUyMG1vZGVsJTIwZmFzaGlvbiUyMHNob3d8ZW58MXwxfHx8MTc5MTQ3MTA1MXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=430&q=60" width="800" height="1200" loading="lazy" alt="Model in a pink feathered suit on a dark runway" />
            </figure>
            <div className="show__note">
              <span className="m-badge">Free entry</span>
              <p className="m-text-4">Crane Quay, Waalhaven</p>
              <p className="m-text">The closing show, outside among the cranes: feathers, wind and a front row for anyone.</p>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
