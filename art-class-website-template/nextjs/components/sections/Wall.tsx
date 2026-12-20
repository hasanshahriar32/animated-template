/** wall: three students, each with a week-one and a week-ten sheet side by side, a name, course and quote (animation: scene:wall-tracing) */
export default function Wall() {
  return (
    <section id="wall" data-8b-section="wall" aria-labelledby="wall-title">
      <div className="wl-head">
        <h2 className="m-text-2" id="wall-title">Week one, <span className="m-mark" data-8b-motion="mark" data-8b-enter="84%">week ten</span></h2>
        <p className="wl-intro m-text">Three students from last spring agreed to show the first sheet they finished here and the one they finished ten weeks later.</p>
      </div>
      <div className="wl-rows" data-8b-items="" data-8b-fixed="3">
        <article className="wl-row">
          <div className="wl-pair">
            <figure className="wl-sheet wl-sheet--one m-surface">
              <div className="m-surface__photo">
                <img src="https://images.unsplash.com/photo-1786477949845-09fe832640c4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fHNrZXRjaGJvb2slMjBwZW5jaWwlMjBkcmF3aW5nfGVufDF8MHx8fDE3OTE0NzExNDh8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=510&amp;q=60" alt="A first-week pencil sketch of boxes and simple shapes, with a ruler on the page" width="1600" height="1067" loading="lazy" decoding="async" />
              </div>
              <figcaption className="wl-when m-text-3">week one</figcaption>
            </figure>
            <figure className="wl-sheet wl-sheet--ten m-surface">
              <div className="m-surface__photo">
                <img src="https://images.unsplash.com/photo-1593472807861-5bb884af28f6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8c2tldGNoYm9vayUyMHBlbmNpbCUyMGRyYXdpbmd8ZW58MXwwfHx8MTc5MTQ3MTE0OHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=420&amp;q=60" alt="A tenth-week pencil portrait of a woman with long hair in a sketchbook" width="1600" height="1306" loading="lazy" decoding="async" />
              </div>
              <figcaption className="wl-when m-text-3">week ten</figcaption>
            </figure>
          </div>
          <div className="wl-info">
            <h3 className="m-text-6">Morag Lindsay</h3>
            <p className="wl-course m-text-5">Drawing from Observation · retired nurse</p>
            <blockquote className="wl-quote m-text-4">I hadn't drawn since school. Week one was boxes; by week ten I was drawing my granddaughter.</blockquote>
          </div>
        </article>
        <article className="wl-row">
          <div className="wl-pair">
            <figure className="wl-sheet wl-sheet--one m-surface">
              <div className="m-surface__photo">
                <img src="https://images.unsplash.com/photo-1630032866155-f87ec4d047bd?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8aGFuZHdyaXRpbmclMjBwcmFjdGljZXxlbnwxfDB8fHwxNzkxNDcxMjMwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=440&amp;q=60" alt="Crowded first-week pages of uneven handwriting with a pen lying across them" width="1600" height="1067" loading="lazy" decoding="async" />
              </div>
              <figcaption className="wl-when m-text-3">week one</figcaption>
            </figure>
            <figure className="wl-sheet wl-sheet--ten m-surface">
              <div className="m-surface__photo">
                <img src="https://images.unsplash.com/photo-1769522993580-3b797e0d8f8b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fGRpcCUyMHBlbiUyMGhvbGRlcnxlbnwxfDJ8fHwxNzkxNDcxMTU2fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=290&amp;q=60" alt="A tenth-week letter written in even calligraphy beside an inkwell" width="1600" height="1600" loading="lazy" decoding="async" />
              </div>
              <figcaption className="wl-when m-text-3">week ten</figcaption>
            </figure>
          </div>
          <div className="wl-info">
            <h3 className="m-text-6">Euan Kerr</h3>
            <p className="wl-course m-text-5">Broad-Nib Italic · joiner</p>
            <blockquote className="wl-quote m-text-4">My handwriting was a mess. Now I letter the drawings I give clients, and some of them frame them.</blockquote>
          </div>
        </article>
        <article className="wl-row">
          <div className="wl-pair">
            <figure className="wl-sheet wl-sheet--one m-surface">
              <div className="m-surface__photo">
                <img src="https://images.unsplash.com/photo-1589779255521-541c8cc2b0e7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGhhbmR3cml0aW5nJTIwcHJhY3RpY2V8ZW58MXwwfHx8MTc5MTQ3MTIzMHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=610&amp;q=60" alt="A first attempt at pointed-pen script in a notebook under a desk lamp" width="1600" height="900" loading="lazy" decoding="async" />
              </div>
              <figcaption className="wl-when m-text-3">week one</figcaption>
            </figure>
            <figure className="wl-sheet wl-sheet--ten m-surface">
              <div className="m-surface__photo">
                <img src="https://images.unsplash.com/photo-1589651754397-78bf1da3a7b9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8aXRhbGljJTIwY2FsbGlncmFwaHl8ZW58MXwwfHx8MTc5MTQ3MTIyNnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=510&amp;q=60" alt="A tenth-week copperplate quotation in red ink with flourished capitals" width="1600" height="1064" loading="lazy" decoding="async" />
              </div>
              <figcaption className="wl-when m-text-3">week ten</figcaption>
            </figure>
          </div>
          <div className="wl-info">
            <h3 className="m-text-6">Priya Nair</h3>
            <p className="wl-course m-text-5">Pointed-Pen Copperplate · GP</p>
            <blockquote className="wl-quote m-text-4">Two hours with no phone and one nib. It's the calmest part of my week, and it shows on the page.</blockquote>
          </div>
        </article>
      </div>
    </section>
  );
}
