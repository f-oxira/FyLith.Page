/* FyLith website — small progressive enhancement layer.
   Without JavaScript every page is a complete document: navigation works,
   FAQ items open natively (<details>), and the home showcase tabs fall back to
   plain stacked sections. */
(() => {
  "use strict";

  /* ---------- Home showcase tabs (WAI-ARIA tabs pattern) ---------- */
  const tabGroups = document.querySelectorAll("[data-tabs]");

  tabGroups.forEach((group) => {
    const tablist = group.querySelector('[role="tablist"]');
    const tabs = Array.from(group.querySelectorAll('[role="tab"]'));
    const panels = Array.from(group.querySelectorAll('[role="tabpanel"]'));

    if (!tablist || tabs.length === 0 || panels.length === 0) return;

    const activate = (tab, moveFocus) => {
      tabs.forEach((t) => {
        const selected = t === tab;
        t.setAttribute("aria-selected", String(selected));
        t.tabIndex = selected ? 0 : -1;
      });
      panels.forEach((panel) => {
        panel.hidden = panel.id !== tab.getAttribute("aria-controls");
      });
      if (moveFocus) tab.focus();
    };

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => activate(tab, false));
      tab.addEventListener("keydown", (event) => {
        const keys = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: tabs.length - 1 };
        if (!(event.key in keys)) return;
        event.preventDefault();
        const next = (keys[event.key] + tabs.length) % tabs.length;
        activate(tabs[next], true);
      });
    });

    group.setAttribute("data-ready", "true");
    activate(tabs.find((t) => t.getAttribute("aria-selected") === "true") || tabs[0], false);
  });
})();
