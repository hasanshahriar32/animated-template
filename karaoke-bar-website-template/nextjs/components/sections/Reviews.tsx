/** reviews: five large quotes with name and occasion; each comes into focus as it crosses the reading line (animation: scene:reviews) */
export default function Reviews() {
  return (
    <section id="reviews" data-8b-section="reviews">
      <div className="rv-head">
        <h2 className="m-text-3" data-8b-motion="sing" data-8b-split="words" data-sing-from="color-4">Heard through the walls</h2>
      </div>
      <ol className="rv-list" data-8b-items="">
        <li className="rv-item">
          <blockquote>
            <p className="m-text-7">“We booked the Booth for an hour and stayed for four. The key button saved my Whitney.”</p>
          </blockquote>
          <p className="m-text-4 rv-who">Priya, a birthday in the Booth</p>
        </li>
        <li className="rv-item">
          <blockquote>
            <p className="m-text-7">“Thursday with the live band is the best night out in Leeds, and I genuinely cannot sing.”</p>
          </blockquote>
          <p className="m-text-4 rv-who">Dan, a regular on the main stage</p>
        </li>
        <li className="rv-item">
          <blockquote>
            <p className="m-text-7">“They kept the queue fair all night. Even the shy ones from our office got a song, and then another.”</p>
          </blockquote>
          <p className="m-text-4 rv-who">Hollie, an office party in the Ballroom</p>
        </li>
        <li className="rv-item">
          <blockquote>
            <p className="m-text-7">“The cocktails arrive between verses. I don’t know how they time it, but they do, every round.”</p>
          </blockquote>
          <p className="m-text-4 rv-who">Marcus, Friday in The Neon</p>
        </li>
        <li className="rv-item">
          <blockquote>
            <p className="m-text-7">“My nan did Dancing Queen at eighty and the whole room joined in. We’re back for eighty-one.”</p>
          </blockquote>
          <p className="m-text-4 rv-who">Sophie, a family night in The Velvet</p>
        </li>
      </ol>
    </section>
  );
}
