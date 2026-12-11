// The page script of the HTML version, unchanged, wrapped in a function so it runs once after hydration.
// It handles the scroll motion (copies, reveals, split text, loops, the hiding bar, smooth wheel scrolling) and
// changes the DOM itself: keep the elements it touches out of React state.
export function startRuntime() {

  // atom-script:m-btn
  document.querySelectorAll('.m-btn__label').forEach(label => {
    const face = document.createElement('span');
    face.className = 'm-btn__face';
    face.textContent = label.textContent;
    const next = face.cloneNode(true);
    next.classList.add('m-btn__face--next');
    next.setAttribute('aria-hidden', 'true');
    label.replaceChildren(face, next);
  });
}
