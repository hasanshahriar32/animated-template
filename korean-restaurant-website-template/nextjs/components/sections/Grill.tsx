/** grill: the menu as four fires: a sticky side column with an index, and four rows each with a Hangul label, two photos, a text, a starting price and cut tags (animation: scene:grill) */
export default function Grill() {
  return (
    <section id="grill" data-8b-section="grill" className="l-rules" aria-labelledby="grill-title">
      <div className="l-wrap gr-grid">
        <div className="gr-side">
          <h2 id="grill-title" className="m-text-2">What we fire <span className="m-ko" lang="ko">불판</span></h2>
          <p className="m-text">Four fires on one charcoal. Everything is cut to order at the counter and reaches your table raw, so the first sear is always yours.</p>
          <nav className="gr-nav" aria-label="The four fires">
            <ol className="gr-index m-text-4" data-8b-items=":scope > li">
              <li>
                <a className="m-link" href="#grill-beef">Beef</a>
              </li>
              <li>
                <a className="m-link" href="#grill-pork">Pork</a>
              </li>
              <li>
                <a className="m-link" href="#grill-ssam">Ssam and greens</a>
              </li>
              <li>
                <a className="m-link" href="#grill-stew">Stews and rice</a>
              </li>
            </ol>
            {" "}
            <span className="gr-index__mark" aria-hidden="true" />
          </nav>
          <p className="gr-note m-text-7"><strong>Whole-animal Fridays</strong>Off-menu cuts from the week's carcass, until they run out.</p>
          {" "}
          <a className="m-btn" href="#sets">
            <span className="m-btn__label">See the set menus</span>
            <span className="m-btn__plus" aria-hidden="true" />
            <span className="m-btn__heat" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </a>
        </div>
        <div className="gr-list" data-8b-items=":scope > .gr-row" data-8b-fixed="4">
          <article className="gr-row" id="grill-beef">
            <p className="gr-kind m-text-4">Beef <span className="m-ko" lang="ko">소고기</span></p>
            <h3 className="m-text-3">Aged behind the counter</h3>
            <div className="gr-photos">
              <figure className="gr-ph gr-ph--a">
                <img src="https://images.unsplash.com/photo-1723893905879-0e309c2a8e06?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8bWFyYmxlZCUyMHJhdyUyMGJlZWZ8ZW58MXwwfHx8MTc5MTQ3MTA3MHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=480&amp;q=60" alt="Two thick marbled beef steaks on dark slate" width="1600" height="1067" loading="lazy" />
              </figure>
              <figure className="gr-ph gr-ph--b">
                <img src="https://images.unsplash.com/photo-1708388064672-6536507fdf6e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8a29yZWFuJTIwYmJxJTIwZ3JpbGx8ZW58MXwwfHx8MTc5MTQ3MTAyOHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=400&amp;q=60" alt="Beef searing on a copper table grill among small bowls of side dishes" width="1600" height="1068" loading="lazy" />
              </figure>
            </div>
            <p className="gr-text m-text">Galbi marinated for two days, brisket shaved paper-thin, sirloin dry-aged for 28 days in the glass room behind the bar. Sear it hard, cut it with scissors, eat it hot.</p>
            <p className="gr-price m-text-4">From £19 a plate</p>
            <ul className="gr-cuts" data-8b-items=":scope > li">
              <li className="m-tag">Galbi short rib</li>
              <li className="m-tag">Chadol brisket</li>
              <li className="m-tag">Aged sirloin</li>
              <li className="m-tag">Hanger</li>
              <li className="m-tag">Ox tongue</li>
              <li className="m-tag">Bulgogi</li>
            </ul>
          </article>
          <article className="gr-row" id="grill-pork">
            <p className="gr-kind m-text-4">Pork <span className="m-ko" lang="ko">돼지고기</span></p>
            <h3 className="m-text-3">Cut thick, salted twice</h3>
            <div className="gr-photos">
              <figure className="gr-ph gr-ph--a">
                <img src="https://images.unsplash.com/photo-1678269367584-975ae35c3b16?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8a29yZWFuJTIwYmJxJTIwZ3JpbGx8ZW58MXwwfHx8MTc5MTQ3MTAyOHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=480&amp;q=60" alt="Strips of pork belly and mushrooms on a round charcoal grill" width="1600" height="1067" loading="lazy" />
              </figure>
              <figure className="gr-ph gr-ph--b">
                <img src="https://images.unsplash.com/photo-1708388464743-80126e9cdecf?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8dG9uZ3MlMjBncmlsbGluZyUyMG1lYXQlMjBjbG9zZXVwfGVufDF8MXx8fDE3OTE0NzExMzN8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=400&amp;q=60" alt="Tongs turning chunks of pork over flames on a grill" width="1600" height="2398" loading="lazy" />
              </figure>
            </div>
            <p className="gr-text m-text">Belly in finger-thick slabs, neck with its marbling left on, jowl that crackles at the edge. Salted at the counter, salted again on the coals, dipped in sesame oil.</p>
            <p className="gr-price m-text-4">From £15 a plate</p>
            <ul className="gr-cuts" data-8b-items=":scope > li">
              <li className="m-tag">Samgyeopsal belly</li>
              <li className="m-tag">Moksal neck</li>
              <li className="m-tag">Jowl</li>
              <li className="m-tag">Gochujang pork</li>
              <li className="m-tag">Pork skin</li>
            </ul>
          </article>
          <article className="gr-row" id="grill-ssam">
            <p className="gr-kind m-text-4">Ssam and greens <span className="m-ko" lang="ko">쌈</span></p>
            <h3 className="m-text-3">The leaf is the plate</h3>
            <div className="gr-photos">
              <figure className="gr-ph gr-ph--a">
                <img src="https://images.unsplash.com/photo-1575396459069-9d188287fed2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8bGV0dHVjZSUyMHdyYXAlMjBtZWF0fGVufDF8MHx8fDE3OTE0NzEzNzF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=480&amp;q=60" alt="A hand folding grilled meat into a lettuce leaf beside bowls of dipping sauce" width="1600" height="1067" loading="lazy" />
              </figure>
              <figure className="gr-ph gr-ph--b">
                <img src="https://images.unsplash.com/photo-1695606452994-744d28349d71?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8bGV0dHVjZSUyMHdyYXAlMjBtZWF0fGVufDF8MHx8fDE3OTE0NzEzNzF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=400&amp;q=60" alt="A tray of lettuce, radish and a pot of braised meat on a wooden table" width="1600" height="1067" loading="lazy" />
              </figure>
            </div>
            <p className="gr-text m-text">A basket at every grill: lettuce, perilla, raw garlic, green chilli and our own ssamjang. Wrap, fold, one bite. Refilled until you stop asking.</p>
            <p className="gr-price m-text-4">From £6 a basket</p>
            <ul className="gr-cuts" data-8b-items=":scope > li">
              <li className="m-tag">Perilla leaf</li>
              <li className="m-tag">Ssamjang</li>
              <li className="m-tag">Pickled radish</li>
              <li className="m-tag">Spring onion salad</li>
              <li className="m-tag">Grilled garlic</li>
            </ul>
          </article>
          <article className="gr-row" id="grill-stew">
            <p className="gr-kind m-text-4">Stews and rice <span className="m-ko" lang="ko">찌개와 밥</span></p>
            <h3 className="m-text-3">The last of the fire</h3>
            <div className="gr-photos">
              <figure className="gr-ph gr-ph--a">
                <img src="https://images.unsplash.com/photo-1760228865341-675704c22a5b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8a2ltY2hpJTIwc3Rld3xlbnwxfDB8fHwxNzkxNDcxMzczfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=480&amp;q=60" alt="Bubbling kimchi stew with tofu and spring onion" width="1600" height="1067" loading="lazy" />
              </figure>
              <figure className="gr-ph gr-ph--b">
                <img src="https://images.unsplash.com/photo-1584278858536-52532423b9ea?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8YnVsZ29naXxlbnwxfDB8fHwxNzkxNDcxMzcwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=400&amp;q=60" alt="A stone bowl of rice and vegetables topped with a fried egg" width="1600" height="1067" loading="lazy" />
              </figure>
            </div>
            <p className="gr-text m-text">When the meat is gone, the grill is not. We fry rice in what is left on the plate, or set a stew over the coals: kimchi, soybean, or cold noodles in summer.</p>
            <p className="gr-price m-text-4">From £9 a pot</p>
            <ul className="gr-cuts" data-8b-items=":scope > li">
              <li className="m-tag">Kimchi jjigae</li>
              <li className="m-tag">Doenjang jjigae</li>
              <li className="m-tag">Fried rice</li>
              <li className="m-tag">Naengmyeon</li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
