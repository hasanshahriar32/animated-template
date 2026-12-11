// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:classes
  motionKit.scene('classes', () => {
    const wrap = document.querySelector('#classes .cl-wrap');
    const carriage = wrap.querySelector('.cl-carriage');
    const rails = [...wrap.querySelectorAll('.cl-rail')];
    const smooth = t => t * t * (3 - 2 * t);
    let stops = [], sizes = [], active = -1;
    motionKit.measure(() => {
      stops = rails.map(rail => rail.offsetTop);
      sizes = rails.map(rail => rail.offsetHeight);
      motionKit.set(carriage, { height: sizes[0] + 'px' });
    });
    motionKit.track(wrap, 'top 50%', 'bottom 50%', progress => {
      const centre = progress * wrap.offsetHeight;
      let y = stops[0], index = 0;
      for (let i = 0; i < stops.length - 1; i++) {
        const boundary = (stops[i] + sizes[i] + stops[i + 1]) / 2;
        const zone = (stops[i + 1] - stops[i]) * .13;
        if (centre <= boundary - zone) break;
        if (centre >= boundary + zone) { y = stops[i + 1]; index = i + 1; continue; }
        const t = smooth((centre - boundary + zone) / (2 * zone));
        y = stops[i] + (stops[i + 1] - stops[i]) * t;
        index = t < .5 ? i : i + 1;
        break;
      }
      motionKit.set(carriage, { translate: '0 ' + y + 'px' });
      if (index !== active) { rails.forEach((rail, i) => rail.classList.toggle('is-on', i === index)); active = index; }
    });
  });

  // scene-script:fifty
  motionKit.scene('fifty', () => {
    const section = document.getElementById('fifty');
    const stage = section.querySelector('.fi-stage');
    const track = section.querySelector('.fi-track');
    const blocks = [...track.querySelectorAll(':scope > .fi-block')];
    const rail = section.querySelector('.fi-rail');
    const ranges = blocks.map(block => [Number(block.dataset.from), Number(block.dataset.to)]);
    const total = Math.max(...ranges.map(range => range[1]));
    let distance = 0, now = -1;
    motionKit.measure(() => {
      distance = Math.max(0, track.scrollWidth - stage.clientWidth);
      motionKit.set(section, { '--fifty-distance': distance + 'px', '--fifty-rail': rail.offsetWidth + 'px' });
    });
    motionKit.track(section, 'top 0%', 'bottom 0%', progress => {
      const minute = (distance ? Math.min(1, progress * section.offsetHeight / distance) : 1) * total;
      let index = ranges.findIndex(([from, to]) => minute >= from && minute < to);
      if (index < 0) index = ranges.length - 1;
      if (index !== now) { blocks.forEach((block, i) => block.classList.toggle('is-now', i === index)); now = index; }
    });
  });

  // scene-script:bodies
  motionKit.scene('bodies', () => {
    const items = [...document.querySelectorAll('#bodies .bo-list > .bo-item')];
    motionKit.measure(() => items.forEach(item => motionKit.set(item, { '--bodies-shift': item.querySelector('.bo-frame').offsetHeight * .3 + 'px' })));
  });
}
