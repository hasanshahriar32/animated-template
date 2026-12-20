/** integrations: twelve alert channels as a grid of dark tiles */
export default function Integrations() {
  return (
    <section className="integrations" id="integrations" data-8b-section="integrations" aria-labelledby="integrations-title">
      <div className="u-wrap">
        <div className="in-head">
          <h2 className="m-text-2 in-title" id="integrations-title">Alerts go where <span className="m-text-2__dim">your team already is.</span></h2>
          <p className="m-text-4">Twelve ways to be told, each with its own rules. Chat for the team, the phone for whoever is on call, webhooks for everything else.</p>
        </div>
        <ul className="in-tiles" data-8b-items="" data-8b-motion="wave">
          <li className="in-tile in-tile--accent">
            <span className="m-text-5">Phone call</span>
            <span className="in-tile__what">Rings until someone answers</span>
          </li>
          <li className="in-tile">
            <span className="m-text-5">SMS</span>
            <span className="in-tile__what">In 40+ countries, no app needed</span>
          </li>
          <li className="in-tile">
            <span className="m-text-5">Push</span>
            <span className="in-tile__what">iOS and Android, critical alerts</span>
          </li>
          <li className="in-tile">
            <span className="m-text-5">Slack</span>
            <span className="in-tile__what">Channel post with ack buttons</span>
          </li>
          <li className="in-tile">
            <span className="m-text-5">Microsoft Teams</span>
            <span className="in-tile__what">Cards that update as it resolves</span>
          </li>
          <li className="in-tile">
            <span className="m-text-5">Discord</span>
            <span className="in-tile__what">For communities and game servers</span>
          </li>
          <li className="in-tile">
            <span className="m-text-5">Telegram</span>
            <span className="in-tile__what">A bot per team or per person</span>
          </li>
          <li className="in-tile">
            <span className="m-text-5">Email</span>
            <span className="in-tile__what">Digest or every event</span>
          </li>
          <li className="in-tile">
            <span className="m-text-5">Webhooks</span>
            <span className="in-tile__what">Signed JSON, retried for a day</span>
          </li>
          <li className="in-tile">
            <span className="m-text-5">PagerDuty</span>
            <span className="in-tile__what">Keep it if you already use it</span>
          </li>
          <li className="in-tile">
            <span className="m-text-5">Opsgenie</span>
            <span className="in-tile__what">Two-way sync of acks</span>
          </li>
          <li className="in-tile">
            <span className="m-text-5">Zapier</span>
            <span className="in-tile__what">Anything else, no code</span>
          </li>
        </ul>
      </div>
    </section>
  );
}
