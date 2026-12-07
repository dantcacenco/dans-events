import HomeHero from "@/components/home-hero";
import { HomeDate, HomeMc, HomePricing, HomeReviews, HomeVideo } from "@/components/home-sections";
import { SiteNav, SiteFooter } from "@/components/site-chrome";

// Short on purpose (Dan, 2026-12-07): who, video, which MC, reviews, pricing, then the date form.
// Longer stories belong on /mc, /about and /faq.
export default function Home() {
  return (
    <>
      {/* NAV */}
      <SiteNav current="/" tone="red" ctaHref="#check-date" />

      <main>
        <HomeHero />
        <HomeVideo />
        <HomeMc />
        <HomeReviews />
        <HomePricing />
        <HomeDate />
      </main>

      <SiteFooter />
    </>
  );
}
