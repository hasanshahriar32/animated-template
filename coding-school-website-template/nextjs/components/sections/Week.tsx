/** schedule: three fixed weekly sessions with a photo each */
export default function Week() {
  return (
    <section id="week" data-8b-section="schedule" aria-labelledby="week-title">
      <div className="wrap">
        <div className="week__head">
          <h2 id="week-title" className="m-text-3" data-8b-motion="rise" data-8b-enter="90%">Built around the job you still have.</h2>
          <p className="m-text-6" data-8b-motion="rise" data-8b-enter="90%">Three fixed sessions a week, the same for all twenty-four weeks, so the rest of your life can plan around them. Then about six hours on your own, whenever the house is quiet.</p>
        </div>
        <ol className="slots" data-8b-items=":scope > li">
          <li className="slot">
            <h3 className="m-text-7 slot__day">Tuesday</h3>
            <figure className="slot__photo" data-8b-motion="settle" data-8b-enter="90%">
              <img src="https://images.unsplash.com/photo-1758270704080-e3556e6794a7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8ZXZlbmluZyUyMGNsYXNzJTIwYWR1bHRzJTIwY2xhc3Nyb29tfGVufDF8MHx8fDE3OTE1NzEwMzR8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=290&q=60" width="3800" height="2138" alt="A mentor talks a class of adults through an idea at long desks" loading="lazy" />
            </figure>
            <div className="slot__what">
              <p className="m-text-4">18:30–21:00 · Live class</p>
              <p className="m-text-5">A mentor teaches the week's idea to twelve of you, in the room or on a call. Recorded, in case the bus is late.</p>
            </div>
          </li>
          <li className="slot">
            <h3 className="m-text-7 slot__day">Thursday</h3>
            <figure className="slot__photo" data-8b-motion="settle" data-8b-enter="90%">
              <img src="https://images.unsplash.com/photo-1702301302366-cd708a6716f6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fHBhaXIlMjBwcm9ncmFtbWluZyUyMHR3byUyMHBlb3BsZSUyMGxhcHRvcHxlbnwxfDB8fHwxNzkxNTcxMDM1fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=240&q=60" width="6000" height="4002" alt="Two classmates share one laptop at a table" loading="lazy" />
            </figure>
            <div className="slot__what">
              <p className="m-text-4">18:30–21:00 · Pairing night</p>
              <p className="m-text-5">You and one classmate, one problem, one keyboard, swapping every twenty minutes. The quickest way we know to stop being stuck.</p>
            </div>
          </li>
          <li className="slot">
            <h3 className="m-text-7 slot__day">Saturday</h3>
            <figure className="slot__photo" data-8b-motion="settle" data-8b-enter="90%">
              <img src="https://images.unsplash.com/photo-1752170080635-db168448f85d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTR8fHdvcmtzaG9wJTIwZ3JvdXAlMjBsYXB0b3BzJTIwdGFibGV8ZW58MXwwfHx8MTc5MTU3MTAzN3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=240&q=60" width="3940" height="3045" alt="Three learners laugh over their laptops around a round table" loading="lazy" />
            </figure>
            <div className="slot__what">
              <p className="m-text-4">10:00–15:00 · Studio day</p>
              <p className="m-text-5">Build the week's project with mentors walking the room. Lunch is on us, and children are welcome in the quiet room.</p>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
