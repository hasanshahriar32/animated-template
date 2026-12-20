/** recovery: a photo of a recovery truck beside a white panel: heading, intro and three places a car can be towed to */
export default function Recovery() {
  return (
    <section id="recovery" className="rc" data-8b-section="recovery">
      <figure className="rc__frame" data-8b-motion="reel">
        <img src="https://images.unsplash.com/photo-1738101996177-13110d20a973?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8dG93JTIwdHJ1Y2t8ZW58MXwwfHx8MTc5MTU3MDg2OHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=990&amp;q=60" width="1600" height="1200" alt="A yellow recovery truck tilting its flatbed in a lit workshop while a crew member in hi-vis guides it" loading="lazy" />
      </figure>
      <div className="rc__panel">
        <h2 className="rc__title m-text-3" data-8b-motion="rise">
          <span className="rc__tl">Can't be fixed?</span>
          <span className="rc__tl">We tow it.</span>
        </h2>
        <p className="m-text-2">Flatbeds for cars and vans up to 3.5 tonnes, a cradle for motorbikes, and room in the cab for three passengers and a dog.</p>
        <ul className="rc__facts" data-8b-items="" data-8b-motion="step">
          <li className="rc__fact">
            <h3 className="m-text-6">Home</h3>
            <p className="m-text">Anywhere in West Yorkshire, with the keys through your letterbox if you would rather sleep.</p>
          </li>
          <li className="rc__fact">
            <h3 className="m-text-6">Your garage</h3>
            <p className="m-text">Or one of thirty independent garages we trust, booked from the cab on the way.</p>
          </li>
          <li className="rc__fact">
            <h3 className="m-text-6">Our yard</h3>
            <p className="m-text">Locked and lit in Armley overnight, and free for the first three days.</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
