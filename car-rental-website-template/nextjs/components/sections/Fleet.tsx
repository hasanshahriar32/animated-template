/** fleet: four car classes as giant names lit one at a time, each with a photo card that travels past (demo: grand tourers, open tops, electric, all-terrain) (animation: scene:fleet-lit) */
export default function Fleet() {
  return (
    <section id="fleet" data-8b-section="fleet" aria-labelledby="fleet-title">
      <div className="fleet__stage">
        <div className="fleet__head">
          <h2 className="m-text-6" id="fleet-title">The fleet, by the kind of trip</h2>
          <p className="m-text-7">Twenty-two cars in four classes, none older than three years, every one on winter tyres from October.</p>
        </div>
        <ol className="fleet__list" data-8b-items="" data-8b-fixed="4">
          <li className="fleet__item">
            <h3 className="m-text-5 fleet__name">Grand tourers</h3>
            <div className="fleet__slot">
              <div className="m-surface fleet__card">
                <img src="https://images.unsplash.com/photo-1596450886763-6f9b7f3cbd0a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8cG9yc2NoZSUyMGFscHMlMjByb2FkfGVufDF8MHx8fDE3OTE0NjI2NTF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=520&amp;q=60" alt="A black coupé with its headlights on, on a wet alpine road under low cloud" width="1600" height="1067" loading="lazy" />
                {" "}
                <p className="m-text-7 fleet__desc">Long-legged coupés for motorway miles that end on a mountain road. Two seats that matter and a boot for a week.</p>
              </div>
            </div>
          </li>
          <li className="fleet__item">
            <h3 className="m-text-5 fleet__name">Open tops</h3>
            <div className="fleet__slot">
              <div className="m-surface fleet__card">
                <img src="https://images.unsplash.com/photo-1762393060999-ba7e0cc31379?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8Y29udmVydGlibGUlMjBkcml2aW5nJTIwbW91bnRhaW5zfGVufDF8MHx8fDE3OTE0NjI3MDR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=520&amp;q=60" alt="Two dark open-top saloons parked on a mountain pass below snowy peaks" width="1600" height="1067" loading="lazy" />
                {" "}
                <p className="m-text-7 fleet__desc">For the lake shore in June and the passes in September. The roof folds in fifteen seconds, at up to fifty kilometres an hour.</p>
              </div>
            </div>
          </li>
          <li className="fleet__item">
            <h3 className="m-text-5 fleet__name">Electric</h3>
            <div className="fleet__slot">
              <div className="m-surface fleet__card">
                <img src="https://images.unsplash.com/photo-1631347826177-de288776ed3b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8ZWxlY3RyaWMlMjBjYXIlMjBjaGFyZ2luZyUyMHN0YXRpb24lMjBtb2Rlcm58ZW58MXwwfHx8MTc5MTQ2Mjk1M3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=520&amp;q=60" alt="A dark car charging under a lit charging post at night" width="1600" height="1067" loading="lazy" />
                {" "}
                <p className="m-text-7 fleet__desc">Quiet, quick and handed over at ninety per cent, with a charging card that works on every network between here and Milan.</p>
              </div>
            </div>
          </li>
          <li className="fleet__item">
            <h3 className="m-text-5 fleet__name">All-terrain</h3>
            <div className="fleet__slot">
              <div className="m-surface fleet__card">
                <img src="https://images.unsplash.com/photo-1597220542065-dbd32fb169f9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8cmFuZ2UlMjByb3ZlciUyMHNub3d8ZW58MXwwfHx8MTc5MTQ2Mjk1MXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=520&amp;q=60" alt="A red four-wheel-drive car on a snowy road through a pine forest" width="1600" height="1060" loading="lazy" />
                {" "}
                <p className="m-text-7 fleet__desc">Four-wheel drive, a ski box on the roof and room for five with their boots. Made for Verbier on a Friday night.</p>
              </div>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
