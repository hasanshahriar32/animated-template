// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:rule
  motionKit.scene('rule', () => {
    const line = document.querySelector('#rule .rule__line');
    const words = [...line.querySelectorAll('.rule__word')];
    words.forEach((word, index) => motionKit.set(word, { '--rule-side': index % 2 ? -1 : 1 }));
    motionKit.measure(() => {
      motionKit.set(line, { '--rule-line-w': `${line.offsetWidth}px` });
      words.forEach(word => motionKit.set(word, { '--rule-word-w': `${word.offsetWidth}px` }));
    });
  });

  // scene-script:pies
  motionKit.scene('pies', () => {
    const list = document.querySelector('#pies .pies__list');
    const cards = [...list.querySelectorAll('.pie')];
    const fan = [-12, 7, -4, 13, -8, 10];
    cards.forEach((card, index) => motionKit.set(card, { '--pies-fan': `${fan[index % fan.length] * 1.3}deg` }));
    motionKit.measure(() => {
      const centre = list.offsetLeft + list.offsetWidth / 2;
      cards.forEach(card => motionKit.set(card, { '--pies-x': `${centre - card.offsetLeft - card.offsetWidth / 2}px` }));
    });
  });
}
