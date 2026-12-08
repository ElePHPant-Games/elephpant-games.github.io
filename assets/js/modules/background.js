import { dom } from "./dom.js";
import { reducedMotion } from "./motion.js";

const PARTICLE_COUNT = 44;
const LINK_DISTANCE = 115;
const REPEL_RADIUS = 130;
const BLUE_RGB = "137, 180, 248";
const ORANGE_RGB = "245, 130, 32";

const canvas = dom.canvas;
const context = canvas.getContext("2d");

const view = { width: 0, height: 0 };
const mouse = { x: 0, y: 0, active: false };
const particles = [];
const bursts = [];

function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    view.width = window.innerWidth;
    view.height = window.innerHeight;
    canvas.width = Math.round(view.width * dpr);
    canvas.height = Math.round(view.height * dpr);
    canvas.style.width = `${view.width}px`;
    canvas.style.height = `${view.height}px`;
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
}

class AmbientParticle {
    constructor() {
        this.reset(true);
    }

    reset(initial) {
        this.x = Math.random() * view.width;
        this.y = initial ? Math.random() * view.height : view.height + 20;
        this.vx = (Math.random() - 0.5) * 0.35;
        this.vy = -(0.18 + Math.random() * 0.35);
        this.radius = 1.4 + Math.random() * 2.2;
        this.isOrange = Math.random() < 0.22;
        this.alpha = 0.2 + Math.random() * 0.45;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;

        if (mouse.active) {
            const dx = this.x - mouse.x;
            const dy = this.y - mouse.y;
            const distance = Math.hypot(dx, dy);

            if (distance < REPEL_RADIUS && distance > 0) {
                const force = (REPEL_RADIUS - distance) / REPEL_RADIUS;
                this.x += (dx / distance) * force * 1.1;
                this.y += (dy / distance) * force * 1.1;
            }
        }

        if (this.y < -20 || this.x < -20 || this.x > view.width + 20) {
            this.reset(false);
        }
    }

    draw() {
        const color = this.isOrange ? ORANGE_RGB : BLUE_RGB;
        context.beginPath();
        context.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        context.fillStyle = `rgba(${color}, ${this.alpha})`;
        context.fill();
    }
}

class ClickBurst {
    constructor(x, y) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 2.0 + Math.random() * 4.2;

        this.x = x;
        this.y = y;
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed - 0.8;
        this.size = 2.4 + Math.random() * 3.2;
        this.life = 1;
        this.decay = 0.018 + Math.random() * 0.014;
        this.isOrange = Math.random() < 0.5;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.vy += 0.06;
        this.vx *= 0.98;
        this.life -= this.decay;
    }

    draw() {
        if (this.life <= 0) return;

        const color = this.isOrange ? ORANGE_RGB : BLUE_RGB;
        context.beginPath();
        context.arc(this.x, this.y, this.size * this.life, 0, Math.PI * 2);
        context.fillStyle = `rgba(${color}, ${this.life * 0.88})`;
        context.fill();
    }
}

function drawParticleLinks() {
    for (let i = 0; i < particles.length; i += 1) {
        const a = particles[i];

        for (let j = i + 1; j < particles.length; j += 1) {
            const b = particles[j];
            const dx = a.x - b.x;
            const dy = a.y - b.y;
            const distance = Math.hypot(dx, dy);

            if (distance >= LINK_DISTANCE) continue;

            context.beginPath();
            context.moveTo(a.x, a.y);
            context.lineTo(b.x, b.y);
            context.strokeStyle = `rgba(${BLUE_RGB}, ${(1 - distance / LINK_DISTANCE) * 0.11})`;
            context.lineWidth = 1;
            context.stroke();
        }
    }
}

export function renderBackground() {
    context.clearRect(0, 0, view.width, view.height);

    for (const particle of particles) {
        particle.update();
        particle.draw();
    }

    drawParticleLinks();

    for (let i = bursts.length - 1; i >= 0; i -= 1) {
        const burst = bursts[i];
        burst.update();
        burst.draw();
        if (burst.life <= 0) bursts.splice(i, 1);
    }
}

export function spawnBurst(x, y, count = 20) {
    for (let i = 0; i < count; i += 1) {
        bursts.push(new ClickBurst(x, y));
    }
}

export function initBackground() {
    resizeCanvas();

    for (let i = 0; i < PARTICLE_COUNT; i += 1) {
        particles.push(new AmbientParticle());
    }

    window.addEventListener(
        "resize",
        () => {
            resizeCanvas();
            if (reducedMotion.matches) renderBackground();
        },
        { passive: true }
    );

    window.addEventListener(
        "mousemove",
        (event) => {
            mouse.x = event.clientX;
            mouse.y = event.clientY;
            mouse.active = true;
        },
        { passive: true }
    );

    document.addEventListener("mouseleave", () => {
        mouse.active = false;
    });
}
