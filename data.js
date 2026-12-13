/* ============================================================
   Northline Home Services — demo content
   One source of truth: the page renders from this file, and the
   assistant answers only from it. Nothing here is a real company.
   ============================================================ */
const BUSINESS = {
  demo: true,
  name: "Northline Home Services",
  shortName: "Northline",
  kind: "AC, plumbing and electrical",
  city: "Alexandria",
  tagline: "Fixed prices. Same-day callouts. Someone actually turns up.",
  intro:
    "Two vans and four technicians covering the eastern side of Alexandria. You get a fixed price before anyone starts, a photo of the technician on WhatsApp, and a 90-day guarantee on the work.",
  address: "Base: 6 Ahmed Shawky Street, Sidi Gaber, Alexandria",
  addressNote: "We come to you. No shop to visit.",
  phone: "0100 000 0000",
  whatsapp: "0100 000 0000",
  email: "dispatch@northline.example",
  languages: "Arabic and English",
  hours: [
    { day: "Saturday", open: "08:00", close: "20:00" },
    { day: "Sunday", open: "08:00", close: "20:00" },
    { day: "Monday", open: "08:00", close: "20:00" },
    { day: "Tuesday", open: "08:00", close: "20:00" },
    { day: "Wednesday", open: "08:00", close: "20:00" },
    { day: "Thursday", open: "08:00", close: "20:00" },
    { day: "Friday", open: "10:00", close: "20:00" }
  ],
  hoursNote: "Emergency line runs 24 hours, every day, including Fridays and holidays. Normal jobs are booked in two-hour windows.",

  services: [
    {
      id: "acservice",
      name: "AC service",
      short: "Clean, gas check, filter wash",
      price: 450,
      priceLabel: "450 EGP per unit",
      duration: "60 to 90 minutes",
      includes: ["Filter wash and coil clean", "Gas pressure check", "Drain line flush", "A written note of anything worn"],
      note: "Most breakdowns start with a filter nobody washed. Six-monthly is the interval that keeps a unit alive.",
      tag: "Most booked"
    },
    {
      id: "gas",
      name: "AC gas refill",
      short: "When it runs but never gets cold",
      price: 900,
      priceLabel: "from 900 EGP",
      duration: "90 minutes",
      includes: ["A leak test first", "Refrigerant to the maker's spec", "A pressure reading after the fill"],
      note: "If the leak test finds a leak, we fix that first — topping up a leaking unit is money thrown away, and we will say so.",
      tag: ""
    },
    {
      id: "install",
      name: "AC installation",
      short: "New unit, bracket, pipe run",
      price: 1200,
      priceLabel: "1,200 EGP per unit",
      duration: "2 to 3 hours",
      includes: ["Bracket and wall penetration", "Up to 3 metres of pipe", "Vacuum and test run", "Old unit removal if you want it"],
      note: "Longer pipe runs are 180 EGP per extra metre, quoted before we start.",
      tag: ""
    },
    {
      id: "leak",
      name: "Plumbing leak",
      short: "Dripping pipe, damp wall, burst joint",
      price: 350,
      priceLabel: "from 350 EGP",
      duration: "45 to 60 minutes",
      includes: ["Finding the leak", "The repair itself", "A pressure test afterwards", "Clean-up of the work area"],
      note: "A leak inside a finished wall is quoted after we open it, never before — we will show you the pipe before we touch it.",
      tag: ""
    },
    {
      id: "drain",
      name: "Blocked drain",
      short: "Sink, shower or floor drain",
      price: 500,
      priceLabel: "500 EGP",
      duration: "60 minutes",
      includes: ["Rodding or jetting", "A camera check if it keeps coming back", "Testing with a full flow"],
      note: "If it blocks again within 30 days we come back and clear it for free.",
      tag: "Same day"
    },
    {
      id: "heater",
      name: "Water heater",
      short: "Replace or repair a boiler",
      price: 700,
      priceLabel: "from 700 EGP to fit",
      duration: "2 hours",
      includes: ["Draining and removal of the old unit", "Fitting and sealing", "A safety check on the thermostat", "Old unit taken away"],
      note: "The heater itself is separate: a 50-litre unit is 4,200 EGP supplied, or we fit one you bought yourself for the same labour price.",
      tag: ""
    },
    {
      id: "toilet",
      name: "Toilet or tap replacement",
      short: "Swap a WC, basin or mixer",
      price: 600,
      priceLabel: "from 600 EGP",
      duration: "60 to 90 minutes",
      includes: ["Removing the old fitting", "New seals and connectors", "Fitting and testing for leaks"],
      note: "Fittings are charged separately unless you already have them.",
      tag: ""
    },
    {
      id: "electric",
      name: "Sockets and switches",
      short: "Dead socket, tripping breaker, new point",
      price: 250,
      priceLabel: "from 250 EGP",
      duration: "30 to 60 minutes",
      includes: ["Fault finding", "The repair or a new point", "A test of the circuit", "A note of anything unsafe"],
      note: "New wiring runs and full board work are quoted on site; we do not do them at the socket price.",
      tag: ""
    },
    {
      id: "emergency",
      name: "Emergency callout",
      short: "Nights, Fridays, holidays",
      price: 300,
      priceLabel: "300 EGP on top of the job",
      duration: "We aim to be there within 60 minutes",
      includes: ["A real person on the phone, not a queue", "A technician dispatched", "The same fixed price for the repair"],
      note: "No water, no power, or a leak you cannot stop: call and say that first, and you go to the front of the list.",
      tag: "24/7"
    },
    {
      id: "plan",
      name: "Care Plan",
      short: "Two visits a year, no callout fee",
      price: 2400,
      priceLabel: "2,400 EGP a year",
      duration: "Two AC services and one plumbing check",
      includes: ["Two AC services a year", "One plumbing and drain check", "No callout fee on any job", "10% off parts", "Priority in the queue"],
      note: "One plan covers one home, up to four AC units. Cancel any time before the next visit and you pay nothing further.",
      tag: "Best value"
    }
  ],

  facts: {
    quote:
      "You get a fixed price before anyone picks up a tool. No hourly billing, no surprise on the invoice. If the job turns out bigger than the quote, the technician stops and re-quotes — you decide whether to go ahead.",
    callout:
      "A callout is 150 EGP and it covers the visit and the diagnosis. If you go ahead with the repair, the 150 comes off the repair price. You only pay it on its own if you decide not to fix it.",
    coverage:
      "We cover Stanley, Sidi Gaber, Gleem, Sidi Bishr, Smouha, Kafr Abdo, Miami and Mandara. Inside that area a normal job is same-day or next morning. Outside it, message us and we will say honestly whether we can come.",
    areas:
      "Stanley, Sidi Gaber, Gleem, Sidi Bishr, Smouha, Kafr Abdo, Miami and Mandara. If you are just outside, ask — sometimes it is a yes.",
    hours:
      "Normal jobs run 08:00 to 20:00, Saturday to Thursday, and 10:00 to 20:00 on Friday. The emergency line is 24 hours, every day.",
    emergency:
      "No water, no power, or a leak you cannot stop: call 0100 000 0000 and say that first. The emergency line is answered 24 hours, and we aim to be with you within 60 minutes inside our area. The callout is 300 EGP on top of the repair.",
    booking:
      "WhatsApp 0100 000 0000 with what is wrong and your area, and you get two or three slots back, usually within 15 minutes during working hours. Booking a normal job is free; nothing is charged until a technician is on the way.",
    payment:
      "Cash, card on the spot, or InstaPay. Companies can be invoiced with 7-day terms. The technician gives you a receipt with the fixed price on it before leaving.",
    warranty:
      "90 days on the labour for every job, and if the same fault comes back inside that window we return free. Parts carry the maker's own warranty, which is usually a year.",
    parts:
      "Genuine parts where they exist. Where they do not, we offer a compatible part and tell you the price difference up front rather than fitting it quietly.",
    technicians:
      "Every technician is ID-checked, in uniform, and you get their photo and name on WhatsApp before they set off. Two of the four are the owners.",
    cancel:
      "Free to cancel or move any time before a technician is dispatched. After dispatch it is 150 EGP, because the van is already on the road.",
    response:
      "Inside our area, an emergency call is usually answered by a technician within 60 minutes. Booked jobs run in two-hour windows, and you get a message when the van leaves.",
    languages: "Arabic and English on the phone and on WhatsApp.",
    demo:
      "This is a demo of the assistant, not a real company. Northline Home Services is fictional: the prices, the technicians and the phone number are made up for the demo."
  },

  faq: [
    { q: "How do I know the price before you start?", a: "The technician quotes a fixed price for the job and you approve it before any work. No hourly billing." },
    { q: "Is there a callout fee?", a: "150 EGP, and it comes off the repair price if you go ahead." },
    { q: "Do you come at night?", a: "Yes — 24-hour emergency line, 300 EGP on top of the repair." },
    { q: "Which areas do you cover?", a: "Stanley, Sidi Gaber, Gleem, Sidi Bishr, Smouha, Kafr Abdo, Miami and Mandara." },
    { q: "What if it breaks again?", a: "90 days on labour. Same fault inside that window, we come back free." }
  ]
};

