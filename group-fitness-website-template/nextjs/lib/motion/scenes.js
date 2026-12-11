// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:opening
  motionKit.scene('opening', () => {
    const section = document.getElementById('opening');
    const second = section.querySelector('.op__s2');
    const sky = section.querySelector('.op__sky');
    const frame = section.querySelector('.op__frame');
    motionKit.measure(() => motionKit.set(section, {
      '--opening-t': second.offsetHeight / 1.05 + 'px',
      '--opening-travel': second.offsetTop + sky.offsetHeight - frame.offsetTop + innerHeight * .55 + 'px'
    }));
  });

  // scene-script:arc
  motionKit.scene('arc', () => {
    const section = document.getElementById('arc');
    const graph = section.querySelector('.arc__graph');
    const path = section.querySelector('.arc__line');
    const sun = section.querySelector('.arc__sun');
    const phases = [...section.querySelectorAll('.arc__phase')];
    const starts = [0, .2, .5, .8];
    const length = path.getTotalLength();
    const first = path.getPointAtLength(0);
    const across = path.ownerSVGElement.viewBox.baseVal.width;
    section.setAttribute('data-arc', '');
    motionKit.set(path, { 'stroke-dasharray': length });
    motionKit.track(section, 'top top', 'top -150%', progress => {
      const point = path.getPointAtLength(progress * length);
      const unit = graph.offsetWidth / across;
      motionKit.set(path, { 'stroke-dashoffset': length * (1 - progress) });
      motionKit.set(sun, { translate: (point.x - first.x) * unit + 'px ' + (point.y - first.y) * unit + 'px' });
      const held = Math.round(progress * innerHeight * 1.5) / (innerHeight * 1.5);
      phases.forEach((phase, index) => phase.classList.toggle('is-on', held >= starts[index] && (index === phases.length - 1 || held < starts[index + 1])));
    });
  });

  // scene-script:coaches
  motionKit.scene('coaches', () => {
    const section = document.getElementById('coaches');
    const stage = section.querySelector('.co__stage');
    const track = section.querySelector('.co__track');
    const cards = [...section.querySelectorAll('.co__card')];
    motionKit.measure(() => {
      const last = cards[cards.length - 1];
      const left = card => motionKit.box(card).x;
      const width = left(last) - left(track) + last.offsetWidth * 1.162;
      const room = stage.clientWidth - parseFloat(getComputedStyle(stage).paddingLeft) * 2;
      motionKit.set(section, { '--coaches-distance': Math.max(0, width - room) + 'px' });
      cards.forEach(card => {
        const from = left(card) - innerWidth;
        const to = left(card) - innerWidth * .68;
        motionKit.set(card, {
          '--coaches-from': Math.max(0, from) + 'px',
          '--coaches-to': Math.max(1, to) + 'px',
          '--coaches-left': Math.min(1, Math.max(0, to / (to - from)))
        });
      });
    });
  });
}
