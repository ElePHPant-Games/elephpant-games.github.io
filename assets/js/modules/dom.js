const byId = (id) => document.getElementById(id);

export const dom = {
    html: document.documentElement,
    card: byId("mainCard"),
    logo: byId("logoFree"),
    logoPulse: byId("logoPulse"),
    logoAura: byId("logoAura"),
    pulseRing: byId("pulseRing"),
    badge: byId("badgeText"),
    subtitle: byId("subtitleText"),
    cheerBtn: byId("cheerBtn"),
    cheerLabel: byId("cheerBtnLabel"),
    rights: byId("footerRights"),
    year: byId("year"),
    counterPill: byId("counterPill"),
    counterNum: byId("counterNum"),
    counterLabel: byId("counterLabel"),
    langButtons: Array.from(document.querySelectorAll(".lang-btn")),
    canvas: byId("bgCanvas")
};
