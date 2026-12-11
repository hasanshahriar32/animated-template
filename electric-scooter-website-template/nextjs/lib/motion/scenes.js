// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:details
  motionKit.scene('details', () => {
    const mosaic = document.querySelector('#details .dt-mosaic');
    const tiles = [...mosaic.querySelectorAll('.dt-tile:not(.dt-tile--text)')];
    motionKit.measure(() => tiles.forEach((tile, index) => motionKit.set(tile, {
      '--details-x': `${(tile.offsetLeft + tile.offsetWidth / 2 - mosaic.offsetWidth / 2) * .32}px`,
      '--details-y': `${(tile.offsetTop + tile.offsetHeight / 2 - mosaic.offsetHeight / 2) * .45 + 40}px`,
      '--details-r': `${(index % 2 ? 1 : -1) * (3 + index)}deg`
    })));
  });

  // scene-script:reviews
  motionKit.scene('reviews', () => {
    const wall = document.querySelector('#reviews .rv-wall');
    const cards = [...wall.querySelectorAll('.rv-card')];
    motionKit.measure(() => cards.forEach(card => motionKit.set(card, {
      '--reviews-x': `${wall.offsetWidth / 2 - (card.offsetLeft + card.offsetWidth / 2)}px`,
      '--reviews-y': `${30 - card.offsetTop}px`
    })));
  });
}
