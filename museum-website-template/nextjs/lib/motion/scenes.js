// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:halls
  motionKit.scene('halls', () => {
    const section = document.getElementById('halls');
    const stage = section.querySelector('.hl-stage');
    const track = section.querySelector('.hl-track');
    const halls = [...section.querySelectorAll('.hl-hall')];
    const plateShift = .24;
    const range = (from, to) => {
      const start = Math.max(0, from);
      return { start, share: to <= 0 ? 0 : (to - start) / (to - from) };
    };
    motionKit.measure(() => {
      const view = stage.clientWidth;
      const origin = track.getBoundingClientRect();
      let reach = origin.width;
      for (const hall of halls) {
        const box = hall.getBoundingClientRect();
        const left = box.left - origin.left;
        const plate = hall.querySelector('.hl-plate');
        const to = left + box.width / 2 - view * .8;
        const body = range(left - view * 1.05, to);
        const stroke = range(left - view * .8, to);
        motionKit.set(hall, {
          '--halls-from': body.start + 'px',
          '--halls-to': Math.max(to, body.start + 1, stroke.start + 1) + 'px',
          '--halls-share': body.share,
          '--halls-stroke-from': stroke.start + 'px',
          '--halls-stroke-share': stroke.share
        });
        reach = Math.max(reach, left + plate.offsetLeft + plate.offsetWidth * (1 + plateShift));
      }
      motionKit.set(section, { '--halls-distance': Math.max(1, Math.round(reach - view)) + 'px' });
    });
  });
}
