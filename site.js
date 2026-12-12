const toggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('#mobile-menu');
const header = document.querySelector('.site-header');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const desktop = matchMedia('(min-width: 52.01rem)');

if (toggle && menu && header) {
  let position = 0;
  let velocity = 0;
  let target = 0;
  let frame = 0;
  let previousTime = 0;
  const omega = 25;
  const paint = () => menu.style.setProperty('--menu-progress', String(Math.max(0, Math.min(1, position))));
  const settle = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    previousTime = 0;
    position = target;
    velocity = 0;
    paint();
    menu.hidden = target === 0;
  };
  const step = time => {
    const dt = previousTime ? Math.min((time - previousTime) / 1000, .032) : 1 / 60;
    previousTime = time;
    // Re-target the current presentation position and velocity with an exact
    // critically damped update. Rapid toggles do not restart from an endpoint.
    const displacement = position - target;
    const blend = velocity + omega * displacement;
    const decay = Math.exp(-omega * dt);
    position = target + (displacement + blend * dt) * decay;
    velocity = (velocity - omega * blend * dt) * decay;
    paint();
    if (Math.abs(position - target) < .001 && Math.abs(velocity) < .01) settle();
    else frame = requestAnimationFrame(step);
  };
  const setOpen = open => {
    target = open ? 1 : 0;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    menu.inert = !open;
    if (open) menu.hidden = false;
    if (reduceMotion.matches) settle();
    else if (!frame) frame = requestAnimationFrame(step);
  };
  toggle.addEventListener('click', () => setOpen(target === 0));
  menu.addEventListener('click', event => {
    if (event.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && target === 1) {
      setOpen(false);
      toggle.focus();
    }
  });
  document.addEventListener('pointerdown', event => {
    if (target === 1 && !header.contains(event.target)) setOpen(false);
  });
  document.addEventListener('focusin', event => {
    if (target === 1 && !header.contains(event.target)) setOpen(false);
  });
  desktop.addEventListener('change', event => {
    if (event.matches) { setOpen(false); settle(); }
  });
  reduceMotion.addEventListener('change', () => { if (reduceMotion.matches) settle(); });
}
