let lang = localStorage.getItem("lang") || "en";
const allTasks = CASES.flatMap((c) => c.tasks.map((t) => ({ ...t, caseRef: c })));
let currentCase = CASES[0];
let currentTask = allTasks[0];
let currentTab = "explain";
const cache = {};
const t = (key) => I18N[lang][key] || I18N.en[key] || "";
const tx = (obj) => (obj ? obj[lang] || obj.en : "");
const esc = (s) => String(s).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));

/* ---------- Language ---------- */
function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.body.classList.toggle("ar", lang === "ar");
  document.getElementById("lang-btn").textContent = lang === "ar" ? "English" : "عربي";
  document.querySelectorAll("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
  renderJourney();
  renderCaseTabs();
  renderCasePanel();
  renderSide();
  renderTask();
}

document.getElementById("lang-btn").addEventListener("click", () => {
  lang = lang === "ar" ? "en" : "ar";
  localStorage.setItem("lang", lang);
  applyLang();
});

/* ---------- Journey ---------- */
function renderJourney() {
  document.getElementById("journey-steps").innerHTML = CASES.map((c) => `
    <button class="journey-step" data-case="${c.id}" style="--c:${c.color}">
      <div class="journey-dot">${c.icon}</div>
      <span class="num">Case ${c.id}</span>
      <h3>${esc(c.title)}</h3>
      <p>${esc(c.paradigm)} · ${c.tasks.length} tasks</p>
    </button>`).join("");
  document.querySelectorAll(".journey-step").forEach((b) => b.addEventListener("click", () => {
    selectCase(+b.dataset.case);
    document.getElementById("cases").scrollIntoView({ behavior: "smooth" });
  }));
}

/* ---------- Cases ---------- */
function renderCaseTabs() {
  document.getElementById("case-tabs").innerHTML = CASES.map((c) => `
    <button class="case-tab ${c === currentCase ? "active" : ""}" data-case="${c.id}" style="--c:${c.color}" role="tab">
      <span class="ico">${c.icon}</span>
      <span><small>Case ${c.id}</small><strong>${esc(c.title)}</strong></span>
    </button>`).join("");
  document.querySelectorAll(".case-tab").forEach((b) => b.addEventListener("click", () => selectCase(+b.dataset.case)));
}

function renderCasePanel() {
  const c = currentCase;
  const panel = document.getElementById("case-panel");
  panel.style.setProperty("--c", c.color);
  panel.innerHTML = `
    <div class="case-hero">
      <div class="case-intro">
        <div class="big">${c.icon}</div>
        <div>
          <h3>Case ${c.id}: ${esc(c.title)}</h3>
          <span class="paradigm">${esc(c.paradigm)}</span>
          <p>${esc(tx(c.story))}</p>
        </div>
      </div>
      <div class="case-art">${CASE_ART[c.id]}</div>
    </div>
    <div class="task-cards">
      ${c.tasks.map((task, i) => `
        <button class="task-card" data-task="${task.id}" style="--i:${i}">
          <span class="tid">Task ${task.id}</span>
          <h4>${esc(task.title)}</h4>
          <p>${esc(tx(task.story))}</p>
          <span class="open">${t("openTask")}</span>
        </button>`).join("")}
    </div>`;
  // restart the fade-in animation
  panel.style.animation = "none"; void panel.offsetWidth; panel.style.animation = "";
  startCaseArt(c.id);
  panel.querySelectorAll(".task-card").forEach((b) => b.addEventListener("click", () => {
    selectTask(b.dataset.task);
    document.getElementById("tasks").scrollIntoView({ behavior: "smooth" });
  }));
}

function selectCase(id) {
  currentCase = CASES.find((c) => c.id === id);
  renderCaseTabs();
  renderCasePanel();
}

/* ---------- Task explorer ---------- */
function renderSide() {
  document.getElementById("explorer-side").innerHTML = CASES.map((c) => `
    <div class="side-group" style="--c:${c.color}">
      <p class="side-title"><i></i>Case ${c.id}</p>
      ${c.tasks.map((task) => `<button class="side-item ${task.id === currentTask.id ? "active" : ""}" data-task="${task.id}"><span>${task.id}</span>${esc(task.title)}</button>`).join("")}
    </div>`).join("");
  document.querySelectorAll(".side-item").forEach((b) => b.addEventListener("click", () => selectTask(b.dataset.task)));
}

