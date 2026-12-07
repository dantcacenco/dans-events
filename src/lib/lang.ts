export type Lang = "en" | "ru";

// Pages that exist in both languages. City pages pair up by slug (see below).
const PAIRS: [en: string, ru: string][] = [
  ["/", "/ru"],
  ["/mc", "/ru/the-host"],
  ["/dj", "/ru/the-dj"],
  ["/lighting", "/ru/lighting"],
];
const CITY_PAGE = /^\/(hosting|dj|lighting)\/[a-z0-9-]+$/;

export function langOf(path: string): Lang {
  return path === "/ru" || path.startsWith("/ru/") ? "ru" : "en";
}

// Same page in the other language, or that language's home when there is no such page.
export function otherLanguageHref(path: string): string {
  if (langOf(path) === "ru") {
    const pair = PAIRS.find(([, ru]) => ru === path);
    if (pair) return pair[0];
    const rest = path.slice(3);
    return CITY_PAGE.test(rest) ? rest : "/";
  }
  const pair = PAIRS.find(([en]) => en === path);
  if (pair) return pair[1];
  return CITY_PAGE.test(path) ? `/ru${path}` : "/ru";
}
