/** spotted: four rows of places where people were found, each with a yellow spot, place, time, a short story and a photo */
export default function Spotted() {
  return (
    <section id="spotted" data-8b-section="spotted" aria-labelledby="spotted-title">
      <div className="sp-head">
        <h2 className="m-text-3" id="spotted-title" data-8b-motion="rise" data-8b-enter="90%" data-8b-split="lines">Where we found them</h2>
        <p className="m-text">No casting websites, no paid listings. Our scouts walk the city and talk to people. Four of the places where it worked.</p>
      </div>
      <ul className="sp-list" data-8b-items=":scope > li">
        <li className="sp-row">
          <span className="m-rule" aria-hidden="true" data-8b-motion="rule" data-8b-enter="94%" />
          {" "}
          <span className="sp-mark" aria-hidden="true" data-8b-motion="spot" data-8b-enter="90%" />
          {" "}
          <div>
            <h3 className="m-text-3 sp-place">The 38 night bus</h3>
            <p className="m-text-4 sp-where">Hackney, 1:40 am</p>
          </div>
          <p className="m-text sp-story">Rae was reading on the top deck. Our scout left a card with the driver; Rae called two weeks later and walked in on the next Thursday.</p>
          {" "}
          <img className="sp-img" src="https://images.unsplash.com/photo-1772311336577-aa170e076c86?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8YnVzJTIwc3RvcCUyMHRlZW5hZ2VyfGVufDF8MXx8fDE3OTEzMjE4MjB8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=220&amp;q=60" width="1600" height="2494" alt="A young person with dark hair riding a bus at night" loading="lazy" data-8b-motion="develop" />
        </li>
        <li className="sp-row">
          <span className="m-rule" aria-hidden="true" data-8b-motion="rule" data-8b-enter="94%" />
          {" "}
          <span className="sp-mark" aria-hidden="true" data-8b-motion="spot" data-8b-enter="90%" />
          {" "}
          <div>
            <h3 className="m-text-3 sp-place">A record shop</h3>
            <p className="m-text-4 sp-where">Peckham, Saturday</p>
          </div>
          <p className="m-text sp-story">Maren was arguing about a B-side with the owner. Six months later she opened her first show in London.</p>
          {" "}
          <img className="sp-img" src="https://images.unsplash.com/photo-1624022889501-cd2830f38cfb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fHJlY29yZCUyMHN0b3JlJTIwcG9ydHJhaXR8ZW58MXwxfHx8MTc5MTMyMTgyMXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=220&amp;q=60" width="1600" height="2400" alt="A woman holding a record in a record shop" loading="lazy" data-8b-motion="develop" />
        </li>
        <li className="sp-row">
          <span className="m-rule" aria-hidden="true" data-8b-motion="rule" data-8b-enter="94%" />
          {" "}
          <span className="sp-mark" aria-hidden="true" data-8b-motion="spot" data-8b-enter="90%" />
          {" "}
          <div>
            <h3 className="m-text-3 sp-place">A bus stop in the snow</h3>
            <p className="m-text-4 sp-where">Leeds, January</p>
          </div>
          <p className="m-text sp-story">Noor was waiting for the 49. We waited with her, missed ours, and her mother came to the open call the following week.</p>
          {" "}
          <img className="sp-img" src="https://images.unsplash.com/photo-1739151550260-87742c85eeed?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8YnVzJTIwc3RvcCUyMHRlZW5hZ2VyfGVufDF8MXx8fDE3OTEzMjE4MjB8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=220&amp;q=60" width="1600" height="2240" alt="A woman standing next to a bus stop on a snowy day" loading="lazy" data-8b-motion="develop" />
        </li>
        <li className="sp-row">
          <span className="m-rule" aria-hidden="true" data-8b-motion="rule" data-8b-enter="94%" />
          {" "}
          <span className="sp-mark" aria-hidden="true" data-8b-motion="spot" data-8b-enter="90%" />
          {" "}
          <div>
            <h3 className="m-text-3 sp-place">Court three</h3>
            <p className="m-text-4 sp-where">Bethnal Green, after school</p>
          </div>
          <p className="m-text sp-story">Kai was the tallest player on the court and the only one not showing off. He walked in Milan that summer.</p>
          {" "}
          <img className="sp-img" src="https://images.unsplash.com/photo-1633672357489-263e1c976f6e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTR8fGJhc2tldGJhbGwlMjBjb3VydCUyMHBvcnRyYWl0fGVufDF8MXx8fDE3OTEzMjE4MjB8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=220&amp;q=60" width="1600" height="2400" alt="Young men playing basketball on an outdoor court" loading="lazy" data-8b-motion="develop" />
        </li>
      </ul>
    </section>
  );
}
