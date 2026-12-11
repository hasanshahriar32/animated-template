/** regulars: four regulars' messages as chat bubbles with the bar's replies (animation: scene:regulars) */
export default function Regulars() {
  return (
    <section id="regulars" data-8b-section="regulars" aria-labelledby="regulars-title">
      <div className="regulars__head">
        <h2 className="m-text-2" id="regulars-title">Overheard at the counter</h2>
        <p className="m-text-6">Messages from regulars, and what the crew wrote back.</p>
      </div>
      <ol className="chat" data-8b-items=":scope > li">
        <li className="chat__row">
          <figure className="chat__msg">
            <blockquote className="chat__bubble m-text-4">Brown Sugar Tiger at four o’clock is the only reason I finished my dissertation.</blockquote>
            <figcaption className="chat__who m-text-5">
              <span className="chat__avatar" aria-hidden="true">PR</span>
              <span>Priya R. · regular since opening week</span>
            </figcaption>
          </figure>
          <p className="chat__reply m-text">
            <span className="m-text-5">Chewsday replied</span>
            <span>Congratulations, Dr Priya. The next one is on us.</span>
          </p>
        </li>
        <li className="chat__row">
          <figure className="chat__msg">
            <blockquote className="chat__bubble m-text-4">Asked for zero sugar and it still tasted like a treat. How?</blockquote>
            <figcaption className="chat__who m-text-5">
              <span className="chat__avatar" aria-hidden="true">TO</span>
              <span>Tom O. · Assam, no sugar, light ice</span>
            </figcaption>
          </figure>
          <p className="chat__reply m-text">
            <span className="m-text-5">Chewsday replied</span>
            <span>Good tea does the heavy lifting. Try the roasted oolong next.</span>
          </p>
        </li>
        <li className="chat__row">
          <figure className="chat__msg">
            <blockquote className="chat__bubble m-text-4">The pearls are actually soft in the middle. Every other shop has been lying to me.</blockquote>
            <figcaption className="chat__who m-text-5">
              <span className="chat__avatar" aria-hidden="true">AA</span>
              <span>Ama A. · three times a week</span>
            </figcaption>
          </figure>
          <p className="chat__reply m-text">
            <span className="m-text-5">Chewsday replied</span>
            <span>That is the two-hour rule. We bin the rest, promise.</span>
          </p>
        </li>
        <li className="chat__row">
          <figure className="chat__msg">
            <div className="chat__photo">
              <img src="https://images.unsplash.com/photo-1774103418678-a67823128849?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fGJvYmElMjB0ZWElMjBjdXB8ZW58MXwxfHx8MTc5MTQ3MDk0NXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60" alt="A young woman in a white cap and sports jacket sipping an iced drink outside" width="1200" height="1500" loading="lazy" />
            </div>
            <blockquote className="chat__bubble m-text-4">Peach oolong on the bench outside, sun out. Ten out of ten.</blockquote>
            <figcaption className="chat__who m-text-5">
              <span className="chat__avatar" aria-hidden="true">JL</span>
              <span>Jess L. · sent a photo</span>
            </figcaption>
          </figure>
          <p className="chat__reply m-text">
            <span className="m-text-5">Chewsday replied</span>
            <span>Saving this one for the wall by the till.</span>
          </p>
        </li>
      </ol>
    </section>
  );
}
