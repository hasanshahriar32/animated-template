/** keys: one photo beside a heading and a lead, with ten chips of what every membership includes */
export default function Keys() {
  return (
    <section id="keys" data-8b-section="keys" aria-labelledby="keys-title">
      <figure className="keys__photo m-leaf-2" data-8b-motion="leaf">
        <img src="https://images.unsplash.com/photo-1675776590817-70a45da89599?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8YmFyaXN0YSUyMGNvZmZlZSUyMGNvdW50ZXJ8ZW58MXwxfHx8MTc5MTQ2MjQ3MXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=570&q=60" alt="A hand holding a cup of coffee with latte art in a dim café" width="4000" height="6000" loading="lazy" />
      </figure>
      <div className="keys__text">
        <h2 className="m-text-2" id="keys-title" data-8b-motion="lift">One key opens the whole house</h2>
        <p className="keys__lead m-text-4" data-8b-motion="lift">A day pass and a studio lease get the same house. Every membership includes:</p>
        <ul className="keys__list" data-8b-items="" data-8b-motion="pair">
          <li className="keys__item">Fast Wi-Fi on every floor</li>
          <li className="keys__item">Coffee from a real grinder</li>
          <li className="keys__item">Tea, oat milk and fruit</li>
          <li className="keys__item">A locker for the day</li>
          <li className="keys__item">Showers and towels</li>
          <li className="keys__item">Forty covered bike racks</li>
          <li className="keys__item">Printing and scanning</li>
          <li className="keys__item">The roof terrace</li>
          <li className="keys__item">Lunch talks on Thursdays</li>
          <li className="keys__item">Dogs on Fridays</li>
        </ul>
      </div>
    </section>
  );
}
