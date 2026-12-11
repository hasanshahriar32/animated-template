/** day: one delivery day as five steps that travel sideways while the section is pinned; the ground runs from pale dawn through lime to near-black dusk (animation: scene:day-track) */
export default function Day() {
  return (
    <section id="day" data-8b-section="day" aria-labelledby="day-title">
      <div className="dy-track" data-8b-items=":scope > .dy-step">
        <div className="dy-intro">
          <h2 className="m-text-3" id="day-title">One day, from the row to your door</h2>
          <p className="m-text-5">Nothing waits overnight in a cold store. This is a Tuesday, start to finish.</p>
        </div>
        <article className="dy-step">
          <figure className="dy-photo">
            <img src="https://images.unsplash.com/photo-1729254379657-18908366f904?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8c3VucmlzZSUyMGZhcm0lMjBmaWVsZCUyMG1pc3R8ZW58MXwwfHx8MTc5MTQxMDc3M3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1070&amp;q=60" alt="Mist lifting off a field at sunrise" width="1600" height="900" loading="lazy" />
          </figure>
          <div className="dy-card">
            <h3 className="m-text-6">Cut in the rows</h3>
            <p className="m-text">Leaves first, while they are still cold, then the roots, lifted and bunched by hand.</p>
            <p className="m-text-4 dy-time"><time>05:00</time>, in the field</p>
          </div>
        </article>
        <article className="dy-step">
          <figure className="dy-photo">
            <img src="https://images.unsplash.com/photo-1578338244251-6258f907691b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8d2FzaGluZyUyMHZlZ2V0YWJsZXMlMjBmYXJtfGVufDF8MHx8fDE3OTE0MTA3NzN8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=900&amp;q=60" alt="Carrots and squash rinsed under a cold tap" width="1600" height="1067" loading="lazy" />
          </figure>
          <div className="dy-card">
            <h3 className="m-text-6">Washed, only just</h3>
            <p className="m-text">A cold rinse takes the soil off. Nothing is waxed, trimmed for looks or bagged.</p>
            <p className="m-text-4 dy-time"><time>09:00</time>, at the farm</p>
          </div>
        </article>
        <article className="dy-step">
          <figure className="dy-photo">
            <img src="https://images.unsplash.com/photo-1718128305898-4d139ebcce6b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8cGFja2luZyUyMHZlZ2V0YWJsZSUyMGJveGVzfGVufDF8MHx8fDE3OTE0MTA3NzR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=800&amp;q=60" alt="Hands packing mushrooms, carrots and onions into a crate" width="1600" height="1200" loading="lazy" />
          </figure>
          <div className="dy-card">
            <h3 className="m-text-6">Packed to order</h3>
            <p className="m-text">Heaviest at the bottom, leaves on top, this week's recipe card in the lid.</p>
            <p className="m-text-4 dy-time"><time>12:00</time>, at the packhouse</p>
          </div>
        </article>
        <article className="dy-step">
          <figure className="dy-photo">
            <img src="https://images.unsplash.com/photo-1784039855351-e34f9720fe25?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8ZGVsaXZlcnklMjB2YW4lMjBjb3VudHJ5c2lkZSUyMHJvYWR8ZW58MXwwfHx8MTc5MTQxMDc3NXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=900&amp;q=60" alt="A white van on a narrow lane under trees" width="1600" height="1067" loading="lazy" />
          </figure>
          <div className="dy-card">
            <h3 className="m-text-6">Out on the lanes</h3>
            <p className="m-text">Six electric vans leave together and split by postcode. The drivers know which gates stick.</p>
            <p className="m-text-4 dy-time"><time>15:00</time>, on the road</p>
          </div>
        </article>
        <article className="dy-step">
          <figure className="dy-photo">
            <img src="https://images.unsplash.com/photo-1757513671709-4fd8acfc588b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8aGFydmVzdCUyMGJveCUyMHZlZ2V0YWJsZXMlMjBmaWVsZHxlbnwxfDB8fHwxNzkxNDEwNzI4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=900&amp;q=60" alt="Crates of beetroot, sweetcorn and butternut squash" width="1600" height="1067" loading="lazy" />
          </figure>
          <div className="dy-card">
            <h3 className="m-text-6">On your step</h3>
            <p className="m-text">Before supper, with a text when it lands. Leave last week's crate out for us.</p>
            <p className="m-text-4 dy-time">By <time>19:00</time>, at your door</p>
          </div>
        </article>
      </div>
    </section>
  );
}
