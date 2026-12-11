// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:wildlife
  motionKit.scene("wildlife", () => {
  const sentence = document.querySelector('#wildlife .wl__sentence');
    for (const node of [...sentence.childNodes]) {
      if (node.nodeType !== Node.TEXT_NODE) continue;
      const words = document.createDocumentFragment();
      for (const piece of node.data.split(/(\s+)/)) {
        if (!piece) continue;
        if (/^\s+$/.test(piece)) { words.append(piece); continue; }
        const word = document.createElement('span');
        word.className = 'wl__word';
        word.textContent = piece;
        words.append(word);
      }
      node.replaceWith(words);
    }
    let steps = 0;
    sentence.querySelectorAll('.wl__word, .wl__pill').forEach((item, index) => {
      motionKit.set(item, { '--i': index });
      steps = Math.max(steps, index + (item.classList.contains('wl__pill') ? 6 : 2.5));
    });
    motionKit.set(sentence, { '--wildlife-steps': steps });
  });

  // scene-script:seasons
  motionKit.scene("seasons", () => {
  const stage = document.querySelector('#seasons .ss__pin'), track = stage.querySelector('.ss__track');
    const room = document.createElement('div'), space = document.createElement('div');
    room.className = 'ss-pin-room'; space.className = 'ss-pin-room-space'; space.setAttribute('aria-hidden', 'true');
    stage.before(room); room.append(stage, space);
    motionKit.measure(() => motionKit.set(room, { '--seasons-travel': `${Math.max(0, track.scrollWidth - stage.clientWidth)}px` }));
  });

  // scene-script:contact
  motionKit.scene("contact", () => {
  const section = document.getElementById('contact');
    motionKit.track(section, 'top 90%', 'top 20%', progress => section.toggleAttribute('data-settled', progress >= 0.5));
  });
}
