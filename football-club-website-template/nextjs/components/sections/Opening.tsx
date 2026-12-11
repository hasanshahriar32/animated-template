/** opening: club line, a long statement as the h1, two links and a wide photo of a team huddle (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening" aria-labelledby="opening-title">
      <div className="opening__second">
        <p className="m-text-4 opening__club">Kilnfield Colts FC · Armley, Leeds · since 1987</p>
        <h1 className="m-text-5 opening__statement" id="opening-title">We’re a community football club for 480 boys and girls between five and eighteen. Nobody is cut, nobody spends a season on the bench, and every coach on our touchline is a trained volunteer who stays.</h1>
        <div className="opening__actions">
          <a className="m-btn" href="#squads">
            <span className="m-btn__label">Find your squad</span>
            <span className="m-btn__mark" aria-hidden="true">
              <svg viewBox="0 0 16 16">
                <path d="M4 12 12 4M5.5 4H12v6.5" />
              </svg>
            </span>
          </a>
          {" "}
          <a className="m-link" href="#promises">Read our four promises</a>
        </div>
        <figure className="opening__huddle">
          <img fetchPriority="high" src="https://images.unsplash.com/photo-1529929344488-5e812ddb6e2a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8dGVhbSUyMGh1ZGRsZSUyMHNvY2NlcnxlbnwxfDB8fHwxNzkxNDYyNTgxfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1170&q=60" alt="A girls' team in a huddle on the pitch before kick-off" width="6000" height="4000" />
        </figure>
      </div>
    </section>
  );
}