/* how each service is spoken about in a sentence */
const LINES = {
  acservice: { price: "An AC service is 450 EGP per unit, or 1,200 EGP for three units booked together.", time: "It takes 60 to 90 minutes per unit." },
  gas: { price: "A gas refill starts at 900 EGP, and that includes a leak test before anything goes in.", time: "It takes about 90 minutes." },
  install: { price: "Installation is 1,200 EGP per unit, including up to three metres of pipe.", time: "It takes two to three hours per unit." },
  leak: { price: "A plumbing leak repair starts at 350 EGP.", time: "It usually takes 45 to 60 minutes." },
  drain: { price: "Clearing a blocked drain is 500 EGP.", time: "It takes about an hour." },
  heater: { price: "Fitting a water heater starts at 700 EGP for the labour; the heater itself is separate.", time: "It takes about two hours." },
  toilet: { price: "Swapping a toilet, basin or mixer starts at 600 EGP.", time: "It takes 60 to 90 minutes." },
  electric: { price: "Sockets and switches start at 250 EGP.", time: "It takes 30 to 60 minutes." },
  emergency: { price: "The emergency callout is 300 EGP on top of the repair price.", time: "We aim to be with you within 60 minutes." },
  plan: { price: "The Care Plan is 2,400 EGP a year for one home, up to four units.", time: "It covers two AC services and one plumbing check a year." }
};
BUSINESS.services.forEach(function (s) { Object.assign(s, LINES[s.id] || {}); });

if (typeof window !== "undefined") window.BUSINESS = BUSINESS;
if (typeof module !== "undefined") module.exports = BUSINESS;