function selectTask(id) {
  currentTask = allTasks.find((x) => x.id === id) || allTasks[0];
  document.querySelectorAll(".side-item").forEach((b) => b.classList.toggle("active", b.dataset.task === currentTask.id));
  renderTask();
}

function renderTask() {
  const task = currentTask;
  const c = task.caseRef;
  document.getElementById("ex-case").textContent = `Case ${c.id} · Task ${task.id}`;
  document.getElementById("ex-case").style.color = c.color;
  document.getElementById("ex-title").textContent = task.title;

  document.querySelectorAll(".tab").forEach((b) => b.classList.toggle("active", b.dataset.tab === currentTab));

  const explain = document.getElementById("explain-view");
  const code = document.getElementById("code-view");
  explain.hidden = currentTab !== "explain";
  code.hidden = currentTab === "explain";

  if (currentTab === "explain") {
    explain.innerHTML = `
      <div class="box story wide"><h4>🧭 ${t("hStory")}</h4><p>${esc(tx(task.story))}</p></div>
      <div class="box in">
        <h4><span class="ic">📥</span>${t("hInput")}</h4>
        <p>${esc(tx(task.input))}</p>
        ${task.example ? `<pre data-label="${t("hExample")}">${esc(task.example)}</pre>` : ""}
      </div>
      <div class="box out"><h4><span class="ic">📤</span>${t("hOutput")}</h4><p>${esc(tx(task.output))}</p></div>
      ${task.plot ? `<div class="box wide plot"><h4><span class="ic">📈</span>${t("hPlot")}</h4><img src="${encodeURI(task.plot)}" alt="${esc(task.title)}" loading="lazy" /></div>` : ""}
      <div class="box wide"><h4><span class="ic">⚙️</span>${t("hApproach")}</h4><div class="chips">${task.approaches.map((a) => `<span class="chip">${esc(a)}</span>`).join("")}</div></div>
      <div class="box find wide"><h4><span class="ic">🏆</span>${t("hFinding")}</h4><p>${esc(tx(task.finding))}</p>
        ${task.docFile ? `<a class="doc-link" href="${encodeURI(task.docFile)}" data-doc>📄 ${t("fullReport")} <span class="arr">→</span></a>` : ""}</div>`;
    const link = explain.querySelector("[data-doc]");
    if (link) link.addEventListener("click", (e) => { e.preventDefault(); openReport(task); });
    explain.style.animation = "none"; void explain.offsetWidth; explain.style.animation = "";
  } else {
    showCode();
  }
}

async function load(url) {
  if (cache[url]) return cache[url];
  const res = await fetch(encodeURI(url));
  if (!res.ok) throw new Error(res.status);
  return (cache[url] = await res.text());
}

async function showCode() {
  const el = document.getElementById("ex-code");
  const pathEl = document.getElementById("ex-path");
  const task = currentTask;

  if (currentTab === "code" && task.codeFile === "fragments") {
    pathEl.textContent = "Code fragments F1–F9";
    el.className = "language-cpp";
    el.innerHTML = window.hljs ? hljs.highlight(FRAGMENTS, { language: "cpp" }).value : esc(FRAGMENTS);
    return;
  }

  const [ci, ti] = task.id.split(".");
  const url = currentTab === "code"
    ? task.codeFile || `Case_${ci}/Task_${ti}/main.cpp`
    : task.outFile || `outputs/case${ci}-task${ti}.txt`;
  pathEl.textContent = url;
  el.textContent = "Loading…";
  try {
    const text = await load(url);
    if (task !== currentTask) return;
    if (currentTab === "code") {
      el.className = "language-cpp";
      el.innerHTML = window.hljs ? hljs.highlight(text, { language: "cpp" }).value : esc(text);
    } else {
      el.className = "output";
      el.textContent = text;
    }
  } catch {
    el.textContent = "Could not load this file.";
  }
}

document.querySelectorAll(".tab").forEach((tab) => tab.addEventListener("click", () => {
  currentTab = tab.dataset.tab;
  renderTask();
}));

document.getElementById("copy-btn").addEventListener("click", async (e) => {
  try {
    await navigator.clipboard.writeText(document.getElementById("ex-code").textContent);
    e.target.textContent = t("copied");
  } catch { e.target.textContent = "✗"; }
  setTimeout(() => (e.target.textContent = t("copy")), 1500);
});

