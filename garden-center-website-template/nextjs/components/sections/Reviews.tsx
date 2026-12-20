/** reviews: sticky heading with three large customer quotes that ink in word by word (animation: scene:reviews) */
export default function Reviews() {
  return (
    <section id="reviews" className="rv" data-8b-section="reviews">
      <div className="rv__side">
        <h2 className="m-text-3">Regulars Say It Best.</h2>
        <p className="m-text-6">Rated 4.9 out of 5 from 1,180 reviews, most of them left after a Saturday morning.</p>
      </div>
      <ul className="rv__quotes" data-8b-items="">
        <li className="rv__quote">
          <blockquote>
            <p className="m-text-8" data-8b-split="words">“I came in for compost and left with a fig tree, a lesson in pruning and <span className="m-mark">a slice of cake</span>. Every visit goes like that.”</p>
          </blockquote>
          <p className="rv__who">
            <span className="m-text-7">Hannah Okafor</span>
            <span className="m-text-5">Regular since 2014</span>
          </p>
        </li>
        <li className="rv__quote">
          <blockquote>
            <p className="m-text-8" data-8b-split="words">“The clinic saved my grandmother's peace lily. Twenty minutes, one repot and <span className="m-mark">no hard sell</span>.”</p>
          </blockquote>
          <p className="rv__who">
            <span className="m-text-7">Marcus Bell</span>
            <span className="m-text-5">First visit in 2023</span>
          </p>
        </li>
        <li className="rv__quote">
          <blockquote>
            <p className="m-text-8" data-8b-split="words">“Their plants are tougher than the supermarket's because they <span className="m-mark">grew up down the road</span>. Our beech hedge proves it.”</p>
          </blockquote>
          <p className="rv__who">
            <span className="m-text-7">Priya and Tom Ashworth</span>
            <span className="m-text-5">Hedge planted in 2021</span>
          </p>
        </li>
      </ul>
    </section>
  );
}
