/** stories: three columns of parent quotes and photos moving at different speeds (animation: scene:stories) */
export default function Stories() {
  return (
    <section id="stories" className="stories" data-8b-section="stories">
      <div className="l-wrap">
        <div className="stories__head l-head">
          <h2 className="m-text-2" data-8b-motion="rise" data-8b-enter="92%">Families, in their own words</h2>
          <p className="m-text-5" data-8b-motion="rise" data-8b-enter="92%">From parents who started exactly where you are now.</p>
        </div>
        <div className="stories__cols">
          <ul className="stories__col" data-8b-items=":scope > li" data-8b-fixed="3">
            <li className="stories__note m-surface-3">
              <blockquote>
                <p className="m-text">"We'd waited eleven months for an appointment. Ruth saw Noah within a fortnight and gave us things to try that same evening."</p>
              </blockquote>
              <p className="stories__who m-text-4"><b>Laura Pike</b>Noah's mum · first words, age 2</p>
            </li>
            <li className="stories__pic">
              <img src="https://images.unsplash.com/photo-1604241023927-f1449cb8a7e8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8bW90aGVyJTIwY2hpbGQlMjB0YWxraW5nJTIwZmFjZSUyMHRvJTIwZmFjZXxlbnwxfDB8fHwxNzkxNTY3NjcyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=750&amp;q=60" width="5184" height="3456" alt="A toddler with a hair clip gazing at her mother, cheek to cheek" loading="lazy" style={{ objectPosition: "35% 50%" }} />
            </li>
            <li className="stories__note m-surface-2">
              <blockquote>
                <p className="m-text">"The nursery visits made all the difference. Priya and Mia's keyworker used the same picture cards every single day."</p>
              </blockquote>
              <p className="stories__who m-text-4"><b>Hannah Cole</b>Mia's mum · sharing and chatting, age 3</p>
            </li>
          </ul>
          <ul className="stories__col" data-8b-items=":scope > li" data-8b-fixed="3">
            <li className="stories__note m-surface-2">
              <blockquote>
                <p className="m-text">"Theo used to say 'tat' and 'dot' for cat and dog. Now he corrects his grandad."</p>
              </blockquote>
              <p className="stories__who m-text-4"><b>Marcus Bell</b>Theo's dad · speech sounds, age 4</p>
            </li>
            <li className="stories__note m-surface-3">
              <blockquote>
                <p className="m-text">"Ellis never once told Jamie to slow down. He gave him room, and showed us how to give him room too."</p>
              </blockquote>
              <p className="stories__who m-text-4"><b>Fran O'Neill</b>Jamie's mum · stammering, age 6</p>
            </li>
            <li className="stories__pic">
              <img src="https://images.unsplash.com/photo-1648171124585-fc179fe7f108?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fHRvZGRsZXIlMjBwb2ludGluZyUyMHBpY3R1cmUlMjBib29rfGVufDF8MHx8fDE3OTE1Njc5MjF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=750&amp;q=60" width="5472" height="3648" alt="A little boy kneeling on a sofa, pointing at a picture book" loading="lazy" style={{ objectPosition: "45% 50%" }} />
            </li>
          </ul>
          <ul className="stories__col" data-8b-items=":scope > li" data-8b-fixed="3">
            <li className="stories__note m-surface-3">
              <blockquote>
                <p className="m-text">"Online sounded odd for a five-year-old. It wasn't — Cerys had Arlo hunting for 's' words under the sofa."</p>
              </blockquote>
              <p className="stories__who m-text-4"><b>Owen Price</b>Arlo's dad · speech sounds, age 5</p>
            </li>
            <li className="stories__pic">
              <img src="https://images.unsplash.com/photo-1758598738053-38fe05aa2f34?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8bW90aGVyJTIwY2hpbGQlMjB0YWxraW5nJTIwZmFjZSUyMHRvJTIwZmFjZXxlbnwxfDB8fHwxNzkxNTY3NjcyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=890&amp;q=60" width="3840" height="2160" alt="A mother and daughter pulling round-mouthed faces at the camera on their sofa" loading="lazy" style={{ objectPosition: "62% 50%" }} />
            </li>
            <li className="stories__note m-surface-2">
              <blockquote>
                <p className="m-text">"Clear, kind and honest. She even told us when it was time to stop, which we didn't expect."</p>
              </blockquote>
              <p className="stories__who m-text-4"><b>Grace Tanaka</b>Hugo's mum · understanding, age 7</p>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