/* ---------- Report viewer ---------- */
const reportEl = document.createElement("div");
reportEl.className = "report";
reportEl.hidden = true;
reportEl.innerHTML = `
  <div class="report-backdrop" data-close></div>
  <article class="report-panel" role="dialog" aria-modal="true" aria-labelledby="report-title">
    <div class="report-progress"><i></i></div>
    <header class="report-head">
      <svg class="report-waves" viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 30 Q 75 10 150 30 T 300 30 T 450 30 T 600 30 T 750 30 T 900 30 T 1050 30 T 1200 30 T 1350 30 V60 H0Z" />
        <path d="M0 38 Q 75 22 150 38 T 300 38 T 450 38 T 600 38 T 750 38 T 900 38 T 1050 38 T 1200 38 T 1350 38 V60 H0Z" />
      </svg>
      <span class="report-icon" id="report-icon"></span>
      <div class="report-titles">
        <p class="report-kicker" id="report-kicker"></p>
        <h2 id="report-title"></h2>
      </div>
      <button class="report-close" data-close aria-label="Close">✕</button>
    </header>
    <div class="report-scroll" id="report-scroll">
      <div class="report-layout">
        <nav class="report-toc" id="report-toc"></nav>
        <div class="report-body" id="report-body" dir="ltr"></div>
      </div>
    </div>
  </article>`;
document.body.appendChild(reportEl);

const rScroll = reportEl.querySelector("#report-scroll");
const rBody = reportEl.querySelector("#report-body");
const rToc = reportEl.querySelector("#report-toc");
const rBar = reportEl.querySelector(".report-progress i");
let rLastFocus = null;

function mdToHtml(md) {
  if (window.marked) return marked.parse(md);
  return `<pre>${esc(md)}</pre>`;
}

/* Split the rendered report into one animated card per "## " section. */
function buildSections(html, base) {
  const tmp = document.createElement("div");
  tmp.innerHTML = html;
  const h1 = tmp.querySelector("h1");
  const title = h1 ? h1.textContent : "";
  if (h1) h1.remove();

  const sections = [];
  let cur = { head: null, nodes: [] };
  [...tmp.childNodes].forEach((n) => {
    if (n.nodeName === "H2") { if (cur.head || cur.nodes.some((x) => x.textContent.trim())) sections.push(cur); cur = { head: n, nodes: [] }; }
    else cur.nodes.push(n);
  });
  sections.push(cur);

  const out = sections.map((s, i) => {
    const sec = document.createElement("section");
    sec.className = "r-sec";
    sec.style.setProperty("--d", `${Math.min(i, 4) * 80}ms`);
    let label = "";
    if (s.head) {
      const text = s.head.textContent;
      const m = text.match(/^(\d\.\d)\s*[—-]\s*(.+)$/);
      label = m ? m[2] : text;
      sec.id = m ? `r-${m[1].replace(".", "-")}` : `r-sec-${i}`;
      sec.dataset.task = m ? m[1] : "";
      sec.innerHTML = `<h3>${m ? `<span class="r-badge">${esc(m[1])}</span>` : ""}${esc(label)}</h3>`;
    } else sec.id = `r-sec-${i}`;
    s.nodes.forEach((n) => sec.appendChild(n));
    sec.querySelectorAll("table").forEach((tb) => {
      const wrap = document.createElement("div");
      wrap.className = "r-table";
      tb.replaceWith(wrap);
      wrap.appendChild(tb);
      tb.querySelectorAll("tbody tr").forEach((tr, k) => tr.style.setProperty("--i", k));
    });
    sec.querySelectorAll("a[href]").forEach((a) => { a.target = "_blank"; a.rel = "noopener"; });
    sec.querySelectorAll("img").forEach((img) => {
      img.src = new URL(img.getAttribute("src"), base).href;
      img.loading = "lazy";
      const fig = document.createElement("figure");
      fig.className = "r-fig";
      img.replaceWith(fig);
      fig.appendChild(img);
      if (img.alt) fig.insertAdjacentHTML("beforeend", `<figcaption>${esc(img.alt)}</figcaption>`);
      if (fig.parentElement.tagName === "P" && !fig.parentElement.textContent.trim()) fig.parentElement.replaceWith(fig);
    });
    sec.querySelectorAll("li").forEach((li, k) => li.style.setProperty("--i", k));
    return { el: sec, label, id: sec.id, task: sec.dataset.task };
  });
  return { title, sections: out };
}

