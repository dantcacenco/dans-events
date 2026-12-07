"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

// Phone-only date button: the top bar has no room for it next to the logo.
// It hides whenever the date form is on screen, and when the footer or a video reaches its corner.
export default function FloatingDateButton({ href, label = "Check My Date" }: { href: string; label?: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      const button = ref.current;
      if (!button) return;
      const reaches = (selector: string, from: number) =>
        Array.from(document.querySelectorAll(selector)).some((el) => {
          const r = el.getBoundingClientRect();
          return r.height > 0 && r.top < window.innerHeight && r.bottom > from;
        });
      const top = button.getBoundingClientRect().top;
      // 64 = the fixed top bar.
      setHidden(reaches("#check-date", 64) || reaches("footer, video[controls], [data-showreel]", top));
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(check);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <Link
      ref={ref}
      href={href}
      data-floating-date
      className={`md:hidden fixed z-[900] right-[calc(1rem+env(safe-area-inset-right))] bottom-[calc(1rem+env(safe-area-inset-bottom))] whitespace-nowrap rounded-full bg-red px-5 py-3.5 text-[11px] font-bold uppercase tracking-[2px] text-white ring-1 ring-white/40 shadow-[0_8px_24px_rgba(0,0,0,0.45)] transition-[opacity,visibility] duration-200 ${hidden ? "invisible opacity-0" : ""}`}
    >
      {label}
    </Link>
  );
}
