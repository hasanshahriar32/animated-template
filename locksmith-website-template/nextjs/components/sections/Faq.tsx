/** faq: five questions in native details elements on yellow bars */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq">
      <div className="wrap fq">
        <div className="fq-head">
          <h2 className="m-text-3" data-8b-motion="cutIn">Good questions</h2>
          {" "}
          <span className="m-badge" data-8b-motion="ellipse">
            <svg className="m-badge__ring" viewBox="0 0 100 50" preserveAspectRatio="none" aria-hidden="true">
              <ellipse cx="50" cy="25" rx="48" ry="22" pathLength="1" />
            </svg>
            <span className="m-badge__label">Questions answered</span>
          </span>
        </div>
        <div className="fq-list" data-8b-items="" data-8b-motion="plateIn">
          <details className="fq-item m-surface-4">
            <summary className="m-text-6">Can you open my door without damaging it?<svg className="fq-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v15M5 12l7 7 7-7" /></svg></summary>
            <p className="m-text fq-a">Almost always. We pick or bypass the lock first. If a lock has to be drilled, we tell you why before we start and fit a new one on the spot.</p>
          </details>
          <details className="fq-item m-surface-4">
            <summary className="m-text-6">How fast can you get here?<svg className="fq-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v15M5 12l7 7 7-7" /></svg></summary>
            <p className="m-text fq-a">Usually within forty minutes across metro Adelaide, day or night. We give you a realistic time on the phone, not a hopeful one.</p>
          </details>
          <details className="fq-item m-surface-4">
            <summary className="m-text-6">Is there a call-out fee on top?<svg className="fq-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v15M5 12l7 7 7-7" /></svg></summary>
            <p className="m-text fq-a">No. The price we quote on the phone includes getting to you. After-hours work costs more, and we tell you so before we leave.</p>
          </details>
          <details className="fq-item m-surface-4">
            <summary className="m-text-6">Can you cut keys marked “do not copy”?<svg className="fq-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v15M5 12l7 7 7-7" /></svg></summary>
            <p className="m-text fq-a">Only with proof that you own the property or hold the key registration. Restricted keys are cut in our workshop, never on the road.</p>
          </details>
          <details className="fq-item m-surface-4">
            <summary className="m-text-6">Do you work with landlords and agents?<svg className="fq-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v15M5 12l7 7 7-7" /></svg></summary>
            <p className="m-text fq-a">Yes. We rekey between tenants at a set price and keep a record of every key we cut for the property.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
