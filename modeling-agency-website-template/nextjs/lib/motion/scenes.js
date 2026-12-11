// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:board
  motionKit.scene('board', () => {
    const section = document.getElementById('board');
    const names = section.querySelector('.bd-names');
    const items = [...section.querySelectorAll('.bd-item')];
    const count = Math.min(items.length, section.querySelectorAll('.bd-photo').length);
    const wide = matchMedia('(min-width: 901px)');
    let active = -1;
    const follow = whenWide => progress => {
      if (wide.matches !== whenWide) return;
      const index = progress > 0 && progress < 1 ? Math.min(count - 1, Math.floor(progress * count)) : -1;
      if (index === active) return;
      active = index;
      items.forEach((item, i) => item.classList.toggle('is-on', i === index));
    };
    motionKit.track(names, 'top 50%', 'bottom 50%', follow(true));
    motionKit.track(names, 'top 80%', 'bottom 80%', follow(false));
  });

  // scene-script:develop
  motionKit.scene('develop', () => {
    const sheet = document.querySelector('#develop .dv-sheet');
    const frames = [...sheet.querySelectorAll('.dv-frame')];
    motionKit.measure(() => frames.forEach(frame => motionKit.set(frame, {
      '--develop-pile-x': `${sheet.clientWidth / 2 - (frame.offsetLeft + frame.offsetWidth / 2)}px`,
      '--develop-pile-y': `${sheet.clientHeight / 2 - (frame.offsetTop + frame.offsetHeight / 2)}px`
    })));
  });

  // scene-script:shows
  motionKit.scene('shows', () => {
    const section = document.getElementById('shows');
    const pin = section.querySelector('.sh-pin');
    const view = section.querySelector('.sh-view');
    const track = section.querySelector('.sh-track');
    const cards = [...track.querySelectorAll('.m-card')];
    motionKit.measure(() => {
      motionKit.set(pin, { '--sh-dist': `${Math.max(0, track.scrollWidth - view.clientWidth + 2 * parseFloat(getComputedStyle(view).paddingLeft))}px` });
      const span = track.scrollWidth || 1;
      cards.forEach(card => motionKit.set(card, { '--shows-at': Math.min(0.85, Math.max(0, (card.offsetLeft - view.clientWidth * 0.55) / span)) }));
    });
  });

  // scene-script:network
  motionKit.scene('network', () => {
    const rows = [...document.querySelectorAll('#network .nw-row')].map(row => ({ row, city: row.querySelector('.nw-city'), tag: row.querySelector('.nw-tag') }));
    motionKit.measure(() => rows.forEach(({ row, city, tag }) => motionKit.set(row, { '--network-tag-from': `${city.offsetLeft - tag.offsetLeft}px` })));
  });
}
