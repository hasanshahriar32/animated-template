/** footer: copyright, email, two social links and back to the top */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer" className="page-foot">
      <div className="footer__row">
        <p className="m-text-4">© Little Drum Coffee Roasters · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
        <ul className="footer__links m-text-4" data-8b-items=":scope > li">
          <li>
            <a data-8b-placeholder="email" className="m-link" href="mailto:counter@little-drum.example">Email</a>
          </li>
          <li>
            <a data-8b-placeholder="social" className="m-link" href="https://www.instagram.com/">Instagram</a>
          </li>
          <li>
            <a data-8b-placeholder="social" className="m-link" href="https://www.facebook.com/">Facebook</a>
          </li>
        </ul>
        {" "}
        <a className="m-link m-text-4" href="#opening">Back to the top</a>
      </div>
    </footer>
  );
}
