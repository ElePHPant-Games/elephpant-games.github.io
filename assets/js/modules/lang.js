import { dom } from "./dom.js";

const STORAGE_KEY = "elephpant_lang";
const DEFAULT_LANG = "en";
const LANGS = ["en", "ru"];

let translations = {};
let currentLang = DEFAULT_LANG;
const listeners = new Set();

export function getCurrentLang() {
    return currentLang;
}

export function getCopy() {
    return translations[currentLang];
}

export function onLanguageChange(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
}

function readStoredLang() {
    try {
        return localStorage.getItem(STORAGE_KEY);
    } catch {
        return null;
    }
}

function persistLang(lang) {
    try {
        localStorage.setItem(STORAGE_KEY, lang);
    } catch {
        /* Storage may be unavailable (private mode, quota, disabled). */
    }
}

async function loadTranslations() {
    const entries = await Promise.all(
        LANGS.map(async (lang) => {
            const url = new URL(`../../lang/${lang}.json`, import.meta.url);
            const response = await fetch(url);

            if (!response.ok) {
                throw new Error(`Unable to load translations for "${lang}" (${response.status}).`);
            }

            return [lang, await response.json()];
        })
    );

    return Object.fromEntries(entries);
}

export function setLanguage(lang) {
    if (!translations[lang]) return;

    currentLang = lang;
    const copy = translations[lang];

    dom.html.lang = lang;
    document.title = copy.pageTitle;
    dom.badge.textContent = copy.badge;
    dom.subtitle.textContent = copy.subtitle;
    dom.cheerLabel.textContent = copy.cheerBtn;
    dom.rights.textContent = copy.rights;

    dom.langButtons.forEach((button) => {
        const isActive = button.dataset.lang === lang;
        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
    });

    persistLang(lang);
    listeners.forEach((listener) => listener(lang));
}

export async function initLang() {
    translations = await loadTranslations();

    const storedLang = readStoredLang();
    setLanguage(translations[storedLang] ? storedLang : DEFAULT_LANG);
}
