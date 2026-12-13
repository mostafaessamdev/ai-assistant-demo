/* ============================================================
   Stanley Dental Studio — demo content
   One source of truth: the page renders from this file, and the
   assistant answers only from it. Nothing here is a real business.
   ============================================================ */
const BUSINESS = {
  demo: true,
  name: "Stanley Dental Studio",
  shortName: "Stanley Dental",
  kind: "Dental studio",
  city: "Alexandria",
  tagline: "Quiet, careful dentistry on the Alexandria seafront.",
  intro:
    "A four-chair studio in Stanley. Same-day emergency slots every morning, written treatment plans before anything starts, and prices you can read before you walk in.",
  address: "14 El-Gaish Road, Stanley, Alexandria",
  addressNote: "Second floor, above the corner pharmacy. Lift in the lobby.",
  phone: "0100 000 0000",
  whatsapp: "0100 000 0000",
  email: "hello@stanleydental.example",
  languages: "Arabic and English",
  hours: [
    { day: "Saturday", open: "10:00", close: "20:00" },
    { day: "Sunday", open: "10:00", close: "20:00" },
    { day: "Monday", open: "10:00", close: "20:00" },
    { day: "Tuesday", open: "10:00", close: "20:00" },
    { day: "Wednesday", open: "10:00", close: "20:00" },
    { day: "Thursday", open: "10:00", close: "20:00" },
    { day: "Friday", open: "14:00", close: "20:00" }
  ],
  hoursNote: "Emergency slots are held open 10:00–12:00 every day. The last booked appointment starts at 19:15.",
  currency: "EGP",

  services: [
    {
      id: "checkup",
      name: "Check-up and clean",
      short: "Exam, scale and polish",
      price: 600,
      priceLabel: "600 EGP",
      duration: "30 minutes",
      includes: ["A full exam", "Scale and polish", "X-rays if they are needed", "A written plan with prices"],
      note: "First visits always end with a written plan, so you can decide at home.",
      tag: "Most booked"
    },
    {
      id: "whitening",
      name: "In-chair whitening",
      short: "Two rounds in one sitting",
      price: 3500,
      priceLabel: "3,500 EGP",
      duration: "60 minutes, one visit",
      includes: ["A shade check before and after", "Two whitening rounds", "Take-home trays and gel", "A sensitivity kit"],
      note: "Most people lift three to six shades in one visit. It is not recommended during pregnancy.",
      tag: "Same day"
    },
    {
      id: "filling",
      name: "Composite filling",
      short: "Tooth-coloured, same day",
      price: 900,
      priceLabel: "from 900 EGP per tooth",
      duration: "45 minutes",
      includes: ["Numbing", "Decay removal", "A tooth-coloured filling", "A bite check"],
      note: "Small cavities are usually done in one visit. Large ones may need a crown instead.",
      tag: ""
    },
    {
      id: "rootcanal",
      name: "Root canal",
      short: "Saving an infected tooth",
      price: 2500,
      priceLabel: "from 2,500 EGP",
      duration: "60 to 90 minutes",
      includes: ["X-rays", "Cleaning and sealing the canal", "A temporary filling"],
      note: "Usually one visit. An infected tooth can need a second. A crown afterwards is 4,500 EGP.",
      tag: ""
    },
    {
      id: "crown",
      name: "Zirconia crown",
      short: "Two visits, seven days apart",
      price: 4500,
      priceLabel: "4,500 EGP per tooth",
      duration: "Two visits",
      includes: ["Preparing the tooth", "A digital scan (no putty trays)", "A temporary crown", "Fitting seven days later"],
      note: "Zirconia only. We do not fit metal crowns.",
      tag: ""
    },
    {
      id: "braces",
      name: "Braces",
      short: "Fixed braces, all visits included",
      price: 18000,
      priceLabel: "from 18,000 EGP, all visits included",
      duration: "18 to 24 months",
      includes: ["X-rays and photos", "Fitting", "Monthly adjustments", "Retainers at the end"],
      note: "The first consultation about braces is free.",
      tag: "Free consult"
    },
    {
      id: "implant",
      name: "Dental implant",
      short: "For a missing tooth",
      price: 15000,
      priceLabel: "from 15,000 EGP per implant",
      duration: "Three visits over three to four months",
      includes: ["A 3D scan", "The implant", "The healing check", "The crown on top is 4,500 EGP extra"],
      note: "It needs enough bone. The scan at the first visit tells us that.",
      tag: ""
    },
    {
      id: "kids",
      name: "Kids' check-up",
      short: "Ages three and up",
      price: 400,
      priceLabel: "400 EGP",
      duration: "20 minutes",
      includes: ["A gentle exam", "Fluoride varnish", "A no-drill first visit", "A sticker, honestly"],
      note: "A parent stays in the room. If a child needs treatment, we explain it to them before anything happens.",
      tag: "Ages 3+"
    },
    {
      id: "emergency",
      name: "Same-day emergency",
      short: "Pain, swelling, a broken tooth",
      price: 500,
      priceLabel: "500 EGP including an X-ray",
      duration: "20 to 40 minutes",
      includes: ["An exam", "An X-ray", "Pain relief the same day", "A plan for the fix"],
      note: "Slots are held open 10:00–12:00. Call before 11:00 and you are almost always seen that morning.",
      tag: "Same day"
    },
    {
      id: "xray",
      name: "X-ray on its own",
      short: "If you just need the image",
      price: 150,
      priceLabel: "150 EGP",
      duration: "5 minutes",
      includes: ["A digital X-ray", "A copy sent to you"],
      note: "Free if you book any treatment on the same day.",
      tag: ""
    }
  ],

  facts: {
    insurance:
      "We take cash and cards. We bill MetLife and AXA directly — you pay only the part they do not cover. With any other insurer we give you an itemised invoice with diagnosis codes so you can claim it back.",
    payment:
      "Cash, Visa and Mastercard, and InstaPay. Anything over 10,000 EGP can be split into three payments across the treatment, with no interest and no extra fee.",
    booking:
      "WhatsApp 0100 000 0000 or call the same number. Tell us what is wrong and roughly when you can come, and we reply with two or three slots. Same-day emergency slots are released at 10:00.",
    cancellation:
      "Free to cancel or move up to 12 hours before. Later than that, or not showing up, is 200 EGP — the slot is held for you and nobody else can take it.",
    firstVisit:
      "Come ten minutes early with an ID and your insurance card if you have one. The first visit is an exam and X-rays; nothing is drilled on a first visit unless you are in pain and you say go ahead.",
    parking:
      "Street parking on El-Gaish is easy after 18:00 and hard before it. There is a paid lot 40 metres south of the building, 15 EGP an hour.",
    languages: "Everyone at the studio speaks Arabic and English. One dentist also speaks French.",
    sterilization:
      "Every instrument is autoclaved per patient, sealed, and opened in front of you. Handpieces are sterilised between patients too.",
    walkin:
      "Walk-ins are seen if there is a gap, but booked patients come first. For pain, call first — we will tell you honestly whether to come now or wait for a slot.",
    kidsPolicy:
      "We see children from three years old. First visits are a look, a count and a polish, with no drills, so the chair does not become a scary place.",
    nervous:
      "Tell us when you book. We go slower, explain each step before doing it, and stop whenever you raise a hand. Nervous patients are most of what we see.",
    covid:
      "Masks are optional now. The waiting room is aired between patients and there are HEPA filters in every room.",
    referral:
      "No referral needed. If you were sent by another dentist, bring their X-rays or ask them to send them over and we will use them instead of retaking.",
    warranty:
      "Fillings are guaranteed for a year and crowns for three, as long as you come to the six-month check.",
    wait:
      "Booked patients are usually seen within ten minutes of their slot. Evenings and Saturdays are the busiest."
  },

  faq: [
    { q: "Do I need to book, or can I walk in?", a: "Walk-ins are seen if there is a gap, but booked patients come first. For pain, call first." },
    { q: "How much is a check-up?", a: "600 EGP, including X-rays if they are needed." },
    { q: "Do you take my insurance?", a: "We bill MetLife and AXA directly. With others we give you an invoice to claim back." },
    { q: "Can I pay in instalments?", a: "Anything over 10,000 EGP can be split into three payments." },
    { q: "Do you see children?", a: "From three years old. A parent stays in the room." }
  ]
};

