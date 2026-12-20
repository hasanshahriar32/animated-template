/** rooms: five numbered rows for the production rooms, each with a name, a text and a photo; an orange field fills the row at the reading line (animation: scene:rooms) */
export default function Rooms() {
  return (
    <section id="rooms" data-8b-section="rooms">
      <div className="ro__top">
        <h2 className="m-text-2" data-8b-motion="light" data-8b-split="words">Five rooms, one bar</h2>
        <p className="ro__intro m-text-5">Bean to bar under one roof. From the counter you can watch every room through the long window.</p>
      </div>
      <ol className="ro__rows" data-8b-items="">
        <li className="ro__row">
          <span className="ro__num m-text-3">1</span>
          {" "}
          <h3 className="ro__name m-text-3">The sorting table</h3>
          <p className="ro__text m-text-5">Each sack is tipped out and picked through by hand. Flat, broken or mouldy beans go back to the farm as compost.</p>
          <figure className="ro__photo">
            <img src="https://images.unsplash.com/photo-1634303316622-33b4d64f1f65?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8Y29jb2ElMjBiZWFuJTIwcm9hc3Rpbmd8ZW58MXwwfHx8MTc5MTQ2Mjc3Mnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=430&amp;q=60" width="5000" height="3327" alt="Raw cocoa beans spread on the sorting table" loading="lazy" />
          </figure>
          {" "}
          <span className="mark rooms-mark-1" data-8b-motion="mark" data-8b-enter="58% toggle" style={{ top: "0%" }} aria-hidden="true" hidden />
          <span className="mark rooms-mark-2" data-8b-motion="mark" data-8b-enter="58% toggle" style={{ top: "100%" }} aria-hidden="true" hidden />
        </li>
        <li className="ro__row">
          <span className="ro__num m-text-3">2</span>
          {" "}
          <h3 className="ro__name m-text-3">The roaster</h3>
          <p className="ro__text m-text-5">Eleven kilos at a time in a drum older than the shop, roasted low and slow until the beans smell of brownies, not smoke.</p>
          <figure className="ro__photo">
            <img src="https://images.unsplash.com/photo-1582082568487-628de573f601?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fGNvY29hJTIwYmVhbiUyMHJvYXN0aW5nfGVufDF8MHx8fDE3OTE0NjI3NzJ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=430&amp;q=60" width="5230" height="3487" alt="Roasted cocoa beans cooling after the drum" loading="lazy" />
          </figure>
          {" "}
          <span className="mark rooms-mark-1" data-8b-motion="mark" data-8b-enter="58% toggle" style={{ top: "0%" }} aria-hidden="true" hidden />
          <span className="mark rooms-mark-2" data-8b-motion="mark" data-8b-enter="58% toggle" style={{ top: "100%" }} aria-hidden="true" hidden />
        </li>
        <li className="ro__row">
          <span className="ro__num m-text-3">3</span>
          {" "}
          <h3 className="ro__name m-text-3">The winnower</h3>
          <p className="ro__text m-text-5">Shells are cracked off and blown away. The nibs that remain are the whole of the chocolate.</p>
          <figure className="ro__photo">
            <img src="https://images.unsplash.com/photo-1740159992014-dd2762ffa9c0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fGNvY29hJTIwYmVhbnN8ZW58MXwxfHx8MTc5MTQ2MjYyOHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=430&amp;q=60" width="3534" height="5302" alt="Hands cracking roasted cacao on a stone" loading="lazy" />
          </figure>
          {" "}
          <span className="mark rooms-mark-1" data-8b-motion="mark" data-8b-enter="58% toggle" style={{ top: "0%" }} aria-hidden="true" hidden />
          <span className="mark rooms-mark-2" data-8b-motion="mark" data-8b-enter="58% toggle" style={{ top: "100%" }} aria-hidden="true" hidden />
        </li>
        <li className="ro__row">
          <span className="ro__num m-text-3">4</span>
          {" "}
          <h3 className="ro__name m-text-3">The stone grinders</h3>
          <p className="ro__text m-text-5">Nibs and cane sugar turn under granite wheels for seventy-two hours, until the paste is finer than a tongue can feel.</p>
          <figure className="ro__photo">
            <img src="https://images.unsplash.com/photo-1760445528687-3528e6e5ea73?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8bWVsdGVkJTIwY2hvY29sYXRlfGVufDF8MXx8fDE3OTE0NjI2MzV8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=430&amp;q=60" width="5152" height="7728" alt="Melted chocolate running off a spatula" loading="lazy" />
          </figure>
          {" "}
          <span className="mark rooms-mark-1" data-8b-motion="mark" data-8b-enter="58% toggle" style={{ top: "0%" }} aria-hidden="true" hidden />
          <span className="mark rooms-mark-2" data-8b-motion="mark" data-8b-enter="58% toggle" style={{ top: "100%" }} aria-hidden="true" hidden />
        </li>
        <li className="ro__row">
          <span className="ro__num m-text-3">5</span>
          {" "}
          <h3 className="ro__name m-text-3">The tempering bench</h3>
          <p className="ro__text m-text-5">Melted, cooled on marble and warmed again by a few degrees, so every bar snaps clean and shines.</p>
          <figure className="ro__photo">
            <img src="https://images.unsplash.com/photo-1760445528671-5f923d72b82d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8bWVsdGVkJTIwY2hvY29sYXRlfGVufDF8MXx8fDE3OTE0NjI2MzV8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=430&amp;q=60" width="4795" height="7193" alt="Tempering chocolate by hand in a glass bowl" loading="lazy" />
          </figure>
          {" "}
          <span className="mark rooms-mark-1" data-8b-motion="mark" data-8b-enter="58% toggle" style={{ top: "0%" }} aria-hidden="true" hidden />
          <span className="mark rooms-mark-2" data-8b-motion="mark" data-8b-enter="58% toggle" style={{ top: "100%" }} aria-hidden="true" hidden />
        </li>
      </ol>
    </section>
  );
}
