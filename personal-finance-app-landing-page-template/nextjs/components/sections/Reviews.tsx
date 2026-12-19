import type { CSSProperties } from 'react';

/** reviews: one large quote with a portrait and two smaller quotes */
export default function Reviews() {
  return (
    <section id="reviews" data-8b-section="reviews">
      <div className="reviews__grid">
        <figure className="reviews__photo" data-8b-motion="laneIn">
          <img src="https://images.unsplash.com/photo-1791327035308-a83e00c9e76b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fHBvcnRyYWl0JTIwbWFuJTIwY2FzdWFsJTIwb3V0ZG9vcnN8ZW58MXwxfHx8MTc5MTQ2MjY3NHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=570&amp;q=60" alt="Theo Marsh in a checked shirt, sitting on a park bench" width="1200" height="1500" loading="lazy" />
        </figure>
        <figure className="reviews__lead">
          <h2 className="m-text-4">People who stopped guessing</h2>
          <blockquote className="m-text-7" data-8b-motion="fillWords" data-8b-split="words">
            <p>“I stopped checking my balance before every coffee. The number on my home screen is the number I can actually spend.”</p>
          </blockquote>
          <figcaption>
            <span className="m-text-4">Theo Marsh</span>
            <span className="m-text">Sound engineer, Chicago · on Allot since 2024</span>
          </figcaption>
        </figure>
        <div className="reviews__more" data-8b-items="" style={{ '--lane-shift': "1" } as CSSProperties}>
          <figure className="review" data-8b-motion="laneIn">
            <img src="https://images.unsplash.com/photo-1765560215876-dd90faa73c64?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTh8fHBvcnRyYWl0JTIwc21pbGluZyUyMG5hdHVyYWwlMjBsaWdodHxlbnwxfDF8fHwxNzkxNDYyNjcyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=110&amp;q=60" alt="Amara Jones smiling, hands at her face" width="64" height="64" loading="lazy" />
            {" "}
            <blockquote className="m-text-6">
              <p>“We split rent and groceries in Allot and keep our own Free lanes. We haven’t argued about money since March.”</p>
            </blockquote>
            <figcaption className="m-text"><b>Amara Jones</b>, teacher, Atlanta</figcaption>
          </figure>
          <figure className="review" data-8b-motion="laneIn">
            <img src="https://images.unsplash.com/photo-1723189038268-3ef8fd518ad9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fHBvcnRyYWl0JTIwc21pbGluZyUyMG5hdHVyYWwlMjBsaWdodHxlbnwxfDF8fHwxNzkxNDYyNjcyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=110&amp;q=60" alt="Lena Kowalski smiling outdoors in soft light" width="64" height="64" loading="lazy" />
            {" "}
            <blockquote className="m-text-6">
              <p>“Freelancing used to mean feast or panic. Now I get paid the same on the first of the month, even in slow ones.”</p>
            </blockquote>
            <figcaption className="m-text"><b>Lena Kowalski</b>, illustrator, Portland</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
