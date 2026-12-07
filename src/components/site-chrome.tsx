import Image from "next/image";
import Link from "next/link";
import HeaderStart from "./header-start";
import LangToggle from "./lang-toggle";
import FloatingDateButton from "./floating-date-button";
import { ABOUT_LINKS, CITIES, MENU, SERVICE_LINKS, cityLabel } from "@/lib/site";
import type { Lang } from "@/lib/lang";

// Shared header and footer. SiteNav is the only header on the public site, so the menu can't drift.
// The footer doubles as an HTML sitemap: every hub, service and city page is one click away.

const TONES = {
  black: { bar: "bg-black border-b border-white/[0.06]", button: "bg-red text-white hover:bg-red-dark" },
  red: { bar: "bg-red", button: "bg-white text-red hover:bg-black hover:text-white" },
  night: { bar: "bg-[#0c0b0d]/92 backdrop-blur-md border-b border-white/[0.07]", button: "bg-red text-white hover:bg-red-dark" },
};

export function SiteNav({ current = "", lang = "en", tone = "black", ctaHref }: { current?: string; lang?: Lang; tone?: keyof typeof TONES; ctaHref?: string }) {
  const { links, date } = MENU[lang];
  const cta = ctaHref ?? date.href;
  const t = TONES[tone];
  const button = `whitespace-nowrap text-[11px] font-bold uppercase tracking-[1.5px] px-4 py-2.5 transition-colors ${t.button}`;
  return (
    <>
      <nav className={`fixed top-0 left-0 w-full z-[1000] px-4 sm:px-6 h-16 flex items-center justify-between gap-3 ${t.bar}`}>
        <HeaderStart home={lang === "ru" ? "/ru" : "/"} links={[...links, [cta, date.label]]} ru={lang === "ru"} />
        <div className="flex items-center gap-3 xl:gap-7">
          <ul className="hidden lg:flex items-center gap-4 xl:gap-8 list-none whitespace-nowrap">
            {links.map(([href, label]) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={href === current ? "page" : undefined}
                  className={`text-[11px] font-semibold uppercase tracking-[1px] xl:tracking-[2px] hover:text-white transition-colors ${href === current ? "text-white underline underline-offset-[8px] decoration-2" : "text-white/80"}`}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href={cta} className={`hidden md:inline-block ${button}`}>
            {date.label}
          </Link>
          <LangToggle />
        </div>
      </nav>
      <FloatingDateButton href={cta} label={date.label} />
    </>
  );
}

function FooterColumn({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <h2 className="text-[10px] font-bold uppercase tracking-[4px] text-white/35 mb-5">{title}</h2>
      <ul className="list-none space-y-3">
        {links.map(([href, label]) => (
          <li key={href}>
            <Link href={href} className="text-[13px] font-light text-white/60 hover:text-red transition-colors">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SiteFooter() {
  const cityLinks: [string, string][] = CITIES.map((c) => [`/${c.slug}`, cityLabel(c)]);
  return (
    <footer className="bg-black pt-16 pb-12 px-6 border-t border-white/[0.06]">
      <div className="max-w-[1100px] mx-auto">
        <div className="text-center mb-14">
          <Link href="/" className="inline-block mb-4">
            <Image
              src="/logos/logo-white-transparent.png"
              alt="Dan's Events"
              width={200}
              height={23}
              className="h-8 w-auto mx-auto object-contain opacity-80"
            />
          </Link>
          <div className="text-[11px] font-normal uppercase tracking-[6px] text-white/30">
            Wedding host, DJ &amp; lighting. Asheville, NC
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-14">
          <FooterColumn title="Services" links={SERVICE_LINKS} />
          <FooterColumn title="Dan's Events" links={ABOUT_LINKS} />
          <div className="col-span-2">
            <h2 className="text-[10px] font-bold uppercase tracking-[4px] text-white/35 mb-5">
              <Link href="/areas" className="hover:text-red transition-colors">Areas we serve</Link>
            </h2>
            <ul className="list-none grid grid-cols-2 gap-x-6 gap-y-3">
              {cityLinks.map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="text-[13px] font-light text-white/60 hover:text-red transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="text-center text-[10px] text-white/30 tracking-[2px] uppercase">
          &copy; 2026 Dan&apos;s Events. Asheville, NC. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
