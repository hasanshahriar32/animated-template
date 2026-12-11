/** opening: one screen: a large two-tone statement with two picture pills, an orange starburst, a note and a Start a project button (animation: scene:opening-arrival) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening" aria-labelledby="opening-title">
      <div className="op-about">
        <div className="op-about__inner">
          <div className="op-star-cell">
            <svg className="op-star" viewBox="0 0 40 40" aria-hidden="true">
              <path fill="currentColor" d="M20.00 0.00L22.94 10.96L31.76 3.82L27.69 14.42L39.02 13.82L29.50 20.00L39.02 26.18L27.69 25.58L31.76 36.18L22.94 29.04L20.00 40.00L17.06 29.04L8.24 36.18L12.31 25.58L0.98 26.18L10.50 20.00L0.98 13.82L12.31 14.42L8.24 3.82L17.06 10.96Z" />
            </svg>
          </div>
          <h1 className="m-text-4 op-statement" id="opening-title">Inertia is a motion studio of restless <span className="m-pill"><img fetchPriority="high" src="https://images.unsplash.com/photo-1774317255269-3abe620eb50c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8YWJzdHJhY3QlMjBvcmFuZ2UlMjBsaWdodCUyMHN0cmVhayUyMGJsdXJ8ZW58MXwwfHx8MTc5MTIzMjEwOXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=140&amp;q=60" alt="" width="5184" height="3456" /></span> makers <span className="op-quiet">that gives every brand a pace of its own, from the <span className="m-pill"><img src="https://images.unsplash.com/photo-1502214380024-fec72aa40e76?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8YWJzdHJhY3QlMjBvcmFuZ2UlMjBsaWdodCUyMHN0cmVhayUyMGJsdXJ8ZW58MXwwfHx8MTc5MTIzMjEwOXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=600&amp;q=60" alt="" width="3072" height="2304" /></span> first frame to the hundredth post.</span></h1>
          <p className="m-text-2 op-note">Fourteen designers, animators and editors in one Rotterdam room. We write how a brand moves, then make the films and the feed that prove it.</p>
          <div className="op-actions">
            <a className="m-btn" href="#contact">
              <span className="m-btn__streak">
                <img src="https://images.unsplash.com/photo-1774317255269-3abe620eb50c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8YWJzdHJhY3QlMjBvcmFuZ2UlMjBsaWdodCUyMHN0cmVhayUyMGJsdXJ8ZW58MXwwfHx8MTc5MTIzMjEwOXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=140&amp;q=60" alt="" width="5184" height="3456" />
              </span>
              <span className="m-btn__label">Start a project</span>
            </a>
            {" "}
            <a className="m-link" href="#work">See the work</a>
          </div>
        </div>
      </div>
    </section>
  );
}
