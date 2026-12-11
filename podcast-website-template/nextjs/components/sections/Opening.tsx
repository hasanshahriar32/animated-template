/** opening: the first screen: a full orange field with the headline, a paragraph about the paid Plus shelf, a button and three Plus series rows (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening">
      <div className="op-second" id="plus">
        <svg className="op-bigloop" viewBox="0 0 1200 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <path pathLength="1" d="M-40 520C220 540 470 470 600 330c90-98 70-230-40-232-110-2-150 140-50 236 120 116 380 150 730 30" />
        </svg>
        {" "}
        <div className="plus-head">
          <h1 className="m-text-3 plus-title" id="opening-title">Curious how things get made?</h1>
          <p className="m-text-6">Plus is our paid shelf: long, ad-free series by people who make things for a living. A type designer, a chair maker, a night photographer. Four euros a month for all of it.</p>
          {" "}
          <a className="m-btn-3" href="#faq">
            <span className="m-btn__disc" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M5 12h13M13 6l6 6-6 6" />
              </svg>
            </span>
            <span className="m-btn__label">Try Plus free for a month</span>
          </a>
        </div>
        <ol className="plus-list" data-8b-items=":scope > li">
          <li className="plus-row">
            <img fetchPriority="high" src="https://images.unsplash.com/photo-1776320267046-48aad358db5b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8bGV0dGVycHJlc3MlMjB3b29kJTIwdHlwZXxlbnwxfDB8fHwxNzkxMzIxOTMzfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=170&q=60" alt="Rows of wooden letterpress type" width="400" height="400" />
            {" "}
            <div>
              <h3 className="m-text-4">Kerning After Dark</h3>
              <p className="m-text-5">with Lotte Vaal, type designer</p>
            </div>
            {" "}
            <span className="m-badge">18 episodes</span>
          </li>
          <li className="plus-row">
            <img src="https://images.unsplash.com/photo-1758486561455-ebd0d3ba7423?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8ZGVzaWduZXIlMjBjaGFpciUyMG1pbmltYWx8ZW58MXwxfHx8MTc5MTMyMTkzNHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=130&q=60" alt="A wicker chair with thin metal legs in an empty room" width="400" height="400" />
            {" "}
            <div>
              <h3 className="m-text-4">The Chair Problem</h3>
              <p className="m-text-5">with Tomás Reyes, furniture maker</p>
            </div>
            {" "}
            <span className="m-badge">11 episodes</span>
          </li>
          <li className="plus-row">
            <img src="https://images.unsplash.com/photo-1548437764-a9562b779920?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8Ymx1ZSUyMGhvdXIlMjBjaXR5fGVufDF8MXx8fDE3OTEzMjE5MzV8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=130&q=60" alt="Railway tracks lit orange under a deep blue evening sky" width="400" height="400" />
            {" "}
            <div>
              <h3 className="m-text-4">Blue Hour</h3>
              <p className="m-text-5">with Ines Marlowe, night photographer</p>
            </div>
            {" "}
            <span className="m-badge">9 episodes</span>
          </li>
        </ol>
      </div>
    </section>
  );
}
