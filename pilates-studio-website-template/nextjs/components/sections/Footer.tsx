/** footer: deep coral panel: wordmark, tagline, address, phone, email, Instagram, page links, copyright with the Design: 8B credit */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer" aria-labelledby="footer-title">
      <div className="fo-top">
        <div className="fo-brand">
          <h2 className="fo-mark m-text-8" id="footer-title">Hundred<sup>®</sup></h2>
          <p className="m-text">Reformer Pilates on Example Street, Leith. Small classes, slow work and teachers who came from physiotherapy.</p>
        </div>
        <div className="fo-col">
          <h3 className="m-text-7">Visit</h3>
          <p className="m-text">1 Example Street<br />Leith, Edinburgh EH6 0ZZ</p>
        </div>
        <div className="fo-col">
          <h3 className="m-text-7">Talk to us</h3>
          {" "}
          <a data-8b-placeholder="phone" className="m-link" href="tel:+441310000000">0131 000 0000</a>
          {" "}
          <a data-8b-placeholder="email" className="m-link" href="mailto:hello@hundred.example">hello@hundred.example</a>
          {" "}
          <a data-8b-placeholder="social" className="m-link" href="https://www.instagram.com/">Instagram</a>
        </div>
        <nav className="fo-col" aria-label="Footer">
          <h3 className="m-text-7">On this page</h3>
          {" "}
          <a className="m-link" href="#classes">Classes</a>
          {" "}
          <a className="m-link" href="#timetable">Timetable</a>
          {" "}
          <a className="m-link" href="#prices">Prices</a>
          {" "}
          <a className="m-link" href="#contact">Contact</a>
        </nav>
      </div>
      <div className="fo-base">
        <p className="m-text-7">© 2026 Hundred Pilates Ltd. Registered in Scotland. · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
        {" "}
        <a className="m-link" href="#opening">Back to the top</a>
      </div>
    </footer>
  );
}
