/* kokoslab portfolio template v1
   Each page defines window.CONFIG before loading this file; this script builds the page from it.
   In text fields, *word* becomes an accented italic word. */
(function () {
  const C = window.CONFIG;
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const rich = (s) => esc(s).replace(/\*(.+?)\*/g, "<em>$1</em>");
  const $ = (id) => document.getElementById(id);

  // theme
  const t = C.theme || {};
  const r = document.documentElement.style;
  for (const [k, v] of Object.entries(t)) r.setProperty("--" + k, v);

  document.title = `${C.name} · ${C.role}`;
  const desc = document.querySelector('meta[name="description"]');
  if (desc) desc.content = C.hero.intro;

  // demo banner
  if (C.demo) {
    $("demo").innerHTML = `${esc(C.demo.text)} <a href="${esc(C.demo.link)}" target="_blank" rel="noopener">${esc(C.demo.linkText)}</a>`;
  } else $("demo").remove();

  const first = C.name.split(" ")[0];
  const initials = C.name.split(" ").map((w) => w[0]).join("").slice(0, 2);

  $("logo").innerHTML = `${esc(first)}<span>.</span>`;
  $("mail").href = `mailto:${C.email}`;

  // hero
  $("hero").innerHTML = `
    <div class="wrap">
      <div class="eyebrow rv"><span class="dot"></span>${esc(C.hero.status)} · ${esc(C.location)}</div>
      <h1 class="rv">${rich(C.hero.title)}</h1>
      <div class="hero-foot">
        <p class="rv">${rich(C.hero.intro)}</p>
        <div class="hero-actions rv">
          <a class="btn" href="#work">See selected work →</a>
          <a class="btn ghost" href="mailto:${esc(C.email)}">Say hello</a>
        </div>
      </div>
      <div class="stats rv">${C.stats.map((s) => `<div><b>${esc(s.value)}</b><span>${esc(s.label)}</span></div>`).join("")}</div>
    </div>`;

  // work
  const mock = (kind) => kind === "phone"
    ? `<div class="mock phone"><div class="body"><div class="l h"></div><div class="l m"></div><div class="row"><div class="tile"></div><div class="tile"></div></div><div class="pill" style="width:100%"></div></div></div>`
    : `<div class="mock"><div class="bar"><i></i><i></i><i></i></div><div class="body"><div class="l h"></div><div class="l m"></div><div class="l s"></div><div class="row"><div class="tile"></div><div class="tile"></div><div class="tile"></div></div><div class="pill"></div></div></div>`;
  $("work-list").innerHTML = C.work.map((w) => `
    <a class="case rv" href="${esc(w.link || "#contact")}" style="--c1:${w.colors[0]};--c2:${w.colors[1]};--c3:${w.colors[2]}">
      <div class="shot">${mock(w.device)}</div>
      <div class="meta">
        <div><h3>${esc(w.title)}</h3><p>${esc(w.summary)}</p></div>
        <div class="tags">${w.tags.map((x) => `<span>${esc(x)}</span>`).join("")}</div>
      </div>
    </a>`).join("");

  $("svc-list").innerHTML = C.services.map((s, i) => `
    <div class="svc rv"><span class="n">0${i + 1}</span><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div>`).join("");

  $("process-list").innerHTML = C.process.map((s) => `
    <div class="step rv"><h4>${esc(s.title)}</h4><p>${esc(s.text)}</p></div>`).join("");

  // about
  $("about-body").innerHTML = `
    <div class="portrait rv">${esc(initials)}<small>${esc(C.about.photoNote || "")}</small></div>
    <div class="rv">
      <span class="label">About</span>
      <h2>${rich(C.about.title)}</h2>
      ${C.about.paragraphs.map((p) => `<p>${rich(p)}</p>`).join("")}
      <div class="tools">${C.about.tools.map((x) => `<span>${esc(x)}</span>`).join("")}</div>
    </div>`;

  // contact
  $("contact-body").innerHTML = `
    <h2>${rich(C.contact.title)}</h2>
    <p>${esc(C.contact.text)}</p>
    <a class="btn" href="mailto:${esc(C.email)}">${esc(C.email)}</a>
    <div class="socials">${C.socials.map((s) => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)} ↗</a>`).join("")}</div>`;

  $("foot").innerHTML = `<span>© ${new Date().getFullYear()} ${esc(C.name)}</span><span>${esc(C.role)} · ${esc(C.location)}</span>`;

  // sticky nav border + reveal
  const nav = document.querySelector(".nav");
  addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 10), { passive: true });
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12 });
  document.querySelectorAll(".rv").forEach((el) => io.observe(el));
})();
