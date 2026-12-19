/** press: how a bottle is made: three steps in three staggered columns with photos */
export default function Press() {
  return (
    <section id="press" className="x-wrap" data-8b-section="press">
      <div className="r-head">
        <h2 className="m-text-2" data-8b-motion="ink">How a bottle is made</h2>
        <p className="m-text">No concentrate, no heat, no water added. Four people, one hydraulic press and the three hours between the market and the first customer.</p>
      </div>
      <ol className="r-steps" data-8b-items="" data-8b-fixed="3">
        <li className="r-step">
          <span className="x-rule" data-8b-motion="rule" aria-hidden="true" data-8b-enter="92%" />
          {" "}
          <span className="m-text-5">01</span>
          {" "}
          <h3 className="m-text-6">Cut by hand from six</h3>
          <p className="m-text">The fruit arrives at half past five. Everything is washed, peeled where the skin is bitter and cut by hand on the counter you order from.</p>
          {" "}
          <img src="https://images.unsplash.com/photo-1760445529102-fd68f46affab?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Y3V0dGluZyUyMGZydWl0JTIwa2l0Y2hlbnxlbnwxfDB8fHwxNzkxNTY3ODA5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1040&amp;q=60" width="1600" height="1067" alt="Two hands slicing fruit into pieces on a wooden board" loading="lazy" />
        </li>
        <li className="r-step">
          <span className="x-rule" data-8b-motion="rule" aria-hidden="true" data-8b-enter="92%" />
          {" "}
          <span className="m-text-5">02</span>
          {" "}
          <h3 className="m-text-6">Pressed cold under two tonnes</h3>
          <p className="m-text">The pulp is wrapped in cloth and pressed slowly. Nothing is heated, so nothing cooks, and the ginger goes in whole.</p>
          {" "}
          <img src="https://images.unsplash.com/photo-1789925941682-63716d6f7c95?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8Z2luZ2VyJTIwcm9vdHxlbnwxfDF8fHwxNzkxNTY3ODIyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=560&amp;q=60" width="1600" height="2133" alt="A woven basket piled with fresh ginger roots" loading="lazy" />
        </li>
        <li className="r-step">
          <span className="x-rule" data-8b-motion="rule" aria-hidden="true" data-8b-enter="92%" />
          {" "}
          <span className="m-text-5">03</span>
          {" "}
          <h3 className="m-text-6">Bottled in glass by half nine</h3>
          <p className="m-text">Each bottle is filled, capped and dated by hand. What is not sold by four goes to the community fridge.</p>
          {" "}
          <img src="https://images.unsplash.com/photo-1628961915805-4c92c885ce61?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8Y29sZCUyMHByZXNzZWQlMjBqdWljZXxlbnwxfDF8fHwxNzkxNTY3ODA2fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=560&amp;q=60" width="1600" height="2323" alt="A glass of orange-red juice with a straw among green leaves" loading="lazy" />
        </li>
      </ol>
    </section>
  );
}
