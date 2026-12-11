// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:site-nav-caps
  motionKit.scene('site-nav-caps', () => {
    const nav = document.getElementById('site-nav');
    motionKit.track(document.documentElement, 'top 0%', 'bottom 100%', () => nav.toggleAttribute('data-caps-off', scrollY > 90 && scrollY < document.documentElement.scrollHeight - innerHeight - 1));
  });

  // scene-script:opening-roll
  motionKit.scene('opening-roll', () => {
    const section = document.getElementById('opening');
    const screen = section.querySelector('.op__screen--1');
    const lines = section.querySelectorAll('.op__mline');
    motionKit.measure(() => motionKit.set(section, { '--opening-u': Math.round(screen.offsetHeight * 0.92) / Math.max(1, 0.84 + 0.025 * (lines.length - 1)) }));
  });

  // scene-script:promises-track
  motionKit.scene('promises-track', () => {
    const section = document.getElementById('promises');
    const track = section.querySelector('.pr__track');
    const panels = [...track.querySelectorAll('.pr__panel')];
    motionKit.measure(() => {
      const origin = track.getBoundingClientRect().left;
      let reach = track.offsetWidth;
      panels.forEach(panel => {
        const box = panel.getBoundingClientRect();
        const left = box.left - origin;
        motionKit.set(panel, { '--promises-left': left, '--promises-width': box.width });
        const ghost = panel.querySelector('.pr__ghost');
        if (ghost) reach = Math.max(reach, left + ghost.offsetLeft + ghost.getBoundingClientRect().width + innerWidth * 0.22);
      });
      const distance = Math.max(0, Math.round(reach) - innerWidth);
      const height = section.getBoundingClientRect().height;
      motionKit.set(section, { '--promises-d': distance, '--promises-room': distance + Math.round(height) - height, '--promises-w': innerWidth });
    });
  });

  // scene-script:units-block
  motionKit.scene('units-block', () => {
    const section = document.getElementById('units');
    const list = section.querySelector('.un__faces');
    const faces = [...list.querySelectorAll('.un__face')];
    motionKit.measure(() => {
      const face = faces[0];
      const scale = innerWidth > 900 ? Math.min(1.5, (innerHeight * 0.6) / face.offsetHeight, (innerWidth * 0.34) / face.offsetWidth) : 1;
      const listTop = list.getBoundingClientRect().top - section.getBoundingClientRect().top;
      const distance = Math.round(innerHeight * 2.6);
      const height = section.getBoundingClientRect().height;
      motionKit.set(section, { '--units-d': distance, '--units-room': distance + Math.round(height) - height, '--units-scale': scale, '--units-radius': scale * face.offsetWidth / 2 });
      faces.forEach(item => motionKit.set(item, {
        '--units-dx': list.offsetWidth / 2 - item.offsetLeft - item.offsetWidth / 2,
        '--units-dy': innerHeight * 0.56 - listTop - item.offsetTop - item.offsetHeight / 2
      }));
    });
  });

  // scene-script:move-in-deal
  motionKit.scene('move-in-deal', () => {
    const section = document.getElementById('move-in');
    const wall = section.querySelector('.mv__wall');
    const sheets = [...wall.querySelectorAll('.mv__sheet')];
    motionKit.measure(() => {
      const distance = Math.round(innerHeight * 1.6);
      const wallBox = wall.getBoundingClientRect();
      const sectionTop = section.getBoundingClientRect().top;
      const held = parseFloat(getComputedStyle(wall).translate.split(' ')[1]) || 0;
      const from = Math.round(sectionTop + scrollY + wallBox.top - sectionTop - held + wallBox.height / 2 - innerHeight * 0.54);
      const height = wallBox.height;
      motionKit.set(section, { '--move-in-d': distance, '--move-in-room': distance + Math.round(height) - height, '--move-in-from': from - sectionTop - scrollY });
      sheets.forEach(sheet => motionKit.set(sheet, {
        '--move-in-x': wall.offsetWidth / 2 - sheet.offsetLeft - sheet.offsetWidth / 2,
        '--move-in-y': wall.offsetHeight / 2 - sheet.offsetTop - sheet.offsetHeight / 2
      }));
    });
  });

  // scene-script:extras-drum
  motionKit.scene('extras-drum', () => {
    const section = document.getElementById('extras');
    const drum = section.querySelector('.ex__drum');
    const items = [...drum.querySelectorAll('.ex__item')];
    motionKit.measure(() => {
      const pitch = items.length > 1 ? items[1].offsetTop - items[0].offsetTop : items[0].offsetHeight;
      const radius = innerWidth > 900 ? 190 : 150;
      const distance = Math.round(innerHeight * 2.2);
      const height = section.getBoundingClientRect().height;
      motionKit.set(section, { '--extras-d': distance, '--extras-room': distance + Math.round(height) - height, '--extras-r': radius, '--extras-step': pitch / radius });
      items.forEach(item => motionKit.set(item, { '--extras-mid': drum.offsetHeight / 2 - item.offsetTop - item.offsetHeight / 2 }));
    });
  });
}
