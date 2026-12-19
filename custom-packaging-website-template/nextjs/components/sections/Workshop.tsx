/** workshop: the workshop: two photos, a heading and two paragraphs about the team and materials */
export default function Workshop() {
  return (
    <section id="workshop" data-8b-section="workshop">
      <div className="wrap workshop__grid cols">
        <div className="workshop__aside">
          <p className="m-text-3">Cross Green, Leeds</p>
          <div className="workshop__small" data-8b-motion="unfold" data-8b-enter="90%">
            <img src="https://images.unsplash.com/photo-1606077088785-71498b4ea48c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fHByaW50aW5nJTIwcHJlc3MlMjB3b3Jrc2hvcHxlbnwxfDB8fHwxNzkxNDc0NDkwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=560&amp;q=60" width="440" height="586" alt="A printer pulling a red print at a long workbench" loading="lazy" />
          </div>
          <p className="m-text-5">Screens and inks for one-colour tissue are mixed by hand each morning.</p>
        </div>
        <div className="workshop__main">
          <h2 className="m-text-2">Nine people, two presses, one cutting table.</h2>
          <div className="workshop__wide" data-8b-motion="unfold" data-8b-enter="90%">
            <img src="https://images.unsplash.com/photo-1558638389-2506fab88d51?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8cHJpbnRpbmclMjBwcmVzcyUyMHdvcmtzaG9wfGVufDF8MHx8fDE3OTE0NzQ0OTB8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=590&amp;q=60" width="1280" height="720" alt="A heavy print roller in a workshop with shelves of type behind it" loading="lazy" />
          </div>
          <div className="workshop__text">
            <span className="workshop__rule" aria-hidden="true" data-8b-motion="crease" data-8b-enter="90%" />
            {" "}
            <p className="m-text">Creaseworks started in 2019 in a railway arch, printing boxes for a friend's soap stall. Every order still runs through the same workshop: digital presses for short runs, a flatbed cutter for any size and a packing bench where each run is counted twice.</p>
            <p className="m-text">We don't use plastic tape, foam or window film. If we can't recycle something ourselves, we don't sell it, and offcuts go back to the mill that made the board.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
