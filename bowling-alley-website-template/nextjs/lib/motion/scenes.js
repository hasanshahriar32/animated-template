// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:parties
  motionKit.scene('parties', () => {
    const section = document.getElementById('parties'), track = section.querySelector('.pt-track');
    motionKit.measure(() => motionKit.set(section, { '--parties-distance': Math.max(1, track.scrollWidth - document.documentElement.clientWidth) + 'px' }));
  });

  // scene-script:footer
  motionKit.scene('footer', () => {
    const word = document.querySelector('#footer .ft-word'), letters = [...word.textContent.trim()];
    word.setAttribute('aria-label', letters.join(''));
    word.replaceChildren(...letters.map((char, index) => {
      const span = document.createElement('span');
      span.textContent = char;
      span.setAttribute('aria-hidden', 'true');
      motionKit.set(span, { '--i': index, '--n': letters.length });
      return span;
    }));
  });
}