async function openReport(task) {
  rLastFocus = document.activeElement;
  const c = task.caseRef;
  reportEl.style.setProperty("--c", c.color);
  reportEl.querySelector("#report-icon").textContent = c.icon;
  reportEl.querySelector("#report-kicker").textContent = `Case ${c.id} · ${t("reportKicker")}`;
  reportEl.querySelector("#report-title").textContent = c.title;
  reportEl.querySelector(".report-close").setAttribute("aria-label", t("reportClose"));
  rBody.innerHTML = `<div class="r-loading"><span></span><span></span><span></span></div>`;
  rToc.innerHTML = "";
  reportEl.hidden = false;
  document.body.classList.add("report-open");
  requestAnimationFrame(() => reportEl.classList.add("open"));
  reportEl.querySelector(".report-close").focus();

  let md;
  try { md = await load(task.docFile); }
  catch { rBody.innerHTML = `<p class="r-fail">${t("reportFail")}</p>`; return; }

  const { title, sections } = buildSections(mdToHtml(md), new URL(encodeURI(task.docFile), location.href));
  if (!sections.some((s) => s.label)) reportEl.querySelector("#report-title").textContent = title || c.title;
  rBody.innerHTML = "";
  sections.forEach((s) => rBody.appendChild(s.el));

  const named = sections.filter((s) => s.label);
  rToc.hidden = named.length < 2;
  rToc.innerHTML = `<p>${t("reportToc")}</p>` + named.map((s) =>
    `<a href="#${s.id}" data-target="${s.id}">${s.task ? `<b>${esc(s.task)}</b>` : "<b>★</b>"}<span>${esc(s.label)}</span></a>`).join("");
  rToc.querySelectorAll("a").forEach((a) => a.addEventListener("click", (e) => {
    e.preventDefault();
    document.getElementById(a.dataset.target).scrollIntoView({ behavior: "smooth", block: "start" });
  }));

  const target = sections.find((s) => s.task === task.id);
  rScroll.scrollTop = 0;
  if (target) {
    target.el.classList.add("here");
    target.el.querySelector("h3").insertAdjacentHTML("beforeend", `<span class="r-here">${t("reportHere")}</span>`);
    setTimeout(() => target.el.scrollIntoView({ behavior: "smooth", block: "start" }), 450);
  }
  onReportScroll();
}

function onReportScroll() {
  const max = rScroll.scrollHeight - rScroll.clientHeight;
  rBar.style.transform = `scaleX(${max > 0 ? rScroll.scrollTop / max : 1})`;
  let active = null;
  const view = rScroll.scrollTop + rScroll.clientHeight;
  rBody.querySelectorAll(".r-sec").forEach((s) => {
    if (s.offsetTop - rScroll.scrollTop < 160) active = s.id;
    if (s.offsetTop < view - 40) s.classList.add("in");
  });
  rToc.querySelectorAll("a").forEach((a) => a.classList.toggle("active", a.dataset.target === active));
}
rScroll.addEventListener("scroll", onReportScroll, { passive: true });

function closeReport() {
  if (reportEl.hidden) return;
  reportEl.classList.remove("open");
  document.body.classList.remove("report-open");
  setTimeout(() => { reportEl.hidden = true; }, 320);
  if (rLastFocus) rLastFocus.focus();
}
reportEl.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", closeReport));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeReport(); });

/* ---------- Team ---------- */
function renderTeam() {
  const card = (p) => `
    <div class="member reveal">
      <img src="${p.photo}" alt="${esc(p.name)}" loading="lazy" />
      <h3>${esc(p.name)}</h3>
      <p>${esc(p.role)}</p>
    </div>`;
  document.getElementById("staff-grid").innerHTML = TEAM.staff.map(card).join("");
  document.getElementById("team-grid").innerHTML = TEAM.members.map(card).join("");
}

/* ---------- Effects ---------- */
const nav = document.querySelector(".nav");
const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 40);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

function countUp() {
  document.querySelectorAll("[data-count]").forEach((el) => {
    const target = +el.dataset.count;
    const start = performance.now();
    const step = (now) => {
      const p = Math.min((now - start) / 1400, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))).toLocaleString("en-US");
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}

function setupReveal() {
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
  }), { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
}

renderTeam();
applyLang();
setupReveal();
setTimeout(countUp, 700);

/* Keep the crane and ship in view on narrow screens */
function fitScene() {
  const svg = document.querySelector(".port-scene");
  const narrow = window.innerWidth <= 700;
  svg.setAttribute("viewBox", narrow ? "480 0 800 600" : "0 0 1440 600");
  svg.setAttribute("preserveAspectRatio", narrow ? "xMidYMax slice" : "xMaxYMax slice");
}
window.addEventListener("resize", fitScene);
fitScene();
