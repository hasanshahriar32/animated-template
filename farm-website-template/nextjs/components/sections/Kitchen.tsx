/** farm-kitchen: a row of six products that travels sideways while the section is held: intro, jam, juice, pie, tart, honesty shelf, ready-picked punnets (animation: scene:kitchen-track) */
export default function Kitchen() {
  return (
    <section id="kitchen" data-8b-section="farm-kitchen">
      <div className="kitchen__pin" data-8b-box="kitchen-m4@section">
        <div className="kitchen__track" data-8b-items="" data-8b-box="kitchen-m3@section">
          <div className="kitchen__intro">
            <h2 className="kitchen__title m-text-3">From the farm kitchen</h2>
            <p className="m-text-5">Whatever isn't picked by Sunday goes into the pans on Monday. Everything is made in the barn kitchen from our own fruit.</p>
            <p className="kitchen__note m-text-4" data-8b-motion="write" data-8b-enter="92%">sold at the hut and on the shelf by the gate</p>
          </div>
          <article className="kitchen__card">
            <div className="kitchen__frame">
              <img src="https://images.unsplash.com/photo-1605280025948-79a5792233d4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8amFtJTIwamFycyUyMGhvbWVtYWRlfGVufDF8MHx8fDE3OTE1NTY1MTZ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1060&amp;q=60" alt="Three jars of red and amber fruit preserves" width="1600" height="1067" loading="lazy" />
            </div>
            <h3 className="m-text-6">Strawberry jam</h3>
            <p className="m-text">Low sugar, set soft, made in batches of eight jars.</p>
            <p className="kitchen__price m-text-2">£5.50 a jar</p>
          </article>
          <article className="kitchen__card">
            <div className="kitchen__frame">
              <img src="https://images.unsplash.com/photo-1601579417405-8f2755c4e08b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8YXBwbGUlMjBqdWljZSUyMHByZXNzfGVufDF8MHx8fDE3OTE1NTY1MTd8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1060&amp;q=60" alt="Juice running from a wooden fruit press into a sieve" width="1600" height="1067" loading="lazy" />
            </div>
            <h3 className="m-text-6">Pressed apple juice</h3>
            <p className="m-text">Pressed from the top orchard's windfalls every October.</p>
            <p className="kitchen__price m-text-2">£4 a bottle</p>
          </article>
          <article className="kitchen__card">
            <div className="kitchen__frame">
              <img src="https://images.unsplash.com/photo-1606658635939-3d6b10204dc3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8ZnJ1aXQlMjBwaWUlMjBiYWtpbmd8ZW58MXwwfHx8MTc5MTU1NjUxOXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=950&amp;q=60" alt="A cherry pie filling in a tin beside a floury rolling pin" width="1600" height="1200" loading="lazy" />
            </div>
            <h3 className="m-text-6">Cherry pie</h3>
            <p className="m-text">Baked on Saturdays in July under a thick sugared lid.</p>
            <p className="kitchen__price m-text-2">£14 whole, £3.50 a slice</p>
          </article>
          <article className="kitchen__card">
            <div className="kitchen__frame">
              <img src="https://images.unsplash.com/photo-1718096110128-5667589f61ef?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8ZnJ1aXQlMjBwaWUlMjBiYWtpbmd8ZW58MXwwfHx8MTc5MTU1NjUxOXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=950&amp;q=60" alt="A golden lattice-topped fruit tart" width="1600" height="1200" loading="lazy" />
            </div>
            <h3 className="m-text-6">Plum and almond tart</h3>
            <p className="m-text">Victoria plums under a lattice. Good warm, better cold.</p>
            <p className="kitchen__price m-text-2">£12 whole</p>
          </article>
          <article className="kitchen__card">
            <div className="kitchen__frame">
              <img src="https://images.unsplash.com/photo-1624295885634-ddfac438f494?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8ZmFybSUyMGtpdGNoZW4lMjBqYW0lMjBtYWtpbmd8ZW58MXwwfHx8MTc5MTU1NjU1OXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1060&amp;q=60" alt="Jars of jam with gingham lids and boxes of eggs on a white shelf" width="1600" height="1067" loading="lazy" />
            </div>
            <h3 className="m-text-6">The honesty shelf</h3>
            <p className="m-text">Jam and eggs by the gate, open whenever the farm is.</p>
            <p className="kitchen__price m-text-2">Pay in the tin</p>
          </article>
          <article className="kitchen__card">
            <div className="kitchen__frame">
              <img src="https://images.unsplash.com/photo-1768204037462-4fda8618e367?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fGZydWl0JTIwYmFza2V0JTIwc3VtbWVyfGVufDF8MHx8fDE3OTE1NTY1MjZ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1060&amp;q=60" alt="A wicker basket overflowing with ripe strawberries" width="1600" height="1067" loading="lazy" />
            </div>
            <h3 className="m-text-6">Ready-picked punnets</h3>
            <p className="m-text">For the days when the picking has to wait.</p>
            <p className="kitchen__price m-text-2">£5 for 500 g</p>
          </article>
        </div>
      </div>
    </section>
  );
}
