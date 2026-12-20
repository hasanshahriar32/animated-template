/** debuts: four graduate cards that arrive level and step down into a staircase (animation: scene:debuts) */
export default function Debuts() {
  return (
    <section id="debuts" data-8b-section="debuts" data-ground="dark">
      <div className="debuts__head l-wrap">
        <h2 className="m-text-3">Four first collections</h2>
        <p className="m-text">Graduate Friday gives the Ropewalk to students of the city's fashion schools. Each designer gets twelve looks, ten minutes and a whole front row to give away.</p>
        {" "}
        <a className="m-btn-2" href="#passes">
          <span className="m-btn__label">Book Friday</span>
        </a>
      </div>
      <ol className="debuts__stair l-wrap" data-8b-items="" data-8b-box="debuts-m2@section" data-8b-fixed="4">
        <li className="debut m-surface-2" data-ground="dark">
          <figure className="debut__photo">
            <img src="https://images.unsplash.com/photo-1617690032703-f991ed0e0ee6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTZ8fGZhc2hpb24lMjBlZGl0b3JpYWwlMjBwb3J0cmFpdCUyMHN0dWRpb3xlbnwxfDF8fHwxNzkxNDcxMDUzfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=280&q=60" width="800" height="1000" loading="lazy" alt="Model in neon green mesh over a coral top, with green sunglasses" />
          </figure>
          <h3 className="m-text-6">Ines Okafor</h3>
          <p className="m-text-5">Knitwear · Maas School of Dress</p>
          <p className="m-text">Neon mesh knitted over tailored wool, sunglasses on.</p>
        </li>
        <li className="debut m-surface-2" data-ground="dark" data-8b-box="debuts-m1@section">
          <figure className="debut__photo">
            <img src="https://images.unsplash.com/photo-1772631537341-03d01be06c2b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MzF8fGZhc2hpb24lMjBlZGl0b3JpYWwlMjBwb3J0cmFpdCUyMHN0dWRpb3xlbnwxfDF8fHwxNzkxNDcxMDU0fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=280&q=60" width="800" height="1000" loading="lazy" alt="Model with long dark hair in an open white shirt" />
          </figure>
          <h3 className="m-text-6">Tomas Riedel</h3>
          <p className="m-text-5">Shirting · Delfshaven Atelier School</p>
          <p className="m-text">Shirts left open, cut from old hospital linen.</p>
        </li>
        <li className="debut m-surface-2" data-ground="dark">
          <figure className="debut__photo">
            <img src="https://images.unsplash.com/photo-1772310626194-583633eea819?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MzN8fGZhc2hpb24lMjBlZGl0b3JpYWwlMjBwb3J0cmFpdCUyMHN0dWRpb3xlbnwxfDF8fHwxNzkxNDcxMDU0fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=280&q=60" width="800" height="1000" loading="lazy" alt="Model with wet hair in a black jacket, in black and white" />
          </figure>
          <h3 className="m-text-6">Mei-Lin Arts</h3>
          <p className="m-text-5">Outerwear · Maas School of Dress</p>
          <p className="m-text">Jackets in rubberised black cotton, made for the rain.</p>
        </li>
        <li className="debut m-surface-2" data-ground="dark">
          <figure className="debut__photo">
            <img src="https://images.unsplash.com/photo-1704627363839-f45011475633?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MjV8fGZhc2hpb24lMjBlZGl0b3JpYWwlMjBwb3J0cmFpdCUyMHN0dWRpb3xlbnwxfDF8fHwxNzkxNDcxMDUzfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=280&q=60" width="800" height="1000" loading="lazy" alt="Model in a grey slip dress under a checked wool coat" />
          </figure>
          <h3 className="m-text-6">Sanne de Wit</h3>
          <p className="m-text-5">Eveningwear · Delfshaven Atelier School</p>
          <p className="m-text">Slip dresses worn under men's tweed, sleeves pushed up.</p>
        </li>
      </ol>
      <div className="lip" data-8b-motion="lip" aria-hidden="true" />
    </section>
  );
}
