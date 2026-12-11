/** roof: two panels carrying halves of the heading part like a sliding roof to reveal a telescope photo (animation: scene:roof) */
export default function Roof() {
  return (
    <section id="roof" data-8b-section="roof" aria-labelledby="roof-title">
      <div className="rf__frame">
        <h2 className="rf__title" id="roof-title"><span className="rf__half rf__half--l m-text-3">When it’s clear,</span> <span className="rf__half rf__half--r m-text-3">the roof opens</span></h2>
        <div className="rf__panel rf__panel--l">
          <p className="m-text-7">On clear Friday and Saturday nights the roof of the east tower slides back and a 40-centimetre telescope points wherever the astronomer on duty decides.</p>
        </div>
        <figure className="rf__photo">
          <img src="https://images.unsplash.com/photo-1759526316430-589f752a0fe8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8dGVsZXNjb3BlJTIwZG9tZSUyMG9wZW58ZW58MXwwfHx8MTc5MTQ1NDI1MHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=1310&q=60" alt="A telescope under a red-lit observatory dome with its slit open to the night" width="1600" height="1200" loading="lazy" />
        </figure>
        <div className="rf__panel rf__panel--r">
          <ul className="rf__facts" data-8b-items=":scope > li">
            <li className="m-text">Fridays and Saturdays, 21:00 to 23:30</li>
            <li className="m-text">Free with any evening ticket</li>
            <li className="m-text">We decide at 18:00 and post it at the box office</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
