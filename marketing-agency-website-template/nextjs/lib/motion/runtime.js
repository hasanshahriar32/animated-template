// The page script of the HTML version, unchanged, wrapped in a function so it runs once after hydration.
// It handles the scroll motion (copies, reveals, split text, loops, the hiding bar, smooth wheel scrolling) and
// changes the DOM itself: keep the elements it touches out of React state.
export function startRuntime() {

  // atom-script:m-arrow
  (() => {
    const arrows = [...document.querySelectorAll('.m-arrow')].filter(arrow => arrow.querySelector('.m-arrow__flow'));
    if (!arrows.length || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => entry.target.toggleAttribute('data-idle', !entry.isIntersecting));
    }, { rootMargin: '10% 0px' });
    arrows.forEach(arrow => observer.observe(arrow));
  })();
}
