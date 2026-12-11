// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:opening
  motionKit.scene('opening', () => {
    const row = document.querySelector('#opening .op-strips');
    const strips = [...row.querySelectorAll('.op-strip')];
    motionKit.measure(() => strips.forEach(strip => motionKit.set(strip, { '--opening-strip-x': `${row.offsetWidth / 2 - (strip.offsetLeft + strip.offsetWidth / 2)}px` })));
  });

  // scene-script:origins
  motionKit.scene('origins', () => {
    const section = document.getElementById('origins');
    const stage = section.querySelector('.or-stage');
    const photo = section.querySelector('.or-tile--c .or-photo');
    const others = [...section.querySelectorAll('.or-tile:not(.or-tile--c)')];
    const centre = element => {
      let x = element.offsetWidth / 2, y = element.offsetHeight / 2, node = element;
      while (node && node !== stage) { x += node.offsetLeft; y += node.offsetTop; node = node.offsetParent; }
      return { x, y };
    };
    motionKit.measure(() => {
      const width = stage.clientWidth, height = stage.clientHeight;
      const own = centre(photo);
      motionKit.set(photo, {
        '--origins-x': `${width / 2 - own.x}px`,
        '--origins-y': `${height / 2 - own.y}px`,
        '--origins-scale': Math.max(width / photo.offsetWidth, height / photo.offsetHeight) * 1.04
      });
      const reach = Math.hypot(width, height) * 0.62;
      others.forEach(tile => {
        const { x, y } = centre(tile);
        const dx = x - width / 2, dy = y - height / 2, length = Math.hypot(dx, dy) || 1;
        motionKit.set(tile, { '--origins-x': `${dx / length * reach}px`, '--origins-y': `${dy / length * reach}px` });
      });
    });
  });

  // scene-script:cabinet
  motionKit.scene('cabinet', () => {
    const section = document.getElementById('cabinet');
    const title = section.querySelector('.cb-title');
    const [first, second] = section.querySelectorAll('.cb-word');
    const deck = section.querySelector('.cb-deck');
    const cards = [...section.querySelectorAll('.cb-card')];
    motionKit.measure(() => {
      const gap = parseFloat(getComputedStyle(title).fontSize) * 0.24;
      const closed = (title.clientWidth - first.offsetWidth - gap - second.offsetWidth) / 2;
      motionKit.set(first, { '--cabinet-x': `${closed - first.offsetLeft}px` });
      motionKit.set(second, { '--cabinet-x': `${closed + first.offsetWidth + gap - second.offsetLeft}px` });
      cards.forEach(card => motionKit.set(card, {
        '--cabinet-x': `${deck.clientWidth / 2 - (card.offsetLeft + card.offsetWidth / 2)}px`,
        '--cabinet-y': `${deck.clientHeight / 2 - (card.offsetTop + card.offsetHeight / 2)}px`
      }));
    });
  });
}
