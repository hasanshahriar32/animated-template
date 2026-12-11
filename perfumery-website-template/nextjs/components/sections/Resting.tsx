/** resting: three batches aging in the dark with their status and a thread line */
export default function Resting() {
  return (
    <section id="resting" data-8b-section="resting" aria-labelledby="resting-title">
      <svg className="rs-thread" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" data-8b-motion="thread">
        <path pathLength="1" d="M1460 60 C 1200 140, 1040 40, 860 120 S 640 300, 820 380 S 1100 460, 760 560 S 160 620, -20 820" />
      </svg>
      {" "}
      <div className="rs-head">
        <h2 className="rs-title m-text-2" id="resting-title" data-8b-motion="rise" data-8b-split="lines">Now Resting</h2>
        <p className="rs-intro m-text">Small batches age in the dark before they are bottled. This is what sits on the back shelf this month, and when it may reach the strips.</p>
      </div>
      <ol className="rs-list" data-8b-items=":scope > li">
        <li className="rs-row">
          <p className="rs-batch m-text-4">Batch 23</p>
          <h3 className="m-text-6">Low Smoke</h3>
          <p className="rs-badge m-badge">Resting · week 5 of 8</p>
          <p className="rs-note m-text">Birch tar is settling into the labdanum. Bottling planned for late November.</p>
          <figure className="rs-photo">
            <img src="https://images.unsplash.com/photo-1672062519525-5c04bfaefea3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fGFtYmVyJTIwamFycyUyMGFwb3RoZWNhcnl8ZW58MXwwfHx8MTc5MTQ0MDM5MXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=180&q=60" width="1600" height="1066" alt="Brown dropper bottles and a jar on a wooden shelf" loading="lazy" />
          </figure>
        </li>
        <li className="rs-row">
          <p className="rs-batch m-text-4">Batch 37</p>
          <h3 className="m-text-6">Salt Iris</h3>
          <p className="rs-badge m-badge">Filtering</p>
          <p className="rs-note m-text">Chilled and filtered twice; the orris has turned soft and powdery, as it should.</p>
          <figure className="rs-photo">
            <img src="https://images.unsplash.com/photo-1778950874196-7b9ff5e68ed5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8YW1iZXIlMjBqYXJzJTIwYXBvdGhlY2FyeXxlbnwxfDB8fHwxNzkxNDQwMzkxfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=220&q=60" width="1600" height="900" alt="Old labelled glass jars on a wooden counter" loading="lazy" />
          </figure>
        </li>
        <li className="rs-row">
          <p className="rs-batch m-text-4">Batch 41</p>
          <h3 className="m-text-6">Not yet named</h3>
          <p className="rs-badge m-badge">Forming</p>
          <p className="rs-note m-text">A green fig trial. Three drafts on the bench; one of them may survive the winter.</p>
          <figure className="rs-photo">
            <img src="https://images.unsplash.com/photo-1543846230-40657a4f50ed?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGFtYmVyJTIwamFycyUyMGFwb3RoZWNhcnl8ZW58MXwwfHx8MTc5MTQ0MDM5MXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=180&q=60" width="1600" height="1067" alt="A row of brown glass bottles on a lit shelf in the dark" loading="lazy" />
          </figure>
        </li>
      </ol>
    </section>
  );
}
