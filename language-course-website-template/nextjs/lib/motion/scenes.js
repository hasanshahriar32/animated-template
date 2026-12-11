// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:opening
  motionKit.scene('opening', () => {
    const section = document.getElementById('opening');
    const head = section.querySelector('.op__head');
    const bubbles = [...section.querySelectorAll('.op__bubble')];
    const statement = section.querySelector('.op__statement');
    const centre = node => {
      let x = node.offsetWidth / 2, y = node.offsetHeight / 2;
      for (let n = node; n && n !== section; n = n.offsetParent) { x += n.offsetLeft; y += n.offsetTop; }
      return { x, y };
    };
    motionKit.measure(() => {
      const walker = document.createTreeWalker(statement, NodeFilter.SHOW_TEXT);
      let words = 0;
      while (walker.nextNode()) words += walker.currentNode.data.split(/\s+/).filter(Boolean).length;
      const opened = centre(head);
      motionKit.set(section, { '--opening-length': Math.max(0.72 + 0.012 * (words - 1), 0.48 + 0.05 * (bubbles.length - 1)) });
      bubbles.forEach(bubble => {
        const at = centre(bubble);
        motionKit.set(bubble, { '--opening-x': `${opened.x - at.x}px`, '--opening-y': `${opened.y - head.offsetHeight * 0.22 - at.y}px` });
      });
    });
  });

  // scene-script:voices
  motionKit.scene('voices', () => {
    const section = document.getElementById('voices');
    const board = section.querySelector('.vo__board');
    const pad = section.querySelector('.vo__pad');
    const notes = [...section.querySelectorAll('.vo__note')];
    const centre = node => {
      let x = node.offsetWidth / 2, y = node.offsetHeight / 2;
      for (let n = node; n && n !== board; n = n.offsetParent) { x += n.offsetLeft; y += n.offsetTop; }
      return { x, y };
    };
    motionKit.measure(() => {
      const to = centre(pad);
      notes.forEach(note => {
        const at = centre(note);
        motionKit.set(note, { '--voices-x': `${to.x - at.x}px`, '--voices-y': `${to.y - at.y}px` });
      });
    });
  });

  // scene-script:trips
  motionKit.scene('trips', () => {
    const section = document.getElementById('trips');
    const stage = section.querySelector('.tr__stage');
    const track = section.querySelector('.tr__track');
    const trips = [...section.querySelectorAll('.tr__trip')];
    const turned = Math.cos(50 * Math.PI / 180) + Math.sin(50 * Math.PI / 180);
    motionKit.measure(() => {
      let end = 0;
      trips.forEach(trip => {
        const stamp = trip.querySelector('.tr__stamp');
        const right = trip.offsetLeft + trip.offsetWidth;
        end = Math.max(end, right + parseFloat(getComputedStyle(track).paddingRight), trip.offsetLeft + stamp.offsetLeft + stamp.offsetWidth * (1 + 2.4 * turned) / 2);
        motionKit.set(trip, { '--trips-from': (motionKit.box(trip).x - 0.96 * innerWidth) / (0.34 * innerWidth) });
      });
      const travel = Math.max(0, Math.round(end - track.offsetLeft) - stage.clientWidth);
      motionKit.set(section, { '--trips-travel': `${travel}px`, '--trips-per': travel / (0.34 * innerWidth) });
    });
  });
}
