/** seasons: four seasonal boxes as full-screen panels that slide over each other, each with a name, a photo card, a text, a reserve link and a bonbon count with its months (animation: scene:seasons) */
export default function Seasons() {
  return (
    <section id="seasons" data-8b-section="seasons">
      <div className="se__top">
        <h2 className="m-text-2">Four boxes a year</h2>
        <p className="se__intro m-text-5">A box of bonbons for each season, filled with what is ripe that quarter and gone when it is over.</p>
      </div>
      <div className="se__panels" data-8b-items="" data-8b-fixed="4">
        <article className="se__panel">
          <div className="se__in">
            <div className="se__back">
              <img src="https://images.unsplash.com/photo-1592628496196-fa86695c3454?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8Ymxvb2QlMjBvcmFuZ2UlMjBkYXJrfGVufDF8MHx8fDE3OTE0NjI4MjV8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1200&amp;q=60" width="6000" height="4000" alt="" loading="lazy" />
            </div>
            <h3 className="se__name m-text-3"><span className="se__season m-text-6">Winter</span>Blood orange &amp; clove</h3>
            <div className="se__cardwrap">
              <figure className="se__card">
                <img src="https://images.unsplash.com/photo-1609074458316-3e282975bb1e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8Y2hvY29sYXRlJTIwYm94JTIwZ2lmdHxlbnwxfDF8fHwxNzkxNDYyNzYzfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=350&amp;q=60" width="3105" height="4734" alt="A red box of assorted bonbons and candied peel" loading="lazy" />
              </figure>
            </div>
            <div className="se__copy">
              <p className="m-text-5">Candied peel from Sicilian blood oranges folded into a Sambirano ganache, with a clove you notice only at the end.</p>
              {" "}
              <a className="m-link" href="#visit">Reserve the winter box</a>
            </div>
            <p className="se__meta m-text-6">
              <span>16 bonbons</span>
              <span>December–February</span>
            </p>
          </div>
        </article>
        <article className="se__panel">
          <div className="se__in">
            <div className="se__back">
              <img src="https://images.unsplash.com/photo-1743386762003-439917fa86a4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8cmh1YmFyYnxlbnwxfDB8fHwxNzkxNDYyODMxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1200&amp;q=60" width="6000" height="4000" alt="" loading="lazy" />
            </div>
            <h3 className="se__name m-text-3"><span className="se__season m-text-6">Spring</span>Forced rhubarb &amp; ginger</h3>
            <div className="se__cardwrap">
              <figure className="se__card">
                <img src="https://images.unsplash.com/photo-1769433509476-bd68b1229916?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTZ8fGNob2NvbGF0ZSUyMHRydWZmbGVzfGVufDF8MXx8fDE3OTE0NjI3MzN8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=350&amp;q=60" width="2753" height="3670" alt="Truffles in a green bowl on a rustic table" loading="lazy" />
              </figure>
            </div>
            <div className="se__copy">
              <p className="m-text-5">Yorkshire rhubarb cooked down to a sharp pink jelly and set under a shell of white Piura with fresh ginger.</p>
              {" "}
              <a className="m-link" href="#visit">Reserve the spring box</a>
            </div>
            <p className="se__meta m-text-6">
              <span>12 bonbons</span>
              <span>March–May</span>
            </p>
          </div>
        </article>
        <article className="se__panel">
          <div className="se__in">
            <div className="se__back">
              <img src="https://images.unsplash.com/photo-1720456764345-c0659565fa15?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8cmFzcGJlcnJpZXMlMjBkYXJrfGVufDF8MHx8fDE3OTE0NjI4Mzd8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1200&amp;q=60" width="4430" height="2953" alt="" loading="lazy" />
            </div>
            <h3 className="se__name m-text-3"><span className="se__season m-text-6">Summer</span>Raspberry &amp; elderflower</h3>
            <div className="se__cardwrap">
              <figure className="se__card">
                <img src="https://images.unsplash.com/photo-1639428133941-6fb87334e529?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8Y2hvY29sYXRlJTIwdHJ1ZmZsZXN8ZW58MXwxfHx8MTc5MTQ2MjczM3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=350&amp;q=60" width="2624" height="3936" alt="Truffles finished with raspberry, pistachio and coconut" loading="lazy" />
              </figure>
            </div>
            <div className="se__copy">
              <p className="m-text-5">Angus raspberries, a cordial from the elderflower along the Water of Leith, and Tumaco to hold them together.</p>
              {" "}
              <a className="m-link" href="#visit">Reserve the summer box</a>
            </div>
            <p className="se__meta m-text-6">
              <span>16 bonbons</span>
              <span>June–August</span>
            </p>
          </div>
        </article>
        <article className="se__panel">
          <div className="se__in">
            <div className="se__back">
              <img src="https://images.unsplash.com/photo-1790293840947-e26d5764a7d6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8ZmlncyUyMGRhcmt8ZW58MXwwfHx8MTc5MTQ2Mjg0M3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1200&amp;q=60" width="8192" height="5464" alt="" loading="lazy" />
            </div>
            <h3 className="se__name m-text-3"><span className="se__season m-text-6">Autumn</span>Fig, walnut &amp; rye</h3>
            <div className="se__cardwrap">
              <figure className="se__card">
                <img src="https://images.unsplash.com/photo-1597184694636-2986838febd3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8Y2hvY29sYXRlJTIwdHJ1ZmZsZXN8ZW58MXwxfHx8MTc5MTQ2MjczM3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=350&amp;q=60" width="4000" height="6000" alt="Cocoa-dusted truffles on a black plate" loading="lazy" />
              </figure>
            </div>
            <div className="se__copy">
              <p className="m-text-5">Dried figs soaked in rye whisky, a walnut praline roasted alongside the beans, and a Kilombero shell.</p>
              {" "}
              <a className="m-link" href="#visit">Reserve the autumn box</a>
            </div>
            <p className="se__meta m-text-6">
              <span>16 bonbons</span>
              <span>September–November</span>
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
