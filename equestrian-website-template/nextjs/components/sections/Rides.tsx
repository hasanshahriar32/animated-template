/** rides: three rides as cards with a title link, a line, a photo plate and a meta line with duration, stage and price */
export default function Rides() {
  return (
    <section id="rides" data-8b-section="rides" aria-labelledby="rides-title">
      <div className="rd__head">
        <h2 className="m-text-3" id="rides-title" data-8b-motion="rise">Rides from the Yard</h2>
        <p className="m-text-4 rd__lead" data-8b-motion="rise">Three routes leave from our gate. Each is led by two instructors and matched to the stage a rider has reached.</p>
      </div>
      <ul className="rd__list" data-8b-items="">
        <li className="rd__card">
          <h3 className="rd__title">
            <a className="rd__link" href="#contact">The Pine Ride <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" /></svg></a>
          </h3>
          <p className="m-text-7 rd__text">Under the Corsican pines and back along the foot of the dunes.</p>
          <div className="rd__plate" data-8b-motion="plate">
            <img src="https://images.unsplash.com/photo-1788021217618-d52223df7353?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8aG9yc2ViYWNrJTIwY291bnRyeXNpZGV8ZW58MXwwfHx8MTc5MTU1MjgxMHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=670&amp;q=60" alt="A rider walks a horse down a long track between dense trees" width="1600" height="1143" loading="lazy" />
          </div>
          <p className="m-text-5 rd__meta">1 hour · from stage 2 · £55</p>
        </li>
        <li className="rd__card">
          <h3 className="rd__title">
            <a className="rd__link" href="#contact">The Marsh Wall <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" /></svg></a>
          </h3>
          <p className="m-text-7 rd__text">Along the sea wall above the saltmarsh, with redshank for company.</p>
          <div className="rd__plate" data-8b-motion="plate">
            <img src="https://images.unsplash.com/photo-1756083645232-b05c303cf391?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Y29hc3RhbCUyMG1hcnNofGVufDF8MHx8fDE3OTE1NTI4MTN8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=720&amp;q=60" alt="Saltmarsh plants and still water under a wide sky" width="1600" height="1064" loading="lazy" />
          </div>
          <p className="m-text-5 rd__meta">1½ hours · from stage 4 · £70</p>
        </li>
        <li className="rd__card">
          <h3 className="rd__title">
            <a className="rd__link" href="#contact">The Strand <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" /></svg></a>
          </h3>
          <p className="m-text-7 rd__text">Low tide only. Canter and gallop on four miles of firm sand.</p>
          <div className="rd__plate" data-8b-motion="plate">
            <img src="https://images.unsplash.com/photo-1642800341351-b20652f55739?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8aG9yc2UlMjByaWRpbmclMjBiZWFjaHxlbnwxfDB8fHwxNzkxNTUyNzIwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=720&amp;q=60" alt="A horse and rider gallop along the shoreline against a low sun" width="1600" height="1066" loading="lazy" />
          </div>
          <p className="m-text-5 rd__meta">2 hours · stage 5 riders · £95</p>
        </li>
      </ul>
    </section>
  );
}
