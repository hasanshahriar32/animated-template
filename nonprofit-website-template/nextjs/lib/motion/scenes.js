// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:saturday-strip
  motionKit.scene('saturday-strip', () => {
    const section = document.getElementById('saturday');
    const track = section.querySelector('.saturday__track');
    const row = section.querySelector('.saturday__row');
    motionKit.measure(() => motionKit.set(section, { '--strip-run': `${Math.max(0, row.scrollWidth - document.documentElement.clientWidth)}px` }));
    const ease = 'cubic-bezier(0.25, 1, 0.5, 1)';
    let lastProgress = null, lastY = scrollY, lastTime = performance.now(), leaning = null;
    motionKit.track(track, 'top top', 'bottom bottom', progress => {
      const now = performance.now(), speed = (scrollY - lastY) / Math.max(now - lastTime, 1) * 1000, moved = lastProgress !== null && progress !== lastProgress;
      lastProgress = progress; lastY = scrollY; lastTime = now;
      if (!moved) return;
      const amount = Math.min(1, Math.max(-1, -speed / 2400));
      const current = parseFloat(getComputedStyle(section).getPropertyValue('--saturday-lean')) || 0;
      leaning?.cancel();
      leaning = section.animate([
        { '--saturday-lean': current, easing: ease },
        { '--saturday-lean': current + (amount - current) * 0.746, offset: 0.225, easing: ease },
        { '--saturday-lean': 0 }
      ], 710);
    });
  });

  // scene-script:streets-fill
  motionKit.scene('streets-fill', () => {
    const section = document.getElementById('streets');
    const list = section.querySelector('.streets__names');
    const names = [...list.querySelectorAll('.street')];
    let tops = [];
    const light = () => {
      const line = scrollY + innerHeight * 0.78;
      names.forEach((name, index) => name.classList.toggle('is-lit', tops[index] < line));
    };
    section.setAttribute('data-fill', '');
    motionKit.measure(() => {
      let rowTop = null, inRow = 0;
      tops = names.map(name => {
        const top = motionKit.box(name).y;
        inRow = top === rowTop ? inRow + 1 : 0;
        rowTop = top;
        name.style.transitionDelay = `${inRow * 70}ms`;
        return top;
      });
      light();
    });
    motionKit.track(list, 'top bottom', 'bottom top', light);
  });
}
