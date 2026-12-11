/** promise: yellow panel: "No fees. Ever.", a lead and four crossed-out charges against what the agency does instead */
export default function Promise() {
  return (
    <section id="promise" data-8b-section="promise" aria-labelledby="promise-title">
      <h2 className="m-text-2 pr-title" id="promise-title" data-8b-motion="rise" data-8b-enter="90%" data-8b-split="lines">No fees. Ever.</h2>
      <p className="m-text pr-lead">Some agencies make their money from new faces. We only earn when you do: a commission on bookings, and nothing before them.</p>
      <div className="pr-cols" aria-hidden="true">
        <span className="m-text-4">What others charge for</span>
        <span className="m-text-4">What we ask</span>
      </div>
      <ul className="pr-rows" data-8b-items=":scope > li">
        <li>
          <span className="m-rule" aria-hidden="true" data-8b-motion="rule" data-8b-enter="94%" />
          <s className="m-text-5 pr-old">A portfolio shoot, £450<span className="m-rule" aria-hidden="true" data-8b-motion="rule" data-8b-enter="94%" /></s>
          <span className="m-text-5">We shoot your test and pay for it.</span>
        </li>
        <li>
          <span className="m-rule" aria-hidden="true" data-8b-motion="rule" data-8b-enter="94%" />
          <s className="m-text-5 pr-old">A registration fee, £120<span className="m-rule" aria-hidden="true" data-8b-motion="rule" data-8b-enter="94%" /></s>
          <span className="m-text-5">Signing with us costs nothing.</span>
        </li>
        <li>
          <span className="m-rule" aria-hidden="true" data-8b-motion="rule" data-8b-enter="94%" />
          <s className="m-text-5 pr-old">A compulsory posing course<span className="m-rule" aria-hidden="true" data-8b-motion="rule" data-8b-enter="94%" /></s>
          <span className="m-text-5">Coaching is free and optional.</span>
        </li>
        <li>
          <span className="m-rule" aria-hidden="true" data-8b-motion="rule" data-8b-enter="94%" />
          <s className="m-text-5 pr-old">A website listing, £25 a month<span className="m-rule" aria-hidden="true" data-8b-motion="rule" data-8b-enter="94%" /></s>
          <span className="m-text-5">You go on the board when you are ready.</span>
        </li>
      </ul>
    </section>
  );
}
