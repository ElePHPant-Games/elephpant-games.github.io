import { dom } from "./modules/dom.js";
import { reducedMotion } from "./modules/motion.js";
import { initLang, setLanguage, onLanguageChange } from "./modules/lang.js";
import { addCheer, refreshCounter } from "./modules/counter.js";
import { initBackground, renderBackground, spawnBurst } from "./modules/background.js";
import { updateFloat, resetFloat, playPulse, logoCenter } from "./modules/logo.js";
import { initSpotlight } from "./modules/spotlight.js";

let frameId = 0;

function frame(now) {
    updateFloat(now);
    renderBackground();
    frameId = requestAnimationFrame(frame);
}

function startAnimation() {
    if (reducedMotion.matches) {
        renderBackground();
        return;
    }
    frameId = requestAnimationFrame(frame);
}

function stopAnimation() {
    if (!frameId) return;
    cancelAnimationFrame(frameId);
    frameId = 0;
}

function cheer(origin) {
    addCheer();

    if (reducedMotion.matches) return;

    playPulse();
    const point = origin || logoCenter();
    spawnBurst(point.x, point.y);
}

function bindEvents() {
    dom.langButtons.forEach((button) => {
        button.addEventListener("click", () => setLanguage(button.dataset.lang));
    });

    dom.logo.addEventListener("click", (event) => {
        const rect = dom.logo.getBoundingClientRect();
        cheer({
            x: event.clientX || rect.left + rect.width / 2,
            y: event.clientY || rect.top + rect.height / 2
        });
    });

    dom.cheerBtn.addEventListener("click", () => {
        cheer(logoCenter());
    });

    reducedMotion.addEventListener("change", (event) => {
        stopAnimation();

        if (event.matches) {
            resetFloat();
            renderBackground();
        } else {
            startAnimation();
        }
    });
}

async function bootstrap() {
    bindEvents();
    initBackground();
    initSpotlight();
    onLanguageChange(refreshCounter);

    dom.year.textContent = String(new Date().getFullYear());
    startAnimation();

    try {
        await initLang();
    } catch (error) {
        console.error("Failed to initialise translations:", error);
    }
}

bootstrap();
