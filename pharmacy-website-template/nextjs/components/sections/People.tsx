/** pharmacists: three portraits as slats that widen in turn beside three name cards (owner, clinic lead, counter) (animation: scene:people) */
export default function People() {
  return (
    <section id="people" className="l-folder" data-8b-section="pharmacists" data-tab="4">
      <span className="l-folder__tab l-tab m-tab" aria-hidden="true">People</span>
      {" "}
      <div className="people__sheet m-surface">
        <h2 className="m-text-3 people__title">The people at the counter</h2>
        <div className="people__frame">
          <div className="people__slat" data-slat="0">
            <img src="https://images.unsplash.com/photo-1783099780182-c758ca9fc563?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8cG9ydHJhaXQlMjB3b21hbiUyMHdoaXRlJTIwc2hpcnQlMjBzbWlsaW5nfGVufDF8MXx8fDE3OTE0MDUxNzF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=450&amp;q=60" alt="Nadia, laughing in a white shirt, balances a storage jar on her head" width="1600" height="2399" loading="lazy" />
          </div>
          <div className="people__slat" data-slat="1">
            <img src="https://images.unsplash.com/photo-1657551856874-d492ef8ecba0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8cGhhcm1hY2lzdCUyMHBvcnRyYWl0JTIwd29tYW58ZW58MXwxfHx8MTc5MTQwNTM5N3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=450&amp;q=60" alt="Sami in a white coat, standing by the dispensary shelves" width="1600" height="2400" loading="lazy" />
          </div>
          <div className="people__slat" data-slat="2">
            <img src="https://images.unsplash.com/photo-1731338493464-db479f155a3a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fHBvcnRyYWl0JTIwb2xkZXIlMjB3b21hbnxlbnwxfDF8fHwxNzkxNDA1MTczfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=450&amp;q=60" alt="June, smiling in a white T-shirt in front of a red wall" width="1600" height="2400" loading="lazy" />
          </div>
        </div>
        <p className="m-text-5">Two pharmacists, one counter assistant and a dog. Nobody here works for a head office.</p>
      </div>
      <ul className="people__list" data-8b-items=":scope > li" data-8b-fixed="3">
        <li className="people__cell m-surface-2">
          <p className="m-text-5">Owner and superintendent pharmacist</p>
          <h3 className="m-text-2 people__name">Nadia</h3>
          <p className="m-text-5 people__about">Twenty-two years at this counter. Ask her about blood pressure, weekly packs and anything you would rather not say out loud.</p>
        </li>
        <li className="people__cell m-surface-2">
          <p className="m-text-5">Pharmacist, clinic lead</p>
          <h3 className="m-text-2 people__name">Sami</h3>
          <p className="m-text-5 people__about">Runs the walk-in room. Ask him about earache, travel jabs and which cough mixture is worth the money.</p>
        </li>
        <li className="people__cell m-surface-2">
          <p className="m-text-5">Counter and dispensary</p>
          <h3 className="m-text-2 people__name">June</h3>
          <p className="m-text-5 people__about">Has known the street since it had a post office. Ask her where your prescription is; she will know.</p>
        </li>
      </ul>
    </section>
  );
}
