/** drops: four weekly limited drinks on a rail that travels sideways while the background changes colour (animation: scene:drops) */
export default function Drops() {
  return (
    <section id="drops" data-8b-section="drops" aria-labelledby="drops-title">
      <div className="drops__stage">
        <div className="drops__rail">
          <div className="drops__intro">
            <h2 className="m-text-2" id="drops-title">Tuesday drops</h2>
            <p className="drops__lede m-text">Every Tuesday, sorry, Chewsday, a new limited cup lands at 11am and stays until it sells out. Here is what is coming.</p>
            {" "}
            <a className="m-btn" href="#visit">
              <span className="m-btn__label">Reserve a cup</span>
            </a>
          </div>
          <ol className="drops__track" data-8b-items=":scope > li">
            <li className="drop m-surface">
              <figure className="drop__photo">
                <img src="https://images.unsplash.com/photo-1786602181631-a5207b485411?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8aWNlZCUyMHRlYSUyMGNvbG9yZnVsfGVufDF8MXx8fDE3OTE0NzA5Nzd8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=530&q=60" alt="A hand holding a layered iced matcha drink with red berry swirls" width="1200" height="1500" loading="lazy" />
              </figure>
              <h3 className="m-text-4">Berry Matcha</h3>
              <p className="m-text">Matcha over raspberry compote and oat milk.</p>
              <p className="drop__date m-text-5">
                <time dateTime="2026-10-13">Tue 13 Oct</time>
              </p>
            </li>
            <li className="drop m-surface">
              <figure className="drop__photo">
                <img src="https://images.unsplash.com/photo-1648178628415-b410fc1d58bc?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8c3RyYXdiZXJyeSUyMG1pbGslMjBkcmlua3xlbnwxfDF8fHwxNzkxNDcwOTc1fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=530&q=60" alt="A strawberry milkshake over strawberry syrup in a cut-glass tumbler with fresh strawberries" width="1200" height="1500" loading="lazy" />
              </figure>
              <h3 className="m-text-4">Strawberry Shortcake</h3>
              <p className="m-text">Strawberry milk, vanilla cream and biscuit crumb.</p>
              <p className="drop__date m-text-5">
                <time dateTime="2026-10-20">Tue 20 Oct</time>
              </p>
            </li>
            <li className="drop m-surface">
              <figure className="drop__photo">
                <img src="https://images.unsplash.com/photo-1557454789-19d82704675d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTR8fGJ1YmJsZSUyMHRlYXxlbnwxfDF8fHwxNzkxNDcwOTQ0fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=530&q=60" alt="A cup of orange peach oolong with pearls on a sunny table" width="1200" height="1500" loading="lazy" />
              </figure>
              <h3 className="m-text-4">Peach Oolong</h3>
              <p className="m-text">Roasted oolong, white peach and lychee jelly.</p>
              <p className="drop__date m-text-5">
                <time dateTime="2026-10-27">Tue 27 Oct</time>
              </p>
            </li>
            <li className="drop m-surface">
              <figure className="drop__photo">
                <img src="https://images.unsplash.com/photo-1600680731610-0744c3ffa3db?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8ZnJpZW5kcyUyMGRyaW5raW5nJTIwYnViYmxlJTIwdGVhfGVufDF8MHx8fDE3OTE0NzA5NTB8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=530&q=60" alt="Two glasses of honey lemon tea with jelly pearls on a café table" width="1200" height="1500" loading="lazy" />
              </figure>
              <h3 className="m-text-4">Honey Lemon Jelly</h3>
              <p className="m-text">Green tea, Yorkshire honey, lemon and aiyu jelly.</p>
              <p className="drop__date m-text-5">
                <time dateTime="2026-11-03">Tue 3 Nov</time>
              </p>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
