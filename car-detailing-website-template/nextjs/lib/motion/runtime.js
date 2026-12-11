// The page script of the HTML version, unchanged, wrapped in a function so it runs once after hydration.
// It handles the scroll motion (copies, reveals, split text, loops, the hiding bar, smooth wheel scrolling) and
// changes the DOM itself: keep the elements it touches out of React state.
export function startRuntime() {

  // atom-script:m-cap
  window.motionKit?.measure(() => document.querySelectorAll('[data-8b-motion~="bracket"]').forEach(caption => {
    const label = caption.querySelector('.m-cap__label');
    if (label) window.motionKit.set(caption, { '--motion-bracket-half': `${label.offsetWidth / 2 + 6}px` });
  }));
}
