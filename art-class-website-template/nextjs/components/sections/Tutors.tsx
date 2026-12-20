/** tutors: three tutors in a staggered grid: portrait, name, specialty note and a short bio */
export default function Tutors() {
  return (
    <section id="tutors" data-8b-section="tutors" aria-labelledby="tutors-title">
      <div className="tu-head">
        <h2 className="m-text-2" id="tutors-title">Tutors at your <span className="m-mark" data-8b-motion="mark" data-8b-enter="84%">elbow</span></h2>
        <p className="tu-intro m-text">Three working artists who teach two evenings a week each, so they still remember what it is like to make the thing they teach.</p>
      </div>
      <div className="tu-grid" data-8b-items="">
        <article className="tu-card">
          <figure className="tu-photo m-surface" data-8b-motion="mount">
            <div className="m-surface__photo">
              <img src="https://images.unsplash.com/photo-1729774091862-8e4119c22ebc?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8Y3JhZnRzbWFuJTIwcG9ydHJhaXQlMjBhcHJvbnxlbnwxfDF8fHwxNzkxNDcxMTIyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=520&amp;q=60" alt="Portrait of Isla Brennan in an orange work apron" width="1600" height="2400" loading="lazy" decoding="async" />
            </div>
          </figure>
          <h3 className="tu-name m-text-6">Isla Brennan</h3>
          {" "}
          <span className="tu-hand m-text-3">broad &amp; pointed pen</span>
          {" "}
          <p className="tu-bio m-text">Trained as a heraldic scribe and has lettered the city's certificates for fifteen years. Teaches Italic and Copperplate.</p>
        </article>
        <article className="tu-card">
          <figure className="tu-photo m-surface" data-8b-motion="mount">
            <div className="m-surface__photo">
              <img src="https://images.unsplash.com/photo-1776728017050-69b5de52c100?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8Y3JhZnRzbWFuJTIwcG9ydHJhaXQlMjBhcHJvbnxlbnwxfDF8fHwxNzkxNDcxMTIyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=520&amp;q=60" alt="Portrait of Hamish Ure, white-bearded, in a red hat and apron" width="1600" height="2400" loading="lazy" decoding="async" />
            </div>
          </figure>
          <h3 className="tu-name m-text-6">Hamish Ure</h3>
          {" "}
          <span className="tu-hand m-text-3">drawing from life</span>
          {" "}
          <p className="tu-bio m-text">A painter and former architecture lecturer. Runs the observation course and the Saturday morning life room.</p>
        </article>
        <article className="tu-card">
          <figure className="tu-photo m-surface" data-8b-motion="mount">
            <div className="m-surface__photo">
              <img src="https://images.unsplash.com/photo-1619107187499-adbfd254e9ee?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8YXJ0aXN0JTIwcG9ydHJhaXQlMjB3b21hbiUyMHN0dWRpb3xlbnwxfDF8fHwxNzkxNDcxMjMyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=520&amp;q=60" alt="Black-and-white portrait of Lena Vogt smiling, looking down" width="1600" height="2400" loading="lazy" decoding="async" />
            </div>
          </figure>
          <h3 className="tu-name m-text-6">Lena Vogt</h3>
          {" "}
          <span className="tu-hand m-text-3">brush, ink &amp; wash</span>
          {" "}
          <p className="tu-bio m-text">Illustrator and twenty-year student of ink painting. Makes everyone use the biggest brush on the table first.</p>
        </article>
      </div>
    </section>
  );
}
