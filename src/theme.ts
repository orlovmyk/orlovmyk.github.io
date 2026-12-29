type Option = { id: string; label: string; swatch?: string; light?: string };
type Group = { key: "accent" | "bg" | "pattern"; title: string; options: Option[] };

const groups: Group[] = [
  {
    key: "accent",
    title: "Color",
    options: [
      { id: "green", label: "Green", swatch: "#39ff88", light: "#0b7a35" },
      { id: "amber", label: "Amber", swatch: "#ffb000", light: "#a35200" },
      { id: "cyan", label: "Cyan", swatch: "#22d3ee", light: "#00708a" },
      { id: "white", label: "White", swatch: "#f0f0f0", light: "#111111" },
      { id: "red", label: "Red", swatch: "#ff5252", light: "#c0182b" },
      { id: "violet", label: "Violet", swatch: "#a78bfa", light: "#6d28d9" },
    ],
  },
  {
    key: "bg",
    title: "Background",
    options: [
      { id: "default", label: "Near black", swatch: "#030805" },
      { id: "black", label: "Pure black", swatch: "#000000" },
      { id: "charcoal", label: "Charcoal", swatch: "#16191c" },
      { id: "navy", label: "Deep navy", swatch: "#061230" },
      { id: "white", label: "White", swatch: "#ffffff" },
    ],
  },
  {
    key: "pattern",
    title: "Pattern",
    options: [
      { id: "grid", label: "Grid" },
      { id: "dots", label: "Dots" },
      { id: "none", label: "None" },
    ],
  },
];

const root = document.documentElement;

export function themeMarkup(): string {
  const body = groups
    .map((g) => {
      const btns = g.options
        .map((o) => {
          const pressed = root.dataset[g.key] === o.id;
          const attrs = `type="button" data-group="${g.key}" data-value="${o.id}" aria-pressed="${pressed}"`;
          if (!o.swatch) return `<button class="popt txt" ${attrs}>${o.label}</button>`;
          const style = `--sw:${o.swatch};${o.light ? `--sw-l:${o.light};` : ""}`;
          const cls = g.key === "accent" ? "sw sw-accent" : "sw sw-bg";
          return `<button class="popt ${cls}" ${attrs} style="${style}" aria-label="${o.label}" title="${o.label}"></button>`;
        })
        .join("");
      return `<div class="pgroup"><p class="label" id="pg-${g.key}">${g.title}</p><div class="popts" role="group" aria-labelledby="pg-${g.key}">${btns}</div></div>`;
    })
    .join("");
  return `<details class="picker"><summary><span>display</span><span class="ind" aria-hidden="true"></span></summary><div class="picker-body">${body}</div></details>`;
}

export function initTheme(): void {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  const buttons = document.querySelectorAll<HTMLButtonElement>(".popt");
  buttons.forEach((b) => {
    b.addEventListener("click", () => {
      const { group, value } = b.dataset;
      if (!group || !value) return;
      root.dataset[group] = value;
      buttons.forEach((o) => {
        if (o.dataset.group === group) o.setAttribute("aria-pressed", String(o === b));
      });
      if (meta) meta.content = getComputedStyle(root).getPropertyValue("--bg").trim();
      window.dispatchEvent(new Event("themechange"));
    });
  });
}
