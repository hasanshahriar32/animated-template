/** footer: wordmark, address and hours, phone and email, links, copyright and the Design: 8B credit */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <span className="f-drop" aria-hidden="true" data-8b-motion="drip">
        <span className="m-drop" />
      </span>
      {" "}
      <div className="f-brand f-col">
        <a className="f-mark" href="#opening" aria-label="brix, back to the top">brix<span className="m-drop" aria-hidden="true" /></a>
        {" "}
        <p className="m-text">Cold-pressed juice, Leith Walk, Edinburgh.</p>
      </div>
      <div className="f-col">
        <span className="m-text-3">Visit</span>
        {" "}
        <p className="m-text-4">1 Example Street, Edinburgh EH6 0ZZ</p>
        <p className="m-text-4">Mon–Fri 07:30–16:00</p>
        <p className="m-text-4">Sat–Sun 09:00–15:00</p>
      </div>
      <div className="f-col">
        <span className="m-text-3">Ask</span>
        {" "}
        <a data-8b-placeholder="phone" className="m-link" href="tel:+441310000000">0131 000 0000</a>
        {" "}
        <a data-8b-placeholder="email" className="m-link" href="mailto:hello@brix.example">hello@brix.example</a>
      </div>
      <div className="f-col">
        <span className="m-text-3">Read</span>
        {" "}
        <a className="m-link" href="#board">The board</a>
        {" "}
        <a className="m-link" href="#case">Weekly case</a>
        {" "}
        <a className="m-link" href="#questions">Questions</a>
      </div>
      <div className="f-base">
        <p className="m-text-3">© 2026 brix juice ltd · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
        {" "}
        <a className="m-text-3" href="#opening">Back to the top</a>
      </div>
    </footer>
  );
}
