import Image from "next/image";
import { FACTS } from "@/lib/site";
import type { Lang } from "@/lib/lang";

const COPY = {
  en: {
    words: ["Lights.", "Sound.", "Action."],
    role: FACTS.role,
    proof: FACTS.proof,
    alt: "First dance on low fog under wedding stage lights",
  },
  ru: {
    words: ["Свет.", "Звук.", "Мотор!"],
    role: "Свадебный продакшн + ведущий на двух языках",
    proof: `${FACTS.eventsHosted} бомбезных праздников на Восточном побережье`,
    alt: "Первый танец в низком дыму под сценическим светом",
  },
};

export default function HomeHero({ lang = "en" }: { lang?: Lang }) {
  const t = COPY[lang];
  return (
    <section className="min-h-svh relative overflow-hidden bg-black flex flex-col justify-end lg:justify-center px-6 sm:px-12 lg:px-[6vw] pt-20 pb-24 md:pb-12 lg:pb-16">
      <div className="absolute inset-x-0 top-16 bottom-0 lg:left-[44%]">
        <Image src="/photos/2027/low-fog.jpg" alt={t.alt} fill priority sizes="(min-width: 1024px) 56vw, 100vw" className="object-cover object-[50%_30%]" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 via-40% to-transparent lg:bg-gradient-to-r lg:from-black lg:via-black/10 lg:via-35% lg:to-transparent" />
      </div>
      {/* One H1: the big line is the brand, the second line carries the search keywords. */}
      <h1 className="hero-headline relative z-10">
        <span className="block font-black uppercase leading-[0.9] tracking-[-0.025em] text-white text-[clamp(52px,min(17vw,17svh),170px)] lg:text-[clamp(72px,min(11vw,21svh),190px)]">
          {t.words.map((w, i) => (
            <span key={w}>
              <span className="block">{w}</span>
              {i < t.words.length - 1 && " "}
            </span>
          ))}
        </span>{" "}
        <span className="block mt-6 font-bold uppercase leading-[1.5] tracking-[2px] text-white text-balance text-[clamp(16px,1.9vw,28px)]">
          {t.role}
        </span>
      </h1>
      <p className="hero-location relative z-10 mt-4 text-[11px] sm:text-[13px] font-medium uppercase tracking-[2px] sm:tracking-[3px] leading-[2] text-white/70 text-balance">
        {t.proof}
      </p>
    </section>
  );
}
