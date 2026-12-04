(() => {
  const P = window.PROFILE;
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // ---------- Basics ----------
  document.title = `${P.name} | Developer Portfolio`;
  $("#heroName").textContent = P.name;
  $("#logoName").textContent = P.name.split(" ")[0].toLowerCase();
  $("#footName").textContent = P.name;
  $("#year").textContent = new Date().getFullYear();
  $("#tagline").textContent = P.tagline;
  $("#avatar").src = `https://avatars.githubusercontent.com/${P.githubUser}?s=460`;
  if (P.resumeUrl) { const r = $("#resumeBtn"); r.href = P.resumeUrl; r.hidden = false; }

  const c = P.contact;
  const links = [
    c.github && ["GitHub", c.github],
    c.linkedin && ["LinkedIn", c.linkedin],
    c.twitter && ["Twitter", c.twitter],
    c.email && ["Email", `mailto:${c.email}`],
  ].filter(Boolean);
  $("#socials").innerHTML = links.map(([n, u]) =>
    `<a href="${esc(u)}" target="_blank" rel="noopener">${n}</a>`).join("");
  $("#contactLinks").innerHTML =
    (c.linkedin ? `<a class="btn primary" href="${esc(c.linkedin)}" target="_blank" rel="noopener">Connect on LinkedIn ↗</a>` : "") +
    (c.email ? `<a class="btn ${c.linkedin ? "" : "primary"}" href="mailto:${esc(c.email)}">Say hello ✉</a>` : "") +
    links.filter(([n]) => n !== "Email" && n !== "LinkedIn").map(([n, u]) =>
      `<a class="btn ghost" href="${esc(u)}" target="_blank" rel="noopener">${n}</a>`).join("");
  // Hero "Get in touch" goes straight to LinkedIn
  if (c.linkedin) {
    const g = document.querySelector('.hero .cta a[href="#contact"]');
    if (g) { g.href = c.linkedin; g.target = "_blank"; g.rel = "noopener"; }
  }

  // ---------- Typing effect ----------
  const el = $("#typed");
  let ri = 0, ci = 0, del = false;
  (function tick() {
    const word = P.roles[ri % P.roles.length];
    el.textContent = word.slice(0, ci);
    if (!del && ci === word.length) { del = true; return setTimeout(tick, 1600); }
    if (del && ci === 0) { del = false; ri++; }
    ci += del ? -1 : 1;
    setTimeout(tick, del ? 40 : 85);
  })();

  // ---------- About ----------
  $("#aboutText").innerHTML = P.about.map((p) => `<p>${esc(p)}</p>`).join("") +
    (P.location ? `<p class="mono accent">📍 ${esc(P.location)}</p>` : "");
  $("#stats").innerHTML = P.stats.map((s) =>
    `<div class="stat"><b>${esc(s.value)}</b><span>${esc(s.label)}</span></div>`).join("");

  // ---------- Skills ----------
  $("#skillGrid").innerHTML = Object.entries(P.skills).map(([g, list]) =>
    `<div class="card"><h4>${esc(g)}</h4><div class="chips">${
      list.map((s) => `<span class="chip">${esc(s)}</span>`).join("")}</div></div>`).join("");

  // ---------- Timeline ----------
  $("#timeline").innerHTML =
    P.experience.map((e) => `
      <div class="tl-item card">
        <div class="tl-head"><h4>${esc(e.role)} <span>@ ${esc(e.company)}</span></h4>
        <span class="tl-period">${esc(e.period)}</span></div>
        <ul>${e.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
      </div>`).join("") +
    P.education.map((e) => `
      <div class="tl-item card edu">
        <div class="tl-head"><h4>🎓 ${esc(e.degree)} <span>@ ${esc(e.school)}</span></h4>
        <span class="tl-period">${esc(e.period)}</span></div>
        ${e.note ? `<p class="muted">${esc(e.note)}</p>` : ""}
      </div>`).join("");

  // ---------- Awards & Feedback ----------
  const awards = P.awards || [], feedback = P.feedback || [];
  if (!awards.length && !feedback.length) document.querySelector("#awards").hidden = true;
  $("#awardGrid").innerHTML = awards.map((a) => `
    <article class="award card">
      ${a.image ? `<button class="award-img" data-img="${esc(a.image)}" aria-label="View certificate">
        <img src="${esc(a.image)}" alt="${esc(a.title)} certificate" loading="lazy"><span>View certificate ⤢</span></button>` : ""}
      <div class="award-body">
        <div class="award-head"><span class="award-icon">${esc(a.icon)}</span>
          ${a.year ? `<span class="tl-period">${esc(a.year)}</span>` : ""}</div>
        <h4>${esc(a.title)}</h4>
        <small class="mono accent">${esc(a.org)}</small>
        <p>${esc(a.desc)}</p>
      </div>
    </article>`).join("");
  $("#feedbackList").innerHTML = feedback.map((f) => `
    <article class="feedback card${(f.projects || []).length ? "" : " solo"}">
      <div class="fb-quote">
        <blockquote>“${esc(f.quote)}”</blockquote>
        <p class="fb-by"><b>${esc(f.name)}</b> · ${esc(f.title)} <span class="mono muted">· ${esc(f.date)}</span></p>
      </div>
      <div class="fb-projects">${(f.projects || []).map((p) => `
        <div class="fb-proj"><h5>${esc(p.name)}</h5><span class="tl-period">${esc(p.period)}</span><p>${esc(p.text)}</p></div>`).join("")}
      </div>
    </article>`).join("");

  const lb = $("#lightbox");
  $("#awardGrid").addEventListener("click", (e) => {
    const b = e.target.closest(".award-img"); if (!b) return;
    lb.querySelector("img").src = b.dataset.img; lb.showModal();
  });
  lb.addEventListener("click", () => lb.close());

  // ---------- Recommendations ----------
  const recos = P.recommendations || [];
  if (!recos.length) document.querySelector("#recommendations").hidden = true;
  $("#recoGrid").innerHTML = recos.map((r) => `
    <figure class="reco card">
      <blockquote>“${esc(r.text)}”</blockquote>
      <figcaption>
        ${r.photo
          ? `<img class="reco-init" src="${esc(r.photo)}" alt="${esc(r.name)}" loading="lazy">`
          : `<span class="reco-init">${esc(r.name.split(" ").map((w) => w[0]).join("").slice(0, 2))}</span>`}
        <span><b>${esc(r.name)}</b><small>${esc(r.title)}</small><small class="mono">${esc(r.relation)}</small></span>
      </figcaption>
    </figure>`).join("");

  // ---------- Projects ----------
  let projects = P.projects.map((p) => ({ ...p, featured: true }));
  let current = "All";
  $("#moreRepos").href = `https://github.com/${P.githubUser}?tab=repositories`;

  function renderFilters() {
    const cats = ["All", ...new Set(projects.map((p) => p.category))];
    $("#filters").innerHTML = cats.map((k) =>
      `<button class="${k === current ? "on" : ""}" data-cat="${esc(k)}">${esc(k)}</button>`).join("");
  }
  function renderProjects() {
    const list = current === "All" ? projects : projects.filter((p) => p.category === current);
    $("#projectGrid").innerHTML = list.map((p) => `
      <article class="project card">
        <div class="top"><span class="folder">${p.featured ? "★" : "📁"}</span>
          <span class="links">
            ${p.repo ? `<a href="${esc(p.repo)}" target="_blank" rel="noopener">Code</a>` : ""}
            ${p.live ? `<a href="${esc(p.live)}" target="_blank" rel="noopener">Live ↗</a>` : ""}
          </span></div>
        <h4>${esc(p.name)}</h4>
        <p>${esc(p.desc || "No description yet.")}</p>
        <div class="meta">${(p.tech || []).map(esc).join(" · ")}${p.stars ? ` · ★ ${p.stars}` : ""}</div>
      </article>`).join("");
  }
  $("#filters").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    current = b.dataset.cat; renderFilters(); renderProjects();
  });
  renderFilters(); renderProjects();

  // Append live public repos not already featured
  fetch(`https://api.github.com/users/${P.githubUser}/repos?per_page=100&sort=updated`)
    .then((r) => (r.ok ? r.json() : []))
    .then((repos) => {
      const have = new Set(projects.map((p) => p.name.toLowerCase()));
      const hide = new Set((P.hideRepos || []).map((s) => s.toLowerCase()));
      repos.filter((r) => !r.fork && !have.has(r.name.toLowerCase()) && !hide.has(r.name.toLowerCase()))
        .forEach((r) => projects.push({
          name: r.name, category: "GitHub", desc: r.description,
          tech: r.language ? [r.language] : [], repo: r.html_url,
          live: r.homepage || "", stars: r.stargazers_count,
        }));
      renderFilters(); renderProjects();
    })
    .catch(() => {});

  // ---------- Theme ----------
  $("#themeBtn").addEventListener("click", () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) {}
  });

  // ---------- Mobile menu ----------
  $("#menuBtn").addEventListener("click", () => $("#menu").classList.toggle("open"));
  $("#menu").addEventListener("click", (e) => { if (e.target.tagName === "A") $("#menu").classList.remove("open"); });

  // ---------- Scroll reveal + active nav ----------
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) en.target.classList.add("show");
  }), { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((n) => io.observe(n));

  const navLinks = [...document.querySelectorAll("#menu a")];
  const spy = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) navLinks.forEach((a) =>
      a.classList.toggle("active", a.getAttribute("href") === `#${en.target.id}`));
  }), { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("section[id]").forEach((s) => spy.observe(s));
})();
