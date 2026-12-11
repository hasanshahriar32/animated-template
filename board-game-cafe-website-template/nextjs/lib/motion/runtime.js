// The page script of the HTML version, unchanged, wrapped in a function so it runs once after hydration.
// It handles the scroll motion (copies, reveals, split text, loops, the hiding bar, smooth wheel scrolling) and
// changes the DOM itself: keep the elements it touches out of React state.
export function startRuntime() {

  // atom-script:m-echo
  document.querySelectorAll('.m-echo').forEach(label => {
    if (label.querySelector('.m-echo__cut')) return;
    const text = label.textContent.trim();
    for (let i = 0; i < 2; i += 1) {
      const cut = document.createElement('span');
      cut.className = 'm-echo__cut';
      cut.setAttribute('aria-hidden', 'true');
      cut.textContent = text;
      label.append(cut);
    }
  });
}
