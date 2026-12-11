/** banchan: the eight side dishes of the week with Hangul names, a statement and two photos */
export default function Banchan() {
  return (
    <section id="banchan" data-8b-section="banchan" className="l-rules" aria-labelledby="banchan-title">
      <div className="l-wrap bc-head">
        <h2 id="banchan-title" className="bc-title m-text-2" data-8b-motion="drift">Eight small plates <span className="m-ko" lang="ko">반찬</span></h2>
        <p className="bc-statement m-text-5" data-8b-motion="ember" data-8b-split="words">Made here every morning, changed with the season and refilled as often as you empty them.</p>
      </div>
      <div className="l-wrap bc-body">
        <figure className="bc-ph bc-ph--a" data-8b-motion="rise">
          <img src="https://images.unsplash.com/photo-1783254995749-e00bc71b5d21?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8a2ltY2hpJTIwYmFuY2hhbnxlbnwxfDB8fHwxNzkxNDcxMDc1fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=890&amp;q=60" alt="Steel trays of kimchi, pickled vegetables and side dishes at a market stall" width="1600" height="1067" loading="lazy" />
        </figure>
        <ul className="bc-list" data-8b-items=":scope > li">
          <li>
            <p className="bc-name m-text-3">Baechu kimchi <span className="m-ko" lang="ko">배추김치</span></p>
            <p className="m-text-7">Napa cabbage, three weeks in the crock.</p>
          </li>
          <li>
            <p className="bc-name m-text-3">Kkakdugi <span className="m-ko" lang="ko">깍두기</span></p>
            <p className="m-text-7">Radish cubes, sharp and crunchy.</p>
          </li>
          <li>
            <p className="bc-name m-text-3">Kongnamul <span className="m-ko" lang="ko">콩나물</span></p>
            <p className="m-text-7">Soybean sprouts with sesame and spring onion.</p>
          </li>
          <li>
            <p className="bc-name m-text-3">Sigeumchi <span className="m-ko" lang="ko">시금치나물</span></p>
            <p className="m-text-7">Blanched spinach, garlic, toasted seeds.</p>
          </li>
          <li>
            <p className="bc-name m-text-3">Gamja jorim <span className="m-ko" lang="ko">감자조림</span></p>
            <p className="m-text-7">Baby potatoes glazed in soy and rice syrup.</p>
          </li>
          <li>
            <p className="bc-name m-text-3">Oi muchim <span className="m-ko" lang="ko">오이무침</span></p>
            <p className="m-text-7">Cucumber with chilli flakes and vinegar.</p>
          </li>
          <li>
            <p className="bc-name m-text-3">Eomuk bokkeum <span className="m-ko" lang="ko">어묵볶음</span></p>
            <p className="m-text-7">Fish cake stir-fried with onion.</p>
          </li>
          <li>
            <p className="bc-name m-text-3">Gyeran jjim <span className="m-ko" lang="ko">계란찜</span></p>
            <p className="m-text-7">Steamed egg, served in its own clay pot.</p>
          </li>
        </ul>
        <figure className="bc-ph bc-ph--b" data-8b-motion="rise">
          <img src="https://images.unsplash.com/photo-1761303506087-9788d0a98e87?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8a2ltY2hpJTIwYmFuY2hhbnxlbnwxfDB8fHwxNzkxNDcxMDc1fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=960&amp;q=60" alt="A wooden table covered with small brass bowls of side dishes around a grill" width="1600" height="1068" loading="lazy" />
        </figure>
      </div>
    </section>
  );
}
