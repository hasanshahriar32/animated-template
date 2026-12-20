/** venues: five huge venue names that turn from pale to ink as they cross the middle, with a photo and details (animation: scene:venues) */
export default function Venues() {
  return (
    <section id="venues" data-8b-section="venues">
      <div className="venues__head l-wrap l-head">
        <h2 className="m-text-3">Five rooms on the water</h2>
        <p className="m-text">Every venue is a working building on the Maas, borrowed for one week. A free water taxi runs between all five piers every twenty minutes from noon.</p>
      </div>
      <ol className="venues__list l-wrap" data-8b-items="">
        <li className="venue">
          <h3 className="venue__name m-text-2">Silo Hall</h3>
          <div className="venue__body">
            <figure className="venue__photo">
              <img src="https://images.unsplash.com/photo-1783263406501-30faa1f9e38d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8aW5kdXN0cmlhbCUyMHdhcmVob3VzZSUyMGhhbGwlMjBlbXB0eXxlbnwxfDB8fHwxNzkxNDcxMDg5fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=570&q=60" width="1200" height="900" loading="lazy" alt="Vast empty hall with a skylit roof and a concrete floor" />
            </figure>
            <p className="m-text-4">Maashaven Zuidzijde · 900 seats</p>
            <p className="m-text">The ground floor of a grain silo, now a hall under a skylit roof. Most evening shows open here.</p>
          </div>
        </li>
        <li className="venue">
          <h3 className="venue__name m-text-2">The Ropewalk</h3>
          <div className="venue__body">
            <figure className="venue__photo">
              <img src="https://images.unsplash.com/photo-1781156210760-7d33f6ccc893?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fGluZHVzdHJpYWwlMjB3YXJlaG91c2UlMjBoYWxsJTIwZW1wdHl8ZW58MXwwfHx8MTc5MTQ3MTA4OXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=570&q=60" width="1200" height="900" loading="lazy" alt="Long industrial hall under a steel truss roof, in black and white" />
            </figure>
            <p className="m-text-4">Katendrecht · 400 seats</p>
            <p className="m-text">A two-hundred-metre hall where ships' rope was once laid out: the longest runway of the week.</p>
          </div>
        </li>
        <li className="venue">
          <h3 className="venue__name m-text-2">Pier 4 Cold Store</h3>
          <div className="venue__body">
            <figure className="venue__photo">
              <img src="https://images.unsplash.com/photo-1769542300272-27a8b4fd59cb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGluZHVzdHJpYWwlMjB3YXJlaG91c2UlMjBoYWxsJTIwZW1wdHl8ZW58MXwwfHx8MTc5MTQ3MTA4OXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=570&q=60" width="1200" height="900" loading="lazy" alt="Two people walking between concrete columns in a hazy warehouse" />
            </figure>
            <p className="m-text-4">Rijnhaven · 600 standing</p>
            <p className="m-text">Columns, concrete and low light. Showrooms by day, shows after dark.</p>
          </div>
        </li>
        <li className="venue">
          <h3 className="venue__name m-text-2">Under the Bridge</h3>
          <div className="venue__body">
            <figure className="venue__photo">
              <img src="https://images.unsplash.com/photo-1777716003847-09a951746aea?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8aW5kdXN0cmlhbCUyMHdhcmVob3VzZSUyMGhhbGwlMjBlbXB0eXxlbnwxfDB8fHwxNzkxNDcxMDg5fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=570&q=60" width="1200" height="900" loading="lazy" alt="Dark space under a bridge deck with a band of light down the middle" />
            </figure>
            <p className="m-text-4">Willemsbrug · 300 seats</p>
            <p className="m-text">A runway beneath the deck of the bridge, with the traffic passing overhead.</p>
          </div>
        </li>
        <li className="venue">
          <h3 className="venue__name m-text-2">Crane Quay</h3>
          <div className="venue__body">
            <figure className="venue__photo">
              <img src="https://images.unsplash.com/photo-1642357367212-3828d3916e54?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8aGFyYm91ciUyMGNyYW5lcyUyMHBvcnQlMjBjaXR5fGVufDF8MHx8fDE3OTE0NzEwOTF8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=570&q=60" width="1200" height="900" loading="lazy" alt="Harbour cranes along the water under a pink evening sky" />
            </figure>
            <p className="m-text-4">Waalhaven · open air</p>
            <p className="m-text">The closing show, outside among the cranes. Free, and in any weather.</p>
          </div>
        </li>
      </ol>
    </section>
  );
}
