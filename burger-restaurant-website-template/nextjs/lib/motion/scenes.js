// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:smash
  motionKit.scene('smash', () => {
    const section = document.getElementById('smash');
    const stage = section.querySelector('.sm-stage');
    const photo = section.querySelector('.sm-photo');
    motionKit.measure(() => {
      const height = photo.offsetHeight, centre = photo.offsetTop + height / 2;
      motionKit.set(section, { '--smash-squeeze': Math.min(3.9, 2 * Math.max(centre, stage.offsetHeight - centre) / height + .04) });
    });
  });

  // scene-script:rules
  motionKit.scene('rules', () => {
    const wrap = document.querySelector('#rules .ru-wrap');
    const band = document.createElement('div');
    const inner = document.createElement('div');
    const copy = wrap.querySelector('.ru-list').cloneNode(true);
    band.className = 'ru-band';
    band.setAttribute('aria-hidden', 'true');
    inner.className = 'ru-band__inner';
    copy.removeAttribute('data-8b-items');
    inner.append(copy);
    band.append(inner);
    wrap.prepend(band);
  });
}
