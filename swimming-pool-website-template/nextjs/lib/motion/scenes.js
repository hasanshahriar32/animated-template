// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:sessions
  motionKit.scene('sessions', () => {
    const section = document.getElementById('sessions');
    const pin = section.querySelector('.ss-pin');
    const lanes = [...section.querySelectorAll('.ss-lane')];
    const pace = [.52, .74, 1, .64, .86];
    motionKit.measure(() => {
      motionKit.set(section, { '--sessions-h': `${pin.getBoundingClientRect().height}px` });
      lanes.forEach((lane, i) => {
        const width = lane.querySelector('.ss-track').clientWidth, size = lane.querySelector('.ss-swimmer').offsetWidth;
        motionKit.set(lane, { '--sessions-pace': pace[i % pace.length], '--sessions-travel': `${size + 24 - width}px`, '--sessions-from': (size / 2 + 12) / width });
      });
    });
  });

  // scene-script:club
  motionKit.scene('club', () => {
    const list = document.querySelector('#club .cl-steps');
    const steps = [...list.querySelectorAll('.cl-step')];
    const photos = steps.map(step => step.querySelector('.cl-photo'));
    motionKit.measure(() => {
      const spots = photos.map((photo, i) => ({ x: steps[i].offsetLeft + photo.offsetLeft + photo.offsetWidth / 2, y: steps[i].offsetTop + photo.offsetTop + photo.offsetHeight / 2 }));
      photos.forEach((photo, i) => {
        const x = i ? spots[i - 1].x - spots[i].x : 0, y = i ? spots[i - 1].y - spots[i].y : list.offsetHeight;
        motionKit.set(photo, { '--club-x': `${x}px`, '--club-y': `${y}px`, '--club-peak': `${Math.min(y, 0) - 90}px` });
      });
    });
  });

  // scene-script:deck
  motionKit.scene('deck', () => {
    const section = document.getElementById('deck');
    const room = section.querySelector('.dk-room'), stage = section.querySelector('.dk-stage');
    const word = section.querySelector('.dk-letters'), photo = section.querySelector('.dk-window');
    let letters = [], centres = [], size = 1, home = 0, travel = 0;
    const measure = () => {
      size = photo.offsetWidth;
      home = photo.offsetLeft + size / 2;
      centres = letters.map(letter => letter.offsetLeft + letter.offsetWidth / 2);
      travel = (document.documentElement.clientWidth - stage.offsetWidth) / 2 + photo.offsetLeft + size + 40;
      motionKit.set(section, { '--deck-h': `${stage.getBoundingClientRect().height}px`, '--deck-travel': `${travel}px` });
    };
    motionKit.measure(measure);
    motionKit.track(room, 'center 100%', 'center 0%', progress => {
      if (!letters.length) {
        letters = [...word.querySelectorAll('.c')];
        if (!letters.length) return;
        measure();
      }
      const x = home - travel * (1 - progress);
      const fade = Math.min(1, progress * 8, (1 - progress) * 7);
      letters.forEach((letter, i) => {
        const dx = centres[i] - x;
        const bump = Math.exp(-((dx / (size * .85)) ** 2)) * fade;
        motionKit.set(letter, { translate: `0px ${-bump * size * .62}px`, rotate: `${bump * (dx < 0 ? -16 : 16)}deg` });
      });
    });
  });

  // scene-script:kiosk
  motionKit.scene('kiosk', () => {
    const section = document.getElementById('kiosk');
    const wrap = section.querySelector('.ks-wrap'), source = section.querySelector('.ks-feature__photo');
    const items = [...section.querySelectorAll('.ks-chain > li')];
    const within = element => {
      let x = 0, y = 0, node = element;
      while (node && node !== wrap) { x += node.offsetLeft; y += node.offsetTop; node = node.offsetParent; }
      return { x: x + element.offsetWidth / 2, y: y + element.offsetHeight / 2 };
    };
    motionKit.measure(() => {
      const from = within(source);
      items.forEach(item => {
        const to = within(item);
        motionKit.set(item, { '--kiosk-x': `${from.x - to.x}px`, '--kiosk-y': `${from.y - to.y}px` });
      });
    });
  });

  // scene-script:visit
  motionKit.scene('visit', () => {
    const board = document.querySelector('#visit .vs-board');
    const tiles = [...board.querySelectorAll('.vs-tile')];
    motionKit.measure(() => {
      const cx = board.offsetWidth / 2, cy = board.offsetHeight / 2;
      const reach = Math.min(board.offsetWidth, innerHeight) * .22;
      tiles.forEach((tile, i) => {
        const dx = tile.offsetLeft + tile.offsetWidth / 2 - cx, dy = tile.offsetTop + tile.offsetHeight / 2 - cy;
        const d = Math.hypot(dx, dy) || 1;
        motionKit.set(tile, {
          '--visit-x': `${dx / d * reach}px`,
          '--visit-y': `${Math.abs(dy / d) * reach * .6 + reach * .45}px`,
          '--visit-tilt': `${(i % 2 ? 1 : -1) * (8 + (i % 3) * 4)}deg`,
          '--visit-lag': i % 3
        });
      });
    });
  });
}
