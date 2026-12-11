// The page script of the HTML version, unchanged, wrapped in a function so it runs once after hydration.
// It handles the scroll motion (copies, reveals, split text, loops, the hiding bar, smooth wheel scrolling) and
// changes the DOM itself: keep the elements it touches out of React state.
export function startRuntime() {

  // atom-script:justify
  (() => {
    if (!window.motionKit?.live) return;
    document.querySelectorAll('[data-8b-motion~="spread"]').forEach(element => motionKit.track(element, 'top 94%', 'top 56%', () => element.querySelectorAll('.w').forEach(word => {
      const x = ((element.clientWidth / 2 - (word.offsetLeft + word.offsetWidth / 2)) * 0.6).toFixed(2) + 'px';
      if (word.style.getPropertyValue('--motion-spread-x') !== x) motionKit.set(word, { '--motion-spread-x': x });
    })));
  })();
}
