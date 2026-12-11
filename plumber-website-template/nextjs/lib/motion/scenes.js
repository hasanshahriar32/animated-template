// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:opening
  motionKit.scene('opening', () => {
    const section = document.getElementById('opening');
    const first = section.querySelector('.op__first');
    const frame = section.querySelector('.op__frame');
    const img = section.querySelector('.op__img');
    const ratio = Number(img.getAttribute('width')) / Number(img.getAttribute('height'));
    motionKit.measure(() => {
      const vw = first.clientWidth, vh = first.clientHeight;
      const bl = frame.offsetLeft, bt = frame.offsetTop, bw = frame.offsetWidth, bh = frame.offsetHeight;
      const W = Math.max(vw, vh * ratio), H = W / ratio;
      motionKit.set(section, {
        '--opening-h': first.offsetHeight + 'px', '--opening-vw': vw + 'px', '--opening-vh': vh + 'px',
        '--opening-top': bt + 'px', '--opening-left': bl + 'px', '--opening-right': vw - bl - bw + 'px', '--opening-bottom': vh - bt - bh + 'px',
        '--opening-w': W + 'px', '--opening-ph': H + 'px', '--opening-img-left': (vw - W) / 2 - bl + 'px', '--opening-img-top': (vh - H) / 2 - bt + 'px',
        '--opening-s0': Math.max(bw, bh * ratio) / W, '--opening-x0': bl + bw / 2 - vw / 2 + 'px', '--opening-y0': bt + bh / 2 - vh / 2 + 'px'
      });
    });
    motionKit.track(section, 'top top', 'top -100%', progress => section.classList.toggle('is-staged', progress > 0.0005));
  });

  // scene-script:visit
  motionKit.scene('visit', () => {
    const track = document.querySelector('#visit .vi__track');
    const steps = [...track.querySelectorAll('.vi__step')];
    let marks = [];
    motionKit.measure(() => { marks = steps.map(step => (step.offsetTop + step.querySelector('.vi__num').offsetHeight / 2) / track.offsetHeight); });
    track.classList.add('is-pending');
    motionKit.track(track, 'top 62%', 'bottom 62%', progress => steps.forEach((step, i) => step.classList.toggle('is-done', progress >= marks[i] - 0.001)));
  });

  // scene-script:reviews
  motionKit.scene('reviews', () => {
    const viewport = document.querySelector('#reviews [data-loop-row]');
    const row = viewport.querySelector('[data-8b-items]');
    [...row.children].forEach(item => {
      const copy = item.cloneNode(true);
      copy.setAttribute('aria-hidden', 'true');
      copy.inert = true;
      row.append(copy);
    });
    viewport.classList.add('is-looping');
  });
}
