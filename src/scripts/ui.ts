// Small page behaviours: the header turning solid, reveal-on-scroll, the "Learn more" panel and
// the complaints dialog.

/** Switches the header to its solid style before the logo reaches the white glow. */
export function initHeader(): void {
  const header = document.getElementById("header");
  if (!header) return;
  const hero = document.querySelector<HTMLElement>(".hero");
  const onScroll = (): void => {
    const threshold = hero ? hero.offsetHeight * 0.4 : 80;
    header.classList.toggle("is-scrolled", window.scrollY > threshold);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

/** Fades .reveal elements in as they scroll into view, staggering siblings. */
export function initReveal(reduceMotion: boolean): void {
  const items = [...document.querySelectorAll<HTMLElement>(".reveal")];
  const groups = new Map<Element | null, number>();
  for (const el of items) {
    const index = groups.get(el.parentElement) ?? 0;
    el.style.setProperty("--d", `${index * 0.08}s`);
    groups.set(el.parentElement, index + 1);
  }

  if (reduceMotion || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-in"));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("is-in");
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
  items.forEach((el) => observer.observe(el));
}

/** Opens and closes the About panel. */
export function initLearnMore(): void {
  const button = document.querySelector<HTMLButtonElement>(".learn-more");
  const panel = document.getElementById("about-details");
  const label = button?.querySelector(".learn-more-label");
  if (!button || !panel || !label) return;
  button.addEventListener("click", () => {
    const open = button.getAttribute("aria-expanded") !== "true";
    button.setAttribute("aria-expanded", String(open));
    panel.classList.toggle("is-open", open);
    panel.inert = !open;
    label.textContent = open ? "Show less" : "Learn more";
  });
}

/** Wires [data-open="<dialog id>"] buttons to their dialogs. */
export function initDialogs(): void {
  for (const trigger of document.querySelectorAll<HTMLElement>("[data-open]")) {
    const dialog = document.getElementById(trigger.dataset.open ?? "");
    if (!(dialog instanceof HTMLDialogElement)) continue;
    trigger.addEventListener("click", () => dialog.showModal());
    dialog.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", () => dialog.close()));
    // a click on the backdrop (outside the card) closes it
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener("close", () => trigger.focus());
  }
}
