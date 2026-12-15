/* DPD Wellness — vanilla JS app. All personal data stays in localStorage. */
(() => {
  "use strict";
  const C = window.APP_CONFIG;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------------- Storage ---------------- */
  const KEY = "dpdw.";
  const store = {
    get(k, d) { try { const v = localStorage.getItem(KEY + k); return v ? JSON.parse(v) : d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(KEY + k, JSON.stringify(v)); } catch { toast("Storage unavailable (private mode?)"); } },
    del(k) { localStorage.removeItem(KEY + k); }
  };

  let toastTimer;
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg; t.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
  }

  /* ---------------- Splash ---------------- */
  const splash = document.getElementById("splash");
  const hideSplash = () => { splash.classList.add("done"); setTimeout(() => splash.remove(), 600); };
  if (sessionStorage.getItem("dpdw.splash")) hideSplash();
  else { sessionStorage.setItem("dpdw.splash", "1"); setTimeout(hideSplash, 1300); }

  /* ---------------- Branding ---------------- */
  $("#agency-name").textContent = C.agencyName;
  $("#agency-tagline").textContent = C.agencyTagline;
  $("#wellness-email-label").textContent = C.wellnessEmail;

  /* ---------------- Tabs ---------------- */
  const tabs = $$(".tabbar [role=tab]");
  function showTab(name, focus) {
    tabs.forEach((t) => {
      const on = t.dataset.tab === name;
      t.setAttribute("aria-selected", on); t.tabIndex = on ? 0 : -1;
      $("#" + t.getAttribute("aria-controls")).hidden = !on;
      if (on && focus) t.focus();
    });
    store.set("tab", name);
    if (location.hash !== "#" + name) history.replaceState(null, "", "#" + name);
    window.scrollTo({ top: 0 });
  }
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => showTab(t.dataset.tab));
    t.addEventListener("keydown", (e) => {
      const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (d) { e.preventDefault(); showTab(tabs[(i + d + tabs.length) % tabs.length].dataset.tab, true); }
    });
  });
  document.addEventListener("click", (e) => {
    const g = e.target.closest("[data-goto]"); if (g) showTab(g.dataset.goto);
  });
  window.addEventListener("hashchange", () => {
    const h = location.hash.slice(1);
    if (tabs.some((t) => t.dataset.tab === h)) showTab(h);
  });
  const initial = location.hash.slice(1);
  showTab(tabs.some((t) => t.dataset.tab === initial) ? initial : "home");

  function subTabs(attr, prefix) {
    const btns = $$(`[data-${attr}]`);
    btns.forEach((b) => b.addEventListener("click", () => {
      btns.forEach((x) => { const on = x === b; x.setAttribute("aria-selected", on); $(`#${prefix}${x.dataset[attr]}`).hidden = !on; });
    }));
  }
  subTabs("sub", "sub-");
  subTabs("rsub", "rsub-");

  /* ---------------- Support ---------------- */
  const initials = (n) => n.replace(/^(Ret\.|Sgt\.|Ofc\.|Det\.|Lt\.|Cmdr\.)\s*/g, "").replace(/^(Ret\.|Sgt\.|Ofc\.|Det\.|Lt\.|Cmdr\.)\s*/g, "").split(/\s+/).map((w) => w[0]).slice(0, 2).join("");
  const smsHref = (num, body) => `sms:${num}${body ? (/iPhone|iPad/.test(navigator.userAgent) ? "&" : "?") + "body=" + encodeURIComponent(body) : ""}`;

  $("#crisis-list").innerHTML = C.crisisLines.map((c) => `
    <article class="card crisis contact">
      <div><h3>${esc(c.name)}</h3><p class="sub">${esc(c.desc)}</p></div>
      <div class="btn-row">
        <a class="btn crisis" href="tel:${esc(c.phone)}">📞 Call ${esc(c.display)}</a>
        ${c.sms ? `<a class="btn" href="${esc(smsHref(c.sms, c.smsBody))}">💬 Text${c.smsBody ? " " + esc(c.smsBody) + " to " + esc(c.sms) : ""}</a>` : ""}
        ${c.url ? `<a class="btn" href="${esc(c.url)}" target="_blank" rel="noopener">Website ↗</a>` : ""}
      </div>
    </article>`).join("");

  $("#peer-list").innerHTML = C.peerSupport.map((p) => `
    <article class="card contact">
      <div class="contact-top">
        <div class="avatar" aria-hidden="true">${esc(initials(p.name))}</div>
        <div><h3>${esc(p.name)}</h3><p class="sub">${esc(p.role)}${p.note ? " · " + esc(p.note) : ""}</p></div>
      </div>
      <div class="btn-row">
        <a class="btn call" href="tel:${esc(p.phone)}">📞 Call</a>
        <a class="btn" href="${esc(smsHref(p.phone))}">💬 Text</a>
      </div>
    </article>`).join("");

  $("#counsel-list").innerHTML = C.counseling.map((c) => `
    <article class="card contact">
      <div>
        <h3>${esc(c.name)}</h3>
        <div class="badges">${c.badges.map((b) => `<span class="badge ${/confid/i.test(b) ? "conf" : "free"}">${esc(b)}</span>`).join("")}</div>
        <p class="sub">${esc(c.desc)}</p>
        ${c.address ? `<p class="sub small">📍 ${esc(c.address)}</p>` : ""}
      </div>
      <div class="btn-row">
        <a class="btn call" href="tel:${esc(c.phone)}">📞 ${esc(c.display)}</a>
        <a class="btn" href="${esc(c.url)}" target="_blank" rel="noopener">Website ↗</a>
      </div>
    </article>`).join("");

  $("#plan-list").innerHTML = C.healthPlans.map((p) => `
    <article class="card">
      <div class="plan-head"><span class="plan-dot" style="background:${esc(p.color)}"></span><h3>${esc(p.plan)}</h3></div>
      ${p.lines.map((l) => `
        <div class="phone-line">
          <div><div class="pl-label">${esc(l.label)}</div><div class="pl-detail">${esc(l.detail)}</div></div>
          ${l.phone ? `<a class="btn call small" href="tel:${esc(l.phone)}">📞 ${esc(l.display)}</a>` : `<span class="pill">ID card</span>`}
        </div>`).join("")}
      <ul class="link-list">${(p.links || []).map((l) => `<li><a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a></li>`).join("")}</ul>
    </article>`).join("");

  /* ---------------- Wellness Points ---------------- */
  const form = $("#points-form");
  const today = () => { const d = new Date(); return new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); };
  form.date.value = today();
  const prof = store.get("profile", {});
  if (prof.name) form.name.value = prof.name;
  if (prof.badge) form.badge.value = prof.badge;

  function readEntry() {
    const err = $("#points-error");
    const missing = ["name", "badge", "date"].filter((f) => !form[f].value.trim());
    ["name", "badge", "date"].forEach((f) => form[f].setAttribute("aria-invalid", missing.includes(f)));
    if (missing.length) { err.textContent = "Please complete Officer Name, Serial/Badge # and Date."; form[missing[0]].focus(); return null; }
    err.textContent = "";
    const e = { id: Date.now().toString(36), name: form.name.value.trim(), badge: form.badge.value.trim(), date: form.date.value, category: form.category.value, details: form.details.value.trim(), notes: form.notes.value.trim() };
    store.set("profile", { name: e.name, badge: e.badge });
    return e;
  }
  function renderLog() {
    const log = store.get("log", []).sort((a, b) => b.date.localeCompare(a.date));
    $("#log-body").innerHTML = log.length ? log.map((e) => `
      <tr><td>${esc(e.date)}</td><td>${esc(e.category)}</td><td>${esc(e.details)}</td><td>${esc(e.notes)}</td>
      <td><button class="icon-btn" data-del="${esc(e.id)}" aria-label="Delete entry from ${esc(e.date)}">🗑</button></td></tr>`).join("")
      : `<tr><td colspan="5" class="empty">No entries yet. Log your first activity above.</td></tr>`;
    const y = String(new Date().getFullYear());
    const m = today().slice(0, 7);
    $("#log-stats").innerHTML = `
      <div class="stat"><b>${log.filter((e) => e.date.startsWith(m)).length}</b><span>This month</span></div>
      <div class="stat"><b>${log.filter((e) => e.date.startsWith(y)).length}</b><span>This year</span></div>
      <div class="stat"><b>${log.length}</b><span>All time</span></div>`;
    document.dispatchEvent(new Event("log-changed"));
  }
  form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    const e = readEntry(); if (!e) return;
    store.set("log", [...store.get("log", []), e]);
    form.details.value = ""; form.notes.value = "";
    renderLog(); toast("Saved to your log ✔");
  });
  $("#points-email").addEventListener("click", () => {
    const e = readEntry(); if (!e) return;
    const subject = `Wellness Points Submission — ${e.name} (#${e.badge}) — ${e.category}`;
    const body = [
      "WELLNESS POINTS SUBMISSION", "==========================",
      `Officer Name:     ${e.name}`, `Serial/Badge #:   ${e.badge}`, `Date:             ${e.date}`,
      `Category:         ${e.category}`, `Duration/Details: ${e.details || "—"}`, `Notes:            ${e.notes || "—"}`,
      "", `Submitted via ${C.agencyName} app on ${new Date().toLocaleString()}`
    ].join("\n");
    window.location.href = `mailto:${C.wellnessEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
  $("#log-body").addEventListener("click", (ev) => {
    const b = ev.target.closest("[data-del]"); if (!b) return;
    if (!confirm("Delete this log entry?")) return;
    store.set("log", store.get("log", []).filter((e) => e.id !== b.dataset.del)); renderLog();
  });
  $("#log-clear").addEventListener("click", () => {
    if (confirm("Clear your entire wellness log on this device?")) { store.del("log"); renderLog(); }
  });
  $("#log-export").addEventListener("click", () => {
    const log = store.get("log", []); if (!log.length) return toast("Nothing to export yet");
    const q = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const csv = ["Date,Officer,Badge,Category,Details,Notes", ...log.map((e) => [e.date, e.name, e.badge, e.category, e.details, e.notes].map(q).join(","))].join("\r\n");
    download(`wellness-log-${today()}.csv`, csv, "text/csv");
  });
  /* ---------------- Shared date helpers ---------------- */
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const parseISO = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const mondayOf = (d) => { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); return addDays(x, -((x.getDay() + 6) % 7)); };
  const minutesOf = (e) => Number.isFinite(e.minutes) ? e.minutes : (+((e.details || "").match(/(\d+)\s*min/i) || [])[1] || 0);
  const SHORT_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  function ringSVG(pct, size, stroke) {
    const r = (size - stroke) / 2, c = 2 * Math.PI * r, p = Math.max(0, Math.min(1, pct));
    return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-hidden="true">
      <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="#e3ebf8" stroke-width="${stroke}"/>
      <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="url(#rg${size})" stroke-width="${stroke}" stroke-linecap="round"
        stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - p)}" transform="rotate(-90 ${size / 2} ${size / 2})"/>
      <defs><linearGradient id="rg${size}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3b82f6"/><stop offset="1" stop-color="#1d4ed8"/></linearGradient></defs>
      <text x="50%" y="50%" text-anchor="middle" dominant-baseline="central" font-size="${size / 4.4}" font-weight="800" fill="#132a6b">${Math.round(p * 100)}%</text>
    </svg>`;
  }

  /* ---------------- My Week (one-tap tracker) ---------------- */
  const TYPES = [
    { id: "strength", label: "Strength", icon: "💪", cat: "Standard Workout" },
    { id: "cardio", label: "Run / Cardio", icon: "🏃", cat: "Run/Cardio" },
    { id: "walk", label: "Walk", icon: "🚶", cat: "Run/Cardio" },
    { id: "mind", label: "Mind / Recovery", icon: "🧘", cat: "Mental Health Check-In" },
    { id: "sport", label: "Sport / Other", icon: "⚡", cat: "Other" }
  ];
  const MINS = [15, 30, 45, 60, 90];
  const typeIcon = (e) => (TYPES.find((t) => t.id === e.type) || (e.source === "import" ? { icon: "⌚" } : { icon: "📝" })).icon;
  let weekOffset = 0;
  let selDay = iso(new Date());
  let selType = store.get("qtype", "strength");
  const goals = () => ({ minutes: C.weeklyGoalMinutes || 150, days: C.weeklyGoalDays || 4, ...store.get("goals", {}) });

  function weekData(offset) {
    const start = addDays(mondayOf(new Date()), offset * 7);
    const days = [...Array(7)].map((_, i) => iso(addDays(start, i)));
    const log = store.get("log", []).filter((e) => days.includes(e.date));
    const perDay = days.map((d) => log.filter((e) => e.date === d).reduce((s, e) => s + minutesOf(e), 0));
    return { start, days, log, perDay, total: perDay.reduce((s, m) => s + m, 0), active: perDay.filter((m) => m > 0).length };
  }
  function streak() {
    const g = goals().minutes; let n = 0;
    if (weekData(0).total >= g) n++;
    for (let o = -1; o > -104; o--) { if (weekData(o).total >= g) n++; else break; }
    return n;
  }
  function renderWeek() {
    const w = weekData(weekOffset), g = goals(), todayISO = iso(new Date());
    if (!w.days.includes(selDay)) selDay = weekOffset === 0 ? todayISO : w.days[0];
    const fmt = (d, o) => d.toLocaleDateString(undefined, o);
    $("#week-label").textContent = weekOffset === 0 ? "This week" : weekOffset === -1 ? "Last week" : `Week of ${fmt(w.start, { month: "short", day: "numeric" })}`;
    $("#week-range").textContent = `${fmt(w.start, { month: "short", day: "numeric" })} – ${fmt(addDays(w.start, 6), { month: "short", day: "numeric", year: "numeric" })}`;
    $("#week-next").disabled = weekOffset >= 0;
    $("#week-ring").innerHTML = ringSVG(w.total / g.minutes, 92, 10);
    $("#week-mins").textContent = w.total;
    $("#week-goal").textContent = g.minutes;
    $("#week-days-count").textContent = w.active;
    $("#week-days-goal").textContent = g.days;
    const s = streak();
    $("#week-streak").textContent = s > 1 ? `🔥 ${s}-week streak` : w.total >= g.minutes ? "🎯 Goal met. Nice work." : "";
    $("#week-days").innerHTML = w.days.map((d, i) => {
      const future = d > todayISO;
      return `<button type="button" class="wd${w.perDay[i] ? " done" : ""}${d === selDay ? " sel" : ""}${d === todayISO ? " today" : ""}" data-day="${d}" ${future ? "disabled" : ""}
        aria-pressed="${d === selDay}" aria-label="${parseISO(d).toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" })}: ${w.perDay[i]} minutes">
        <span class="wd-name">${SHORT_DAYS[i]}</span><span class="wd-dot">${w.perDay[i] ? "✓" : parseISO(d).getDate()}</span><span class="wd-min">${w.perDay[i] ? w.perDay[i] + "m" : "&nbsp;"}</span></button>`;
    }).join("");
    $("#quick-day").textContent = selDay === todayISO ? "today" : parseISO(selDay).toLocaleDateString(undefined, { weekday: "long", month: "short", day: "numeric" });
    $("#quick-types").innerHTML = TYPES.map((t) => `<button type="button" role="radio" aria-checked="${t.id === selType}" class="chip-btn${t.id === selType ? " on" : ""}" data-type="${t.id}"><span aria-hidden="true">${t.icon}</span> ${t.label}</button>`).join("");
    $("#quick-mins").innerHTML = MINS.map((m) => `<button type="button" class="min-btn" data-min="${m}">+${m}<small>min</small></button>`).join("");
    const entries = w.log.filter((e) => e.date === selDay);
    $("#day-entries").innerHTML = entries.length ? entries.map((e) => `
      <li><span class="de-icon" aria-hidden="true">${typeIcon(e)}</span><span class="de-text"><strong>${esc(e.details || e.category)}</strong>${e.source === "import" ? `<small>${esc(e.notes)}</small>` : ""}</span>
      <button type="button" class="icon-btn" data-wdel="${esc(e.id)}" aria-label="Remove ${esc(e.details || e.category)}">✕</button></li>`).join("")
      : `<li class="de-empty muted small">Nothing logged ${selDay === todayISO ? "today" : "this day"} yet.</li>`;
    renderHomeWeek();
  }
  function renderHomeWeek() {
    const w = weekData(0), g = goals(), todayISO = iso(new Date());
    $("#home-ring").innerHTML = ringSVG(w.total / g.minutes, 64, 8);
    $("#home-week-mins").textContent = `${w.total} of ${g.minutes} active minutes`;
    $("#home-week-days").textContent = `${w.active} of ${g.days} active days · tap to log`;
    $("#home-week-dots").innerHTML = w.days.map((d, i) => `<i class="${w.perDay[i] ? "on" : ""}${d === todayISO ? " today" : ""}">${SHORT_DAYS[i][0]}</i>`).join("");
  }
  $("#week-days").addEventListener("click", (e) => { const b = e.target.closest("[data-day]"); if (b) { selDay = b.dataset.day; renderWeek(); } });
  $("#quick-types").addEventListener("click", (e) => { const b = e.target.closest("[data-type]"); if (b) { selType = b.dataset.type; store.set("qtype", selType); renderWeek(); } });
  $("#quick-mins").addEventListener("click", (e) => {
    const b = e.target.closest("[data-min]"); if (!b) return;
    const m = +b.dataset.min, t = TYPES.find((x) => x.id === selType), p = store.get("profile", {});
    store.set("log", [...store.get("log", []), { id: Date.now().toString(36), name: p.name || "", badge: p.badge || "", date: selDay, category: t.cat, details: `${m} min · ${t.label}`, notes: "Quick log", minutes: m, type: t.id, source: "quick" }]);
    renderLog();
    toast(`✓ ${m} min ${t.label} · ${selDay === iso(new Date()) ? "today" : parseISO(selDay).toLocaleDateString(undefined, { weekday: "short" })}`);
  });
  $("#day-entries").addEventListener("click", (e) => {
    const b = e.target.closest("[data-wdel]"); if (!b) return;
    store.set("log", store.get("log", []).filter((x) => x.id !== b.dataset.wdel)); renderLog(); toast("Removed");
  });
  $("#week-prev").addEventListener("click", () => { weekOffset--; renderWeek(); });
  $("#week-next").addEventListener("click", () => { if (weekOffset < 0) { weekOffset++; renderWeek(); } });
  $("#week-goal").addEventListener("click", () => {
    const v = prompt("Weekly goal in active minutes (150 is the CDC recommendation):", goals().minutes);
    if (v === null) return; const n = Math.round(+v);
    if (!(n >= 30 && n <= 2000)) return toast("Enter a number between 30 and 2000");
    store.set("goals", { ...store.get("goals", {}), minutes: n }); renderWeek();
  });
  $("#week-send").addEventListener("click", () => {
    const p = store.get("profile", {});
    if (!p.name) { const v = prompt("Your name (saved on this device for next time):"); if (!v) return; p.name = v.trim(); }
    if (!p.badge) { const v = prompt("Your serial / badge #:"); if (!v) return; p.badge = v.trim(); }
    store.set("profile", p);
    if (form.name && !form.name.value) form.name.value = p.name;
    if (form.badge && !form.badge.value) form.badge.value = p.badge;
    const w = weekData(weekOffset), g = goals();
    if (!w.total && !w.log.length) return toast("Nothing logged this week yet");
    const range = `${w.start.toLocaleDateString()} – ${addDays(w.start, 6).toLocaleDateString()}`;
    const lines = w.days.map((d, i) => {
      const es = w.log.filter((e) => e.date === d);
      return `${SHORT_DAYS[i]} ${parseISO(d).toLocaleDateString(undefined, { month: "numeric", day: "numeric" })}: ${es.length ? es.map((e) => (e.details || e.category) + (e.source === "import" ? " [from watch file]" : "")).join("; ") : "—"}`;
    });
    const subject = `Weekly Wellness Activity — ${p.name} (#${p.badge}) — ${range}`;
    const body = ["WEEKLY WELLNESS ACTIVITY", "========================", `Officer Name:   ${p.name}`, `Serial/Badge #: ${p.badge}`, `Week:           ${range}`,
      `Total:          ${w.total} active minutes · ${w.active} active days (goal ${g.minutes} min)`, "", ...lines, "", `Submitted via ${C.agencyName} app on ${new Date().toLocaleString()}`].join("\n");
    window.location.href = `mailto:${C.wellnessEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
  document.addEventListener("log-changed", renderWeek);

  /* ---------------- Import workouts from watch files (GPX / TCX) ---------------- */
  const kids = (el, name) => [...(el ? el.children : [])].filter((c) => c.localName === name);
  const all = (el, name) => [...el.getElementsByTagNameNS("*", name)];
  function haversine(a, b) {
    const R = 6371000, toR = (x) => (x * Math.PI) / 180;
    const dLat = toR(b[0] - a[0]), dLon = toR(b[1] - a[1]);
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(toR(a[0])) * Math.cos(toR(b[0])) * Math.sin(dLon / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(h));
  }
  function parseWorkout(text, filename) {
    const doc = new DOMParser().parseFromString(text, "application/xml");
    if (doc.getElementsByTagName("parsererror").length) throw new Error("not a valid workout file");
    const root = doc.documentElement, out = [];
    if (root.localName === "TrainingCenterDatabase") {
      all(root, "Activity").forEach((act) => {
        const laps = kids(act, "Lap");
        const start = new Date((kids(act, "Id")[0] || {}).textContent || (laps[0] && laps[0].getAttribute("StartTime")));
        const secs = laps.reduce((s, l) => s + (+((kids(l, "TotalTimeSeconds")[0] || {}).textContent) || 0), 0);
        const meters = laps.reduce((s, l) => s + (+((kids(l, "DistanceMeters")[0] || {}).textContent) || 0), 0);
        const device = ((all(act, "Creator")[0] && all(all(act, "Creator")[0], "Name")[0]) || {}).textContent;
        out.push({ start, secs, meters, sport: act.getAttribute("Sport") || "Workout", device: device || "TCX" });
      });
    } else if (root.localName === "gpx") {
      all(root, "trk").forEach((trk) => {
        const pts = all(trk, "trkpt").map((p) => ({ lat: +p.getAttribute("lat"), lon: +p.getAttribute("lon"), t: (all(p, "time")[0] || {}).textContent }));
        const times = pts.map((p) => p.t).filter(Boolean).map((t) => new Date(t));
        if (!times.length) return;
        let meters = 0; for (let i = 1; i < pts.length; i++) meters += haversine([pts[i - 1].lat, pts[i - 1].lon], [pts[i].lat, pts[i].lon]);
        const type = (kids(trk, "type")[0] || kids(trk, "name")[0] || {}).textContent || "Workout";
        out.push({ start: times[0], secs: (times[times.length - 1] - times[0]) / 1000, meters, sport: type, device: root.getAttribute("creator") || "GPX" });
      });
    } else throw new Error("unsupported file type");
    if (!out.length) throw new Error("no workouts found");
    return out.filter((w) => !isNaN(w.start) && w.secs > 0).map((w) => {
      const min = Math.max(1, Math.round(w.secs / 60)), mi = w.meters / 1609.344;
      const sport = String(w.sport).trim().replace(/_/g, " ").toLowerCase();
      const cardio = /run|bik|cycl|ride|walk|hik|swim|row|cardio|elliptical/.test(sport);
      const label = /^(other|generic|workout)?$/.test(sport) ? "Workout" : sport.replace(/\b\w/g, (c) => c.toUpperCase());
      return { key: `${w.start.getTime()}-${Math.round(w.secs)}`, date: iso(w.start), minutes: min, category: cardio ? "Run/Cardio" : "Standard Workout",
        details: `${min} min${mi >= 0.05 ? ` · ${mi.toFixed(2)} mi` : ""} · ${label}`, notes: `Imported from ${w.device} · ${filename}` };
    });
  }
  $("#import-file").addEventListener("change", async (ev) => {
    const files = [...ev.target.files]; const res = $("#import-result"); const p = store.get("profile", {});
    let added = 0, dup = 0; const msgs = [];
    for (const f of files) {
      try {
        const items = parseWorkout(await f.text(), f.name);
        const log = store.get("log", []); const keys = new Set(log.map((e) => e.importKey));
        items.forEach((it, i) => {
          if (keys.has(it.key)) { dup++; return; }
          log.push({ id: Date.now().toString(36) + i + added, name: p.name || "", badge: p.badge || "", date: it.date, category: it.category, details: it.details, notes: it.notes, minutes: it.minutes, source: "import", importKey: it.key });
          added++; msgs.push(`✓ ${parseISO(it.date).toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" })}: ${it.details}`);
        });
        store.set("log", log);
      } catch (err) { msgs.push(`✕ ${f.name}: ${err.message}`); }
    }
    ev.target.value = "";
    res.innerHTML = msgs.map(esc).join("<br>") + (dup ? `<br>${dup} already imported. Skipped.` : "");
    if (added) { renderLog(); toast(`Imported ${added} workout${added > 1 ? "s" : ""}`); }
  });

  /* ---------------- Videos ---------------- */
  function mountVideo(vid, el) {
    const yt = vid.url.match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/), vm = vid.url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    const tall = /shorts\//.test(vid.url);
    const embed = yt ? `https://www.youtube-nocookie.com/embed/${yt[1]}?rel=0&playsinline=1&modestbranding=1` : vm ? `https://player.vimeo.com/video/${vm[1]}?autoplay=0` : null;
    // Never autoplays: the player shows its own play button and starts only when tapped.
    el.innerHTML = embed
      ? `<div class="video-wrap${tall ? " tall" : ""}"><iframe src="${esc(embed)}" title="${esc(vid.title || "Video")}" loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div><p class="video-cap small">▶ Tap to play · ${esc(vid.title || "Video")}</p>`
      : `<a class="btn" href="${esc(vid.url)}" target="_blank" rel="noopener">▶ Watch: ${esc(vid.title || "Video")}</a>`;
  }
  if (C.lowPointVideo && C.lowPointVideo.url) {
    $("#lowpoint-video").hidden = false;
    mountVideo(C.lowPointVideo, $("#lowpoint-video .featured"));
  }

  /* ---------------- Home: greeting, Pillar of the Day, quick links ---------------- */
  (function home() {
    const now = new Date(), h = now.getHours(), p = store.get("profile", {});
    $("#home-date").textContent = now.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" });
    const first = (p.name || "").trim().split(/\s+/)[0];
    $("#home-greeting").textContent = `${h < 5 ? "Stay safe tonight" : h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : h < 21 ? "Good evening" : "Stay safe tonight"}${first ? ", " + first : ""}.`;

    if (C.featuredVideo && C.featuredVideo.url) {
      $("#featured-video").hidden = false;
      mountVideo(C.featuredVideo, $("#featured-video .featured"));
    }
    $("#quick-links").innerHTML = (C.quickLinks || []).map((l) => `
      <a class="tile" href="${esc(l.url)}" target="_blank" rel="noopener"><span class="tile-icon" aria-hidden="true">${esc(l.icon || "🔗")}</span><span><strong>${esc(l.name)}</strong><small>${esc(l.detail || "")}</small></span><span class="tile-go" aria-hidden="true">↗</span></a>`).join("");

    const P = window.PILLARS || [];
    if (!P.length) { $("#pillar-today").hidden = true; return; }
    const dayNum = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 864e5);
    const idx = dayNum % P.length, round = Math.floor(dayNum / P.length);
    const pl = P[idx], msg = pl.messages.length ? pl.messages[round % pl.messages.length] : pl.blurb;
    $("#pt-icon").textContent = pl.icon; $("#pt-num").textContent = idx + 1; $("#pt-name").textContent = pl.name;
    $("#pt-blurb").textContent = pl.blurb; $("#pt-msg").textContent = msg;
    $("#pt-next").textContent = P[(idx + 1) % P.length].name;
    const vid = (pl.videos || []).length ? pl.videos[round % pl.videos.length] : null;
    if (vid) mountVideo(vid, $("#pt-video"));
    if (navigator.share) {
      const sb = $("#pt-share"); sb.hidden = false;
      sb.addEventListener("click", () => navigator.share({ title: `${pl.name}: ${C.agencyName}`, text: `${pl.name}: ${msg}` }).catch(() => {}));
    }
    $("#pillar-grid").innerHTML = P.map((x, i) => `
      <details class="pillar${i === idx ? " is-today" : ""}" ${i === idx ? "open" : ""}>
        <summary><span class="pl-icon" aria-hidden="true">${x.icon}</span><span class="pl-name">${esc(x.name)}</span>${i === idx ? `<span class="pl-today">Today</span>` : ""}</summary>
        <div class="pl-body"><p>${esc(x.blurb)}</p><ul>${x.messages.slice(0, 3).map((m) => `<li>${esc(m)}</li>`).join("")}</ul></div>
      </details>`).join("");
  })();

  renderLog();

  function download(name, text, type) {
    const url = URL.createObjectURL(new Blob([text], { type }));
    const a = Object.assign(document.createElement("a"), { href: url, download: name });
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  /* ---------------- Workout generator ---------------- */
  const GOALS = {
    strength:    { label: "Strength & Power",      main: ["5", "3–5", "2–3 min"], acc: ["3", "6–8", "90 s"], power: ["3", "3", "60 s"] },
    hypertrophy: { label: "Hypertrophy",           main: ["4", "6–10", "2 min"],  acc: ["3", "10–15", "60–90 s"] },
    tactical:    { label: "Tactical Conditioning", main: ["4", "5", "2 min"],     acc: ["3", "10–12", "45–60 s (circuit)"], power: ["3", "5", "45 s"] },
    endurance:   { label: "Running / Endurance",   main: ["3", "6–8", "90 s"],    acc: ["2", "10–12", "60 s"] },
    lowback:     { label: "Low-Back Friendly",     main: ["3", "8–12", "90 s"],   acc: ["3", "10–15", "60 s"] }
  };
  const EQUIP = { gym: "Full Gym", minimal: "Minimal / Garage Gym", bw: "Bodyweight" };
  const SLOTS = {
    fullA:  { name: "Full Body A",      slots: [["squat", "main", 0], ["hpush", "main", 0], ["hpull", "acc", 0], ["single", "acc", 0], ["core", "acc", 0]] },
    fullB:  { name: "Full Body B",      slots: [["hinge", "main", 0], ["vpull", "main", 0], ["vpush", "acc", 0], ["single", "acc", 1], ["carry", "acc", 0]] },
    fullC:  { name: "Full Body C",      slots: [["squat", "main", 1], ["hpull", "main", 1], ["hpush", "acc", 1], ["hinge", "acc", 1], ["core", "acc", 1]] },
    upperA: { name: "Upper A",          slots: [["hpush", "main", 0], ["hpull", "main", 0], ["vpush", "acc", 1], ["vpull", "acc", 1], ["core", "acc", 0]] },
    lowerA: { name: "Lower A",          slots: [["squat", "main", 0], ["hinge", "acc", 1], ["single", "acc", 0], ["core", "acc", 1], ["carry", "acc", 0]] },
    upperB: { name: "Upper B",          slots: [["vpush", "main", 0], ["vpull", "main", 0], ["hpush", "acc", 1], ["hpull", "acc", 1], ["core", "acc", 2]] },
    lowerB: { name: "Lower B",          slots: [["hinge", "main", 0], ["squat", "acc", 2], ["single", "acc", 2], ["core", "acc", 3], ["carry", "acc", 1]] },
    cond:   { name: "Conditioning & Mobility", slots: [["power", "acc", 1], ["carry", "acc", 1], ["core", "acc", 2]], cond: true }
  };
  const SPLITS = {
    2: ["fullA", "fullB"], 3: ["fullA", "fullB", "fullC"],
    4: ["upperA", "lowerA", "upperB", "lowerB"], 5: ["upperA", "lowerA", "cond", "upperB", "lowerB"]
  };
  const RUN_SPLITS = {
    2: [["run", "intervals", "fullA"], ["run", "long"]],
    3: [["run", "intervals"], ["lift", "fullA"], ["run", "long"]],
    4: [["run", "intervals"], ["lift", "fullA"], ["run", "tempo"], ["run", "long"]],
    5: [["run", "easy"], ["run", "intervals"], ["lift", "fullB"], ["run", "tempo"], ["run", "long"]]
  };
  const DAYNAMES = {
    2: ["Mon", "Thu"], 3: ["Mon", "Wed", "Fri"], 4: ["Mon", "Tue", "Thu", "Fri"], 5: ["Mon", "Tue", "Wed", "Fri", "Sat"]
  };
  const SLOT_LABEL = { squat: "Squat", hinge: "Hinge", hpush: "Push", hpull: "Pull", vpush: "Press", vpull: "Vertical Pull", single: "Single-Leg", core: "Core", carry: "Carry", power: "Power" };

  function pick(equip, pattern, v, lowback) {
    let list = window.EXERCISES[equip][pattern];
    if (lowback) list = list.filter((e) => !e.axial);
    return list[v % list.length].n;
  }

  function buildLiftDay(key, goal, equip) {
    const g = GOALS[goal], t = SLOTS[key], lowback = goal === "lowback";
    const rows = [];
    if ((goal === "strength" || goal === "tactical") && !t.cond) {
      rows.push({ ex: pick(equip, "power", key.length, false), s: g.power[0], r: g.power[1], rest: g.power[2], note: "Explosive intent, full recovery", block: "Power" });
    }
    t.slots.forEach(([pat, type, v]) => {
      const p = type === "main" ? g.main : g.acc;
      let reps = p[1];
      if (pat === "core") reps = goal === "lowback" ? "8–10/side, 10 s holds" : "8–12/side or 30–45 s";
      if (pat === "carry") reps = "40 m";
      rows.push({ ex: pick(equip, pat, v, lowback), s: p[0], r: reps, rest: p[2], note: SLOT_LABEL[pat], block: type === "main" ? "Main Lifts" : "Accessories" });
    });
    if (t.cond || goal === "tactical") {
      const f = window.FINISHERS[equip];
      rows.push({ ex: f[(key.charCodeAt(key.length - 1)) % f.length], s: "1", r: "as listed", rest: "—", note: "Work at 8/10 effort", block: "Finisher" });
    }
    return {
      title: t.name, type: "lift",
      warmup: lowback ? "McGill Big 3 (curl-up, side plank, bird dog) 3 × 10 s holds + 5 min walk" : "5 min easy cardio + dynamic mobility (hips, T-spine, shoulders)",
      rows
    };
  }

  function buildRunDay(kind, extraLift, equip) {
    const r = window.RUNS[kind];
    const rows = r.rows.map(([ex, s, rest]) => ({ ex, s: "", r: s, rest, note: "", block: "Run" }));
    if (extraLift) {
      ["single", "hinge", "core"].forEach((pat, i) => rows.push({ ex: pick(equip, pat, i, false), s: "2", r: pat === "core" ? "30–45 s" : "10–12", rest: "60 s", note: SLOT_LABEL[pat], block: "Runner Strength" }));
    }
    return { title: r.name, type: "run", warmup: "5 min brisk walk + leg swings, A-skips, ankle hops", rows };
  }

  function generatePlan({ goal, days, equip }) {
    days = +days;
    let list;
    if (goal === "endurance") {
      list = RUN_SPLITS[days].map(([t, k, extra]) => t === "run" ? buildRunDay(k, extra, equip) : buildLiftDay(k, "endurance", equip));
    } else {
      list = SPLITS[days].map((k) => buildLiftDay(k, goal, equip));
    }
    list.forEach((d, i) => (d.day = DAYNAMES[days][i]));
    return { goal, days, equip, created: today(), list };
  }

  function renderPlan(plan, el) {
    const g = GOALS[plan.goal];
    el.innerHTML = `
      <div class="card plan-summary">
        <h3>${esc(g.label)} · ${plan.days} Days/Week</h3>
        <div class="chips">
          <span class="chip">🏋️ ${esc(EQUIP[plan.equip])}</span>
          <span class="chip">📅 ${plan.list.map((d) => d.day).join(" · ")}</span>
          <span class="chip">🗓 Generated ${esc(plan.created)}</span>
        </div>
        <p class="muted small">Progression: when you hit the top of the rep range on all sets with good form, add 5–10 lb (lower body) or 2.5–5 lb (upper body) next session. Deload every 5th week (−40% volume). Shift change? Move days, keep the order.</p>
      </div>
      ${plan.list.map((d, i) => {
        let lastBlock = "";
        return `
        <article class="card day-card">
          <h3>Day ${i + 1}: ${esc(d.title)} <small>${esc(d.day)}</small></h3>
          <p class="muted small"><strong>Warm-up:</strong> ${esc(d.warmup)}</p>
          <table class="ex-table">
            <thead><tr><th>Exercise</th><th>Sets</th><th>Reps</th><th>Rest</th></tr></thead>
            <tbody>${d.rows.map((r) => {
              const lbl = r.block !== lastBlock ? `<tr><td colspan="4"><div class="block-label">${esc(r.block)}</div></td></tr>` : "";
              lastBlock = r.block;
              return `${lbl}<tr><td>${esc(r.ex)}${r.note ? `<span class="ex-note">${esc(r.note)}</span>` : ""}</td><td class="num">${esc(r.s || "—")}</td><td class="num">${esc(r.r)}</td><td class="num">${esc(r.rest)}</td></tr>`;
            }).join("")}</tbody>
          </table>
        </article>`;
      }).join("")}`;
  }

  let activePlan = null;
  const wf = $("#workout-form");
  wf.addEventListener("submit", (e) => {
    e.preventDefault();
    activePlan = generatePlan({ goal: wf.goal.value, days: wf.days.value, equip: wf.equip.value });
    renderPlan(activePlan, $("#workout-output"));
    $("#workout-save").disabled = false; $("#workout-print").disabled = false;
    $("#workout-saved-note").textContent = "";
    $("#workout-output").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  $("#workout-save").addEventListener("click", () => {
    if (!activePlan) return;
    store.set("plan", activePlan);
    $("#workout-saved-note").textContent = `✔ Saved on this device (${activePlan.created}). It will load automatically next time.`;
    toast("Workout plan saved");
  });
  $("#workout-print").addEventListener("click", () => window.print());
  const savedPlan = store.get("plan");
  if (savedPlan) {
    activePlan = savedPlan;
    wf.goal.value = savedPlan.goal; wf.days.value = savedPlan.days; wf.equip.value = savedPlan.equip;
    renderPlan(savedPlan, $("#workout-output"));
    $("#workout-save").disabled = false; $("#workout-print").disabled = false;
    $("#workout-saved-note").textContent = `Loaded your saved plan from ${savedPlan.created}.`;
  }

  /* ---------------- Nutrition generator ---------------- */
  function calcNutrition({ goal, weight, shift }) {
    const w = Math.max(90, Math.min(450, +weight || 0));
    const mult = { loss: 12, maint: 15, gain: 17 }[goal];
    const kcal = Math.round((w * mult) / 50) * 50;
    const protein = Math.round(w * (goal === "maint" ? 0.9 : 1.0));
    const fat = Math.round(w * (goal === "loss" ? 0.3 : 0.35));
    const carbs = Math.max(50, Math.round((kcal - protein * 4 - fat * 9) / 4));
    const water = Math.round(w / 2 + 24);
    return { goal, weight: w, shift, kcal, protein, fat, carbs, water };
  }
  const GOAL_LABEL = { loss: "Fat Loss", maint: "Maintenance", gain: "Muscle Gain" };
  function renderNutrition(n) {
    const sp = window.SHIFT_PLANS[n.shift];
    const pc = n.protein * 4, cc = n.carbs * 4, fc = n.fat * 9, tot = pc + cc + fc;
    const events = [
      ...sp.meals.map((m) => ({ ...m, kind: "meal" })),
      { time: sp.wake, kind: "wake", name: "Wake up" },
      { time: sp.shift[0], kind: "shift", name: "Shift starts" },
      { time: sp.shift[1], kind: "shift", name: "End of watch → Driveway Transition" },
      { time: sp.sleep, kind: "sleep", name: "Main sleep" }
    ];
    // order by waking day: minutes since wake
    const mins = (t) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
    const w0 = mins(sp.wake);
    events.sort((a, b) => ((mins(a.time) - w0 + 1440) % 1440) - ((mins(b.time) - w0 + 1440) % 1440));
    $("#diet-output").innerHTML = `
      <div class="macro-grid">
        <div class="macro cal"><b>${n.kcal.toLocaleString()}</b><span>Calories/day</span></div>
        <div class="macro"><b>${n.protein}g</b><span>Protein</span></div>
        <div class="macro"><b>${n.carbs}g</b><span>Carbs</span></div>
        <div class="macro"><b>${n.fat}g</b><span>Fat</span></div>
      </div>
      <div class="card">
        <h3>${esc(GOAL_LABEL[n.goal])} · ${n.weight} lb · ${esc(sp.label)}</h3>
        <div class="macro-bar" role="img" aria-label="Calories from protein ${Math.round(pc / tot * 100)}%, carbs ${Math.round(cc / tot * 100)}%, fat ${Math.round(fc / tot * 100)}%">
          <div style="width:${pc / tot * 100}%;background:#2563eb"></div>
          <div style="width:${cc / tot * 100}%;background:#93c5fd"></div>
          <div style="width:${fc / tot * 100}%;background:#14b8a6"></div>
        </div>
        <p class="small muted">Protein ${Math.round(pc / tot * 100)}% · Carbs ${Math.round(cc / tot * 100)}% · Fat ${Math.round(fc / tot * 100)}% · 💧 Water ≈ ${n.water} oz/day (more in heat or under body armor)</p>
        <ol class="timeline">
          ${events.map((e) => e.kind === "meal" ? `
            <li><time>${esc(e.time)}</time>
              <div class="meal">
                <h4>${esc(e.name)} <small>~${Math.round(n.kcal * e.pct / 10) * 10} kcal · ${Math.round(n.protein * e.pct)}g P</small></h4>
                ${e.foods.map((f) => `<p>${esc(f)}</p>`).join("")}
                ${e.bag ? `<span class="bag">🎒 Patrol-bag portable</span>` : ""}
              </div></li>` : `
            <li class="${e.kind}"><time>${esc(e.time)}</time><div class="marker">${e.kind === "sleep" ? "😴" : e.kind === "wake" ? "⏰" : "🚓"} ${esc(e.name)}</div></li>`).join("")}
        </ol>
      </div>
      <div class="card" style="margin-top:12px">
        <h3>Patrol-Bag Packing List</h3>
        <ul class="small">
          <li>Insulated lunch bag + 2 ice packs (food-safe 4–6 hrs in a hot car)</li>
          <li>Shaker bottle + pre-measured protein powder</li>
          <li>Jerky, nuts, protein bars — pre-portioned so a slow night doesn't become a 1,000-cal snack</li>
          <li>32–40 oz water bottle + electrolyte packets</li>
          <li>Skip the gas-station "dinner" — meal-prep 3–4 containers on your first day off</li>
        </ul>
      </div>`;
  }
  const df = $("#diet-form");
  let activeDiet = null;
  df.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!df.weight.value || +df.weight.value < 90 || +df.weight.value > 450) { toast("Enter a body weight between 90 and 450 lbs"); df.weight.focus(); return; }
    activeDiet = calcNutrition({ goal: df.goal.value, weight: df.weight.value, shift: df.shift.value });
    renderNutrition(activeDiet); $("#diet-save").disabled = false;
  });
  $("#diet-save").addEventListener("click", () => { if (activeDiet) { store.set("diet", activeDiet); toast("Nutrition plan saved"); } });
  const savedDiet = store.get("diet");
  if (savedDiet) {
    activeDiet = savedDiet;
    df.goal.value = savedDiet.goal; df.weight.value = savedDiet.weight; df.shift.value = savedDiet.shift;
    renderNutrition(savedDiet); $("#diet-save").disabled = false;
  }

  /* ---------------- Events & ICS ---------------- */
  function nthWeekday(year, month, nth, weekday) {
    if (nth === -1) {
      const last = new Date(year, month + 1, 0);
      return new Date(year, month, last.getDate() - ((last.getDay() - weekday + 7) % 7));
    }
    const first = new Date(year, month, 1);
    return new Date(year, month, 1 + ((weekday - first.getDay() + 7) % 7) + (nth - 1) * 7);
  }
  function occurrencesInMonth(ev, year, month) {
    if (ev.date) { const [y, m, d] = ev.date.split("-").map(Number); return y === year && m - 1 === month ? [new Date(y, m - 1, d)] : []; }
    if (ev.recur.months && !ev.recur.months.includes(month + 1)) return [];
    const d = nthWeekday(year, month, ev.recur.nth, ev.recur.weekday);
    return d.getMonth() === month ? [d] : [];
  }
  function withTime(d, hhmm) { const [h, m] = hhmm.split(":").map(Number); const x = new Date(d); x.setHours(h, m, 0, 0); return x; }
  function upcoming(events, monthsAhead = 3) {
    const now = new Date(), out = [];
    for (let i = 0; i < monthsAhead; i++) {
      const y = now.getFullYear(), m = now.getMonth() + i;
      const ym = new Date(y, m, 1);
      events.forEach((ev) => occurrencesInMonth(ev, ym.getFullYear(), ym.getMonth()).forEach((d) => {
        const start = withTime(d, ev.start), end = withTime(d, ev.end);
        if (end >= now) out.push({ ...ev, startDt: start, endDt: end });
      }));
    }
    return out.sort((a, b) => a.startDt - b.startDt);
  }

  const icsDate = (d) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const icsText = (s) => String(s).replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/[,;]/g, (c) => "\\" + c);
  function fold(line) { // RFC 5545: fold lines > 75 octets
    const out = []; while (line.length > 74) { out.push(line.slice(0, 74)); line = " " + line.slice(74); } out.push(line); return out.join("\r\n");
  }
  function buildICS(ev) {
    const uid = `${ev.startDt.getTime()}-${ev.title.replace(/\W+/g, "")}@dpd-wellness`;
    return [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//DPD Wellness//Events//EN", "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
      "BEGIN:VEVENT", `UID:${uid}`, `DTSTAMP:${icsDate(new Date())}`,
      `DTSTART:${icsDate(ev.startDt)}`, `DTEND:${icsDate(ev.endDt)}`,
      fold(`SUMMARY:${icsText(ev.title)}`), fold(`DESCRIPTION:${icsText(ev.desc)}`), fold(`LOCATION:${icsText(ev.location)}`),
      "BEGIN:VALARM", "TRIGGER:-PT1H", "ACTION:DISPLAY", fold(`DESCRIPTION:${icsText(ev.title)}`), "END:VALARM",
      "END:VEVENT", "END:VCALENDAR", ""
    ].join("\r\n");
  }
  const fmtDay = (d) => d.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" });
  const fmtTime = (d) => d.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });

  const eventRegistry = new Map();
  function eventCard(ev) {
    const id = "ev" + eventRegistry.size; eventRegistry.set(id, ev);
    const d = ev.startDt;
    return `
      <article class="card event">
        <div class="event-top">
          <div class="datebox" aria-hidden="true"><span class="m">${d.toLocaleDateString(undefined, { month: "short" })}</span><span class="d">${d.getDate()}</span><span class="w">${d.toLocaleDateString(undefined, { weekday: "short" })}</span></div>
          <div>
            <h3><span class="ev-icon" aria-hidden="true">${esc(ev.icon || "📌")}</span>${esc(ev.title)}</h3>
            <p class="event-meta">🕒 ${esc(fmtDay(d))} · ${esc(fmtTime(d))}–${esc(fmtTime(ev.endDt))}<br>📍 ${esc(ev.location)}</p>
          </div>
        </div>
        <p class="small">${esc(ev.desc)}</p>
        <div class="btn-row"><button class="btn small" data-ics="${id}">📅 Add to Calendar (.ics)</button></div>
      </article>`;
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-ics]"); if (!b) return;
    const ev = eventRegistry.get(b.dataset.ics);
    const name = `${ev.title.replace(/[^\w]+/g, "-")}-${ev.startDt.toISOString().slice(0, 10)}.ics`;
    download(name, buildICS(ev), "text/calendar;charset=utf-8");
    toast("Calendar file downloaded");
  });

  const community = upcoming(C.communityEvents, 2);
  $("#community-list").innerHTML = community.length ? community.map(eventCard).join("") : `<p class="muted">No upcoming events.</p>`;

  /* ---------------- Retirement: shared helpers ---------------- */
  const R = C.retirementProgram || { courses: [], navigation: {} };
  const sepDate = () => { const r = store.get("retire", {}); if (!r.date) return null; const [y, m, d] = r.date.split("-").map(Number); return new Date(y, m - 1, d); };
  const addMonths = (d, n) => { const x = new Date(d); x.setMonth(x.getMonth() + n); return x; };
  const monthsFromSep = () => { const s = sepDate(); if (!s) return null; return (Date.now() - s.getTime()) / (30.44 * 864e5); };
  const fmtMY = (d) => d.toLocaleDateString(undefined, { month: "short", year: "numeric" });
  $$("[data-rsub-go]").forEach((b) => b.addEventListener("click", () => {
    $(`[data-rsub="${b.dataset.rsubGo}"]`).click(); $("#panel-retire").scrollIntoView({ behavior: "smooth" });
  }));
  const courseEvents = () => (R.courses || []).filter((c) => c.start).map((c) => {
    const [y, m, d] = c.start.split("-").map(Number), [y2, m2, d2] = (c.end || c.start).split("-").map(Number);
    return { title: c.title, icon: "🎓", location: c.location || "", desc: "Retirement Transition Program week-long course. Spouses and partners attend Day 3.",
      startDt: new Date(y, m - 1, d, 8, 0), endDt: new Date(y2, m2 - 1, d2, 16, 30), src: "k" };
  });

  /* ---------------- Retirement: Program overview ---------------- */
  $("#course-days").innerHTML = (window.COURSE_DAYS || []).map((d, i) => `
    <details ${i === 0 ? "open" : ""}><summary><span class="day-tag">${esc(d.day)}</span> ${esc(d.title)}${d.spouse && /attend/.test(d.spouse) ? ` <span class="pill-spouse">Spouses</span>` : ""}</summary>
      <div class="acc-body"><ul>${d.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>${d.spouse ? `<p class="small muted">👥 ${esc(d.spouse)}</p>` : ""}</div></details>`).join("");

  function renderCourses() {
    const evs = courseEvents();
    $("#course-list").innerHTML = (R.courses || []).map((c) => {
      const ev = evs.find((e) => e.title === c.title);
      if (ev) return eventCard(ev);
      return `<article class="card"><h3>🎓 ${esc(c.title)}</h3><p class="sub">${esc(c.note || "Dates to be announced")} · ${esc(c.location || "")}</p><p class="small muted">5 days · 25–30 seats · ask your association about release time.</p></article>`;
    }).join("") || `<p class="muted">Course dates will be posted here.</p>`;
  }

  function myCohort() {
    const r = store.get("retire", {}), mfs = monthsFromSep(), yos = Number(r.yos) || 0;
    if (r.drop || (mfs !== null && mfs >= -24 && mfs < 0)) return 2027;
    const now = yos && mfs !== null ? yos + mfs / 12 : yos; // years of service today
    if (now >= 15) return 2028;
    if (now >= 5) return 2029;
    return null;
  }
  function renderRollout() {
    const mine = myCohort();
    $("#rollout").innerHTML = (window.ROLLOUT || []).map((c) => `
      <div class="roll${c.year === mine ? " mine" : ""}">
        <span class="roll-year">${c.year}</span>
        <div><strong>${esc(c.who)}</strong><p class="small">${esc(c.need)}</p><span class="chip">${esc(c.length)}</span>${c.year === mine ? ` <span class="chip mine-chip">Your cohort</span>` : ""}</div>
      </div>`).join("");
  }

  function renderPath() {
    const mfs = monthsFromSep(), el = $("#path-you"), bar = $(".path-bar");
    const old = bar.querySelector(".path-marker"); if (old) old.remove();
    if (mfs === null) { el.innerHTML = `Set your separation date in <button type="button" class="linkish" data-rsub-go2="plan">My Plan</button> to see where you are.`; return; }
    const pos = Math.max(0, Math.min(100, ((mfs + 24) / 48) * 100));
    bar.insertAdjacentHTML("beforeend", `<span class="path-marker" style="left:${pos}%"></span>`);
    const m = Math.round(Math.abs(mfs));
    el.textContent = mfs < -24 ? `You're more than 2 years out (${m} months). Start any time, and come to a gathering.`
      : mfs < 0 ? `📍 You are here: ${m} month${m === 1 ? "" : "s"} before separation.`
      : mfs <= 24 ? `📍 You are here: ${m} month${m === 1 ? "" : "s"} after separation. The gatherings are still for you.`
      : `You're past the 24-month window, and still welcome at every gathering. Bring someone newer.`;
  }
  document.addEventListener("click", (e) => { const b = e.target.closest("[data-rsub-go2]"); if (b) $(`[data-rsub="${b.dataset.rsubGo2}"]`).click(); });

  /* ---------------- Retirement: My Plan — countdown ---------------- */
  const rf = $("#retire-form");
  const rdata = store.get("retire", {});
  if (rdata.date) rf.date.value = rdata.date;
  if (rdata.yos) rf.yos.value = rdata.yos;
  rf.drop.checked = !!rdata.drop;
  function renderCountdown() {
    const el = $("#retire-countdown"), r = store.get("retire", {}), s = sepDate();
    if (!s) { el.innerHTML = `<p class="msg">Set your planned separation date to date your timeline and find your cohort.</p>`; return; }
    const now = new Date(); now.setHours(0, 0, 0, 0);
    const days = Math.round((s - now) / 864e5);
    if (days < 0) {
      const ago = Math.abs(days), mo = Math.floor(ago / 30.44);
      el.innerHTML = `<div class="stat"><b>${ago.toLocaleString()}</b><span>Days since</span></div><div class="stat"><b>${mo}</b><span>Months</span></div>
        <p class="msg">${mo < 24 ? "You're in the two years after. It's a real risk period. Keep your structure, keep coming to gatherings, and call someone when the crash comes." : "Thank you for your service."}${r.yos ? ` · ${esc(r.yos)} years of service` : ""}</p>`;
      return;
    }
    const months = Math.floor(days / 30.44), shifts = Math.round(Math.floor(days / 7) * 4 * 0.88);
    el.innerHTML = `
      <div class="stat"><b>${days.toLocaleString()}</b><span>Days</span></div>
      <div class="stat"><b>${months}</b><span>Months</span></div>
      <div class="stat"><b>~${shifts.toLocaleString()}</b><span>Shifts left</span></div>
      <p class="msg">${months < 6 ? "Final 6 months: separation packet, retiree health without a gap, records, LEOSA." : months < 12 ? "12–6 months out: take the course, verify your documentation, make FPPA elections with your spouse." : months < 24 ? "24–12 months out: join the program, get your FPPA estimate, start your head-to-toe assessment." : "More than 2 years out: come to a gathering and start building a life outside the badge."}${r.yos ? ` · ${esc(r.yos)} years of service` : ""}${r.drop ? " · DROP" : ""}</p>`;
  }
  rf.addEventListener("submit", (e) => {
    e.preventDefault();
    store.set("retire", { date: rf.date.value, yos: rf.yos.value, drop: rf.drop.checked });
    renderRetire(); toast("Plan saved on this device");
  });

  /* ---------------- Retirement: Tool 1 — dated timeline ---------------- */
  function renderChecklist() {
    const done = store.get("checklist", {}), s = sepDate(), mfs = monthsFromSep();
    const P = window.RETIRE_PHASES || [];
    const all = P.flatMap((p) => p.items);
    const count = all.filter(([id]) => done[id]).length, pct = all.length ? Math.round((count / all.length) * 100) : 0;
    $("#checklist-progress").textContent = `${count}/${all.length}`;
    $("#checklist-bar").style.width = pct + "%";
    $("#timeline-note").textContent = s ? `Dated from your separation date, ${s.toLocaleDateString(undefined, { month: "long", day: "numeric", year: "numeric" })}.` : "Set your separation date above to put real dates on each phase.";
    const open = $$("#retire-checklist details").map((d) => d.open);
    $("#retire-checklist").innerHTML = P.map((p, i) => {
      const n = p.items.filter(([id]) => done[id]).length;
      const cur = mfs !== null && mfs >= p.from && mfs < p.to;
      const past = mfs !== null && mfs >= p.to;
      const range = s ? `${fmtMY(addMonths(s, p.from))} – ${fmtMY(addMonths(s, p.to))}` : "";
      const isOpen = open.length ? open[i] : (cur || (mfs === null && i === 0));
      return `<details class="phase${cur ? " current" : ""}${past ? " past" : ""}" ${isOpen ? "open" : ""}>
        <summary><span>${esc(p.label)}${range ? `<small class="phase-range">${esc(range)}</small>` : ""}</span>${cur ? `<span class="now-chip">Now</span>` : ""}<span class="acc-count">${n}/${p.items.length}</span></summary>
        <div class="acc-body">${p.items.map(([id, t]) => `
          <label class="check-item${done[id] ? " done" : ""}"><input type="checkbox" data-check="${id}" ${done[id] ? "checked" : ""}><span>${esc(t)}</span></label>`).join("")}
        </div></details>`;
    }).join("");
  }
  $("#retire-checklist").addEventListener("change", (e) => {
    const id = e.target.dataset.check; if (!id) return;
    const done = store.get("checklist", {}); done[id] = e.target.checked; store.set("checklist", done); renderChecklist();
  });

  /* ---------------- Retirement: Tool 2 — head-to-toe assessment ---------------- */
  const bf = $("#body-form");
  bf.area.innerHTML = (window.BODY_AREAS || []).map((a) => `<option>${esc(a)}</option>`).join("");
  const STATUS = { verified: "✅ Verified in records", maybe: "🟡 Maybe in records", not: "🔴 Not in records" };
  function renderBody() {
    const list = store.get("body", []);
    $("#body-count").textContent = list.length;
    const c = { verified: 0, maybe: 0, not: 0 }; list.forEach((b) => c[b.status]++);
    $("#body-summary").innerHTML = list.length ? `<span class="bs v">✅ ${c.verified}</span><span class="bs m">🟡 ${c.maybe}</span><span class="bs n">🔴 ${c.not}</span>${c.not + c.maybe ? `<p class="small">Get the 🟡 and 🔴 items documented <strong>before</strong> your last day.</p>` : ""}` : "";
    $("#body-list").innerHTML = list.map((b) => `
      <li class="body-item s-${b.status}">
        <div><small>${esc(b.area)}</small><strong>${esc(b.what)}</strong></div>
        <select data-body-status="${b.id}" aria-label="Records status">${Object.entries(STATUS).map(([k, v]) => `<option value="${k}" ${k === b.status ? "selected" : ""}>${v}</option>`).join("")}</select>
        <button type="button" class="icon-btn" data-body-del="${b.id}" aria-label="Remove">✕</button>
      </li>`).join("") || `<li class="muted small">Nothing added yet. Start at the top of your head and work down.</li>`;
    $("#body-download").disabled = !list.length;
  }
  bf.addEventListener("submit", (e) => {
    e.preventDefault();
    const what = bf.what.value.trim(); if (!what) return;
    const list = store.get("body", []);
    list.push({ id: Date.now().toString(36), area: bf.area.value, status: bf.status.value, what });
    store.set("body", list); bf.what.value = ""; renderBody(); toast("Added");
  });
  $("#body-list").addEventListener("change", (e) => {
    const id = e.target.dataset.bodyStatus; if (!id) return;
    const list = store.get("body", []); const b = list.find((x) => x.id === id); if (b) b.status = e.target.value;
    store.set("body", list); renderBody();
  });
  $("#body-list").addEventListener("click", (e) => {
    const id = e.target.closest("[data-body-del]")?.dataset.bodyDel; if (!id) return;
    store.set("body", store.get("body", []).filter((x) => x.id !== id)); renderBody();
  });
  $("#body-download").addEventListener("click", () => {
    const list = store.get("body", []);
    const lines = ["HEAD-TO-TOE INJURY & EXPOSURE SELF-ASSESSMENT", `Prepared ${new Date().toLocaleDateString()}`, ""];
    (window.BODY_AREAS || []).forEach((a) => {
      const items = list.filter((b) => b.area === a); if (!items.length) return;
      lines.push(a.toUpperCase()); items.forEach((b) => lines.push(`  - ${b.what}  [${STATUS[b.status].replace(/^\S+\s/, "")}]`)); lines.push("");
    });
    lines.push("Items not verified in records should be documented while still employed.");
    download("head-to-toe-assessment.txt", lines.join("\r\n"), "text/plain;charset=utf-8");
  });

  /* ---------------- Retirement: Tool 3 — 90-day structure ---------------- */
  const sf = $("#structure-form");
  sf.innerHTML = (window.STRUCTURE_FIELDS || []).map((f) => `<label>${esc(f.label)}<input name="${f.id}" placeholder="${esc(f.ph)}" autocomplete="off"></label>`).join("");
  const sdata = store.get("structure", {});
  (window.STRUCTURE_FIELDS || []).forEach((f) => { sf[f.id].value = sdata[f.id] || ""; });
  const structCount = () => { const d = store.get("structure", {}); $("#structure-count").textContent = `${(window.STRUCTURE_FIELDS || []).filter((f) => (d[f.id] || "").trim()).length}/${(window.STRUCTURE_FIELDS || []).length}`; };
  sf.addEventListener("input", (e) => { const d = store.get("structure", {}); d[e.target.name] = e.target.value; store.set("structure", d); structCount(); });
  sf.addEventListener("submit", (e) => e.preventDefault());

  /* ---------------- Retirement: Tool 4 — people to call ---------------- */
  const doms = window.CALL_DOMAINS || [];
  const telOf = (ph) => (ph || "").replace(/[^\d+]/g, "");
  const callLink = (x, p) => telOf(p.phone).length >= 7 ? `<a class="btn call small" href="tel:${esc(telOf(p.phone))}" aria-label="Call ${esc(p.name || x.label)}">📞</a>` : `<span class="pr-gap"></span>`;
  function peopleCount() { const d = store.get("people", {}); $("#people-count").textContent = `${doms.filter((x) => (d[x.id]?.name || "").trim()).length}/${doms.length}`; }
  function renderPeople() {
    const d = store.get("people", {});
    $("#people-list").innerHTML = doms.map((x) => {
      const p = d[x.id] || {};
      return `<div class="person-row" data-row="${x.id}">
        <div class="pr-label"><strong>${esc(x.label)}</strong><small>${esc(x.hint)}</small></div>
        <input data-person="${x.id}" data-f="name" placeholder="Name" value="${esc(p.name || "")}" aria-label="${esc(x.label)} name" autocomplete="off">
        <input data-person="${x.id}" data-f="phone" type="tel" placeholder="Phone" value="${esc(p.phone || "")}" aria-label="${esc(x.label)} phone" autocomplete="off">
        <span class="pr-call">${callLink(x, p)}</span>
      </div>`;
    }).join("");
    peopleCount();
  }
  // Save as you type; only the row's call button is redrawn so focus is never lost.
  $("#people-list").addEventListener("input", (e) => {
    const id = e.target.dataset.person; if (!id) return;
    const d = store.get("people", {}); d[id] = { ...(d[id] || {}), [e.target.dataset.f]: e.target.value.trim() };
    store.set("people", d); peopleCount();
    $(`[data-row="${id}"] .pr-call`).innerHTML = callLink(doms.find((x) => x.id === id), d[id]);
  });

  /* ---------------- Retirement: calendar ---------------- */
  let calMonth = new Date(); calMonth.setDate(1);
  let calSelected = null;
  function monthEvents(y, m) {
    const evs = [...(C.retirementEvents || []).map((e) => ({ ...e, src: "r" }))];
    if ($("#cal-include-community").checked) evs.push(...C.communityEvents.map((e) => ({ ...e, src: "c" })));
    const out = [];
    evs.forEach((ev) => occurrencesInMonth(ev, y, m).forEach((d) => out.push({ ...ev, startDt: withTime(d, ev.start), endDt: withTime(d, ev.end) })));
    courseEvents().forEach((ev) => { if (ev.startDt.getFullYear() === y && ev.startDt.getMonth() === m) out.push(ev); });
    return out.sort((a, b) => a.startDt - b.startDt);
  }
  function renderCalendar() {
    const y = calMonth.getFullYear(), m = calMonth.getMonth();
    $("#cal-title").textContent = calMonth.toLocaleDateString(undefined, { month: "long", year: "numeric" });
    const evs = monthEvents(y, m);
    const first = new Date(y, m, 1), start = new Date(y, m, 1 - first.getDay());
    const todayStr = new Date().toDateString();
    let html = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => `<div class="cal-dow" role="columnheader">${d}</div>`).join("");
    for (let i = 0; i < 42; i++) {
      const d = new Date(start); d.setDate(start.getDate() + i);
      if (i === 35 && d.getMonth() !== m) break;
      const dayEvs = evs.filter((e) => e.startDt.toDateString() === d.toDateString());
      const inMonth = d.getMonth() === m;
      const label = `${d.toLocaleDateString(undefined, { month: "long", day: "numeric" })}${dayEvs.length ? ", " + dayEvs.length + " event" + (dayEvs.length > 1 ? "s" : "") : ""}`;
      html += `<button class="cal-day${inMonth ? "" : " out"}${d.toDateString() === todayStr ? " today" : ""}${dayEvs.length ? " has" : ""}" data-day="${d.toDateString()}" aria-pressed="${calSelected === d.toDateString()}" aria-label="${esc(label)}" ${inMonth ? "" : 'tabindex="-1"'}>
        <span class="n">${d.getDate()}</span><span class="cal-dots">${dayEvs.map((e) => `<i class="${e.src}"></i>`).join("")}</span></button>`;
    }
    $("#cal-grid").innerHTML = html;
    const shown = calSelected ? evs.filter((e) => e.startDt.toDateString() === calSelected) : evs;
    $("#cal-list-title").textContent = calSelected ? `Events on ${new Date(calSelected).toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" })}` : `Events in ${calMonth.toLocaleDateString(undefined, { month: "long" })}`;
    $("#cal-list").innerHTML = shown.length ? shown.map(eventCard).join("") : `<p class="muted">No events${calSelected ? " this day" : " this month. Gatherings are every other month"}.</p>`;
  }
  $("#cal-prev").addEventListener("click", () => { calMonth.setMonth(calMonth.getMonth() - 1); calSelected = null; renderCalendar(); });
  $("#cal-next").addEventListener("click", () => { calMonth.setMonth(calMonth.getMonth() + 1); calSelected = null; renderCalendar(); });
  $("#cal-include-community").addEventListener("change", renderCalendar);
  $("#cal-grid").addEventListener("click", (e) => {
    const b = e.target.closest("[data-day]"); if (!b) return;
    calSelected = calSelected === b.dataset.day ? null : b.dataset.day; renderCalendar();
  });

  /* ---------------- Retirement: contacts & learn ---------------- */
  const nav = R.navigation || {};
  $("#nav-appt-text").innerHTML = `30 minutes. It walks your checklist and routes you to the right door. It isn't advice. ${nav.phone || nav.email
    ? `Contact <strong>${esc(nav.name || "the program")}</strong>: ${nav.phone ? `<a href="tel:${esc(nav.phone.replace(/[^\d+]/g, ""))}">${esc(nav.phone)}</a>` : ""}${nav.phone && nav.email ? " · " : ""}${nav.email ? `<a href="mailto:${esc(nav.email)}">${esc(nav.email)}</a>` : ""}.`
    : `Book it with the <strong>${esc(nav.name || "Retirement Transition Program")}</strong> before you leave the course. Contact details will be posted here.`}`;
  $("#connect-list").innerHTML = (C.retirementContacts || []).map((c) => `
    <article class="card contact">
      <div><span class="domain">${esc(c.domain)}</span><h3>${esc(c.name)}</h3><p class="sub">${esc(c.desc)}</p></div>
      <div class="btn-row">
        ${c.phone ? `<a class="btn call small" href="tel:${esc(c.phone)}">📞 ${esc(c.display)}</a>` : ""}
        ${c.phone2 ? `<a class="btn small" href="tel:${esc(c.phone2)}">📞 ${esc(c.display2)}</a>` : ""}
        ${c.url ? `<a class="btn small" href="${esc(c.url)}" target="_blank" rel="noopener">Website ↗</a>` : ""}
      </div>
    </article>`).join("");
  $("#retire-tips").innerHTML = (window.RETIRE_LEARN || []).map((t, i) => `<details ${i === 0 ? "open" : ""}><summary>${esc(t.t)}</summary><div class="acc-body">${t.b}</div></details>`).join("") +
    `<p class="small muted learn-note">Education, not advice. The Department never gives individual financial advice. Talk to FPPA, Fidelity, or a qualified professional about your own situation.</p>`;

  function renderRetire() { renderPath(); renderRollout(); renderCountdown(); renderChecklist(); renderCalendar(); }
  renderCourses(); renderBody(); structCount(); renderPeople(); renderRetire();

  /* ---------------- Box breathing ---------------- */
  const PHASES = [
    { name: "Inhale", scale: 1, pos: "up" },
    { name: "Hold", scale: 1, pos: "right" },
    { name: "Exhale", scale: .75, pos: "down" },
    { name: "Hold", scale: .75, pos: "left" }
  ];
  const circle = $("#breath-circle"), dot = $("#breath-dot");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let bTimer = null, phase = 0, sec = 4, rounds = 0, running = false;
  const corners = { up: ["-10px", "calc(100% - 10px)"], right: ["calc(100% - 10px)", "calc(100% - 10px)"], down: ["calc(100% - 10px)", "-10px"], left: ["-10px", "-10px"] }; // [left, bottom] end positions
  function setPhase(i) {
    const p = PHASES[i];
    $("#breath-phase").textContent = p.name;
    $("#breath-sr").textContent = p.name;
    circle.style.transform = `scale(${p.scale})`;
    if (!reduce) {
      dot.style.transition = "left 4s linear, bottom 4s linear";
      const [l, b] = corners[p.pos]; dot.style.left = l; dot.style.bottom = b;
    }
    if (navigator.vibrate) navigator.vibrate(40);
  }
  function tick() {
    sec--;
    if (sec === 0) {
      phase = (phase + 1) % 4; sec = 4;
      if (phase === 0) { rounds++; $("#breath-rounds").textContent = rounds; }
      setPhase(phase);
    }
    $("#breath-count").textContent = sec;
  }
  function stopBreath() {
    clearInterval(bTimer); running = false;
    $("#breath-toggle").textContent = "Start"; $("#breath-phase").textContent = "Ready"; $("#breath-count").textContent = "4";
    circle.style.transform = "scale(.75)"; dot.style.transition = "none"; dot.style.left = "-10px"; dot.style.bottom = "-10px";
  }
  $("#breath-toggle").addEventListener("click", () => {
    if (running) return stopBreath();
    running = true; phase = 0; sec = 4; rounds = 0; $("#breath-rounds").textContent = "0";
    $("#breath-toggle").textContent = "Stop"; $("#breath-count").textContent = "4";
    requestAnimationFrame(() => setPhase(0));
    bTimer = setInterval(tick, 1000);
  });
  document.addEventListener("visibilitychange", () => { if (document.hidden && running) stopBreath(); });

  /* ---------------- Privacy wipe ---------------- */
  $("#wipe-all").addEventListener("click", () => {
    if (!confirm("Erase ALL data this app stored on this device (log, plans, checklist, profile)?")) return;
    Object.keys(localStorage).filter((k) => k.startsWith(KEY)).forEach((k) => localStorage.removeItem(k));
    location.reload();
  });

  /* ---------------- Service worker ---------------- */
  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    // When a new version takes over, reload once so the page and scripts match.
    let reloaded = false;
    const hadController = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener("controllerchange", () => { if (hadController && !reloaded) { reloaded = true; location.reload(); } });
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").then((r) => r.update()).catch(() => {}));
  }
})();
