"use client";

import { useRef, useState } from "react";

// Click to play: only the poster downloads with the page, and sound never starts on its own.
// Sized as a page hero: a tall crop of the poster on phones, then the whole 16:9 frame once it plays.
export default function Showreel({ src, poster, lang = "en" }: { src: string; poster: string; lang?: "en" | "ru" }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  return (
    <div data-showreel className={`relative w-full ${started ? "aspect-video" : "aspect-[4/5] md:aspect-video"} max-h-[calc(100svh-12rem)] bg-black`}>
      <video
        ref={ref}
        src={src}
        poster={poster}
        preload="none"
        playsInline
        controls={started}
        onPlay={() => setStarted(true)}
        className={`absolute inset-0 w-full h-full ${started ? "object-contain" : "object-cover object-[center_10%]"}`}
        aria-label={lang === "ru" ? "Видео: Дэн ведёт свадьбу" : "Showreel: Dan hosting a wedding"}
      />
      {!started && (
        <button
          type="button"
          aria-label={lang === "ru" ? "Смотреть видео" : "Play the showreel"}
          onClick={() => {
            setStarted(true);
            void ref.current?.play();
          }}
          // Bottom corner, so the button never covers the face in the poster.
          className="group absolute inset-0 flex items-end justify-start p-[clamp(18px,4vw,56px)] cursor-pointer"
        >
          <span className="flex items-center justify-center w-[clamp(72px,9vw,112px)] aspect-square rounded-full bg-red text-white group-hover:bg-white group-hover:text-red transition-colors">
            <svg viewBox="0 0 24 24" className="w-2/5 translate-x-[6%]" fill="currentColor" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}
