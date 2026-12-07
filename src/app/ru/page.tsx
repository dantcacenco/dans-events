import { SiteNav } from "@/components/site-chrome";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import HomeHero from "@/components/home-hero";
import { HomeDate, HomeMc, HomePricing, HomeReviews, HomeVideo } from "@/components/home-sections";

const DESCRIPTION = "Свет. Звук. Мотор! Свадебный продакшн + ведущий на двух языках: диджей и свет, Эшвилл, NC. 60+ бомбезных праздников на Восточном побережье.";

export const metadata: Metadata = {
  title: "Dan's Events: свадебный ведущий, звук и свет | Эшвилл, NC",
  description: DESCRIPTION,
  alternates: { canonical: "https://dans-events.com/ru" },
  openGraph: {
    title: "Dan's Events: свадебный продакшн + ведущий на двух языках",
    description: DESCRIPTION,
    url: "https://dans-events.com/ru",
    siteName: "Dan's Events",
    type: "website",
    locale: "ru_RU",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Dan's Events: Lights. Sound. Action." }],
  },
  twitter: { card: "summary_large_image", title: "Dan's Events: свадебный продакшн + ведущий на двух языках", description: DESCRIPTION, images: ["/opengraph-image"] },
};

export default function RuHome() {
  return (
    <>
      {/* NAV */}
      <SiteNav lang="ru" current="/ru" tone="red" ctaHref="#check-date" />

      <main lang="ru">
        <HomeHero lang="ru" />
        <HomeVideo lang="ru" />
        <HomeMc lang="ru" />
        <HomeReviews lang="ru" />
        <HomePricing lang="ru" />
        <HomeDate lang="ru" />
      </main>

      {/* FOOTER */}
      <footer lang="ru" className="bg-black py-16 px-6 text-center border-t border-white/[0.06]">
        <Image src="/logos/logo-white-transparent.png" alt="Dan's Events" width={200} height={23} className="h-8 w-auto mx-auto mb-4" />
        <div className="text-[11px] font-normal uppercase tracking-[4px] text-white/30 mb-10">
          Свадебный ведущий, звук и свет — Эшвилл, NC
        </div>
        <ul className="flex justify-center gap-x-8 gap-y-4 list-none mb-10 flex-wrap">
          {[
            ["/ru/the-host", "Ведущий"],
            ["/ru/the-dj", "Диджей"],
            ["/ru/lighting", "Свет"],
            ["/reviews", "Отзывы"],
            ["#check-date", "Бронь"],
            ["/", "English"],
          ].map(([href, label]) => (
            <li key={href}>
              <Link href={href} className="text-[11px] font-medium uppercase tracking-[2px] text-white/50 hover:text-red transition-colors">
                {label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="text-[10px] text-white/15 tracking-[2px] uppercase">
          &copy; 2026 Dan&apos;s Events. Эшвилл, NC. Все права защищены.
        </div>
      </footer>
    </>
  );
}
