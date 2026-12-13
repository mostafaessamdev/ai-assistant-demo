/* ============================================================
   assistant.js — the answering engine.
   No API key, no network call. It matches what the visitor asks
   against the studio's own content (data.js) and answers with
   that, or says plainly that it does not know.
   ============================================================ */
(function (root, factory) {
  const B = typeof module !== "undefined" && module.exports ? require("./data.js") : root.BUSINESS;
  const api = factory(B);
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.StudioAssistant = api;
})(typeof self !== "undefined" ? self : this, function (B) {

  /* ---------- normalisation ---------- */

  const PHRASES = [
    ["how much does it cost", "price"], ["how much is it", "price"], ["how much", "price"],
    ["what does it cost", "price"], ["what s the price", "price"], ["what is the price", "price"],
    ["what s the cost", "price"], ["what is the cost", "price"], ["how expensive", "price"],
    ["how long does it take", "duration"], ["how long will it take", "duration"], ["how long", "duration"],
    ["how many minutes", "duration"], ["how much time", "duration"],
    ["root canal", "rootcanal"], ["rct", "rootcanal"],
    ["check up", "checkup"], ["scale and polish", "cleaning"], ["clean and polish", "cleaning"],
    ["x ray", "xray"], ["walk in", "walkin"], ["without an appointment", "walkin"], ["no appointment", "walkin"],
    ["same day", "sameday"], ["right now", "today"],
    ["are you open", "hours"], ["open till", "hours"], ["open until", "hours"], ["opening hours", "hours"],
    ["what time", "hours"], ["when do you", "hours"], ["when are you", "hours"], ["closing time", "hours"],
    ["do you take", "accept"], ["do you accept", "accept"], ["take insurance", "insurance"], ["accept insurance", "insurance"],
    ["insurance cover", "insurance"], ["my insurance", "insurance"],
    ["real person", "human"], ["human being", "human"], ["talk to someone", "human"], ["speak to someone", "human"], ["speak to a person", "human"],
    ["first visit", "firstvisit"], ["first time", "firstvisit"], ["never been", "firstvisit"],
    ["no show", "cancel"], ["not show up", "cancel"],
    ["wisdom tooth", "wisdom"], ["wisdom teeth", "wisdom"],
    ["pull out", "extraction"], ["remove a tooth", "extraction"], ["take a tooth out", "extraction"],
    ["gum disease", "gum"], ["bleeding gums", "gum"], ["night guard", "guard"], ["mouth guard", "guard"],
    ["second opinion", "secondopinion"], ["payment plan", "payment"], ["pay in", "payment"],
    ["instalments", "payment"], ["installments", "payment"], ["credit card", "payment"], ["debit card", "payment"],
    ["how do i get there", "location"], ["how do i find you", "location"], ["where are you", "location"],
    ["what s included", "includes"], ["what is included", "includes"], ["what do i get", "includes"],
    ["comes with", "includes"], ["come with", "includes"],
    ["how do i book", "booking"], ["can i book", "booking"], ["make an appointment", "booking"],
    ["get an appointment", "booking"], ["available", "booking"], ["availability", "booking"],
    ["is this real", "demo"], ["are you real", "demo"], ["are you a bot", "demo"], ["are you human", "human"],
    ["are you an ai", "demo"], ["real clinic", "demo"], ["is this a demo", "demo"],
    ["what can you do", "capabilities"], ["what do you know", "capabilities"], ["how does this work", "capabilities"],
    ["who are you", "capabilities"], ["what can i ask", "capabilities"],
    ["thank you", "thanks"], ["thanks", "thanks"], ["good bye", "goodbye"],
    ["does it hurt", "hurt"], ["is it painful", "hurt"], ["will it hurt", "hurt"], ["painful", "hurt"],
    ["scared", "nervous"], ["afraid", "nervous"], ["anxious", "nervous"], ["nervous", "nervous"],
    ["do you speak", "language"], ["speak english", "language"], ["speak arabic", "language"],
    ["in arabic", "language"], ["in english", "language"],
    ["sterilise", "sterilization"], ["sterilize", "sterilization"], ["hygiene", "sterilization"], ["clean instruments", "sterilization"],
    ["guarantee", "warranty"], ["waiting time", "wait"], ["how long is the wait", "wait"], ["how busy", "wait"],
    ["referred", "referral"], ["referral", "referral"]
  ];

  const SYN = {
    cost: "price", costs: "price", fee: "price", fees: "price", charge: "price", charges: "price",
    rate: "price", rates: "price", pricing: "price", expensive: "price", cheap: "price", cheapest: "price", afford: "price",
    hour: "hours", open: "hours", opens: "hours", opening: "hours", close: "hours", closes: "hours",
    closing: "hours", closed: "hours", timing: "hours", schedule: "hours", till: "hours", until: "hours",
    book: "booking", books: "booking", booked: "booking", appointment: "booking", appointments: "booking",
    reserve: "booking", reservation: "booking", slot: "booking", slots: "booking", arrange: "booking",
    long: "duration", take: "duration", takes: "duration", minutes: "duration", quick: "duration", length: "duration",
    include: "includes", included: "includes", including: "includes", package: "includes", packages: "includes", contain: "includes",
    insure: "insurance", insured: "insurance", coverage: "insurance", cover: "insurance", covered: "insurance",
    claim: "insurance", metlife: "insurance", axa: "insurance", insurer: "insurance",
    pay: "payment", payment: "payment", payments: "payment", cash: "payment", card: "payment", cards: "payment",
    visa: "payment", mastercard: "payment", instapay: "payment", installment: "payment", instalment: "payment", split: "payment", wallet: "payment",
    address: "location", located: "location", location: "location", directions: "location", map: "location",
    near: "location", nearby: "location", where: "location",
    park: "parking", lot: "parking",
    phone: "contact", call: "contact", number: "contact", whatsapp: "contact", contact: "contact", email: "contact", reach: "contact",
    emergency: "emergency", urgent: "emergency", urgently: "emergency", pain: "emergency", toothache: "emergency",
    ache: "emergency", swelling: "emergency", swollen: "emergency", broken: "emergency", broke: "emergency",
    bleeding: "emergency", bleed: "emergency", chipped: "emergency", knocked: "emergency",
    kid: "kid", kids: "kid", child: "kid", children: "kid", son: "kid", daughter: "kid", baby: "kid", toddler: "kid",
    languages: "language", arabic: "language", english: "language", french: "language", speak: "language", speaking: "language", speaks: "language",
    scared: "nervous", afraid: "nervous", fear: "nervous", anxious: "nervous", anxiety: "nervous", phobia: "nervous",
    cancellation: "cancel", reschedule: "cancel", postpone: "cancel", late: "cancel", lateness: "cancel", refund: "cancel",
    bot: "demo", robot: "demo", programmed: "demo", ai: "demo", fake: "demo",
    clean: "cleaning", cleaning: "cleaning", scale: "cleaning", polish: "cleaning", tartar: "cleaning", plaque: "cleaning",
    exam: "checkup", examination: "checkup", check: "checkup", routine: "checkup",
    whiten: "whitening", whitening: "whitening", bleach: "whitening", bleaching: "whitening", white: "whitening",
    brighter: "whitening", brighten: "whitening", yellow: "whitening", yellowing: "whitening", stain: "whitening", stains: "whitening",
    filling: "filling", fillings: "filling", cavity: "filling", cavities: "filling", decay: "filling", caries: "filling", composite: "filling",
    root: "rootcanal", canal: "rootcanal", nerve: "rootcanal", abscess: "rootcanal", infected: "rootcanal", infection: "rootcanal",
    crown: "crown", crowns: "crown", cap: "crown", zirconia: "crown",
    braces: "braces", brace: "braces", orthodontics: "braces", orthodontic: "braces", aligner: "braces", aligners: "braces",
    invisalign: "braces", straighten: "braces", crooked: "braces", bite: "braces", retainer: "braces", retainers: "braces",
    implant: "implant", implants: "implant", missing: "implant",
    denture: "denture", dentures: "denture", extracted: "extraction", gums: "gum", laser: "laser",
    veneer: "veneer", veneers: "veneer", sedation: "sedation", guard: "guard", tmj: "tmj", jaw: "tmj"
  };

  const SUBJECTS = [
    { id: "checkup", kw: ["checkup", "cleaning"] },
    { id: "whitening", kw: ["whitening"] },
    { id: "filling", kw: ["filling", "cavity", "decay"] },
    { id: "rootcanal", kw: ["rootcanal", "nerve"] },
    { id: "crown", kw: ["crown", "zirconia"] },
    { id: "braces", kw: ["braces", "aligner", "orthodontics", "retainer"] },
    { id: "implant", kw: ["implant", "missing tooth"] },
    { id: "kids", kw: ["kid", "child"] },
    { id: "emergency", kw: ["emergency", "toothache", "swelling", "broken tooth"] },
    { id: "xray", kw: ["xray"] }
  ];

  const INTENTS = [
    { id: "price", kw: ["price"] },
    { id: "duration", kw: ["duration"] },
    { id: "includes", kw: ["includes"] },
    { id: "booking", kw: ["booking", "today"] },
    { id: "hours", kw: ["hours"] },
    { id: "insurance", kw: ["insurance", "accept"] },
    { id: "payment", kw: ["payment"] },
    { id: "location", kw: ["location"] },
    { id: "parking", kw: ["parking"] },
    { id: "contact", kw: ["contact"] },
    { id: "emergency", kw: ["emergency"] },
    { id: "kid", kw: ["kid"] },
    { id: "language", kw: ["language"] },
    { id: "sterilization", kw: ["sterilization"] },
    { id: "firstvisit", kw: ["firstvisit"] },
    { id: "cancel", kw: ["cancel"] },
    { id: "walkin", kw: ["walkin"] },
    { id: "nervous", kw: ["nervous", "hurt"] },
    { id: "warranty", kw: ["warranty"] },
    { id: "referral", kw: ["referral"] },
    { id: "wait", kw: ["wait"] },
    { id: "demo", kw: ["demo"] },
    { id: "human", kw: ["human"] },
    { id: "capabilities", kw: ["capabilities"] },
    { id: "thanks", kw: ["thanks"] },
    { id: "goodbye", kw: ["goodbye"] },
    { id: "greeting", kw: ["greeting"] }
  ];

  /* ---------- topics the page does not cover (honest unknowns) ---------- */

  const UNCOVERED = [
    { kw: ["extraction", "wisdom"], answer:
      "Taking a tooth out is not on this page, so I will not put a number on it. The studio can tell you in a minute on WhatsApp " + B.whatsapp + ". What the page does cover: a same-day emergency visit is 500 EGP including the X-ray." },
    { kw: ["gum", "laser"], answer:
      "Gum treatment is not on this page, so anything I said would be a guess. Ask the studio on WhatsApp " + B.whatsapp + " — they will also say whether you need a referral first." },
    { kw: ["veneer"], answer:
      "Veneers are not on this page. The closest thing it covers is a zirconia crown at 4,500 EGP per tooth, but that is a different treatment, so treat it as a rough idea only." },
    { kw: ["sedation"], answer:
      "Sedation is not mentioned anywhere on this page, so I cannot tell you whether the studio offers it. WhatsApp " + B.whatsapp + " and they will answer that directly." },
    { kw: ["denture"], answer:
      "Dentures are not on this page. If you are weighing up options for a missing tooth, the page does cover implants: from 15,000 EGP per implant, plus 4,500 EGP for the crown on top." },
    { kw: ["guard", "tmj"], answer:
      "Night guards and jaw problems are not covered on this page, so I do not know whether the studio treats them. WhatsApp " + B.whatsapp + " is the fastest honest answer." },
    { kw: ["secondopinion"], answer:
      "There is nothing on this page about second opinions, so I will not invent a policy. Ask on WhatsApp " + B.whatsapp + ". A second look usually starts with a check-up, 600 EGP." }
  ];

  const GREETINGS = ["hi", "hello", "hey", "good morning", "good evening", "good afternoon", "salam", "salaam", "marhaba", "hola"];

  /* ---------- suggestion chips ---------- */

  const SUGGESTIONS = [
    { group: "Prices", items: ["How much is a check-up?", "How much is whitening?", "What does braces cost?"] },
    { group: "Before you come", items: ["What's included in a check-up?", "How long does whitening take?", "Do you take insurance?", "Can I pay in instalments?"] },
    { group: "Booking and hours", items: ["When are you open?", "How do I book?", "Can I walk in?", "Where are you?"] },
    { group: "The awkward ones", items: ["Do you see children?", "I'm nervous about dentists", "Can I cancel?", "Do you do implants?"] }
  ];

  /* ---------- helpers ---------- */

  const SERVICE = {};
  B.services.forEach(function (s) { SERVICE[s.id] = s; });

  function lower(s) { return s.charAt(0).toLowerCase() + s.slice(1); }

  function list(items) {
    if (items.length <= 1) return items.join("");
    return items.slice(0, -1).join(", ") + " and " + items[items.length - 1];
  }

  function priceOf(s) {
    return (s.price || (s.name + " is " + s.priceLabel + ".")) + (s.note ? " " + s.note : "");
  }
  function durationOf(s) {
    return s.time || (s.name + " takes " + s.duration + ".");
  }
  function includesOf(s) {
    return s.name + " includes " + list(s.includes.map(lower)) + ".";
  }
  function summaryOf(s) {
    return (s.price || s.name + " is " + s.priceLabel + ".") + " " + (s.time || "It takes " + s.duration + ".") +
      " It covers " + list(s.includes.slice(0, 3).map(lower)) + ".";
  }
  function bookingOf(s) {
    return "For " + lower(s.name) + ", WhatsApp " + B.whatsapp + " or call the same number. " + B.facts.booking;
  }

  function serviceChips(s, intent) {
    if (intent === "price") return ["What's included?", "How long does it take?", "How do I book?"];
    if (intent === "booking") return ["When are you open?", "Where are you?", "What's included?"];
    if (intent === "duration" || intent === "includes") return ["How much is it?", "What's included?", "How do I book?"];
    return ["How much is it?", "What's included?", "How do I book?"];
  }

  const GENERIC = {
    price: function () {
      return "Which treatment? A check-up and clean is 600 EGP, whitening 3,500 EGP, a filling from 900 EGP, a root canal from 2,500 EGP, a crown 4,500 EGP, braces from 18,000 EGP, an implant from 15,000 EGP. Ask me about any of them and I will give you the details.";
    },
    duration: function () {
      return "Which treatment? A check-up is about 30 minutes, whitening about 60, a filling about 45, a root canal 60 to 90, and braces are 18 to 24 months of monthly visits.";
    },
    includes: function () {
      return "Which treatment? A check-up includes the exam, scale and polish and any X-rays you need. Whitening includes two rounds in the chair, take-home trays and a sensitivity kit. Ask me about a specific one and I will list it.";
    },
    hours: function () {
      return "We are open Saturday to Thursday 10:00–20:00, and Friday 14:00–20:00. " + B.hoursNote;
    },
    insurance: function () { return B.facts.insurance; },
    payment: function () { return B.facts.payment; },
    location: function () { return "We are at " + B.address + ". " + B.addressNote + " " + B.facts.parking; },
    parking: function () { return B.facts.parking; },
    contact: function () { return "WhatsApp or call " + B.phone + ". Email is " + B.email + ". " + B.facts.booking; },
    booking: function () { return B.facts.booking; },
    emergency: function () {
      return "For pain, swelling or a broken tooth, come today: the emergency visit is 500 EGP including an X-ray, and slots are held open 10:00–12:00. Call " + B.phone + " before 11:00 and you are almost always seen that morning.";
    },
    kid: function () { return B.facts.kidsPolicy; },
    language: function () { return B.facts.languages; },
    sterilization: function () { return B.facts.sterilization; },
    firstvisit: function () { return B.facts.firstVisit; },
    cancel: function () { return B.facts.cancellation; },
    walkin: function () { return B.facts.walkin; },
    nervous: function () { return B.facts.nervous; },
    warranty: function () { return B.facts.warranty; },
    referral: function () { return B.facts.referral; },
    wait: function () { return B.facts.wait; },
    covid: function () { return B.facts.covid; },
    demo: function () {
      return "I am an AI assistant, and this whole page is a demo: " + B.name + " is a fictional business built to show what this would look like for a real studio. I answer only from the text on this page, in your browser. Nothing is sent anywhere, and there is no real booking at the end.";
    },
    human: function () {
      return "I am not a person — I am the demo assistant on this page. For anything a person should answer, the studio's WhatsApp is " + B.whatsapp + " (that number is a placeholder in this demo).";
    },
    capabilities: function () {
      return "Ask me about services and prices, what is included, how long a visit takes, opening hours, insurance and payment, where the studio is, and how to book. If the page does not answer something, I will say so rather than guess.";
    },
    thanks: function () { return "Any time. If you want a price in writing, the check-up at 600 EGP includes a written plan."; },
    goodbye: function () { return "Take care. WhatsApp " + B.whatsapp + " when you want a slot."; },
    greeting: function () {
      return "Hello. I can answer questions about services and prices, hours, insurance and booking — all from this page. What would you like to know?";
    }
  };

  /* ---------- matching ---------- */

  const STOP = new Set(("a an the is are was were be been do does did i you your yours we they it its of to in on at " +
    "for with about and or but my me please hi hello hey can could would should will shall may might what which who " +
    "whom how when where why there here if so just tell know want need give get got also any some this that these " +
    "those am not no yes ok okay well then than much many").split(" "));

  const PHRASES_SORTED = PHRASES.slice().sort(function (a, b) { return b[0].length - a[0].length; });

  function normalize(text) {
    let s = " " + String(text).toLowerCase()
      .replace(/[\u2019']/g, " ")
      .replace(/[^a-z0-9]+/g, " ")
      .replace(/\s+/g, " ")
      .trim() + " ";
    PHRASES_SORTED.forEach(function (p) {
      s = s.split(" " + p[0] + " ").join(" " + p[1] + " ");
    });
    return s.trim();
  }

  function tokensOf(norm) {
    const out = [];
    norm.split(" ").forEach(function (t) {
      if (!t) return;
      const c = SYN[t] || t;
      if (STOP.has(c) || STOP.has(t)) return;
      if (out.indexOf(c) === -1) out.push(c);
    });
    return out;
  }

  function score(kws, norm, tokenSet) {
    let s = 0;
    const hits = [];
    kws.forEach(function (kw) {
      if (kw.indexOf(" ") >= 0) {
        if (norm.indexOf(" " + kw + " ") >= 0) { s += 2.5; hits.push(kw); }
      } else if (tokenSet.has(kw)) { s += 1.5; hits.push(kw); }
    });
    return { score: s, hits: hits };
  }

  function best(list, norm, tokenSet) {
    let top = null;
    list.forEach(function (item) {
      const r = score(item.kw, norm, tokenSet);
      if (r.score > 0 && (!top || r.score > top.score)) top = { id: item.id, score: r.score, hits: r.hits };
    });
    return top;
  }

  const SOURCE = {
    price: "Prices", duration: "Services", includes: "Services", booking: "Booking",
    hours: "Opening hours", insurance: "Insurance and payment", payment: "Insurance and payment",
    location: "Getting here", parking: "Getting here", contact: "Contact", emergency: "Same-day emergency",
    kid: "Children", language: "The studio", sterilization: "The studio", firstvisit: "First visit",
    cancel: "Cancellation", walkin: "Booking", nervous: "Nervous patients", warranty: "After treatment",
    referral: "Before you come", wait: "Waiting time", covid: "The studio", demo: "About this demo",
    human: "About this demo", capabilities: "About this demo", thanks: "About this demo",
    goodbye: "About this demo", greeting: "About this demo"
  };

  const CHIPS = {
    price: ["What's included?", "How do I book?", "Do you take insurance?"],
    duration: ["How much is it?", "What's included?", "How do I book?"],
    includes: ["How much is it?", "How long does it take?", "How do I book?"],
    booking: ["When are you open?", "Where are you?", "Can I cancel?"],
    hours: ["How do I book?", "Where are you?", "Do you see children?"],
    insurance: ["Can I pay in instalments?", "How much is a check-up?", "How do I book?"],
    payment: ["Do you take insurance?", "How much is whitening?", "How do I book?"],
    location: ["When are you open?", "Is there parking?", "How do I book?"],
    parking: ["Where are you?", "When are you open?", "How do I book?"],
    emergency: ["How much is the emergency visit?", "When are you open?", "Where are you?"],
    kid: ["How much is a kids' check-up?", "How do I book?", "I'm nervous about dentists"],
    nervous: ["What happens on a first visit?", "How much is a check-up?", "How do I book?"],
    firstvisit: ["What should I bring?", "How much is a check-up?", "Can I cancel?"],
    cancel: ["How do I book?", "When are you open?", "Where are you?"],
    demo: ["What can you answer?", "How much is a check-up?", "When are you open?"]
  };

  const DEFAULT_CHIPS = ["How much is a check-up?", "What's included?", "When are you open?"];

  /* ---------- the answer ---------- */

  const SERVICE_INTENTS = { price: priceOf, duration: durationOf, includes: includesOf, booking: bookingOf };

  function notOnPage(extra) {
    return {
      reply: "I don't have that on this page, so I would rather say so than guess. " +
        "The studio answers it directly on WhatsApp " + B.whatsapp + ". " + (extra || "") +
        "I can help with services and prices, what is included, hours, insurance and payment, and booking.",
      source: "Not on this page",
      chips: ["What can you answer?", "How much is a check-up?", "How do I book?"],
      unknown: true,
      subject: null,
      intent: null
    };
  }

  function answer(text, ctx) {
    ctx = ctx || {};
    const raw = String(text || "").trim();
    if (!raw) {
      return { reply: GENERIC.greeting(), source: SOURCE.greeting, chips: DEFAULT_CHIPS, unknown: false, subject: null, intent: "greeting" };
    }

    const norm = normalize(raw);
    const tokens = tokensOf(norm);
    const tokenSet = new Set(tokens);
    const words = norm ? norm.split(" ").length : 0;
    const short = words <= 4;

    const subj = best(SUBJECTS, norm, tokenSet);
    const intent = best(INTENTS, norm, tokenSet);
    const uncovered = best(UNCOVERED.map(function (u, i) { return { id: i, kw: u.kw }; }), norm, tokenSet);
    const greeting = GREETINGS.some(function (g) {
      return norm === g || norm.indexOf(g + " ") === 0 || norm.indexOf(" " + g + " ") >= 0;
    }) && words <= 4;

    let subjectId = subj && subj.score >= 1.5 ? subj.id : null;
    let intentId = intent && intent.score >= 1.5 ? intent.id : null;
    if (!intentId && greeting) intentId = "greeting";

    /* a question about something the page does not cover */
    if (uncovered && uncovered.score >= 1.5 && !(subjectId && intentId === "price")) {
      const u = UNCOVERED[uncovered.id];
      return { reply: u.answer, source: "Not on this page", chips: ["What can you answer?", "How much is a check-up?", "How do I book?"], unknown: true, subject: subjectId, intent: intentId };
    }

    /* follow-ups: "and cleaning?", "how long does it take?", "for kids?" */
    if (subjectId && !intentId && short && ["price", "duration", "includes"].indexOf(ctx.lastIntent) >= 0) {
      intentId = ctx.lastIntent;
    }
    if (intentId && !subjectId && short && ctx.lastSubject && SERVICE[ctx.lastSubject]) {
      subjectId = ctx.lastSubject;
    }
    /* "how much for braces and implants?" */
    const second = SUBJECTS.filter(function (s) { return s.id !== subjectId && score(s.kw, norm, tokenSet).score >= 1.5; })
      .map(function (s) { return s.id; })[0];

    if (subjectId && intentId === "price" && second && SERVICE[second]) {
      return {
        reply: priceOf(SERVICE[subjectId]) + " " + priceOf(SERVICE[second]),
        source: "Prices",
        chips: ["What's included?", "Do you take insurance?", "How do I book?"],
        unknown: false, subject: subjectId, intent: intentId
      };
    }

    if (subjectId && SERVICE[subjectId] && SERVICE_INTENTS[intentId]) {
      const s = SERVICE[subjectId];
      return {
        reply: SERVICE_INTENTS[intentId](s),
        source: intentId === "price" ? "Prices" : "Services",
        chips: serviceChips(s, intentId),
        unknown: false, subject: subjectId, intent: intentId
      };
    }

    if (intentId && GENERIC[intentId]) {
      return {
        reply: GENERIC[intentId](),
        source: SOURCE[intentId] || "The studio",
        chips: CHIPS[intentId] || DEFAULT_CHIPS,
        unknown: false, subject: null, intent: intentId
      };
    }

    if (subjectId && SERVICE[subjectId]) {
      const s = SERVICE[subjectId];
      return { reply: summaryOf(s), source: "Services", chips: serviceChips(s, intentId), unknown: false, subject: subjectId, intent: null };
    }

    return notOnPage("");
  }

  return {
    business: B,
    suggestions: SUGGESTIONS,
    answer: answer,
    welcome: "Hello. I'm the assistant for " + B.name + ". Ask me about prices, what a visit includes, opening hours, insurance, or booking — I answer only from this page, and I say so when I don't know."
  };
});