/* how each service is spoken about in a sentence */
const LINES = {
  checkup: { price: "A check-up and clean is 600 EGP, with X-rays included if you need them.", time: "It takes about 30 minutes." },
  whitening: { price: "In-chair whitening is 3,500 EGP for the visit, take-home trays and the sensitivity kit.", time: "It is one visit of about 60 minutes." },
  filling: { price: "A composite filling starts at 900 EGP per tooth.", time: "It takes about 45 minutes." },
  rootcanal: { price: "A root canal starts at 2,500 EGP.", time: "It is 60 to 90 minutes, usually in one visit." },
  crown: { price: "A zirconia crown is 4,500 EGP per tooth.", time: "It is two visits, seven days apart." },
  braces: { price: "Braces start at 18,000 EGP with every visit included. Clear aligners start at 45,000 EGP.", time: "Treatment runs 18 to 24 months, with a monthly adjustment." },
  implant: { price: "An implant starts at 15,000 EGP, and the crown on top is another 4,500 EGP.", time: "It is three visits over three to four months." },
  kids: { price: "A kids' check-up is 400 EGP.", time: "It takes about 20 minutes." },
  emergency: { price: "A same-day emergency visit is 500 EGP, including the X-ray.", time: "It takes 20 to 40 minutes, and you are out of pain the same day." },
  xray: { price: "An X-ray on its own is 150 EGP.", time: "It takes five minutes." }
};
BUSINESS.services.forEach(function (s) { Object.assign(s, LINES[s.id] || {}); });

if (typeof window !== "undefined") window.BUSINESS = BUSINESS;
if (typeof module !== "undefined") module.exports = BUSINESS;
