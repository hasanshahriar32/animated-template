/** crew: four team portraits with names, roles and one line each */
export default function Crew() {
  return (
    <section id="crew" className="l-foam" data-8b-section="crew" aria-labelledby="crew-title">
      <div className="l-wrap">
        <div className="crew__head" data-8b-motion="lather" data-8b-enter="90%">
          <h2 className="m-text-3" id="crew-title">The people with the mitts</h2>
          <p className="m-text-6">Four of us, two bays and one rule about buckets.</p>
        </div>
        <ul className="crew__line" data-8b-items=":scope > li">
          <li className="crew__person" data-8b-motion="lather sheen" data-8b-enter="90%">
            <figure className="m-frame">
              <img src="https://images.unsplash.com/photo-1694552410572-c059b6be7daa?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Y2FyJTIwZGV0YWlsZXIlMjBwb3J0cmFpdHxlbnwxfDF8fHwxNzkxNTcwNDAyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=290&amp;q=60" alt="Kemi, sitting in front of a freshly washed black car" width="1067" height="1600" loading="lazy" />
              <span className="sheen" aria-hidden="true" />
            </figure>
            <h3 className="m-text-5">Kemi Adeyemi</h3>
            <p className="crew__role m-text-4">Runs the bay</p>
            <p className="m-text">Checks every car before it leaves and has never once let a brush near one.</p>
          </li>
          <li className="crew__person" data-8b-motion="lather sheen" data-8b-enter="90%">
            <figure className="m-frame">
              <img src="https://images.unsplash.com/photo-1717229773894-8e7c04aac950?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8bWVjaGFuaWMlMjBwb3J0cmFpdCUyMHNtaWxpbmd8ZW58MXwxfHx8MTc5MTU3MDQwM3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=290&amp;q=60" alt="Joel, smiling in the workshop in a green T-shirt" width="1067" height="1600" loading="lazy" />
              <span className="sheen" aria-hidden="true" />
            </figure>
            <h3 className="m-text-5">Joel Hart</h3>
            <p className="crew__role m-text-4">Wheels and arches</p>
            <p className="m-text">Eleven years of brake dust. Owns more wheel brushes than shoes.</p>
          </li>
          <li className="crew__person" data-8b-motion="lather sheen" data-8b-enter="90%">
            <figure className="m-frame">
              <img src="https://images.unsplash.com/photo-1731960745314-e12045ee74a5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8bWVjaGFuaWMlMjBwb3J0cmFpdCUyMHNtaWxpbmd8ZW58MXwxfHx8MTc5MTU3MDQwM3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=290&amp;q=60" alt="Ray, smiling in a green shirt and a cap" width="1129" height="1600" loading="lazy" />
              <span className="sheen" aria-hidden="true" />
            </figure>
            <h3 className="m-text-5">Ray Tran</h3>
            <p className="crew__role m-text-4">Interiors</p>
            <p className="m-text">Shampoos seats, steams vents and finds the earring you lost in 2019.</p>
          </li>
          <li className="crew__person" data-8b-motion="lather sheen" data-8b-enter="90%">
            <figure className="m-frame">
              <img src="https://images.unsplash.com/photo-1632823639409-ce060d5a54cc?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8Y2FyJTIwZGV0YWlsZXIlMjBwb3J0cmFpdHxlbnwxfDF8fHwxNzkxNTcwNDAyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=290&amp;q=60" alt="Sami working on a car's headlight with a polishing pad" width="1067" height="1600" loading="lazy" />
              <span className="sheen" aria-hidden="true" />
            </figure>
            <h3 className="m-text-5">Sami Kaya</h3>
            <p className="crew__role m-text-4">Polish and ceramic</p>
            <p className="m-text">The quiet one with the machine polisher and the inspection lamp.</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
