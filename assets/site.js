/* משותף לכל הדפים: תפריט, מעקב, הסכמה וטופס לידים */
{
  const C = window.MALI, T = C.tracking, $ = (s, r = document) => r.querySelector(s);
  const store = {
    get(k, s = localStorage) { try { return s.getItem(k); } catch { return null; } },
    set(k, v, s) { try { (s || localStorage).setItem(k, v); } catch {} }
  };

  /* ---------- menu ---------- */
  const mn = $(".mn"), nav = $(".hd nav");
  const menu = on => { nav.classList.toggle("on", on); mn.setAttribute("aria-expanded", on); };
  mn?.addEventListener("click", () => menu(!nav.classList.contains("on")));
  nav?.addEventListener("click", e => e.target.closest("a") && menu(false));
  addEventListener("keydown", e => { if (e.key === "Escape" && nav?.classList.contains("on")) { menu(false); mn.focus(); } });

  /* ---------- tracking ---------- */
  const js = src => { const s = document.createElement("script"); s.async = true; s.src = src; document.head.append(s); };
  let live = false;
  function start() {
    if (live) return; live = true;
    if (T.metaPixel) {
      const f = window.fbq = function () { f.callMethod ? f.callMethod(...arguments) : f.queue.push(arguments); };
      window._fbq = f; f.push = f; f.loaded = true; f.version = "2.0"; f.queue = [];
      js("https://connect.facebook.net/en_US/fbevents.js");
      fbq("init", T.metaPixel); fbq("track", "PageView");
    }
    window.dataLayer = window.dataLayer || [];
    if (T.ga4 || T.googleAds) {
      window.gtag = function () { dataLayer.push(arguments); };
      js("https://www.googletagmanager.com/gtag/js?id=" + (T.ga4 || T.googleAds));
      gtag("js", new Date());
      if (T.ga4) gtag("config", T.ga4);
      if (T.googleAds) gtag("config", T.googleAds);
    }
    if (T.gtm) { dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" }); js("https://www.googletagmanager.com/gtm.js?id=" + T.gtm); }
  }
  function track(name, data = {}, id) {
    if (!live) return;
    const lead = name === "lead";
    window.fbq?.("track", lead ? "Lead" : "Contact", data, id ? { eventID: id } : {});
    window.gtag?.("event", lead ? "generate_lead" : "contact", data);
    if (lead && T.googleAdsLead) window.gtag?.("event", "conversion", { send_to: T.googleAdsLead });
    if (T.gtm) dataLayer.push({ event: lead ? "mali_lead" : "mali_contact", ...data });
  }
  document.addEventListener("click", e => {
    const a = e.target.closest('a[href*="wa.me"],a[href^="tel:"]');
    if (a) track("contact", { method: a.href.startsWith("tel:") ? "phone" : "whatsapp" });
  });
  if (T.metaPixel || T.ga4 || T.googleAds || T.gtm) {
    const c = store.get("mali_consent");
    if (!T.askConsent || c === "yes") start();
    else if (c !== "no") {
      const b = document.createElement("section");
      b.className = "cs"; b.setAttribute("aria-label", "עוגיות ומדידה");
      b.innerHTML = `האתר משתמש בכלי מדידה ופרסום כדי להבין מה עובד. <a href="${document.documentElement.dataset.root || ""}privacy/">מדיניות פרטיות</a><div><button class="btn p" type="button" data-v="yes">מאשרים</button><button class="btn o" type="button" data-v="no">לא תודה</button></div>`;
      b.addEventListener("click", e => { const v = e.target.dataset?.v; if (!v) return; store.set("mali_consent", v); b.remove(); if (v === "yes") { start(); dispatchEvent(new Event("mali-consent")); } });
      document.body.append(b);
    }
  }

  /* ---------- links and dates from config ---------- */
  const ROOT = document.documentElement.dataset.root || "";
  // מועד קרוב מתוך ההגדרות. מועד שעבר או ריק: לא מוצג, וכפתור התשלום מוביל לטופס
  const next = k => { const d = C.next[k], m = /(\d+)\.(\d+)\.(\d+)/.exec(d || ""); return d && !(m && new Date(2000 + m[3] % 100, m[2] - 1, +m[1] + 1) < new Date()) ? d : ""; };
  for (const a of document.querySelectorAll("[data-link]")) { const u = C.links[a.dataset.link]; if (u && (!a.dataset.when || (C.payOpen?.[a.dataset.when] && next(a.dataset.when)))) { a.href = u; a.target = "_blank"; a.rel = "noopener"; a.hidden = false; } }
  for (const e of document.querySelectorAll("[data-next]")) { const d = next(e.dataset.next); if (d) { e.textContent = "המועד הבא: " + d; e.hidden = false; } }

  if (C.contactEmail) for (const e of document.querySelectorAll("[data-email]")) { const a = document.createElement("a"); a.href = "mailto:" + C.contactEmail; a.textContent = C.contactEmail; e.replaceChildren(" מייל: ", a); e.hidden = false; }

  /* ---------- purchase, once per thank-you page visit ---------- */
  const buy = document.body.dataset.buy;
  if (buy !== undefined) {
    const k = "mali_buy" + location.pathname;
    const send = () => { if (!live || store.get(k, sessionStorage)) return; store.set(k, "1", sessionStorage); const d = { currency: "ILS", value: +buy || 0, content_name: document.title }; window.fbq?.("track", "Purchase", d); window.gtag?.("event", "purchase", { ...d, transaction_id: "w" + Date.now() }); if (T.gtm) dataLayer.push({ event: "mali_purchase", ...d }); };
    send(); addEventListener("mali-consent", send);
  }

  /* ---------- where the visitor came from ---------- */
  const q = new URLSearchParams(location.search), keys = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];
  let src = {}; try { src = JSON.parse(store.get("mali_src", sessionStorage)) || {}; } catch {}
  for (const k of keys) if (q.get(k)) src[k] = q.get(k).slice(0, 120);
  if (Object.keys(src).length) store.set("mali_src", JSON.stringify(src), sessionStorage);

  /* ---------- lead form ---------- */
  for (const a of document.querySelectorAll("[data-topic]")) a.addEventListener("click", () => { const s = $("#f-topic"); if (s) s.value = a.dataset.topic; });

  for (const f of document.querySelectorAll("form.lf")) f.addEventListener("submit", async e => {
    e.preventDefault();
    const er = $(".er", f), bt = $("button[type=submit]", f), v = Object.fromEntries(new FormData(f));
    for (const i of f.elements) i.removeAttribute("aria-invalid");
    const bad = (el, m) => { el.setAttribute("aria-invalid", "true"); er.textContent = m; er.hidden = false; el.focus(); };
    const phone = (v.phone || "").replace(/[^\d+]/g, "").replace(/^\+?972/, "0");
    if (!v.name?.trim()) return bad(f.elements.name, "כתבו שם כדי שאדע אל מי לחזור.");
    if (!/^0\d{8,9}$/.test(phone)) return bad(f.elements.phone, "מספר הטלפון לא מלא. לדוגמה: 050-1234567");
    if (v.email && !/^\S+@\S+\.\S+$/.test(v.email)) return bad(f.elements.email, "כתובת המייל לא תקינה. אפשר גם להשאיר ריק.");
    er.hidden = true;
    if (v.website) return; // honeypot
    const id = "lead-" + Date.now() + "-" + Math.random().toString(36).slice(2, 8);
    const lead = { id, name: v.name.trim(), phone, email: v.email || "", topic: v.topic || "", mailing: v.mailing === "on", page: location.pathname, ...src };
    const done = (title, text, wa) => {
      const d = document.createElement("div"); d.className = "ok"; d.tabIndex = -1; d.setAttribute("role", "status");
      const h = document.createElement("h3"); h.textContent = title; const p = document.createElement("p"); p.textContent = text; d.append(h, p);
      if (wa) { const a = document.createElement("a"); a.className = "btn p"; a.href = wa; a.target = "_blank"; a.rel = "noopener"; a.textContent = "שליחה בוואטסאפ"; d.append(a); }
      f.replaceChildren(d); d.focus();
    };
    const wa = "https://wa.me/" + C.leads.whatsapp + "?text=" + encodeURIComponent(`היי מלי, הגעתי מהאתר.\nשם: ${lead.name}\nטלפון: ${lead.phone}${lead.email ? "\nמייל: " + lead.email : ""}\nמעניין אותי: ${lead.topic}`);
    if (!C.leads.endpoint) return done("כמעט סיימנו", "לחצו כדי לשלוח לי את הפרטים בוואטסאפ, ואחזור אליכם.", wa);
    const label = bt.textContent; bt.disabled = true; bt.textContent = "שולחים...";
    try {
      const r = await fetch(C.leads.endpoint, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(lead) });
      if (!(await r.json()).ok) throw 0;
      track("lead", { content_name: lead.topic }, id);
      setTimeout(() => location.assign(ROOT + "thanks/" + (f.dataset.thanks || "contact") + "/"), 350);
    } catch {
      bt.disabled = false; bt.textContent = label;
      done("הפרטים לא נשלחו", "אפשר לשלוח אותם בוואטסאפ בלחיצה אחת.", wa);
    }
  });
}
