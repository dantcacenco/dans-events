"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { langOf, otherLanguageHref } from "@/lib/lang";

// Top-right EN / RU switch. The filled half is the language you're reading.
export default function LangToggle() {
  const path = usePathname();
  const current = langOf(path);
  const half = "flex h-7 w-8 items-center justify-center rounded-full text-[11px] font-bold tracking-[1px]";
  return (
    <div role="group" aria-label="Language / Язык" className="flex shrink-0 rounded-full border border-white/40 p-0.5">
      {(["en", "ru"] as const).map((lang) =>
        lang === current ? (
          <span key={lang} aria-current="true" className={`${half} bg-white text-black`}>
            {lang.toUpperCase()}
          </span>
        ) : (
          <Link key={lang} href={otherLanguageHref(path)} hrefLang={lang} aria-label={lang === "ru" ? "Русский" : "English"} className={`${half} text-white/80 hover:text-white`}>
            {lang.toUpperCase()}
          </Link>
        ),
      )}
    </div>
  );
}
