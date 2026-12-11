// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:classes
  motionKit.scene('classes', () => {
    const deck = document.querySelector('#classes .classes__deck');
    motionKit.measure(() => {
      for (const card of deck.children) motionKit.set(card, {
        '--classes-dx': `${deck.clientWidth / 2 - (card.offsetLeft + card.offsetWidth / 2)}px`,
        '--classes-dy': `${deck.clientHeight / 2 - (card.offsetTop + card.offsetHeight / 2)}px`
      });
    });
  });
}
