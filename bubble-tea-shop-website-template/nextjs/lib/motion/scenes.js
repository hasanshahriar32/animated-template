// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:build
  motionKit.scene('build', () => {
    const stack = document.querySelector('#build .build__stack');
    const first = stack.querySelector('.layer');
    motionKit.measure(() => motionKit.set(stack, { '--build-step': first.offsetHeight + (parseFloat(getComputedStyle(stack).rowGap) || 0) + 'px' }));
  });

  // scene-script:pearls
  motionKit.scene('pearls', () => {
    const stage = document.querySelector('#pearls .pearls__stage');
    const frame = stage.querySelector('.pearls__frame');
    const chips = [...stage.querySelectorAll('.pearls__chips .m-badge')];
    const centre = element => {
      let x = element.offsetWidth / 2, y = element.offsetHeight / 2, node = element;
      while (node && node !== stage) { x += node.offsetLeft; y += node.offsetTop; node = node.offsetParent; }
      return { x, y };
    };
    motionKit.measure(() => {
      const middle = centre(frame);
      chips.forEach(chip => {
        const own = centre(chip);
        motionKit.set(chip, { '--pearls-x': middle.x - own.x + 'px', '--pearls-y': middle.y - own.y + 'px' });
      });
    });
  });

  // scene-script:rules
  motionKit.scene('rules', () => {
    const band = document.querySelector('#rules .rules__band');
    const hem = document.querySelector('#rules .rules__hem');
    const cards = [...band.querySelectorAll('.rules__card')];
    motionKit.measure(() => {
      motionKit.set(hem, { '--rules-run': band.offsetHeight + 'px' });
      cards.forEach(card => motionKit.set(card, { '--rules-at': Math.min(.68, Math.max(0, card.offsetTop / band.offsetHeight - .04)) }));
    });
  });

  // scene-script:drops
  motionKit.scene('drops', () => {
    const section = document.getElementById('drops');
    const stage = section.querySelector('.drops__stage');
    const rail = section.querySelector('.drops__rail');
    const tiles = [...rail.querySelectorAll('.drop')];
    motionKit.measure(() => {
      const pad = parseFloat(getComputedStyle(stage).paddingLeft) || 0;
      const run = Math.max(0, Math.round(rail.offsetWidth + pad * 2 - stage.clientWidth));
      const starts = tiles.map(tile => {
        let left = tile.offsetLeft, node = tile.offsetParent;
        while (node && node !== rail && node !== section) { left += node.offsetLeft; node = node.offsetParent; }
        return Math.min(.92, Math.max(0, (pad + left + tile.offsetWidth / 2 - stage.clientWidth / 2) / (run || 1) - .08)) + .03;
      });
      const scroll = (run || 1) / Math.max(1, ...starts.map(start => start + .06));
      motionKit.set(section, { '--drops-run': run + 'px', '--drops-travel': scroll + 'px', '--drops-flood': .06 * scroll + 'px' });
      starts.forEach((start, index) => motionKit.set(section, { ['--drops-at-' + index]: start * scroll + 'px' }));
    });
  });
}
