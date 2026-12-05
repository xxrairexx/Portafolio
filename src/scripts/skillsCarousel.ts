// Carrusel infinito de habilidades: avance continuo, pausa con clic/espacio y aceleración con botones o flechas.
interface Elements {
  carousel: HTMLElement;
  viewport: HTMLElement;
  belt: HTMLElement;
  group: HTMLElement;
  status: HTMLElement;
}

const CRUISE_SPEED = 0.032; // píxeles por milisegundo
const BOOST_FACTOR = 6;
const BOOST_MS = 1000;
const SWIPE_PX = 32;
const HOLD_KEYS = [' ', 'Enter'];

export function initSkillsCarousel() {
  const carousel = document.querySelector<HTMLElement>('#skills .carousel');
  const viewport = carousel?.querySelector<HTMLElement>('.viewport');
  const belt = viewport?.querySelector<HTMLElement>('.belt');
  const group = belt?.querySelector<HTMLElement>('ul');
  const status = document.querySelector<HTMLElement>('#skills [data-status]');
  if (!carousel || !viewport || !belt || !group || !status) return;

  run({ carousel, viewport, belt, group, status });
}

function run({ carousel, viewport, belt, group, status }: Elements) {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = motion.matches;
  let width = 0;
  let offset = 0;
  let speed = CRUISE_SPEED;
  let boostDirection = 1;
  let boostUntil = 0;
  let lastFrame = 0;
  let frame = 0;
  let visible = false;

  function paint() {
    if (!width) return;
    offset = ((offset % width) + width) % width;
    belt.style.transform = `translateX(${offset - width}px)`;
  }

  function tick(time: number) {
    const elapsed = lastFrame ? Math.min(time - lastFrame, 64) : 0;
    const boosting = time < boostUntil;
    if (paused && !boosting) {
      speed = 0;
      return;
    }
    const target = boostDirection * CRUISE_SPEED * (boosting ? BOOST_FACTOR : 1);
    speed += (target - speed) * (1 - Math.exp(-elapsed / 180));
    offset += speed * elapsed;
    lastFrame = time;
    paint();
    frame = requestAnimationFrame(tick);
  }

  function update() {
    cancelAnimationFrame(frame);
    lastFrame = 0;
    if (visible && (!paused || performance.now() < boostUntil) && !document.hidden) {
      frame = requestAnimationFrame(tick);
    }
    viewport.title = paused ? 'Reanudar carrusel' : 'Pausar carrusel';
  }

  function toggle() {
    boostUntil = 0;
    paused = !paused;
    status.textContent = paused ? 'Carrusel pausado' : 'Carrusel en movimiento';
    update();
  }

  function accelerate(direction: number, held = false) {
    if (paused && performance.now() >= boostUntil) speed = 0;
    boostDirection = direction;
    boostUntil = held ? Infinity : performance.now() + BOOST_MS;
    update();
  }

  function release() {
    if (boostUntil !== Infinity) return;
    boostUntil = 0;
    update();
  }

  new ResizeObserver(() => {
    const next = group.getBoundingClientRect().width;
    if (width) offset *= next / width;
    width = next;
    paint();
  }).observe(group);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  }).observe(viewport);

  window.addEventListener('blur', release);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) release();
    update();
  });
  motion.addEventListener('change', () => {
    paused = motion.matches;
    update();
  });

  // Botones de dirección: mantener pulsado acelera, soltar vuelve al ritmo normal.
  carousel.querySelectorAll<HTMLButtonElement>('[data-direction]').forEach((button) => {
    const direction = Number(button.dataset.direction);
    button.onpointerdown = (event) => {
      if (!event.isPrimary || event.button !== 0) return;
      button.setPointerCapture(event.pointerId);
      accelerate(direction, true);
    };
    button.onlostpointercapture = release;
    button.onpointercancel = release;
    button.onpointerup = release;
    button.onblur = release;
    button.onkeydown = (event) => {
      if (!HOLD_KEYS.includes(event.key)) return;
      event.preventDefault();
      if (!event.repeat) accelerate(direction, true);
    };
    button.onkeyup = (event) => {
      if (HOLD_KEYS.includes(event.key)) {
        event.preventDefault();
        release();
      }
    };
    button.onclick = (event) => {
      if (event.detail === 0) accelerate(direction);
    };
  });

  // Arrastre/clic sobre el carril.
  let startX = 0;
  let swiped = false;
  viewport.onpointerdown = (event) => {
    startX = event.clientX;
    swiped = false;
  };
  viewport.onpointerup = (event) => {
    const delta = event.clientX - startX;
    swiped = Math.abs(delta) > SWIPE_PX;
    if (swiped) accelerate(Math.sign(delta));
  };
  viewport.onclick = () => {
    if (!swiped) toggle();
  };
  viewport.onkeydown = (event) => {
    if (![...HOLD_KEYS, 'ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    if (event.repeat) return;
    if (event.key.startsWith('Arrow')) accelerate(event.key === 'ArrowRight' ? 1 : -1, true);
    else toggle();
  };
  viewport.onkeyup = (event) => {
    if (event.key.startsWith('Arrow')) release();
  };
  viewport.onblur = release;
}
