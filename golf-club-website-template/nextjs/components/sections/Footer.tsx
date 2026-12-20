/** footer: footer with the club mark and name, four links, an opening note, a back to top link and the copyright line */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="ft-grid grid12 wrap">
        <a className="ft-mark" href="#opening" aria-label="Back to the top of the page">
          <svg viewBox="0 0 30 30" aria-hidden="true">
            <path fill="currentColor" d="M15 1a14 14 0 0 1 14 14H1A14 14 0 0 1 15 1Z" />
            <path fill="currentColor" d="M1 18h28a14 14 0 0 1-28 0Z" opacity=".55" />
          </svg>
          <span className="m-text-5">Sandlow Golf Club</span>
        </a>
        {" "}
        <ul className="ft-links m-text-2" data-8b-items="">
          <li>
            <a className="m-link" href="#course">Course guide</a>
          </li>
          <li>
            <a className="m-link" href="#visitors">Green fees</a>
          </li>
          <li>
            <a className="m-link" href="#membership">Join the club</a>
          </li>
          <li>
            <a className="m-link" href="#academy">Lessons</a>
          </li>
        </ul>
        <p className="ft-hours m-text-2">Course open from first light to dusk. Visitors from 9:30 on weekdays.</p>
        {" "}
        <a className="ft-top m-link" href="#opening">Back to the top</a>
        {" "}
        <p className="ft-copy m-text-2">© 2026 Sandlow Golf Club. A members' links since 1897. · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
      </div>
    </footer>
  );
}
