import Link from "next/link";
import ContactForm from "@/components/contact-form";
import Showreel from "@/components/showreel";
import { ReviewCard } from "@/components/seo/reviews-block";
import { BUNDLE, SERVICE_PRICES, usd } from "@/lib/pricing";
import { HOME_REVIEWS, REVIEW_COUNT, REVIEW_RATING } from "@/lib/reviews";
import type { Lang } from "@/lib/lang";

// Everything under the hero on / and /ru, in page order: video, the two MCs, reviews, prices, date form.

const SECTION = "px-5 sm:px-6 py-[clamp(56px,8vw,112px)] scroll-mt-16";
const TITLE = "text-[clamp(30px,5vw,56px)] font-black uppercase leading-[1.1] text-center text-balance";
const MORE = "inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[3px] hover:text-red transition-colors";

function More({ href, className, children }: { href: string; className: string; children: React.ReactNode }) {
  return (
    <p className="text-center mt-10">
      <Link href={href} className={`${MORE} ${className}`}>
        {children} <span className="text-red" aria-hidden="true">→</span>
      </Link>
    </p>
  );
}

export function HomeVideo({ lang = "en" }: { lang?: Lang }) {
  const ru = lang === "ru";
  return (
    <section className="bg-black" id="video">
      <h2 className="sr-only">{ru ? "Видео со свадьбы" : "Watch a wedding"}</h2>
      <figure>
        <Showreel src="/video/showreel.mp4" poster="/video/showreel-poster.jpg" lang={lang} />
        <figcaption className="py-2 px-4 text-right text-[9px] font-semibold uppercase tracking-[2px] text-white/35">
          {ru ? "Видео" : "Video"}: Avramchuk Photography
        </figcaption>
      </figure>
    </section>
  );
}

const MC = {
  en: {
    title: ["Which MC would ", "you", " want at your wedding?"],
    other: "The Other Guy",
    otherLine: "Alright everybody, let's give it up for the bride and groom!",
    otherResult: "Polite clapping. A few whoops. It's fine.",
    mine: "Ladies and gentlemen, as your host tonight I'm going to need your help. We are about to create a moment that Alex and Ashley will remember for the rest of their lives!! I want us to bring the kind of energy that will give every person goosebumps in this room!! Can you do that with me?? Let's welcome the power couple — the unforgettable duo — and the stars of the night — MISTER and MISSISSSS SHEVCHENKOOO!!!!",
    mineResult: "The room ERUPTS. Goosebumps. Everyone is on their feet.",
    more: "More about hosting",
    href: "/mc",
  },
  ru: {
    title: ["Какого ведущего ", "вы", " хотите на своей свадьбе?"],
    other: "Обычный ведущий",
    otherLine: "Ну что, давайте поприветствуем жениха и невесту!",
    otherResult: "Вежливые аплодисменты. Пара возгласов. Нормально.",
    mine: "Дамы и господа, сегодня вечером вам понадобится моя помощь. Мы сейчас вместе создадим момент, который Алекс и Эшли будут помнить всю жизнь. Мне нужна та энергия, от которой мурашки по коже. Вы готовы? Встречайте — непобедимый дуэт, незабываемая пара — господин и госпожа Алекс и Эшли!",
    mineResult: "Зал ВЗРЫВАЕТСЯ. Мурашки. Все на ногах.",
    more: "Подробнее о ведущем",
    href: "/ru/the-host",
  },
};

export function HomeMc({ lang = "en" }: { lang?: Lang }) {
  const t = MC[lang];
  const card = "p-[clamp(28px,5vw,60px)]";
  const line = "text-[clamp(16px,2vw,22px)] leading-[1.65] italic";
  const label = "text-[10px] font-bold uppercase tracking-[4px] block mb-6";
  return (
    <section className={`bg-black ${SECTION}`} id="mc">
      <h2 className={`${TITLE} text-white max-w-[940px] mx-auto mb-12`}>
        {t.title[0]}
        <em className="not-italic text-red">{t.title[1]}</em>
        {t.title[2]}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 max-w-[1100px] mx-auto">
        <div className={`${card} bg-white/[0.03] border border-white/[0.06]`}>
          <span className={`${label} text-white/35`}>{t.other}</span>
          <p className={`${line} font-light text-white/45`}>&ldquo;{t.otherLine}&rdquo;</p>
          <p className="mt-6 text-xs font-medium uppercase tracking-[2px] text-white/30">{t.otherResult}</p>
        </div>
        <div className={`${card} bg-red`}>
          <span className={`${label} text-white/70`}>Dan&apos;s Events</span>
          <p className={`${line} font-normal text-white`}>&ldquo;{t.mine}&rdquo;</p>
          <p className="mt-6 text-xs font-medium uppercase tracking-[2px] text-white/80">
            <span className="inline-block w-2 h-2 bg-white mr-2 align-middle" />
            {t.mineResult}
          </p>
        </div>
      </div>
      <More href={t.href} className="text-white">{t.more}</More>
    </section>
  );
}

