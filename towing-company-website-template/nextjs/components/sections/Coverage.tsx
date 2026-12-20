/** coverage: twelve towns in two columns with postcode areas and average arrival times in minutes (animation: scene:coverage) */
export default function Coverage() {
  return (
    <section id="coverage" className="cv" data-8b-section="coverage">
      <div className="cv__head">
        <h2 className="m-text-3" data-8b-motion="rise">
          <span className="cv__tl">Twelve towns,</span>
          <span className="cv__tl">one yard</span>
        </h2>
        <p className="m-text-2">Average time from your call to a truck at your car over the last twelve months, by the first half of the postcode.</p>
      </div>
      <div className="cv__cols">
        <ul className="cv__col" data-8b-items="">
          <li className="cv__row" data-area-row="">
            <span className="cv__town m-text-4">Leeds</span>
            <span className="cv__areas m-text-5">LS</span>
            <data className="cv__min m-text-6" value="28">28 min</data>
          </li>
          <li className="cv__row" data-area-row="">
            <span className="cv__town m-text-4">Bradford</span>
            <span className="cv__areas m-text-5">BD</span>
            <data className="cv__min m-text-6" value="31">31 min</data>
          </li>
          <li className="cv__row" data-area-row="">
            <span className="cv__town m-text-4">Wakefield</span>
            <span className="cv__areas m-text-5">WF</span>
            <data className="cv__min m-text-6" value="34">34 min</data>
          </li>
          <li className="cv__row" data-area-row="">
            <span className="cv__town m-text-4">Dewsbury</span>
            <span className="cv__areas m-text-5">WF12 WF13 WF17</span>
            <data className="cv__min m-text-6" value="33">33 min</data>
          </li>
          <li className="cv__row" data-area-row="">
            <span className="cv__town m-text-4">Pontefract</span>
            <span className="cv__areas m-text-5">WF8 WF10</span>
            <data className="cv__min m-text-6" value="36">36 min</data>
          </li>
          <li className="cv__row" data-area-row="">
            <span className="cv__town m-text-4">Wetherby</span>
            <span className="cv__areas m-text-5">LS22 LS23</span>
            <data className="cv__min m-text-6" value="37">37 min</data>
          </li>
        </ul>
        <ul className="cv__col" data-8b-items="">
          <li className="cv__row" data-area-row="">
            <span className="cv__town m-text-4">Huddersfield</span>
            <span className="cv__areas m-text-5">HD</span>
            <data className="cv__min m-text-6" value="39">39 min</data>
          </li>
          <li className="cv__row" data-area-row="">
            <span className="cv__town m-text-4">Halifax</span>
            <span className="cv__areas m-text-5">HX</span>
            <data className="cv__min m-text-6" value="41">41 min</data>
          </li>
          <li className="cv__row" data-area-row="">
            <span className="cv__town m-text-4">Ilkley</span>
            <span className="cv__areas m-text-5">LS21 LS29</span>
            <data className="cv__min m-text-6" value="42">42 min</data>
          </li>
          <li className="cv__row" data-area-row="">
            <span className="cv__town m-text-4">Keighley</span>
            <span className="cv__areas m-text-5">BD20 BD21 BD22</span>
            <data className="cv__min m-text-6" value="44">44 min</data>
          </li>
          <li className="cv__row" data-area-row="">
            <span className="cv__town m-text-4">Harrogate</span>
            <span className="cv__areas m-text-5">HG</span>
            <data className="cv__min m-text-6" value="46">46 min</data>
          </li>
          <li className="cv__row" data-area-row="">
            <span className="cv__town m-text-4">Holmfirth</span>
            <span className="cv__areas m-text-5">HD9</span>
            <data className="cv__min m-text-6" value="52">52 min</data>
          </li>
        </ul>
      </div>
    </section>
  );
}
