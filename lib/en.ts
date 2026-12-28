import type { FaqItem } from "./content";
import { m1Minutes, m2Minutes } from "./locations/metro";
import { site } from "./site";

/** Angielska strona /en — te same fakty co wersja polska (lib/site.ts, lib/content.ts), bez nowych obietnic. */
export const EN_PATH = "/en";
export const EN_BOOKING_HREF = "#booking";

const { prices, practiceMinutes, cancelHours } = site;
const [weekdays] = site.openingHours;

export const enMeta = {
  title: "Guitar Lessons in Warsaw in English — Praga, Metro M2",
  description: `Private guitar lessons in English for adults in Warsaw. Praga-Północ, next to Metro M2 Szwedzka. ${prices.single} PLN / ${prices.lessonMinutes} min, weekday evenings.`,
};

export const enHours = `Mon–Fri ${weekdays.opens}–${weekdays.closes}`;

export const enFacts = [
  { value: `${prices.single} PLN`, caption: `per ${prices.lessonMinutes}-minute lesson` },
  { value: "EN / PL", caption: "lessons in English or Polish" },
  { value: "M2", caption: "Szwedzka metro station" },
];

export const enGuarantee = `On the monthly plan: after 12 lessons you play the basic open chords and 3 songs of your choice from start to finish. Practise ${practiceMinutes} minutes a day, 5 days a week — if you still don't get there, the next lessons are free until you do (up to 12).`;

export const enPlans = [
  {
    name: "First songs in 3 months",
    badge: "Guaranteed",
    price: `${prices.monthly} PLN`,
    unit: "/ month · 4 lessons",
    text: "For adults. Same day and time every week, paid upfront at the start of the month.",
    isFeatured: true,
  },
  {
    name: "Single lesson",
    price: `${prices.single} PLN`,
    unit: `/ ${prices.lessonMinutes} min`,
    text: `A full ${prices.lessonMinutes}-minute lesson, paid per lesson. For irregular schedules. No results guarantee.`,
    isFeatured: false,
  },
];

export const enTransit = [
  { from: "Świętokrzyska (city centre)", text: `about ${m2Minutes("Świętokrzyska")} min on M2, no change` },
  { from: "Rondo Daszyńskiego (Wola)", text: `about ${m2Minutes("Rondo Daszyńskiego")} min on M2, no change` },
  { from: "Dworzec Wileński", text: `about ${m2Minutes("Dworzec Wileński")} min, next station` },
  { from: "Centrum / Metro M1", text: `about ${m1Minutes("Centrum")} min, change to M2 at Świętokrzyska` },
  { from: "Kabaty (Ursynów)", text: `about ${m1Minutes("Kabaty")} min, change at Świętokrzyska` },
];

export const enFaq: FaqItem[] = [
  {
    q: "Do I need to speak Polish?",
    a: "No. The whole lesson is in English — explanations, music terms and your practice plan. If you are learning Polish, we can mix in some Polish too.",
  },
  {
    q: "I have never played. Is that OK?",
    a: "Yes, most of my students are adults starting from zero, coming back after years, or stuck after learning from YouTube. We start with a few simple chords and a song you like.",
  },
  {
    q: "How much does it cost and how do I pay?",
    a: `${prices.single} PLN for a full ${prices.lessonMinutes}-minute lesson, or ${prices.monthly} PLN a month for 4 weekly lessons paid upfront. You can start with one lesson and decide on the monthly plan later. You can pay in cash, by bank transfer or with BLIK (a Polish mobile payment app).`,
  },
  {
    q: "How does the guarantee work?",
    a: `It applies to the monthly plan. After 12 lessons you play the open chords C, G, D, A, E, Am, Em, Dm and 3 chosen songs from start to finish; after 24 lessons you can learn a new simple song from chords on your own. Conditions: at least ${practiceMinutes} minutes of practice 5 times a week (logged in the Strummy app, where you also get your notes after each lesson) and no more than 2 weeks of breaks per quarter. If you meet the conditions and still don't get there, the next lessons are free until you do — up to 12. The full terms (in Polish) are on the lesson terms page.`,
  },
  {
    q: "Do I need my own guitar?",
    a: "Not for the first lesson — I have a guitar for you to use. For practice at home, yes: if you don't have one yet, I'll help you choose an acoustic or electric guitar that fits your budget.",
  },
  {
    q: "When are the lessons and what if I need to cancel?",
    a: `${enHours}; weekend availability depends on the booking calendar. If you cancel at least ${cancelHours} hours before the lesson, we move it to another time free of charge; a later cancellation or a no-show means the lesson is lost and not refunded.`,
  },
];
