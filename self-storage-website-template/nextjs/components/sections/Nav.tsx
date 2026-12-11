/** navigation: top bar of small captions: a brand caption, Self_storage, a pill with three links, Open_24/7 and the district (animation: scene:site-nav-caps) */
export default function Nav() {
  return (
    <header id="site-nav" data-8b-section="navigation" data-8b-items=":scope > .nav__cap">
      <a className="nav__brand nav__cap m-text-2" href="#opening">Elbowroom Storage<br />We keep<br />Your extra</a>
      {" "}
      <span className="nav__cap m-text-2">Self_storage</span>
      {" "}
      <nav className="nav__pill" aria-label="Main">
        <a href="#units">Units</a>
        {" "}
        <a href="#move-in">Move in</a>
        {" "}
        <a href="#contact">Contact</a>
      </nav>
      {" "}
      <span className="nav__cap m-text-2">Open_24/7</span>
      {" "}
      <span className="nav__cap nav__cap--loc m-text-2">Salford, M5</span>
    </header>
  );
}
