/** footer: large email and phone links, two link columns, company line and copyright */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="ft">
        <div className="ft-reach">
          <a data-8b-placeholder="email" className="m-link ft-big" href="mailto:hello@tandem.example">hello@tandem.example</a>
          {" "}
          <a data-8b-placeholder="phone" className="m-link ft-big" href="tel:+441610000000">0161 000 0000</a>
        </div>
        <div className="ft-bottom">
          <div className="ft-cols" data-8b-motion="settle" data-8b-enter="90%" data-8b-items="">
            <div className="ft-col">
              <h2>Families</h2>
              <ul>
                <li>
                  <a className="m-link" href="#tutors">Tutors</a>
                </li>
                <li>
                  <a className="m-link" href="#matching">Matching</a>
                </li>
                <li>
                  <a className="m-link" href="#prices">Prices</a>
                </li>
              </ul>
            </div>
            <div className="ft-col">
              <h2>Help</h2>
              <ul>
                <li>
                  <a className="m-link" href="#faq">Questions</a>
                </li>
                <li>
                  <a className="m-link" href="#contact">Contact</a>
                </li>
                <li>
                  <a className="m-link" href="https://wa.me/441610000000">WhatsApp</a>
                </li>
              </ul>
            </div>
          </div>
          <div className="ft-legal m-text-5">
            <p>Tandem Tutoring Ltd · 1 Example Street, Manchester M0 0AA</p>
            <p>© 2026 Tandem. Every tutor holds an enhanced DBS check. · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
          </div>
        </div>
      </div>
    </footer>
  );
}
