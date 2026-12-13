/* app.js — renders the studio page from data.js and runs the chat UI. */
(function () {
  const B = BUSINESS;
  const A = StudioAssistant;
  const $ = (sel) => document.querySelector(sel);
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  };

  /* ---------- page content ---------- */

  $("#hero-intro").textContent = B.intro;
  $("#address-line").textContent = B.address;
  $("#address-note").textContent = B.addressNote;
  $("#parking-line").textContent = B.facts.parking;
  $("#first-visit").textContent = B.facts.firstVisit;
  $("#hours-note").textContent = B.hoursNote;

  /* open / closed, in Alexandria time */
  function alexandriaNow() {
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Africa/Cairo", weekday: "long", hour: "2-digit", minute: "2-digit", hour12: false
    }).formatToParts(new Date());
    const get = (t) => (parts.find((p) => p.type === t) || {}).value;
    const mins = parseInt(get("hour"), 10) * 60 + parseInt(get("minute"), 10);
    return { day: get("weekday"), mins: mins };
  }
  function openState() {
    const now = alexandriaNow();
    const today = B.hours.find((h) => h.day === now.day);
    const toMin = (s) => { const [h, m] = s.split(":").map(Number); return h * 60 + m; };
    if (today && now.mins >= toMin(today.open) && now.mins < toMin(today.close)) {
      return { open: true, label: "Open now · until " + today.close };
    }
    const next = B.hours[(B.hours.findIndex((h) => h.day === now.day) + 1) % B.hours.length];
    const todayLabel = today ? "opens " + today.open + " today" : "opens " + next.open + " " + next.day;
    return { open: false, label: "Closed · " + (today && now.mins < toMin(today.open) ? todayLabel : "opens " + next.open + " " + next.day) };
  }
  const state = openState();
  $("#today-hours").textContent = state.open ? "Open until " + B.hours.find((h) => h.day === alexandriaNow().day).close : state.label.replace("Closed · ", "");

  const meta = $("#hero-meta");
  const openPill = el("span", "pill" + (state.open ? "" : " closed"));
  openPill.appendChild(el("i", "live-dot"));
  openPill.appendChild(el("b", "", state.open ? "Open now" : "Closed now"));
  openPill.appendChild(el("span", "", state.open ? "until " + B.hours.find((h) => h.day === alexandriaNow().day).close : state.label.replace("Closed · ", "")));
  meta.appendChild(openPill);
  [["Same-day", "emergency slots"], ["Arabic &", "English"]].forEach(function (pair) {
    const p = el("span", "pill");
    p.appendChild(el("b", "", pair[0]));
    p.appendChild(el("span", "", pair[1]));
    meta.appendChild(p);
  });

  /* services */
  const grid = $("#service-grid");
  B.services.forEach(function (s) {
    const card = el("article", "service-card");
    if (s.tag) card.appendChild(el("span", "tag", s.tag));
    card.appendChild(el("h3", "", s.name));
    card.appendChild(el("p", "svc-short", s.short));
    const foot = el("div", "svc-foot");
    foot.appendChild(el("span", "svc-price", s.priceLabel));
    foot.appendChild(el("span", "svc-time", s.duration));
    card.appendChild(foot);
    grid.appendChild(card);
  });

  /* the "what it can answer" panel */
  const ask = $("#ask-grid");
  A.suggestions.forEach(function (group) {
    const box = el("div", "ask-group");
    box.appendChild(el("h3", "", group.group));
    const row = el("div", "ask-chips");
    group.items.forEach(function (q) {
      const c = el("button", "chip", q);
      c.type = "button";
      c.addEventListener("click", function () { openChat(q); });
      row.appendChild(c);
    });
    box.appendChild(row);
    ask.appendChild(box);
  });

  /* prices */
  const prices = $("#price-list");
  B.services.forEach(function (s) {
    const row = el("div", "price-row");
    row.appendChild(el("span", "name", s.name));
    row.appendChild(el("span", "dots"));
    row.appendChild(el("span", "amount", s.priceLabel));
    prices.appendChild(row);
  });

  /* hours */
  const table = $("#hours-table");
  const todayName = alexandriaNow().day;
  B.hours.forEach(function (h) {
    const tr = el("tr", h.day === todayName ? "today" : "");
    tr.appendChild(el("td", "", h.day));
    tr.appendChild(el("td", "", h.open + " – " + h.close));
    table.appendChild(tr);
  });

  /* faq */
  const faq = $("#faq-list");
  B.faq.forEach(function (f) {
    const d = el("details");
    d.appendChild(el("summary", "", f.q));
    d.appendChild(el("p", "", f.a));
    faq.appendChild(d);
  });

  /* ---------- chat ---------- */

  const chat = $("#chat");
  const body = $("#chat-body");
  const chipsRow = $("#chat-chips");
  const input = $("#chat-input");
  const composer = $("#composer");
  let ctx = { lastSubject: null, lastIntent: null };
  let greeted = false;
  let busy = false;

  function scrollDown() { body.scrollTop = body.scrollHeight; }

  function addMessage(role, text, source) {
    const wrap = el("div", "msg " + role);
    wrap.appendChild(el("div", "bubble", text));
    if (source) {
      const s = el("span", "src");
      s.appendChild(document.createTextNode("from "));
      s.appendChild(el("b", "", source));
      wrap.appendChild(s);
    }
    body.appendChild(wrap);
    scrollDown();
    return wrap;
  }

  function showTyping() {
    const wrap = el("div", "msg bot");
    const b = el("div", "bubble typing");
    for (let i = 0; i < 3; i++) b.appendChild(el("i"));
    wrap.appendChild(b);
    body.appendChild(wrap);
    scrollDown();
    return wrap;
  }

  let welcomePanel = null;

  function welcomeCard() {
    const box = el("div", "ask-card");
    box.appendChild(el("p", "ask-title", "I answer only from this page. Here is what it covers:"));
    A.suggestions.forEach(function (group) {
      box.appendChild(el("h4", "", group.group));
      const row = el("div", "ask-chips");
      group.items.slice(0, 2).forEach(function (q) {
        const c = el("button", "chip", q);
        c.type = "button";
        c.addEventListener("click", function () { send(q); });
        row.appendChild(c);
      });
      box.appendChild(row);
    });
    box.appendChild(el("p", "ask-note", "If something is not on the page, I will say so instead of making it up."));
    body.appendChild(box);
    scrollDown();
    return box;
  }

  function setChips(list) {
    chipsRow.innerHTML = "";
    (list || []).slice(0, 3).forEach(function (q) {
      const c = el("button", "chip", q);
      c.type = "button";
      c.addEventListener("click", function () { send(q); });
      chipsRow.appendChild(c);
    });
  }

  function reply(text) {
    const result = A.answer(text, ctx);
    if (!result.unknown) {
      if (result.subject) ctx.lastSubject = result.subject;
      if (result.intent) ctx.lastIntent = result.intent;
    }
    const typing = showTyping();
    const wait = Math.min(1100, 420 + result.reply.length * 6);
    busy = true;
    setTimeout(function () {
      typing.remove();
      addMessage("bot", result.reply, result.source);
      setChips(result.chips);
      busy = false;
      scrollDown();
    }, wait);
  }

  function send(text) {
    const clean = String(text || "").trim();
    if (!clean || busy) return;
    if (welcomePanel) { welcomePanel.remove(); welcomePanel = null; }
    addMessage("me", clean);
    setChips([]);
    input.value = "";
    reply(clean);
  }

  function openChat(firstQuestion) {
    chat.classList.add("open");
    chat.setAttribute("aria-hidden", "false");
    document.body.classList.add("chat-open");
    if (!greeted) {
      greeted = true;
      addMessage("bot", A.welcome, "This page");
      welcomePanel = welcomeCard();
      setChips(["How much is a check-up?", "Do you take insurance?", "How do I book?"]);
    }
    if (firstQuestion) setTimeout(function () { send(firstQuestion); }, 260);
    else if (window.innerWidth >= 720) setTimeout(function () { input.focus(); }, 300);
  }

  function closeChat() {
    chat.classList.remove("open");
    chat.setAttribute("aria-hidden", "true");
    document.body.classList.remove("chat-open");
  }

  document.querySelectorAll("[data-open-chat]").forEach(function (b) {
    b.addEventListener("click", function () { openChat(); });
  });
  $("#chat-close").addEventListener("click", closeChat);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeChat(); });
  composer.addEventListener("submit", function (e) { e.preventDefault(); send(input.value); });
})();
