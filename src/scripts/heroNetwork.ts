// Red de puntos animada del hero (canvas). Reacciona al puntero y al tema claro/oscuro.
interface Point {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

const LINK_DISTANCE = 120;
const POINTER_DISTANCE = 160;
const POINTER_OFF = -1000;

const THEMES = {
  dark: { rgb: '96, 165, 250', dot: 0.6, link: 0.35, pointer: 0.5, density: 18000, max: 100 },
  light: { rgb: '37, 99, 190', dot: 0.75, link: 0.48, pointer: 0.6, density: 11000, max: 130 },
} as const;

export function initHeroNetwork() {
  const canvas = document.querySelector<HTMLCanvasElement>('[data-hero-network]');
  const section = canvas?.closest('section');
  const context = canvas?.getContext('2d');
  if (!canvas || !section || !context) return;

  run(canvas, section, context);
}

function run(canvas: HTMLCanvasElement, section: HTMLElement, context: CanvasRenderingContext2D) {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const pointer = { x: POINTER_OFF, y: POINTER_OFF };
  let width = 0;
  let height = 0;
  let frame = 0;
  let visible = true;
  let points: Point[] = [];

  const theme = () => (document.documentElement.classList.contains('dark') ? THEMES.dark : THEMES.light);

  function line(color: string, alpha: number, from: Point, toX: number, toY: number) {
    context.strokeStyle = `rgba(${color}, ${alpha})`;
    context.beginPath();
    context.moveTo(from.x, from.y);
    context.lineTo(toX, toY);
    context.stroke();
  }

  function draw() {
    context.clearRect(0, 0, width, height);
    const t = theme();

    for (let i = 0; i < points.length; i++) {
      const p = points[i];
      if (!motion.matches) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;
      }

      context.fillStyle = `rgba(${t.rgb}, ${t.dot})`;
      context.beginPath();
      context.arc(p.x, p.y, 1.8, 0, Math.PI * 2);
      context.fill();

      for (let j = i + 1; j < points.length; j++) {
        const other = points[j];
        const distance = Math.hypot(p.x - other.x, p.y - other.y);
        if (distance < LINK_DISTANCE) {
          line(t.rgb, t.link * (1 - distance / LINK_DISTANCE), p, other.x, other.y);
        }
      }

      const pointerDistance = Math.hypot(p.x - pointer.x, p.y - pointer.y);
      if (pointerDistance < POINTER_DISTANCE) {
        line(t.rgb, t.pointer * (1 - pointerDistance / POINTER_DISTANCE), p, pointer.x, pointer.y);
      }
    }

    if (!motion.matches && visible && !document.hidden) frame = requestAnimationFrame(draw);
  }

  function render() {
    cancelAnimationFrame(frame);
    if (visible && !document.hidden) draw();
  }

  function resize() {
    const bounds = section.getBoundingClientRect();
    width = bounds.width;
    height = bounds.height;
    const scale = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    context.setTransform(scale, 0, 0, scale, 0, 0);

    const t = theme();
    const count = Math.min(t.max, Math.round((width * height) / t.density));
    points = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
    }));
    render();
  }

  section.addEventListener('pointermove', (event) => {
    const bounds = canvas.getBoundingClientRect();
    pointer.x = event.clientX - bounds.left;
    pointer.y = event.clientY - bounds.top;
    if (motion.matches) render();
  });
  section.addEventListener('pointerleave', () => {
    pointer.x = POINTER_OFF;
    pointer.y = POINTER_OFF;
    if (motion.matches) render();
  });

  new ResizeObserver(resize).observe(section);
  new MutationObserver(resize).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['class'],
  });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    render();
  }).observe(section);
  motion.addEventListener('change', render);
  document.addEventListener('visibilitychange', render);
}
