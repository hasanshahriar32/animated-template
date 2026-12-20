/** letters: five customer letters on cards that pan sideways while the section holds (animation: scene:letters) */
export default function Letters() {
  return (
    <section id="letters" data-8b-section="letters">
      <div className="le__pin">
        <h2 className="le__title m-text-2" data-8b-motion="light" data-8b-split="words">Letters to the loft</h2>
        <div className="le__stage" data-8b-items="" data-8b-box="letters-stage@section">
          <article className="le__letter m-surface">
            <figure className="le__photo">
              <img src="https://images.unsplash.com/photo-1575632324512-d05db8f9a988?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8b2xkZXIlMjB3b21hbiUyMHBvcnRyYWl0JTIwZGFya3xlbnwxfDF8fHwxNzkxNDYyODk5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=510&amp;q=60" width="3456" height="5184" alt="Portrait of Morag Kerr" loading="lazy" />
            </figure>
            <blockquote className="le__quote m-text-5">
              <p>I came in for one cup and left with a Kilombero bar I have bought every week for two years. They remember how I take it.</p>
            </blockquote>
            <p className="le__who m-text-5">
              <span className="le__name">Morag Kerr, Portobello</span>
              <span className="le__bought m-text-6">Kilombero 74%</span>
            </p>
          </article>
          <article className="le__letter m-surface">
            <figure className="le__photo">
              <img src="https://images.unsplash.com/photo-1653914900849-beb53df7f5ea?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8cG9ydHJhaXQlMjBsb3clMjBrZXklMjBtYW58ZW58MXwxfHx8MTc5MTQ2Mjg5M3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=510&amp;q=60" width="3410" height="5115" alt="Portrait of Daniel Okafor" loading="lazy" />
            </figure>
            <blockquote className="le__quote m-text-5">
              <p>The winter box went to my mother in Lagos, and she sent a photo of the empty tray within the hour. The blood orange one is dangerous.</p>
            </blockquote>
            <p className="le__who m-text-5">
              <span className="le__name">Daniel Okafor, Glasgow</span>
              <span className="le__bought m-text-6">Winter box</span>
            </p>
          </article>
          <article className="le__letter m-surface">
            <figure className="le__photo">
              <img src="https://images.unsplash.com/photo-1573534409844-324de41d7393?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fHBvcnRyYWl0JTIwbG93JTIwa2V5JTIwd29tYW58ZW58MXwxfHx8MTc5MTQ2Mjg4OHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=510&amp;q=60" width="2611" height="3916" alt="Portrait of Inês Duarte" loading="lazy" />
            </figure>
            <blockquote className="le__quote m-text-5">
              <p>Three hours at the bench felt like forty minutes. My bonbons were ugly and tasted wonderful; Tomas said that is the right order.</p>
            </blockquote>
            <p className="le__who m-text-5">
              <span className="le__name">Inês Duarte, Leith</span>
              <span className="le__bought m-text-6">Bonbon workshop</span>
            </p>
          </article>
          <article className="le__letter m-surface">
            <figure className="le__photo">
              <img src="https://images.unsplash.com/photo-1622930324190-64ed6525af13?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8b2xkZXIlMjB3b21hbiUyMHBvcnRyYWl0JTIwZGFya3xlbnwxfDF8fHwxNzkxNDYyODk5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=510&amp;q=60" width="4000" height="5000" alt="Portrait of Helen Achterberg" loading="lazy" />
            </figure>
            <blockquote className="le__quote m-text-5">
              <p>We found the loft by smell, walking back along the Shore. I did not know white cacao existed until that Piura cup.</p>
            </blockquote>
            <p className="le__who m-text-5">
              <span className="le__name">Helen Achterberg, Amsterdam</span>
              <span className="le__bought m-text-6">Piura white cup</span>
            </p>
          </article>
          <article className="le__letter m-surface">
            <figure className="le__photo">
              <img src="https://images.unsplash.com/photo-1605076776194-9b98ba75eb36?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTl8fHBvcnRyYWl0JTIwbG93JTIwa2V5JTIwbWFufGVufDF8MXx8fDE3OTE0NjI4OTN8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=510&amp;q=60" width="5304" height="7952" alt="Portrait of Callum Fraser" loading="lazy" />
            </figure>
            <blockquote className="le__quote m-text-5">
              <p>Forty boxes for our staff at Christmas, every one on the day promised and wrapped by someone who clearly cared.</p>
            </blockquote>
            <p className="le__who m-text-5">
              <span className="le__name">Callum Fraser, Edinburgh</span>
              <span className="le__bought m-text-6">Company gifts</span>
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
