/** quote: full-screen photo of the founder at his bench with a one-line quote (animation: scene:quote) */
export default function Quote() {
  return (
    <section id="quote" data-8b-section="quote" className="is-dark">
      <div className="qt-frame">
        <img className="qt-photo" src="https://images.unsplash.com/photo-1607969892714-797a3d4c266a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8bG9ja3NtaXRoJTIwd29ya2luZ3xlbnwxfDB8fHwxNzkxNTUyODY1fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="Gino Marchetti at his workbench, fitting a part under a lamp" width="1600" height="1067" loading="lazy" />
      </div>
      <figure className="qt-body">
        <span className="m-badge" data-8b-motion="ellipse">
          <svg className="m-badge__ring" viewBox="0 0 100 50" preserveAspectRatio="none" aria-hidden="true">
            <ellipse cx="50" cy="25" rx="48" ry="22" pathLength="1" />
          </svg>
          <span className="m-badge__label">Dad's rule</span>
        </span>
        {" "}
        <blockquote>
          <p className="m-text-3 qt-text">“We treat your front door like it's ours.”</p>
        </blockquote>
        <figcaption className="m-text-2">Gino Marchetti, founder (and Dad)</figcaption>
      </figure>
    </section>
  );
}
