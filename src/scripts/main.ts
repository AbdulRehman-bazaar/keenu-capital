// Page script entry point.
import { initFlutes } from "./flutes";
import { initOrb } from "./orb";
import { initDialogs, initHeader, initLearnMore, initReveal } from "./ui";

document.documentElement.classList.add("js");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

initFlutes();
initHeader();
initReveal(reduceMotion);
initLearnMore();
initDialogs();
initOrb();
