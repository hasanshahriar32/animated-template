import SiteHeader from '@/components/ui/SiteHeader';

/** navigation: fixed bar with a three-bar mark and wordmark, five section links, a Book a day button and a menu button with an overlay */
export default function Header() {
  return (
    <SiteHeader
      menu={
        <>
          <div className="mn-top">
            <button className="m-icon mn-close" type="button">
              <span className="visually-hidden">Close menu</span>
              <span className="m-icon__glyph m-icon__glyph--close" aria-hidden="true" />
            </button>
          </div>
          <ul className="mn-list">
            <li>
              <a href="#round">The round</a>
            </li>
            <li>
              <a href="#saunas">Saunas</a>
            </li>
            <li>
              <a href="#day">A day at Brume</a>
            </li>
            <li>
              <a href="#passes">Passes</a>
            </li>
            <li>
              <a href="#questions">Questions</a>
            </li>
            <li>
              <a href="#visit">Visit &amp; book</a>
            </li>
          </ul>
          <p className="mn-foot m-text-6">
            <span>Example Lane 1, Holm</span>
            <span>Open daily 08:00–22:00</span>
          </p>
        </>
      }
    >
      <a className="hd-logo" href="#arrival" aria-label="Brume, back to the top">
        <span className="hd-mark" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="hd-word">Brume</span>
      </a>
      {" "}
      <nav className="hd-nav" aria-label="Main">
        <ul>
          <li>
            <a className="m-link-2" href="#round">The round</a>
          </li>
          <li>
            <a className="m-link-2" href="#saunas">Saunas</a>
          </li>
          <li>
            <a className="m-link-2" href="#day">A day</a>
          </li>
          <li>
            <a className="m-link-2" href="#passes">Passes</a>
          </li>
          <li>
            <a className="m-link-2" href="#visit">Visit</a>
          </li>
        </ul>
      </nav>
      {" "}
      <a className="m-btn hd-book" href="#visit">
        <span className="m-btn__label">Book a day</span>
      </a>
      {" "}
    </SiteHeader>
  );
}
