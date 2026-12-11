/** details: mosaic of a text tile and five close-up photos with captions (animation: scene:details) */
export default function Details() {
  return (
    <section id="details" className="wrap sec" data-8b-section="details" aria-labelledby="dt-title">
      <div className="dt-mosaic" data-8b-items=":scope > .dt-tile" data-8b-fixed="6">
        <div className="dt-tile dt-tile--text">
          <h2 className="m-text-3" id="dt-title" data-8b-motion="lines" data-8b-split="lines">Made for hands, not only for looks</h2>
          <p className="m-text">Everything you touch on a Hush is metal, leather or glass. The plastic stays underneath, where the battery and the motor do their quiet work.</p>
        </div>
        <figure className="dt-tile dt-tile--tall">
          <img src="https://images.unsplash.com/photo-1788528477479-224e2d74fc75?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8c2Nvb3RlciUyMG1pcnJvcnxlbnwxfDB8fHwxNzkxNDQ2MTQxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=910&amp;q=60" alt="A white handlebar with a round chrome mirror against a green hedge" width="1600" height="1067" loading="lazy" style={{ objectPosition: "45% 50%" }} />
          <figcaption className="m-text-6 dt-cap">Mirrors fold flat for the hallway.</figcaption>
        </figure>
        <figure className="dt-tile">
          <img src="https://images.unsplash.com/photo-1562687586-359596762d7e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8c2Nvb3RlciUyMHNlYXQlMjBsZWF0aGVyfGVufDF8MHx8fDE3OTE0NDYxNDJ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=460&amp;q=60" alt="A sprung leather saddle on coiled springs" width="1600" height="1067" loading="lazy" />
          <figcaption className="m-text-6 dt-cap">A sprung saddle, stitched in Walthamstow.</figcaption>
        </figure>
        <figure className="dt-tile">
          <img src="https://images.unsplash.com/photo-1742745060201-85107da428d0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8c2Nvb3RlciUyMHNlYXQlMjBsZWF0aGVyfGVufDF8MHx8fDE3OTE0NDYxNDJ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=420&amp;q=60" alt="A spare wheel mounted behind the seat of a scooter" width="1600" height="1200" loading="lazy" />
          <figcaption className="m-text-6 dt-cap">The spare-wheel bracket doubles as a rack.</figcaption>
        </figure>
        <figure className="dt-tile">
          <img src="https://images.unsplash.com/photo-1773536291665-da7c64c99118?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fHNjb290ZXIlMjBtaXJyb3J8ZW58MXwwfHx8MTc5MTQ0NjE0MXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=470&amp;q=60" alt="A round speed dial between dark handlebars" width="1600" height="1067" loading="lazy" />
          <figcaption className="m-text-6 dt-cap">One round dial: speed and charge.</figcaption>
        </figure>
        <figure className="dt-tile">
          <img src="https://images.unsplash.com/photo-1773609689033-5a24412b7e2f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8c2Nvb3RlciUyMGhlYWRsaWdodCUyMGNsb3NlJTIwdXB8ZW58MXwwfHx8MTc5MTQ0NjEzOXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=480&amp;q=60" alt="A round headlamp in a chrome ring on a sea-green body" width="1600" height="1067" loading="lazy" />
          <figcaption className="m-text-6 dt-cap">An LED lamp in a classic chrome ring.</figcaption>
        </figure>
      </div>
    </section>
  );
}
