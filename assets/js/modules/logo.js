import { dom } from "./dom.js";

const EASING = "cubic-bezier(0.22, 1, 0.36, 1)";
const SOFT_EASING = "cubic-bezier(0.16, 1, 0.3, 1)";

const floatStart = performance.now();

let pulseAnimation = null;
let ringAnimation = null;
let auraAnimation = null;

export function updateFloat(now) {
    const elapsed = (now - floatStart) * 0.001;
    const offsetY = Math.sin(elapsed * 1.45) * 6.5;
    const tilt = Math.cos(elapsed * 1.45) * 0.35;
    dom.logo.style.transform = `translate3d(0, ${offsetY.toFixed(3)}px, 0) rotate(${tilt.toFixed(3)}deg)`;
}

export function resetFloat() {
    dom.logo.style.transform = "";
}

export function logoCenter() {
    const rect = dom.logo.getBoundingClientRect();
    return {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2
    };
}

export function playPulse() {
    if (pulseAnimation) pulseAnimation.cancel();
    if (ringAnimation) ringAnimation.cancel();
    if (auraAnimation) auraAnimation.cancel();

    pulseAnimation = dom.logoPulse.animate(
        [
            { transform: "scale(1)" },
            { transform: "scale(0.955)", offset: 0.16 },
            { transform: "scale(1.075)", offset: 0.52 },
            { transform: "scale(1)" }
        ],
        { duration: 520, easing: EASING, fill: "none" }
    );

    ringAnimation = dom.pulseRing.animate(
        [
            { opacity: 0.78, transform: "scale(0.88)" },
            { opacity: 0, transform: "scale(1.44)" }
        ],
        { duration: 680, easing: SOFT_EASING, fill: "none" }
    );

    auraAnimation = dom.logoAura.animate(
        [
            { opacity: 0.75, transform: "scale(1)" },
            { opacity: 1, transform: "scale(1.2)", offset: 0.3 },
            { opacity: 0.75, transform: "scale(1)" }
        ],
        { duration: 600, easing: SOFT_EASING, fill: "none" }
    );
}
