/** garden: two garden photos and a slab listing what is in the garden */
export default function Garden() {
  return (
    <section id="garden" data-8b-section="garden" aria-labelledby="garden-title">
      <div className="l-wrap gd-grid">
        <div className="gd-photos">
          <figure className="m-frame gd-big">
            <img src="https://images.unsplash.com/photo-1772310206870-71f00322f15d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8dG9kZGxlcnMlMjBwbGF5aW5nJTIwaW4lMjBnYXJkZW58ZW58MXwwfHx8MTc5MTQ1NDIwMHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=690&amp;q=60" alt="A toddler crawling through tall green plants and yellow flowers" width="4256" height="2832" loading="lazy" />
          </figure>
          <div className="gd-boots">
            <figure className="m-frame" data-8b-motion="press">
              <img src="https://images.unsplash.com/photo-1605796637388-0757a79c26cc?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Y2hpbGQlMjByYWluJTIwYm9vdHMlMjBwdWRkbGV8ZW58MXwxfHx8MTc5MTQ1NDIwMXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=250&amp;q=60" alt="A toddler in yellow wellies stamping in a puddle among autumn leaves" width="3328" height="4437" loading="lazy" />
            </figure>
          </div>
        </div>
        <div className="gd-slab m-surface-3" data-8b-motion="swell" data-swell-origin="0% 100%">
          <h2 id="garden-title" className="m-text-3">Out in all weathers</h2>
          <p className="m-text-6">A walled garden behind the house, with room to run, dig and hide. We go out twice a day, every day: rain is just weather with puddles in it.</p>
          <ul className="gd-notes" aria-label="In the garden" data-8b-items=":scope > li">
            <li className="m-badge" data-8b-motion="press">Mud kitchen</li>
            <li className="m-badge" data-8b-motion="press">Willow tunnel</li>
            <li className="m-badge" data-8b-motion="press">Vegetable beds</li>
            <li className="m-badge" data-8b-motion="press">A bug hotel</li>
            <li className="m-badge" data-8b-motion="press">Puddle suits on pegs</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
