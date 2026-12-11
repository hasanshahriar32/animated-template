/** morning-shift: section whose ground goes from night to sunflower yellow as you scroll, with a rising sun and four timed entries from 4:00 am to 7:00 am (animation: scene:sunrise) */
export default function Shift() {
  return (
    <section id="shift" data-8b-section="morning-shift">
      <div className="m-surface sh">
        <div className="sh__aside">
          <div className="sh__sticky">
            <div className="sh__sun" aria-hidden="true" />
            <h2 className="m-text-2 sh__title">
              <span className="sh__chip">Who’s up at 4&nbsp;am?</span>
            </h2>
            <p className="m-text sh__card">Four bakers, one oven the size of a small car and a radio nobody is allowed to touch. This is how every morning goes before you get here.</p>
          </div>
        </div>
        <ol className="sh__times" data-8b-items=":scope > li">
          <li className="sh__entry">
            <img src="https://images.unsplash.com/photo-1616898650098-0c9f737f8c04?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8YmFrZXIlMjBzaGFwaW5nJTIwZG91Z2h8ZW58MXwxfHx8MTc5MTM2NTY2Mnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=520&amp;q=60" alt="Hands working a piece of dough on a floured bench" width="600" height="600" loading="lazy" />
            {" "}
            <div className="sh__text">
              <time className="m-text-5" dateTime="04:00">4:00 am</time>
              <h3 className="m-text-3">Ovens on, starter fed</h3>
              <p className="m-text">The first person in lights the deck oven and feeds Gerald, our twelve-year-old sourdough starter.</p>
            </div>
          </li>
          <li className="sh__entry">
            <img src="https://images.unsplash.com/photo-1732565649629-eb4932a1ec09?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8YmFrZXIlMjBzaGFwaW5nJTIwZG91Z2h8ZW58MXwxfHx8MTc5MTM2NTY2Mnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=520&amp;q=60" alt="A baker dusting flour over shaped loaves" width="600" height="600" loading="lazy" />
            {" "}
            <div className="sh__text">
              <time className="m-text-5" dateTime="05:15">5:15 am</time>
              <h3 className="m-text-3">Loaves shaped, buns rolled</h3>
              <p className="m-text">Overnight dough is divided, shaped and scored. Every pre-ordered box gets its six set aside first.</p>
            </div>
          </li>
          <li className="sh__entry">
            <img src="https://images.unsplash.com/photo-1730626649586-cd12ba5f6c02?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTV8fGJha2VyeSUyMG92ZW4lMjBicmVhZHxlbnwxfDB8fHwxNzkxMzY1NjYzfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=520&amp;q=60" alt="Racks full of golden croissants" width="600" height="600" loading="lazy" />
            {" "}
            <div className="sh__text">
              <time className="m-text-5" dateTime="06:20">6:20 am</time>
              <h3 className="m-text-3">Croissants out</h3>
              <p className="m-text">Racks roll out of the oven, the glaze goes on, and the boxes get their names on the lid.</p>
            </div>
          </li>
          <li className="sh__entry">
            <img src="https://images.unsplash.com/photo-1707528904105-4a97ac86feb5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8YmFrZXJ5JTIwY291bnRlcnxlbnwxfDF8fHwxNzkxMzY1NjY2fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=520&amp;q=60" alt="A counter covered in cinnamon rolls and pastries" width="600" height="600" loading="lazy" />
            {" "}
            <div className="sh__text">
              <time className="m-text-5" dateTime="07:00">7:00 am</time>
              <h3 className="m-text-3">Doors open</h3>
              <p className="m-text">The counter is full, the coffee is on and the first regular is already waiting outside.</p>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
