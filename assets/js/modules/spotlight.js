import { dom } from "./dom.js";

export function initSpotlight() {
    dom.card.addEventListener(
        "pointermove",
        (event) => {
            const rect = dom.card.getBoundingClientRect();
            dom.card.style.setProperty("--mouse-x", `${event.clientX - rect.left}px`);
            dom.card.style.setProperty("--mouse-y", `${event.clientY - rect.top}px`);
        },
        { passive: true }
    );
}
