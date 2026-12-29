import "./style.css";
import { content } from "./content";
import { startWireframe } from "./wireframe";
import { initTheme, themeMarkup } from "./theme";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const c = content;
document.title = c.title;

const thumb = `
<svg class="thumb" viewBox="0 0 320 200" role="img" aria-label="Wireframe sketch of an office desk with a monitor">
  <g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round">
    <path d="M20 150h280M30 150v34M290 150v34" opacity=".6"/>
    <rect x="105" y="42" width="110" height="72" rx="3"/>
    <rect x="115" y="52" width="90" height="52" opacity=".5"/>
    <path d="M160 114v22M135 136h50"/>
    <path d="M122 140h76v10h-76z" opacity=".6"/>
    <path d="M125 66h36M125 76h56M125 86h28" opacity=".7"/>
    <circle cx="262" cy="46" r="22" stroke-dasharray="2 4" opacity=".6"/>
    <path d="M262 46V32M262 46l9 5" opacity=".8"/>
    <path d="M40 100h26v50H40zM46 108h14M46 118h14" opacity=".5"/>
    <path d="M52 100c-8-10 2-18 0-26 8 6 10 16 0 26z" opacity=".5"/>
  </g>
  <g fill="none" stroke="currentColor" stroke-width="1" opacity=".5">
    <path d="M6 14V6h8M314 14V6h-8M6 186v8h8M314 186v8h-8"/>
  </g>
  <text x="228" y="22" fill="currentColor" font-size="9" opacity=".7">SHIFT CLOCK</text>
</svg>`;

const clusterThumb = `
<svg class="thumb" viewBox="0 0 320 200" role="img" aria-label="Wireframe sketch of a Kubernetes control plane connected to worker nodes">
  <g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round">
    <path d="M92 24l62.4 30.4 16 67.2-43.2 54.4h-70.4l-43.2-54.4 16-67.2z"/>
    <path d="M92 24v64M29.6 54.4L92 88l62.4-33.6M13.6 121.6L92 88l78.4 33.6M56.8 176L92 88l35.2 88" opacity=".45"/>
    <circle cx="92" cy="88" r="10" opacity=".8"/>
    <path d="M157 66L236 36M165 100H236M168 112L236 164" stroke-dasharray="3 4" opacity=".6"/>
    <rect x="236" y="22" width="60" height="28" rx="2"/>
    <rect x="236" y="86" width="60" height="28" rx="2"/>
    <rect x="236" y="150" width="60" height="28" rx="2"/>
    <path d="M244 30h22M244 40h14M244 94h22M244 104h14M244 158h22M244 168h14" opacity=".6"/>
  </g>
  <g fill="none" stroke="currentColor" stroke-width="1" opacity=".5">
    <path d="M6 14V6h8M314 14V6h-8M6 186v8h8M314 186v8h-8"/>
  </g>
  <text x="196" y="194" fill="currentColor" font-size="9" opacity=".7">k3s · ARGO CD</text>
</svg>`;

document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
<a class="skip" href="#main">Skip to content</a>
<div class="ruler" aria-hidden="true"></div>
${themeMarkup()}
<header class="hero frame">
  <div class="hero-text">
    <p class="label">// ${esc(c.handle)}</p>
    <h1>${esc(c.name)}</h1>
    <p class="role">${esc(c.role)}<span class="cursor" aria-hidden="true">_</span></p>
    <nav class="hero-nav" aria-label="Sections">
      <a href="#about">about</a><a href="#links">links</a><a href="#graveyard">graveyard</a>
    </nav>
  </div>
  <div class="hero-art">
    <canvas id="wire" aria-label="Rotating wireframe icosahedron" role="img"></canvas>
    <span class="callout" aria-hidden="true">ICOSA · 12V / 30E</span>
  </div>
</header>
<main id="main">
  <section id="about" class="frame" aria-labelledby="about-h">
    <p class="label">01 / about</p>
    <h2 id="about-h">What I do</h2>
    <p class="lead">${esc(c.about)}</p>
    <ul class="focus">${c.focus.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
    <details class="fold stack-fold">
      <summary>
        <span class="sum-text">Full stack</span>
        <span class="ind" aria-hidden="true"></span>
      </summary>
      <div class="fold-body">
        <div class="stack">
          ${c.stack
            .map(
              (g) =>
                `<div class="stack-group"><h4>${esc(g.title)}</h4><ul>${g.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul></div>`,
            )
            .join("")}
        </div>
      </div>
    </details>
  </section>
  <section id="links" class="frame" aria-labelledby="links-h">
    <details class="fold" data-nav-open open>
      <summary>
        <span class="sum-text">
          <span class="label">02 / links</span>
          <h2 id="links-h">Find me</h2>
        </span>
        <span class="ind" aria-hidden="true"></span>
      </summary>
      <div class="fold-body">
        <ul class="links">
          ${c.links
            .map(
              (l) =>
                `<li><a href="${esc(l.href)}" rel="noopener"><span>${esc(l.label)}</span><span class="dim">${esc(l.handle)}</span></a></li>`,
            )
            .join("")}
        </ul>
      </div>
    </details>
  </section>
  <section id="graveyard" class="frame" aria-labelledby="graveyard-h">
    <p class="label">03 / graveyard</p>
    <h2 id="graveyard-h">Graveyard</h2>
    <div class="game">
      <div class="game-art">${thumb}</div>
      <div>
        <h3 class="game-name">${esc(c.game.name)}</h3>
        <p class="lead">${esc(c.game.description)}</p>
        <p class="actions">
          <a class="btn primary" href="${esc(c.game.playUrl)}" rel="noopener">▶ Play</a>
          <a class="btn" href="${esc(c.game.sourceUrl)}" rel="noopener">Source</a>
        </p>
      </div>
    </div>
    <div class="game game-sep">
      <div class="game-art">${clusterThumb}</div>
      <div>
        <h3 class="game-name">${esc(c.playground.name)}</h3>
        <p class="lead">${esc(c.playground.description)}</p>
        <p class="actions">
          <a class="btn" href="${esc(c.playground.sourceUrl)}" rel="noopener">Source</a>
        </p>
      </div>
    </div>
  </section>
</main>
<footer>
  <span>© ${new Date().getFullYear()} ${esc(c.name)}</span>
</footer>
`;

const openFor = (hash: string) => {
  const id = decodeURIComponent(hash.replace(/^#/, ""));
  if (!id) return null;
  const target = document.getElementById(id);
  const fold = target?.matches("section") ? target.querySelector<HTMLDetailsElement>("details.fold[data-nav-open]") : null;
  if (fold) fold.open = true;
  return target;
};

document.querySelectorAll<HTMLAnchorElement>(".hero-nav a").forEach((a) => {
  a.addEventListener("click", (e) => {
    const target = openFor(a.getAttribute("href") ?? "");
    if (target && location.hash === a.getAttribute("href")) {
      e.preventDefault();
      target.scrollIntoView();
    }
  });
});
window.addEventListener("hashchange", () => openFor(location.hash));
const initial = openFor(location.hash);
if (initial) initial.scrollIntoView();

initTheme();
startWireframe(document.querySelector<HTMLCanvasElement>("#wire")!);
