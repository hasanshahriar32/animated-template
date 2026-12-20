/** footer: ink footer: wordmark with a one-line description, three link lists, copyright with the Design: 8B credit and a handwritten line */
export default function Footer() {
  return (
    <footer id="footer" className="l-ink l-grid" data-8b-section="footer">
      <div className="ft-cols">
        <div>
          <p className="ft-brand-word m-text-2">Ductus</p>
          <p className="ft-brand-line m-text">School of Drawing &amp; Lettering for adults. Evening and weekend classes in Merchant City, Glasgow.</p>
        </div>
        <nav aria-label="Footer">
          <p className="ft-title">The school</p>
          <ul className="ft-list" data-8b-items="">
            <li>
              <a className="m-link-2" href="#courses">Courses</a>
            </li>
            <li>
              <a className="m-link-2" href="#evening">An evening</a>
            </li>
            <li>
              <a className="m-link-2" href="#path">The year</a>
            </li>
            <li>
              <a className="m-link-2" href="#kit">The kit</a>
            </li>
          </ul>
        </nav>
        <div>
          <p className="ft-title">Visit</p>
          <ul className="ft-list" data-8b-items="">
            <li>
              <a className="m-link-2" href="#contact">Taster evenings</a>
            </li>
            <li>
              <a className="m-link-2" href="#faq">Questions</a>
            </li>
            <li>
              <a className="m-link-2" href="#tutors">Tutors</a>
            </li>
          </ul>
        </div>
        <div>
          <p className="ft-title">Follow</p>
          <ul className="ft-list" data-8b-items="">
            <li>
              <a data-8b-placeholder="social" className="m-link-2" href="https://www.instagram.com/">Instagram</a>
            </li>
            <li>
              <a data-8b-placeholder="social" className="m-link-2" href="https://www.pinterest.com/">Pinterest</a>
            </li>
            <li>
              <a data-8b-placeholder="social" className="m-link-2" href="https://www.youtube.com/">YouTube</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="ft-bottom">
        <p className="m-text-5">© 2026 Ductus School of Drawing &amp; Lettering · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
        <p className="m-text-3">practise a little every day</p>
      </div>
    </footer>
  );
}
