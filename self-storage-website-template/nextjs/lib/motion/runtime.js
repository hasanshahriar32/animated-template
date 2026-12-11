// The page script of the HTML version, unchanged, wrapped in a function so it runs once after hydration.
// It handles the scroll motion (copies, reveals, split text, loops, the hiding bar, smooth wheel scrolling) and
// changes the DOM itself: keep the elements it touches out of React state.
export function startRuntime() {

  // atom-script:m-btn
  document.querySelectorAll('.m-btn, .m-btn-2').forEach(button => {
    const label = button.querySelector('.m-btn__label');
    if (!label || label.querySelector('.m-btn__echo')) return;
    const echo = document.createElement('span');
    echo.className = 'm-btn__echo';
    echo.setAttribute('aria-hidden', 'true');
    echo.textContent = label.textContent;
    label.append(echo);
    button.classList.add('is-rollable');
  });
}
