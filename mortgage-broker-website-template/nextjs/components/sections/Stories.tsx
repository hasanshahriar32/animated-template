/** stories: three client stories with a photo, a quote, names and a result */
export default function Stories() {
  return (
    <section id="stories" className="stories" data-8b-section="stories" aria-labelledby="stories-title">
      <div className="container">
        <div className="stories__head">
          <h2 id="stories-title" className="m-text-3" data-8b-motion="rise" data-8b-enter="87.8%" data-8b-split="lines">Bought, moved, switched.</h2>
          <p className="m-text-6">Three clients from this year, in their own words. Rated 4.9 out of 5 across 1,240 reviews.</p>
        </div>
        <ol className="stories__list" role="list" data-8b-items=":scope > li">
          <li className="story">
            <figure className="story__photo">
              <img src="https://images.unsplash.com/photo-1655759738611-6bf3df26a7e7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8bW92aW5nJTIwYm94ZXMlMjBlbXB0eSUyMHJvb20lMjBjb3VwbGV8ZW58MXwxfHx8MTc5MTQ0MzU2MXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=650&amp;q=60" alt="A couple dancing in the living room of their first home" width="1600" height="2474" loading="lazy" data-8b-motion="brighten" />
            </figure>
            <div className="story__text">
              <blockquote className="story__quote">
                <p className="m-text-8">“Our bank said £240,000. Hannah found a lender who would count Tom's overtime, and we offered on the house we actually wanted.”</p>
              </blockquote>
              <p className="m-text-5">Amira and Tom, Chapel Allerton</p>
              <p className="m-text-6 story__result">First home: £38,000 more than their bank's figure</p>
            </div>
          </li>
          <li className="story">
            <figure className="story__photo">
              <img src="https://images.unsplash.com/photo-1768471125958-78556538fadc?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8d29tYW4lMjBzZWxmJTIwZW1wbG95ZWQlMjBzdHVkaW8lMjB3b3Jrc3BhY2V8ZW58MXwwfHx8MTc5MTQ0MzU5Nnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=720&amp;q=60" alt="An illustrator working at her desk in a studio full of plants" width="1600" height="1067" loading="lazy" data-8b-motion="brighten" />
            </figure>
            <div className="story__text">
              <blockquote className="story__quote">
                <p className="m-text-8">“Two years of accounts and a letter from my accountant. Daniel knew which lender would read them properly the first time.”</p>
              </blockquote>
              <p className="m-text-5">Jess, Kirkstall</p>
              <p className="m-text-6 story__result">Self-employed: approved on her first application</p>
            </div>
          </li>
          <li className="story">
            <figure className="story__photo">
              <img src="https://images.unsplash.com/photo-1676269632049-87faf23b8ed3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8d29tYW4lMjB3aW5kb3clMjB3YXJtJTIwbGlnaHQlMjBob21lJTIwY29mZmVlfGVufDF8MXx8fDE3OTE0NDM2NDJ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=650&amp;q=60" alt="A woman with a cup of coffee by an open window at home" width="1600" height="2400" loading="lazy" data-8b-motion="brighten" />
            </figure>
            <div className="story__text">
              <blockquote className="story__quote">
                <p className="m-text-8">“I'd have forgotten my fix ended in March. Raj rang in September with a new rate already held for me.”</p>
              </blockquote>
              <p className="m-text-5">Mei, Roundhay</p>
              <p className="m-text-6 story__result">Remortgage: £212 a month less than rolling onto the standard rate</p>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