export function HomeReviews({ lang = "en" }: { lang?: Lang }) {
  const ru = lang === "ru";
  return (
    <section className={`bg-[#f4f1ee] ${SECTION}`} id="reviews">
      <div className="max-w-[1100px] mx-auto">
        <h2 className="text-center mb-10">
          <span className="block text-[clamp(96px,14vw,160px)] font-black leading-none tracking-[-4px] text-black">{REVIEW_RATING}</span>
          <span className="relative inline-block mt-2 text-[24px] leading-none tracking-[4px] text-black/20" aria-hidden="true">
            ★★★★★
            <span className="absolute left-0 top-0 overflow-hidden whitespace-nowrap text-red" style={{ width: `${(Number(REVIEW_RATING) / 5) * 100}%` }}>
              ★★★★★
            </span>
          </span>
          <span className="block mt-4 text-[11px] font-semibold uppercase tracking-[3px] text-black/55">
            {ru ? `Отзывов в Google: ${REVIEW_COUNT}` : `${REVIEW_COUNT} Google reviews`}
          </span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {HOME_REVIEWS.map((r) => (
            <ReviewCard key={r.name} r={r} showWhen={false} />
          ))}
        </div>
        <More href="/reviews" className="text-black">{ru ? "Все отзывы" : `Read all ${REVIEW_COUNT} reviews`}</More>
      </div>
    </section>
  );
}

const PRICES = {
  en: {
    title: "Pricing",
    from: "From",
    rows: {} as Record<string, { name: string; href: string; note?: string }>,
    bundle: BUNDLE.name,
    spots: `First ${BUNDLE.spots} couples of 2027`,
    more: { href: "/pricing", label: "What's included" },
  },
  ru: {
    title: "Цены",
    from: "От",
    rows: {
      "/mc": { name: "Ведущий", href: "/ru/the-host" },
      "/dj": { name: "Звук и диджей", href: "/ru/the-dj" },
      "/lighting": { name: "Свет", href: "/ru/lighting", note: "Полный пакет света — около $3,000." },
    } as Record<string, { name: string; href: string; note?: string }>,
    bundle: "Всё вместе, 2027",
    spots: `Первые ${BUNDLE.spots} пар 2027 года`,
    more: { href: "/pricing", label: "Что входит (на английском)" },
  },
};

export function HomePricing({ lang = "en" }: { lang?: Lang }) {
  const t = PRICES[lang];
  return (
    <section className={`bg-black ${SECTION}`} id="pricing">
      <div className="max-w-[640px] mx-auto">
        <h2 className="text-[13px] font-bold uppercase tracking-[6px] text-center text-white/60 mb-8">{t.title}</h2>
        <ul className="list-none divide-y divide-white/10 border-y border-white/10">
          {SERVICE_PRICES.map((s) => {
            const row = t.rows[s.href] ?? { name: s.name, href: s.href, note: s.note };
            return (
              <li key={s.href}>
                <Link href={row.href} className="group flex items-center justify-between gap-4 py-6">
                  <span>
                    <span className="block text-[13px] font-bold uppercase tracking-[2px] text-white group-hover:text-red transition-colors">{row.name}</span>
                    {row.note && <span className="block mt-1 text-[11px] font-light leading-[1.6] text-white/45">{row.note}</span>}
                  </span>
                  <span className="shrink-0 text-right">
                    {s.from && <span className="mr-2 text-[10px] font-semibold uppercase tracking-[2px] text-white/55">{t.from}</span>}
                    <span className="text-[clamp(32px,6vw,48px)] font-black leading-none tabular-nums text-white">{usd(s.price)}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <Link href={BUNDLE.path} className="group mt-4 flex items-center justify-between gap-4 bg-red px-5 py-5 hover:bg-red-dark transition-colors">
          <span>
            <span className="block text-[13px] font-bold uppercase tracking-[1px] text-white">{t.bundle}</span>
            <span className="block mt-1 text-[11px] font-light text-white/80">{t.spots}</span>
          </span>
          <span className="shrink-0 text-right tabular-nums">
            <s className="block text-[13px] font-medium text-white/70">{usd(BUNDLE.separately)}</s>
            <span className="text-[clamp(28px,5vw,40px)] font-black leading-none text-white">{usd(BUNDLE.price)}</span>
          </span>
        </Link>
        <More href={t.more.href} className="text-white">{t.more.label}</More>
      </div>
    </section>
  );
}

export function HomeDate({ lang = "en" }: { lang?: Lang }) {
  const ru = lang === "ru";
  return (
    <section className="bg-red px-5 py-[clamp(48px,6vw,88px)] flex flex-col items-center scroll-mt-16" id="check-date">
      <h2 className={`${TITLE} text-white mb-3`}>{ru ? "Проверить дату" : "Check your date"}</h2>
      <p className="text-[14px] font-light text-white/85 text-center mb-8">
        {ru ? "Сделаем вашу свадьбу бомбезной." : "Let's make yours bombastic."}
      </p>
      <ContactForm compact />
      <p className="mt-5 text-[10px] text-white/75 tracking-[2px] uppercase text-center">
        {ru ? "Я лично отвечаю в течение 24 часов" : "I respond personally within 24 hours"}
      </p>
    </section>
  );
}
