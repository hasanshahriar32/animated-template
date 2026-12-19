/** pulp: what happens to the waste: three destinations beside an orange pour that runs down the left (animation: scene:pulp) */
export default function Pulp() {
  return (
    <section id="pulp" className="x-wrap" data-8b-section="pulp">
      <div className="p-head">
        <h2 className="m-text-2" data-8b-motion="ink">Nothing goes in the bin</h2>
        <p className="m-text">A morning's press leaves about forty kilos of pulp, peel and tops, and a crate of empty bottles from yesterday. All of it has somewhere to go.</p>
      </div>
      <div className="p-body" data-8b-items="">
        <div className="p-pour" aria-hidden="true">
          <div className="p-pour__liquid" />
        </div>
        <article className="p-item">
          <div className="p-text">
            <h3 className="p-name m-text-2">Pulp</h3>
            <p className="m-text-6">Becomes crackers at Dough &amp; Daughter</p>
            <p className="m-text">Carrot and apple pulp goes round the corner to the bakery on Great Junction Street, who bake it into the seeded crackers we sell at the till.</p>
          </div>
          <figure className="p-photo">
            <img src="https://images.unsplash.com/photo-1761486692843-69159f22fd2f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Y3JhY2tlcnMlMjBiYWtlcnl8ZW58MXwwfHx8MTc5MTU2NzgxN3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=530&amp;q=60" width="1600" height="1067" alt="Rows of rectangular baked crackers on a metal tray" loading="lazy" />
          </figure>
        </article>
        <article className="p-item">
          <div className="p-text">
            <h3 className="p-name m-text-2">Peel</h3>
            <p className="m-text-6">Feeds the beds at Pilrig Park</p>
            <p className="m-text">Peel and tops go to the community growing space twice a week. Their rhubarb comes back to us in spring as No. 09.</p>
          </div>
          <figure className="p-photo">
            <img src="https://images.unsplash.com/photo-1715766911071-b1ad5af85da1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Y29tcG9zdCUyMGdhcmRlbnxlbnwxfDB8fHwxNzkxNTY3ODE5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=530&amp;q=60" width="1600" height="1067" alt="Seedlings growing out of dark compost" loading="lazy" />
          </figure>
        </article>
        <article className="p-item">
          <div className="p-text">
            <h3 className="p-name m-text-2">Bottles</h3>
            <p className="m-text-6">Come back for 50p off</p>
            <p className="m-text">Bring a bottle back and we take 50p off your next juice. They are washed and sterilised here and filled again the next morning.</p>
          </div>
          <figure className="p-photo">
            <img src="https://images.unsplash.com/photo-1748204188203-25a68a259041?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8Z2xhc3MlMjBib3R0bGVzJTIwY3JhdGV8ZW58MXwwfHx8MTc5MTU2NzgxNnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=530&amp;q=60" width="1600" height="1067" alt="Old glass bottles standing in a wooden crate" loading="lazy" />
          </figure>
        </article>
      </div>
    </section>
  );
}
