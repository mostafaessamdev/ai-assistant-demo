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
    ["referred", "referral"], ["referral", "referral"],
    ["how much do you charge", "price"], ["what do you charge", "price"], ["what s the damage", "price"],
    ["how fast", "response"], ["how soon", "response"], ["how quickly", "response"], ["how long until", "response"],
    ["do you cover", "area"], ["do you serve", "area"], ["my area", "area"], ["which areas", "area"],
    ["service plan", "plan"], ["care plan", "plan"], ["maintenance contract", "plan"], ["annual plan", "plan"],
    ["air conditioner", "ac"], ["air con", "ac"], ["split unit", "ac"],
    ["water heater", "heater"], ["hot water", "heater"],
    ["fixed price", "quote"], ["before you start", "quote"], ["how much will it cost", "price"],
    ["who comes", "technician"], ["who is coming", "technician"], ["your technician", "technician"],
    ["do you guarantee", "warranty"], ["what if it breaks again", "warranty"],
    ["at night", "emergency"], ["after hours", "emergency"], ["no water", "emergency"], ["no power", "emergency"],
    ["real company", "demo"], ["real business", "demo"], ["fake company", "demo"], ["made up", "demo"], ["made up company", "demo"]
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

  Object.assign(SYN, {
    aircon: "ac", conditioner: "ac", cooling: "ac", cooler: "ac", split: "ac",
    leaks: "leak", leaking: "leak", drip: "leak", dripping: "leak", seep: "leak", seeping: "leak", burst: "leak",
    blocked: "drain", blockage: "drain", clog: "drain", clogged: "drain", unblock: "drain",
    boiler: "heater", geyser: "heater",
    wc: "toilet", basin: "toilet", tap: "toilet", taps: "toilet", faucet: "toilet", mixer: "toilet",
    electric: "electric", electrical: "electric", sockets: "electric", switch: "electric", switches: "electric",
    breaker: "electric", fuse: "electric", wiring: "electric", wire: "electric",
    installing: "install", installed: "install", fitting: "install", fit: "install",
    freon: "gas", refrigerant: "gas", r410: "gas", r22: "gas",
    plans: "plan", contract: "plan", contracts: "plan", subscription: "plan", annual: "plan",
    technician: "technician", technicians: "technician", plumber: "technician", plumbers: "technician",
    electrician: "technician", electricians: "technician", engineer: "technician", team: "technician",
    guarantee: "warranty", guaranteed: "warranty",
    quote: "quote", estimate: "quote", fixed: "quote",
    callout: "callout", visit: "callout", attendance: "callout",
    area: "area", areas: "area", cover: "area", coverage: "area", district: "area", neighborhood: "area", neighbourhood: "area",
    respond: "response", fast: "response", soon: "response", quickly: "response"
  });

  const SUBJECTS = [
    { id: "acservice", kw: ["ac", "aircon"] },
    { id: "gas", kw: ["gas", "refrigerant"] },
    { id: "install", kw: ["install", "new unit"] },
    { id: "leak", kw: ["leak", "pipe"] },
    { id: "drain", kw: ["drain", "sink", "shower"] },
    { id: "heater", kw: ["heater", "boiler"] },
    { id: "toilet", kw: ["toilet", "tap", "basin"] },
    { id: "electric", kw: ["electric", "socket"] },
    { id: "emergency", kw: ["emergency", "urgent"] },
    { id: "plan", kw: ["plan", "contract"] }
  ];

  const INTENTS = [
    { id: "callout", kw: ["callout"] },
    { id: "quote", kw: ["quote"] },
    { id: "areas", kw: ["area"] },
    { id: "response", kw: ["response"] },
    { id: "warranty", kw: ["warranty"] },
    { id: "parts", kw: ["parts"] },
    { id: "technician", kw: ["technician"] },
    { id: "plans", kw: ["plan"] },
    { id: "emergency", kw: ["emergency"] },
    { id: "cancel", kw: ["cancel"] },
    { id: "hours", kw: ["hours"] },
    { id: "booking", kw: ["booking", "today"] },
    { id: "payment", kw: ["payment"] },
    { id: "contact", kw: ["contact"] },
    { id: "language", kw: ["language"] },
    { id: "price", kw: ["price"] },
    { id: "duration", kw: ["duration"] },
    { id: "includes", kw: ["includes"] },
    { id: "demo", kw: ["demo"] },
    { id: "human", kw: ["human"] },
    { id: "capabilities", kw: ["capabilities"] },
    { id: "thanks", kw: ["thanks"] },
    { id: "goodbye", kw: ["goodbye"] },
    { id: "greeting", kw: ["greeting"] }
  ];

  /* ---------- topics the page does not cover (honest unknowns) ---------- */

  const UNCOVERED = [
    { kw: ["washing machine", "fridge", "refrigerator", "dishwasher", "appliance"], answer:
      "Home appliances are not on this page, so I will not pretend we cover them. The office can tell you in a minute on WhatsApp " + B.whatsapp + ". What the page does cover: AC, plumbing and electrical work, with fixed prices." },
    { kw: ["painting", "paint", "tiling", "tile", "carpentry", "plaster"], answer:
      "Painting and finishing work is not on this page, so I would be guessing. WhatsApp " + B.whatsapp + " and ask directly — and if it is not something they do, they will say so." },
    { kw: ["pest", "insects", "cockroach", "termite"], answer:
      "Pest control is not covered on this page. The honest answer is that I do not know whether they do it: " + B.whatsapp + " on WhatsApp." },
    { kw: ["camera", "cctv", "alarm", "intercom"], answer:
      "Cameras, alarms and intercoms are not on this page. The page does cover sockets and wiring from 250 EGP, but that is a different job, so do not read it as a price for CCTV." },
    { kw: ["roof", "waterproofing", "damp proof"], answer:
      "Roofing and waterproofing are not on this page, so I will not invent a price. Ask the office on WhatsApp " + B.whatsapp + " — they will tell you whether it is their kind of job." },
    { kw: ["generator", "ups", "solar", "inverter"], answer:
      "Generators, solar and inverters are not on this page. WhatsApp " + B.whatsapp + " is the fastest honest answer; the page only prices AC, plumbing and electrical repairs." },
    { kw: ["gas cylinder", "central gas", "gas line"], answer:
      "Gas lines and cylinders are not on this page, so I cannot tell you whether they are covered. Ask on WhatsApp " + B.whatsapp + " rather than rely on a guess from me." }
  ];

  const GREETINGS = ["hi", "hello", "hey", "good morning", "good evening", "good afternoon", "salam", "salaam", "marhaba", "hola"];

  /* ---------- suggestion chips ---------- */

  const SUGGESTIONS = [
    { group: "Prices", items: ["How much is an AC service?", "What does a gas refill cost?", "How much to fix a leak?"] },
    { group: "Before anyone comes", items: ["Is there a callout fee?", "Do you give a fixed price?", "What does an AC service include?", "What if it breaks again?"] },
    { group: "Booking and coverage", items: ["Do you cover my area?", "How fast can you come?", "Do you come at night?", "How do I book?"] },
    { group: "The awkward ones", items: ["Do you have a maintenance plan?", "Who comes to my flat?", "Can I cancel?", "Do you fix washing machines?"] }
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
      return "Which job? AC service is 450 EGP a unit, a gas refill from 900 EGP, installation 1,200 EGP a unit, a plumbing leak from 350 EGP, a blocked drain 500 EGP, fitting a heater from 700 EGP, sockets from 250 EGP. Ask me about any of them and I will give you the detail.";
    },
    duration: function () {
      return "Which job? An AC service is 60 to 90 minutes, a gas refill about 90, installation two to three hours, a leak 45 to 60 minutes, a drain about an hour, a heater about two hours.";
    },
    includes: function () {
      return "Which job? An AC service includes the filter wash, coil clean, gas pressure check and drain flush. A leak repair includes finding it, fixing it and a pressure test. Tell me which one and I will list it properly.";
    },
    hours: function () { return B.facts.hours; },
    areas: function () { return B.facts.areas; },
    plans: function () {
      return "The Care Plan is 2,400 EGP a year for one home, up to four AC units: two AC services, one plumbing and drain check, no callout fee on any job, 10% off parts and priority in the queue. You can cancel before the next visit and pay nothing further.";
    },
    warranty: function () { return B.facts.warranty; },
    payment: function () { return B.facts.payment; },
    contact: function () { return "WhatsApp or call " + B.phone + ". " + B.facts.booking; },
    booking: function () { return B.facts.booking; },
    emergency: function () { return B.facts.emergency; },
    callout: function () { return B.facts.callout; },
    parts: function () { return B.facts.parts; },
    technician: function () { return B.facts.technicians; },
    cancel: function () { return B.facts.cancel; },
    quote: function () { return B.facts.quote; },
    response: function () { return B.facts.response; },
    language: function () { return B.facts.languages; },
    demo: function () {
      return "I am the assistant on this page, and the whole page is a demo: Northline Home Services is a fictional company built to show what this would look like for a real one. I answer only from the text on this page, in your browser. Nothing is sent anywhere and no job is ever booked.";
    },
    human: function () {
      return "I am not a person — I am the demo assistant. On a real version of this site, this is where a WhatsApp handoff would be, to " + B.whatsapp + " (a placeholder number in this demo).";
    },
    capabilities: function () {
      return "Ask me about jobs and prices, what each visit includes, how long it takes, coverage areas, the Care Plan, the callout fee, warranty, payment, and how booking works. If the page does not answer something, I will say so rather than invent it.";
    },
    thanks: function () { return "Any time. If you want a fixed price before anyone comes out, WhatsApp " + B.whatsapp + " with what is wrong and your area."; },
    goodbye: function () { return "Take care. The emergency line is " + B.phone + " if something gives way tonight."; },
    greeting: function () {
      return "Hello. I can answer questions about AC, plumbing and electrical jobs, prices, coverage areas and booking — all from this page. What is the problem?";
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
    price: "Prices", duration: "Jobs", includes: "Jobs", booking: "Booking",
    hours: "Opening hours", areas: "Coverage", plans: "Care Plan", warranty: "Guarantee",
    payment: "Payment", contact: "Contact", emergency: "Emergency line", callout: "Callout fee",
    parts: "Parts", technician: "Who comes", cancel: "Cancellation", quote: "How pricing works",
    response: "Response time", language: "The team", demo: "About this demo", human: "About this demo",
    capabilities: "About this demo", thanks: "About this demo", goodbye: "About this demo", greeting: "About this demo"
  };

  const CHIPS = {
    price: ["What's included?", "Is there a callout fee?", "How do I book?"],
    duration: ["How much is it?", "What's included?", "How do I book?"],
    includes: ["How much is it?", "How long does it take?", "How do I book?"],
    booking: ["Do you cover my area?", "When are you open?", "Is there a callout fee?"],
    hours: ["Do you come at night?", "Do you cover my area?", "How do I book?"],
    areas: ["How fast can you come?", "How do I book?", "When are you open?"],
    plans: ["What does the plan include?", "How much is an AC service?", "How do I book?"],
    warranty: ["What if it breaks again?", "How much is a callout?", "How do I book?"],
    emergency: ["How much is the emergency callout?", "How fast can you come?", "Do you cover my area?"],
    callout: ["How much is an AC service?", "How do I book?", "Do you cover my area?"],
    quote: ["Is there a callout fee?", "How much is an AC service?", "How do I book?"],
    response: ["Do you cover my area?", "How do I book?", "Is there a callout fee?"],
    technician: ["How do I book?", "What if it breaks again?", "Do you cover my area?"],
    demo: ["What can you answer?", "How much is an AC service?", "Do you cover my area?"]
  };

  const DEFAULT_CHIPS = ["How much is an AC service?", "Is there a callout fee?", "Do you cover my area?"];

  /* ---------- the answer ---------- */

  const SERVICE_INTENTS = { price: priceOf, duration: durationOf, includes: includesOf, booking: bookingOf };

  function notOnPage(extra) {
    return {
      reply: "I don't have that on this page, so I would rather say so than guess. " +
        "The office answers it directly on WhatsApp " + B.whatsapp + ". " + (extra || "") +
        "I can help with jobs and prices, what is included, coverage areas, the callout fee, the Care Plan, warranty and booking.",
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
    welcome: "Hello. I'm the assistant for " + B.name + ". Ask me about a job and its price, what a visit includes, coverage areas, the callout fee, the Care Plan or booking — I answer only from this page, and I say so when I don't know."
  };
});
