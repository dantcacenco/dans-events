"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";

export default function MobileNav({ links, label = "Menu", closeLabel = "Close menu" }: { links: [string, string][]; label?: string; closeLabel?: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button
        type="button"
        className="flex lg:hidden -ml-1 h-10 w-10 shrink-0 flex-col items-center justify-center gap-[5px] cursor-pointer bg-transparent border-none"
        aria-label={label}
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        <span className="block w-6 h-0.5 bg-white" />
        <span className="block w-6 h-0.5 bg-white" />
        <span className="block w-6 h-0.5 bg-white" />
      </button>

      {/* Rendered on <body>: a blurred header would otherwise trap a fixed drawer inside itself. */}
      {open &&
        createPortal(
          <div className="lg:hidden fixed inset-0 z-[1100]">
            <button type="button" tabIndex={-1} aria-hidden="true" className="absolute inset-0 w-full bg-black/60 border-none" onClick={() => setOpen(false)} />
            <nav aria-label={label} className="drawer-in absolute inset-y-0 left-0 w-[min(80vw,320px)] overflow-y-auto overscroll-contain bg-red px-5 pb-8 shadow-[8px_0_32px_rgba(0,0,0,0.4)]">
              <button type="button" autoFocus aria-label={closeLabel} onClick={() => setOpen(false)} className="relative -ml-2 block h-16 w-10 bg-transparent border-none cursor-pointer">
                <span className="absolute left-2 top-1/2 block h-0.5 w-6 rotate-45 bg-white" />
                <span className="absolute left-2 top-1/2 block h-0.5 w-6 -rotate-45 bg-white" />
              </button>
              {links.map(([href, text]) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className="block text-sm font-semibold uppercase tracking-[3px] py-4 text-white border-b border-white/[0.15] hover:text-white/80 transition-colors"
                >
                  {text}
                </Link>
              ))}
            </nav>
          </div>,
          document.body,
        )}
    </>
  );
}
