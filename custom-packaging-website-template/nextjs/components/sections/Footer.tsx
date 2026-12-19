/** footer: tagline, copyright, social links and back to top */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer" className="wrap">
      <span className="footer__rule" aria-hidden="true" data-8b-motion="crease" data-8b-enter="90%" />
      {" "}
      <p className="footer__made">Printed and packed in Leeds</p>
      <p className="footer__copy">© 2026 Creaseworks Ltd. All rights reserved. · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
      <div className="footer__links">
        <a data-8b-placeholder="social" className="m-link" href="https://www.instagram.com/">Instagram</a>
        {" "}
        <a data-8b-placeholder="social" className="m-link" href="https://www.pinterest.com/">Pinterest</a>
        {" "}
        <a data-8b-placeholder="social" className="m-link" href="https://www.linkedin.com/">LinkedIn</a>
        {" "}
        <a className="m-link" href="#opening">Back to top</a>
      </div>
    </footer>
  );
}
