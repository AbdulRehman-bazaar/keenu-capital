// Fluted-glass strips behind the hero and footer. Each strip shows the same gradient, magnified
// and shifted, so it looks refracted through ribbed glass. Rebuilt on resize.

const RESIZE_DELAY_MS = 120;

function build(host: HTMLElement): void {
  const w = host.clientWidth;
  const h = host.clientHeight;
  const frag = document.createDocumentFragment();
  for (let x = 0, i = 0; x < w; i++) {
    // pseudo-random but stable widths between ~28px and ~64px
    const r = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
    const sw = Math.round(28 + r * 36);
    const scale = 1.25 + r * 0.5;
    const bw = w * scale;
    const center = x + sw / 2;
    const raw = center - center * scale - x - sw * (0.4 + r * 0.8);
    // keep the strip fully covered by its magnified gradient
    const bx = Math.min(0, Math.max(raw, sw - bw));
    const el = document.createElement("div");
    el.className = "flute";
    el.style.width = `${sw}px`;
    el.style.backgroundSize = `${bw}px ${h * (1 + r * 0.06)}px`;
    el.style.backgroundPosition = `${bx}px ${-r * h * 0.03}px`;
    frag.appendChild(el);
    x += sw;
  }
  host.replaceChildren(frag);
}

/** Fills every [data-flutes] host and keeps it in step with the window width. */
export function initFlutes(): void {
  const hosts = [...document.querySelectorAll<HTMLElement>("[data-flutes]")];
  hosts.forEach(build);
  let timer: ReturnType<typeof setTimeout> | undefined;
  let lastWidth = window.innerWidth;
  window.addEventListener("resize", () => {
    // phones fire resize when the address bar hides; only rebuild when the width changes
    if (window.innerWidth === lastWidth) return;
    lastWidth = window.innerWidth;
    clearTimeout(timer);
    timer = setTimeout(() => hosts.forEach(build), RESIZE_DELAY_MS);
  });
}
