import { dom } from "./dom.js";
import { getCopy } from "./lang.js";
import { reducedMotion } from "./motion.js";

const EASING = "cubic-bezier(0.22, 1, 0.36, 1)";

let clicks = 0;
let bumpAnimation = null;

function render(animate) {
    if (clicks === 0) {
        dom.counterPill.classList.remove("visible");
        return;
    }

    const copy = getCopy();
    dom.counterNum.textContent = String(clicks);

    if (copy) {
        const { phrases } = copy;
        dom.counterLabel.textContent = phrases[(clicks - 1) % phrases.length];
    }

    dom.counterPill.classList.add("visible");

    if (!animate || reducedMotion.matches) return;

    if (bumpAnimation) bumpAnimation.cancel();
    bumpAnimation = dom.counterNum.animate(
        [
            { transform: "scale(1)" },
            { transform: "scale(1.24)", offset: 0.35 },
            { transform: "scale(1)" }
        ],
        { duration: 360, easing: EASING }
    );
}

export function addCheer() {
    clicks += 1;
    render(true);
}

export function refreshCounter() {
    render(false);
}
