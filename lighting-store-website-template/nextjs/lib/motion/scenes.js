// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:rooms
  motionKit.scene('rooms', () => {
    const section = document.getElementById('rooms');
    const track = section.querySelector('.rm-track');
    const rooms = [...track.querySelectorAll('.rm-room')];
    rooms.forEach(room => room.querySelectorAll('.rm-room__squiggle path').forEach(path => motionKit.set(path, { '--rooms-dash': Math.ceil(path.getTotalLength()) + 2 })));
    motionKit.measure(() => {
      const view = document.documentElement.clientWidth;
      const travel = Math.max(0, track.scrollWidth - view);
      const pin = Math.round(travel * 0.85);
      const perPixel = travel ? pin / travel : 0;
      motionKit.set(section, { '--rooms-travel': travel + 'px', '--rooms-pin': pin + 'px' });
      rooms.forEach(room => {
        const from = room.offsetLeft - view * 0.78;
        const to = room.offsetLeft + room.offsetWidth / 2 - view * 0.5;
        const start = Math.max(0, from) * perPixel;
        motionKit.set(room, { '--rooms-from': start + 'px', '--rooms-to': Math.max(start + 1, to * perPixel) + 'px', '--rooms-lit-from': Math.max(0, -from / (to - from)) });
      });
    });
  });

  // scene-script:makers
  motionKit.scene('makers', () => {
    const names = [...document.querySelectorAll('#makers .mk-name')];
    const pen = document.createElement('canvas').getContext('2d');
    motionKit.measure(() => names.forEach(name => {
      const style = getComputedStyle(name);
      const span = weight => { pen.font = weight + ' ' + style.fontSize + ' ' + style.fontFamily; return pen.measureText(name.textContent).width; };
      motionKit.set(name, { '--makers-wide': (span(700) / span(300)).toFixed(4) });
    }));
  });

  // scene-script:repairs
  motionKit.scene('repairs', () => {
    const section = document.getElementById('repairs');
    const frame = section.querySelector('.rp-frame');
    const line = section.querySelector('.rp-line');
    motionKit.measure(() => motionKit.set(line, {
      '--repairs-line-left': frame.offsetLeft + 'px',
      '--repairs-line-top': frame.offsetTop + 'px',
      '--repairs-line-width': (innerWidth >= 900 ? section.clientWidth - frame.offsetLeft : frame.offsetWidth) + 'px',
      '--repairs-line-travel': frame.offsetHeight + 'px'
    }));
  });
}
