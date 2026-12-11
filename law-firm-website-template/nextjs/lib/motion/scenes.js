// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:practice
  motionKit.scene('practice', () => {
    const section = document.getElementById('practice');
    const stack = section.querySelector('.practice__panels');
    const panels = [...stack.querySelectorAll(':scope > .area')];
    const links = panels.map(panel => section.querySelector(`.practice__index a[href="#${panel.id}"]`));
    const starts = {
      split: [[0, 0, 1, .5], [0, .5, 1, .5]],
      skew: [[0, 0, .48, .48, -20], [.52, 0, .48, .48, -20], [0, .52, .48, .48, -20], [.52, .52, .48, .48, -20]],
      halves: [[0, 0, 1, .5], [0, .5, 1, .5]],
      plots: [[.2, .2, .6, .6, 0, 45], [.2, .2, .6, .6, 0, 45], [.2, .2, .6, .6, 0, 45]]
    };
    let offsets = [0];
    motionKit.measure(() => {
      offsets = [0];
      panels.forEach(panel => offsets.push(offsets.at(-1) + panel.offsetHeight + parseFloat(getComputedStyle(panel).marginBottom || 0)));
      panels.forEach((panel, index) => {
        motionKit.set(panel, {
          '--area-stick': `${Math.min(0, window.innerHeight - panel.offsetHeight)}px`,
          '--practice-at': `${offsets[index]}px`,
          '--practice-next': `${offsets[index + 1]}px`
        });
        const unit = panel.querySelector('.area__figure').offsetWidth;
        const rects = starts[panel.dataset.figure] || [];
        panel.querySelectorAll('.area__piece').forEach((piece, number) => {
          const rect = rects[number];
          if (!rect) return;
          const [left, top, width, height, skew = 0, rotation = 0] = rect;
          motionKit.set(piece, {
            '--practice-x': `${(left + width / 2) * unit - (piece.offsetLeft + piece.offsetWidth / 2)}px`,
            '--practice-y': `${(top + height / 2) * unit - (piece.offsetTop + piece.offsetHeight / 2)}px`,
            '--practice-sx': width * unit / piece.offsetWidth,
            '--practice-sy': height * unit / piece.offsetHeight,
            '--practice-skew': `${skew}deg`,
            '--practice-r': `${rotation}deg`
          });
        });
      });
    });
    motionKit.track(stack, 'top 55%', 'bottom 55%', progress => {
      const at = progress * offsets.at(-1);
      links.forEach((link, index) => link?.classList.toggle('is-current', progress > 0 && progress < 1 && at >= offsets[index] && at < offsets[index + 1]));
    });
  });

  // scene-script:people
  motionKit.scene('people', () => {
    const section = document.getElementById('people');
    const hold = section.querySelector('.people__hold');
    const track = section.querySelector('.people__track');
    const travel = () => {
      const style = getComputedStyle(hold);
      return Math.max(0, track.scrollWidth - (hold.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight)));
    };
    motionKit.measure(() => motionKit.set(section, { '--people-travel': `${travel()}px` }));
    track.addEventListener('focusin', event => {
      const card = event.target.closest('.person');
      if (!card) return;
      const length = travel();
      const share = length ? Math.min(1, Math.max(0, (card.offsetLeft + card.offsetWidth - hold.clientWidth / 2) / length)) : 0;
      window.scrollTo({ top: motionKit.box(section).y + length * share, behavior: 'instant' });
    });
  });

  // scene-script:fees
  motionKit.scene('fees', () => {
    const bars = document.querySelectorAll('#fees .mode__bar');
    motionKit.measure(() => bars.forEach(bar => motionKit.set(bar, { '--fees-bar-from': bar.offsetHeight / Math.max(bar.offsetWidth, 1) })));
  });

  // scene-script:contact
  motionKit.scene('contact', () => {
    const fan = document.querySelector('#contact .contact__fan');
    const photos = fan.querySelectorAll(':scope > .contact__photo');
    motionKit.measure(() => photos.forEach(photo => motionKit.set(photo, {
      '--contact-x': `${fan.offsetWidth / 2 - (photo.offsetLeft + photo.offsetWidth / 2)}px`,
      '--contact-y': `${fan.offsetHeight / 2 - (photo.offsetTop + photo.offsetHeight / 2)}px`
    })));
  });
}
