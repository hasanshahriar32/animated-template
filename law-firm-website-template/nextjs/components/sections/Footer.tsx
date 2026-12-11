/** footer: logo, five policy links, the regulation line and the copyright with the Design: 8B credit */
export default function Footer() {
  return (
    <footer id="footer" className="footer" data-8b-section="footer">
      <div className="footer__top">
        <a className="footer__logo" href="#opening" aria-label="Fellgate, back to the top">
          <span className="footer__mark" aria-hidden="true" />
          <span>Fellgate</span>
        </a>
        {" "}
        <nav className="footer__links" aria-label="Policies">
          <a className="m-link-2" href="#footer">Privacy notice</a>
          {" "}
          <a className="m-link-2" href="#footer">Cookies</a>
          {" "}
          <a className="m-link-2" href="#footer">Complaints</a>
          {" "}
          <a className="m-link-2" href="#footer">Terms of engagement</a>
          {" "}
          <a className="m-link-2" href="#footer">Modern slavery statement</a>
        </nav>
      </div>
      <p className="m-text-7 footer__legal">Fellgate LLP is a limited liability partnership registered in Scotland, with offices in Edinburgh, London and Dublin, regulated by the Law Society of Scotland, the Solicitors Regulation Authority and the Law Society of Ireland. © 2026 Fellgate LLP. · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
    </footer>
  );
}
