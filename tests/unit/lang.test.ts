import { MENU } from "@/lib/site";
import { describe, expect, it } from "vitest";
import { langOf, otherLanguageHref } from "@/lib/lang";
import { hostingLocations } from "@/lib/hosting-locations";
import { djLocations } from "@/lib/dj-locations";
import { lightingLocations } from "@/lib/lighting-locations";
import { ruHostingLocations } from "@/lib/ru-hosting-locations";
import { ruDjLocations } from "@/lib/ru-dj-locations";
import { ruLightingLocations } from "@/lib/ru-lighting-locations";

describe("EN/RU toggle targets", () => {
  it("pairs the main pages both ways", () => {
    for (const [en, ru] of [["/", "/ru"], ["/mc", "/ru/the-host"], ["/dj", "/ru/the-dj"], ["/lighting", "/ru/lighting"]]) {
      expect(otherLanguageHref(en)).toBe(ru);
      expect(otherLanguageHref(ru)).toBe(en);
    }
  });

  it("falls back to the other home when there is no counterpart", () => {
    for (const path of ["/pricing", "/2027", "/about", "/asheville", "/venues/seven-maples"]) {
      expect(otherLanguageHref(path)).toBe("/ru");
    }
    expect(langOf("/russell-farm")).toBe("en");
  });

  // A city slug missing on one side would send the toggle to a 404.
  it.each([
    ["hosting", hostingLocations, ruHostingLocations],
    ["dj", djLocations, ruDjLocations],
    ["lighting", lightingLocations, ruLightingLocations],
  ])("has the same %s cities in both languages", (section, en, ru) => {
    expect(Object.keys(ru).sort()).toEqual(Object.keys(en).sort());
    const slug = Object.keys(en)[0];
    expect(otherLanguageHref(`/${section}/${slug}`)).toBe(`/ru/${section}/${slug}`);
    expect(otherLanguageHref(`/ru/${section}/${slug}`)).toBe(`/${section}/${slug}`);
  });
});

describe("header menu", () => {
  it("is the same short, plain list in both languages", () => {
    expect([...MENU.en.links.map(([, label]) => label), MENU.en.date.label]).toEqual(["MC", "DJ & Sound", "Lighting", "Pricing", "Reviews", "Check My Date"]);
    expect(MENU.ru.links).toHaveLength(MENU.en.links.length);
    for (const [href] of MENU.ru.links) expect(href.startsWith("/ru")).toBe(true);
  });
});
