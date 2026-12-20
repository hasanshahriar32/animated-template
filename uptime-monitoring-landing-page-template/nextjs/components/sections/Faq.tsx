/** faq: six questions and answers in native details elements */
export default function Faq() {
  return (
    <section className="faq" id="faq" data-8b-section="faq" aria-labelledby="faq-title">
      <div className="fq-grid u-wrap">
        <h2 className="m-text-2 fq-title" id="faq-title">Questions <span className="m-text-2__dim">small teams ask.</span></h2>
        <div className="fq-list" data-8b-items="">
          <details className="fq-item" data-8b-motion="scan">
            <summary className="m-text-6">Will it wake me up for a blip?</summary>
            <p>No. A check has to fail from two regions before anyone is paged. Single failures are retried from three other cities, logged and shown on the dashboard, and that is all.</p>
          </details>
          <details className="fq-item" data-8b-motion="scan">
            <summary className="m-text-6">How is this different from a free ping checker?</summary>
            <p>Confirmation from a second region, assertions on API responses, cron heartbeats, on-call rotas with escalation and a status page — in one place, priced for a team rather than per feature.</p>
          </details>
          <details className="fq-item" data-8b-motion="scan">
            <summary className="m-text-6">Can I monitor services behind a firewall?</summary>
            <p>Yes. A private probe is a single 8 MB binary or container that runs inside your network and reports outbound only. No inbound ports, no VPN.</p>
          </details>
          <details className="fq-item" data-8b-motion="scan">
            <summary className="m-text-6">Which countries do SMS and voice calls reach?</summary>
            <p>More than forty, including the US, Canada, the UK, the EU, India, Australia and Brazil. Push, chat and email work everywhere.</p>
          </details>
          <details className="fq-item" data-8b-motion="scan">
            <summary className="m-text-6">What happens if we go over our monitor limit?</summary>
            <p>Nothing breaks. Every monitor keeps running, we send one email, and you decide whether to upgrade or switch something off.</p>
          </details>
          <details className="fq-item" data-8b-motion="scan">
            <summary className="m-text-6">Where is our data stored?</summary>
            <p>In the EU, in Frankfurt and Stockholm, encrypted at rest. Check results are kept for 13 months; incident timelines for as long as your account exists.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
