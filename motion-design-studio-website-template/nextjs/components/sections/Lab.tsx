/** lab: dark band with six experiments as staggered tiles of long-exposure photos */
export default function Lab() {
  return (
    <section id="lab" data-8b-section="lab" aria-labelledby="lab-title">
      <div className="wrap">
        <div className="lb-head">
          <h2 id="lab-title" className="m-text-3" data-8b-motion="brake">The lab, after hours</h2>
          <p className="m-text-7">What we shoot when nobody has asked for anything. Half of our best client ideas started here as a test on a Friday night.</p>
        </div>
        <ul className="lb-grid" data-8b-items=":scope > .lb-tile">
          <li className="lb-tile">
            <figure className="lb-shot">
              <img src="https://images.unsplash.com/photo-1517796931930-443b6f13cf65?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8bGlnaHQlMjBwYWludGluZyUyMGxvbmclMjBleHBvc3VyZSUyMHBlcnNvbnxlbnwxfDF8fHwxNzkxMjMyMTY3fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=450&amp;q=60" alt="A figure standing in a tunnel of orange light rings" width="2728" height="4084" loading="lazy" data-8b-motion="drift" />
            </figure>
            <h3 className="m-text-5">Afterimage</h3>
            <p className="m-text-7">A tunnel drawn with one torch and forty seconds of shutter.</p>
          </li>
          <li className="lb-tile">
            <figure className="lb-shot">
              <img src="https://images.unsplash.com/photo-1569853268884-3189854cfe3c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8bG9uZyUyMGV4cG9zdXJlJTIwb3JhbmdlJTIwbGlnaHQlMjB0cmFpbHN8ZW58MXwwfHx8MTc5MTIzMjA5MXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=860&amp;q=60" alt="A thin yellow streak of light across black" width="3249" height="1846" loading="lazy" data-8b-motion="drift" />
            </figure>
            <h3 className="m-text-5">One line</h3>
            <p className="m-text-7">How little can move and still read as speed.</p>
          </li>
          <li className="lb-tile">
            <figure className="lb-shot">
              <img src="https://images.unsplash.com/photo-1657459216202-a0772459cd93?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fHJpbmclMjBvZiUyMHNwYXJrcyUyMGxvbmclMjBleHBvc3VyZXxlbnwxfDB8fHwxNzkxMjcyMzYzfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=870&amp;q=60" alt="A ring of orange sparks spun over a dark field at night" width="6000" height="3376" loading="lazy" data-8b-motion="drift" />
            </figure>
            <h3 className="m-text-5">Ring study</h3>
            <p className="m-text-7">A loop with no start, shot in one take.</p>
          </li>
          <li className="lb-tile">
            <figure className="lb-shot">
              <img src="https://images.unsplash.com/photo-1629443799766-059b1adbd6fa?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8bGlnaHQlMjBwYWludGluZyUyMGxvbmclMjBleHBvc3VyZSUyMHBlcnNvbnxlbnwxfDF8fHwxNzkxMjMyMTY3fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=450&amp;q=60" alt="A glowing figure drawn in light against a dusk sky" width="4000" height="6000" loading="lazy" data-8b-motion="drift" />
            </figure>
            <h3 className="m-text-5">Lightwalker</h3>
            <p className="m-text-7">A person sketched in the air, then erased by the next frame.</p>
          </li>
          <li className="lb-tile">
            <figure className="lb-shot">
              <img src="https://images.unsplash.com/photo-1700938551374-7ec1983ef60d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8YWJzdHJhY3QlMjBvcmFuZ2UlMjBsaWdodCUyMHN0cmVhayUyMGJsdXJ8ZW58MXwwfHx8MTc5MTIzMjEwOXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=730&amp;q=60" alt="Blurred bands of orange and black" width="6000" height="4000" loading="lazy" data-8b-motion="drift" />
            </figure>
            <h3 className="m-text-5">Heat</h3>
            <p className="m-text-7">A camera swung past a lamp until only the colour stayed.</p>
          </li>
          <li className="lb-tile">
            <figure className="lb-shot">
              <img src="https://images.unsplash.com/photo-1782998726252-037fa6fffdfc?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8YWJzdHJhY3QlMjBvcmFuZ2UlMjBsaWdodCUyMHN0cmVhayUyMGJsdXJ8ZW58MXwwfHx8MTc5MTIzMjEwOXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=690&amp;q=60" alt="Red and orange light streaks on a dark background" width="4061" height="2867" loading="lazy" data-8b-motion="drift" />
            </figure>
            <h3 className="m-text-5">Red shift</h3>
            <p className="m-text-7">Tail lights at a hundred and twenty, slowed to a crawl.</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
