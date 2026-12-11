// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:squads
  motionKit.scene("squads", () => {
  const deck = document.querySelector('#squads .squads__deck');
    const cards = [...deck.querySelectorAll('.squads__card')];
    motionKit.measure(() => {
      motionKit.set(deck, { '--squads-deck-h': deck.offsetHeight + 'px' });
      cards.forEach(card => motionKit.set(card, { '--squads-x': deck.offsetWidth / 2 - (card.offsetLeft + card.offsetWidth / 2) + 'px' }));
    });
  });

  // scene-script:week
  motionKit.scene("week", () => {
    const section = document.getElementById('week');
    const stage = section.querySelector('.week__stage'), rail = section.querySelector('.week__rail');
    const room = document.createElement('div'), space = document.createElement('div');
    room.className = 'week-stage-room'; space.className = 'week-stage-room-space'; space.setAttribute('aria-hidden', 'true');
    stage.before(room); room.append(stage, space);
    const bigs = [...section.querySelectorAll('.week__big')].map(big => ({ big, card: big.closest('.week__day') }));
    const clamp = (low, high, value) => Math.min(high, Math.max(low, value));
    motionKit.measure(() => {
      const distance = Math.max(0, rail.scrollWidth - stage.clientWidth), half = stage.clientWidth / 2, left = motionKit.box(stage).x;
      motionKit.set(section, { '--week-distance': distance + 'px' });
      bigs.forEach(({ big, card }) => {
        const start = motionKit.box(card).x - left + card.offsetWidth / 2, rest = clamp(start - distance, start, half);
        const at = travelled => clamp(-1.6, 1.6, (start - travelled - rest) / half) * -card.offsetWidth * .32;
        const a = clamp(0, distance, start - rest - 1.6 * half), b = Math.max(a + 1, clamp(0, distance, start - rest + 1.6 * half));
        motionKit.set(big, { '--week-big-a': a + 'px', '--week-big-b': b + 'px', '--week-big-from': at(a) + 'px', '--week-big-to': at(b) + 'px' });
      });
    });
  });

  // scene-script:coaches
  motionKit.scene("coaches", () => {
  const rows = [...document.querySelectorAll('#coaches .coaches__row')].map(row => ({ name: row.querySelector('.coaches__name'), first: row.querySelector('.coaches__first'), last: row.querySelector('.coaches__last') }));
    motionKit.measure(() => rows.forEach(({ name, first, last }) => {
      motionKit.set(first, { '--coaches-first-x': name.offsetWidth / 2 - (first.offsetLeft + first.offsetWidth) - 8 + 'px' });
      motionKit.set(last, { '--coaches-last-x': name.offsetWidth / 2 - last.offsetLeft + 8 + 'px' });
    }));
  });

  // scene-script:join
  motionKit.scene("join", () => {
  const list = document.querySelector('#join .join__steps');
    const steps = [...list.querySelectorAll('.join__step')].map(step => ({ step, number: step.querySelector('.join__num') }));
    motionKit.measure(() => {
      motionKit.set(list, { '--join-h': list.offsetHeight + 'px' });
      steps.forEach(({ step, number }) => motionKit.set(number, {
        '--join-x': list.offsetWidth / 2 - (step.offsetLeft + number.offsetLeft + number.offsetWidth / 2) + 'px',
        '--join-y': list.offsetHeight / 2 - (step.offsetTop + number.offsetTop + number.offsetHeight / 2) + 'px'
      }));
    });
  });

  // scene-script:contact
  motionKit.scene("contact", () => {
    const rows = [...document.querySelectorAll('#contact .contact__row')];
    const copy = text => { const el = text.cloneNode(true); el.setAttribute('aria-hidden', 'true'); return el; };
    rows.forEach(row => { const text = row.querySelector('.contact__text'); row.prepend(copy(text)); row.append(copy(text)); });
    motionKit.measure(() => rows.forEach(row => {
      motionKit.set(row, { '--contact-lead': '0px' });
      motionKit.set(row, { '--contact-lead': -(row.querySelector('.contact__text:not([aria-hidden])').offsetLeft - row.offsetLeft) + 'px' });
    }));
  });
}
