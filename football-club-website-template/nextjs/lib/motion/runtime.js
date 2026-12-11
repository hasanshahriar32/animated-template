// The page script of the HTML version, unchanged, wrapped in a function so it runs once after hydration.
// It handles the scroll motion (copies, reveals, split text, loops, the hiding bar, smooth wheel scrolling) and
// changes the DOM itself: keep the elements it touches out of React state.
export function startRuntime() {

  // atom-script:marquee
  if (window.motionKit?.live) document.querySelectorAll('[data-8b-motion~="marquee"]').forEach(track => {
    const originals = [...track.children];
    if (!originals.length) return;
    track.classList.add('is-looping');
    const clones = originals.map(item => {
      const clone = item.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      clone.setAttribute('inert', '');
      clone.querySelectorAll('[id]').forEach(node => node.removeAttribute('id'));
      track.appendChild(clone);
      return clone;
    });
    motionKit.measure(() => {
      const distance = clones[0].offsetLeft - originals[0].offsetLeft;
      motionKit.set(track, { '--motion-marquee-distance': distance + 'px', '--motion-marquee-time': distance / 55 + 's' });
    });
  });
}
