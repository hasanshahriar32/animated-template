/** secondspin: used gear: a list of four graded items between the two halves of one photo that part as you scroll (animation: scene:secondspin) */
export default function Secondspin() {
  return (
    <section id="secondspin" className="section" data-8b-section="secondspin" aria-labelledby="secondspin-title">
      <div className="wrap">
        <div className="ss-head">
          <h2 className="m-text-3" id="secondspin-title">Second spin</h2>
          <p className="m-text-6">Trade in what you have. Whatever comes back to us is serviced on the bench, graded honestly and sold with a year's warranty.</p>
        </div>
        <div className="ss-split">
          <div className="ss-strip ss-strip--top">
            <img className="m-photo" src="https://images.unsplash.com/photo-1767808452627-a8cd4d3b4e9b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGhpZmklMjBhbXBsaWZpZXIlMjBrbm9ifGVufDF8MHx8fDE3OTE0NDU4MzN8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1230&amp;q=60" alt="" width="1600" height="1067" loading="lazy" />
          </div>
          <ul className="ss-list" data-8b-items="" data-8b-box="secondspin-list@section">
            <li className="ss-item">
              <span className="ss-grade">Grade A</span>
              <h3 className="m-text-5">Silver integrated amplifier</h3>
              <p className="m-text-4">1979 · 2 × 45 W · new relays</p>
              <p className="ss-price">£420</p>
            </li>
            <li className="ss-item">
              <span className="ss-grade">Grade B</span>
              <h3 className="m-text-5">Belt-drive deck with arm</h3>
              <p className="m-text-4">1984 · new belt and cartridge</p>
              <p className="ss-price">£260</p>
            </li>
            <li className="ss-item">
              <span className="ss-grade">Grade A</span>
              <h3 className="m-text-5">Walnut standmount pair</h3>
              <p className="m-text-4">Original grilles · new surrounds</p>
              <p className="ss-price">£380</p>
            </li>
            <li className="ss-item">
              <span className="ss-grade">Grade B</span>
              <h3 className="m-text-5">Valve headphone amp</h3>
              <p className="m-text-4">Retubed · light marks on top</p>
              <p className="ss-price">£190</p>
            </li>
          </ul>
          <div className="ss-strip ss-strip--bottom">
            <img className="m-photo" src="https://images.unsplash.com/photo-1767808452627-a8cd4d3b4e9b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGhpZmklMjBhbXBsaWZpZXIlMjBrbm9ifGVufDF8MHx8fDE3OTE0NDU4MzN8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1230&amp;q=60" alt="A serviced silver amplifier with six control knobs" width="1600" height="1067" loading="lazy" />
          </div>
        </div>
        <p className="ss-cta">
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Value my gear</span>
            <span className="m-btn__disc" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </span>
          </a>
        </p>
      </div>
    </section>
  );
}
