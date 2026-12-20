/** voices: six driver quotes on a continuous sliding row on a yellow ground */
export default function Voices() {
  return (
    <section id="voices" className="vo" data-8b-section="voices">
      <div className="vo__head">
        <h2 className="m-text-3" data-8b-motion="rise">Heard on the hard shoulder</h2>
        <p className="m-text-2">What drivers told us afterwards, in their own words.</p>
      </div>
      <div className="vo__track" data-8b-motion="roll">
        <ul className="vo__list" data-8b-items="" data-8b-copies="1">
          <li className="vo__card">
            <p className="vo__quote m-text-4">Battery died at the services at two in the morning. The truck was there in 31 minutes and we were gone by three.</p>
            <p className="vo__who m-text-5">Priya, Halifax</p>
          </li>
          <li className="vo__card">
            <p className="vo__quote m-text-4">They moved a whole day of deliveries into a hire van on the verge. My customers never knew.</p>
            <p className="vo__who m-text-5">Liam, florist, Bradford</p>
          </li>
          <li className="vo__card">
            <p className="vo__quote m-text-4">Diesel in a petrol car. No lecture, just a drained tank and a joke about it.</p>
            <p className="vo__who m-text-5">Hannah, Wakefield</p>
          </li>
          <li className="vo__card">
            <p className="vo__quote m-text-4">Keys locked in with the engine running outside school. Twenty minutes, door open, not a mark on it.</p>
            <p className="vo__who m-text-5">Femi, Leeds</p>
          </li>
          <li className="vo__card">
            <p className="vo__quote m-text-4">A flat in the rain on the moor road. He changed it, checked the other three and wouldn't take a cup of tea.</p>
            <p className="vo__who m-text-5">Joan, Holmfirth</p>
          </li>
          <li className="vo__card">
            <p className="vo__quote m-text-4">My kids in the back, a dark lay-by. They stayed on the phone with me until the truck came round the bend.</p>
            <p className="vo__who m-text-5">Sam, Ilkley</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
