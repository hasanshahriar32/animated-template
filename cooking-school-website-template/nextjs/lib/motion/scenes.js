// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:courses
  motionKit.scene('courses', () => {
    const rows = [...document.querySelectorAll('#courses .courses__row')];
    const codes = rows.map(row => row.querySelector('.courses__code'));
    const reached = rows.map(() => false);
    const narrow = matchMedia('(max-width: 760px)');
    rows.forEach((row, index) => motionKit.track(row, 'top 100%', 'top 0%', progress => {
      reached[index] = progress > (narrow.matches ? 0.42 : 0.4);
      codes.forEach((code, at) => code?.toggleAttribute('data-lit', reached[at] && !reached[at + 1]));
    }));
  });

  // scene-script:notebook
  motionKit.scene('notebook', () => {
    const section = document.getElementById('notebook');
    const pin = section.querySelector('.notebook__pin');
    const track = section.querySelector('.notebook__track');
    section.querySelectorAll('.notebook__img[loading="lazy"]').forEach(image => { image.loading = 'eager'; });
    motionKit.measure(() => {
      const distance = Math.max(0, track.scrollWidth - track.clientWidth);
      motionKit.set(section, { '--notebook-distance': distance + 'px' });
      const shift = pin.getBoundingClientRect().left - track.getBoundingClientRect().left;
      section.querySelectorAll('.notebook__figure').forEach(figure => {
        const image = figure.querySelector('.notebook__img');
        if (!image) return;
        const box = figure.getBoundingClientRect();
        const from = box.left + shift - innerWidth, to = box.left + shift + box.width;
        const start = Math.max(0, from), end = Math.max(start + 1, Math.min(distance, to));
        const percent = at => -7 + 14 * Math.min(1, (at - from) / (to - from)) + '%';
        motionKit.set(image, { '--notebook-from': start + 'px', '--notebook-to': end + 'px', '--notebook-x0': percent(start), '--notebook-x1': percent(end) });
      });
    });
  });
}
