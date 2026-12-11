import type { CSSProperties } from 'react';

/** menu: a checkerboard of six burgers, each a copy cell and a photo cell, plus a list of sides and drinks (animation: scene:menu) */
export default function Menu() {
  return (
    <section id="menu" className="mn" data-8b-section="menu" aria-labelledby="menu-title">
      <div className="mn-head">
        <h2 id="menu-title" className="m-text-2" data-8b-motion="slam" data-8b-enter="82%">Six burgers. That's the menu.</h2>
        <p className="m-text-3">Every burger comes on a steamed potato bun with pickles from upstairs. Swap any patty for the Green Room's at no charge.</p>
      </div>
      <div className="mn-board" data-8b-items=":scope > .mn-item">
        <article className="mn-item" style={{ '--menu-article-mn-item-translate-from': "-50%", '--menu-figure-mn-item-photo-img-translate-from': "11%" } as CSSProperties}>
          <div className="mn-item__copy">
            <h3 className="m-text-4">Little Smash</h3>
            <p className="m-text-5">One thin patty, American cheese, griddled onions, dill pickles and Dilly sauce.</p>
            <p className="m-text-6 mn-item__price">£7.50</p>
          </div>
          <figure className="mn-item__photo">
            <img src="https://images.unsplash.com/photo-1670237734838-821685a738b2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTd8fGNoZWVzZWJ1cmdlciUyMGNsb3NlJTIwdXB8ZW58MXwyfHx8MTc5MTU3MDQ5Mnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=410&q=60" alt="A single cheeseburger with a glossy bun on a dark stone slab" width="1600" height="1600" loading="lazy" />
          </figure>
        </article>
        <article className="mn-item" style={{ '--menu-article-mn-item-translate-from': "-50%", '--menu-figure-mn-item-photo-img-translate-from': "11%" } as CSSProperties}>
          <div className="mn-item__copy">
            <h3 className="m-text-4">Double Dilly</h3>
            <p className="m-text-5">Two patties, two slices of cheese, smoked streaky bacon, dill pickles and mustard mayo.</p>
            <p className="m-text-6 mn-item__price">£10.50</p>
          </div>
          <figure className="mn-item__photo">
            <img src="https://images.unsplash.com/photo-1551360021-0ff7982d13dc?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8ZG91YmxlJTIwY2hlZXNlYnVyZ2VyfGVufDF8Mnx8fDE3OTE1NzA0OTN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=430&q=60" alt="A double cheeseburger with crisp bacon and melted cheese on white paper" width="1600" height="1523" loading="lazy" />
          </figure>
        </article>
        <article className="mn-item" style={{ '--menu-article-mn-item-translate-from': "50%", '--menu-figure-mn-item-photo-img-translate-from': "-11%" } as CSSProperties}>
          <div className="mn-item__copy">
            <h3 className="m-text-4">Hot Hen</h3>
            <p className="m-text-5">Buttermilk chicken thigh in a hot honey glaze, slaw and bread and butter pickles.</p>
            <p className="m-text-6 mn-item__price">£10</p>
          </div>
          <figure className="mn-item__photo">
            <img src="https://images.unsplash.com/photo-1726082735259-a3f2233ef98d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8ZnJpZWQlMjBjaGlja2VuJTIwYnVyZ2VyfGVufDF8Mnx8fDE3OTE1NzA0OTR8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=410&q=60" alt="A crispy fried chicken burger in a sticky glaze on a paper sheet" width="1600" height="1600" loading="lazy" />
          </figure>
        </article>
        <article className="mn-item" style={{ '--menu-article-mn-item-translate-from': "50%", '--menu-figure-mn-item-photo-img-translate-from': "-11%" } as CSSProperties}>
          <div className="mn-item__copy">
            <h3 className="m-text-4">Green Room</h3>
            <p className="m-text-5">Black bean and charred mushroom patty, smoked cheddar, pickled jalapeños, lettuce and tomato.</p>
            <p className="m-text-6 mn-item__price">£9.50</p>
          </div>
          <figure className="mn-item__photo">
            <img src="https://images.unsplash.com/photo-1606736692995-d03f14de3d3d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fHZlZ2dpZSUyMGJ1cmdlcnxlbnwxfDJ8fHwxNzkxNTcwNDk2fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=410&q=60" alt="A seeded-bun burger with charred peppers, lettuce and tomato on a white plate" width="1600" height="1600" loading="lazy" />
          </figure>
        </article>
        <article className="mn-item" style={{ '--menu-article-mn-item-translate-from': "-50%", '--menu-figure-mn-item-photo-img-translate-from': "11%" } as CSSProperties}>
          <div className="mn-item__copy">
            <h3 className="m-text-4">Sunny Dilly</h3>
            <p className="m-text-5">A double smash under a crisp-edged fried egg, cheese and sweet onion jam.</p>
            <p className="m-text-6 mn-item__price">£11</p>
          </div>
          <figure className="mn-item__photo">
            <img src="https://images.unsplash.com/photo-1580372647626-76cce296adba?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8Y2hlZXNlYnVyZ2VyJTIwY2xvc2UlMjB1cHxlbnwxfDJ8fHwxNzkxNTcwNDkyfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=410&q=60" alt="Two hands hold out a cheeseburger with a fried egg against a yellow shirt" width="1600" height="1600" loading="lazy" />
          </figure>
        </article>
        <article className="mn-item" style={{ '--menu-article-mn-item-translate-from': "-50%", '--menu-figure-mn-item-photo-img-translate-from': "11%" } as CSSProperties}>
          <div className="mn-item__copy">
            <h3 className="m-text-4">Brine Time</h3>
            <p className="m-text-5">A double smash loaded with pickle chips three ways, crunchy slaw and pickle mayo.</p>
            <p className="m-text-6 mn-item__price">£10.50</p>
          </div>
          <figure className="mn-item__photo">
            <img src="https://images.unsplash.com/photo-1658865695755-f8089f5b17df?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fGZyaWVkJTIwY2hpY2tlbiUyMGJ1cmdlcnxlbnwxfDJ8fHwxNzkxNTcwNDk0fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=410&q=60" alt="A burger stacked with pickles, slaw and sauce beside sweet potato fries" width="1600" height="1727" loading="lazy" />
          </figure>
        </article>
      </div>
      <div className="mn-sides">
        <div>
          <h3 className="m-text-4">On the side</h3>
          <p className="m-text-5">Ask for a gluten-free bun or vegan cheese with any burger.</p>
        </div>
        <ul className="mn-sides__list" data-8b-items=":scope > li">
          <li>
            <span className="m-text">Fries, salted hard</span>
            <span className="m-text-6">£4</span>
          </li>
          <li>
            <span className="m-text">Dill fries with pickle salt</span>
            <span className="m-text-6">£4.50</span>
          </li>
          <li>
            <span className="m-text">Pickle-brine lemonade</span>
            <span className="m-text-6">£3.50</span>
          </li>
          <li>
            <span className="m-text">Thick shake, three flavours</span>
            <span className="m-text-6">£5.50</span>
          </li>
          <li>
            <span className="m-text">Glasgow lager on tap</span>
            <span className="m-text-6">£5.50</span>
          </li>
          <li>
            <span className="m-text">Pickleback, whisky and brine</span>
            <span className="m-text-6">£6</span>
          </li>
        </ul>
      </div>
    </section>
  );
}
