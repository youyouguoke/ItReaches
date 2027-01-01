import { HomeTemplate } from "@/components/templates/HomeTemplate";
import { getSiteConfig, getDocCategories, getLatestUpdates, getHomeFAQ } from "@/lib/content";

export const metadata = {
  title: {
    absolute: "It Reaches Walkthrough, Puzzle Codes & Achievements Guide",
  },
  description:
    "Stuck in It Reaches? Chapter-by-chapter walkthrough, exact puzzle codes, all 20 achievements and collectible locations, every answer labeled by evidence level.",
  alternates: {
    canonical: "https://itreachesguide.com/",
  },
};

export default async function HomePage() {
  const [siteConfig, docCategories, latestUpdates, faqItems] = await Promise.all([
    getSiteConfig(),
    getDocCategories(),
    getLatestUpdates(),
    getHomeFAQ(),
  ]);

  return (
    <>
      <HomeTemplate
        siteConfig={siteConfig}
        docCategories={docCategories}
        latestUpdates={latestUpdates}
        faqItems={faqItems}
      />
      <section
        id="related-guides"
        className="border-t border-white/5 bg-surface-container-low px-4 py-10"
      >
        <div className="mx-auto max-w-5xl">
          <h2 className="font-headline-sm text-foreground mb-3">
            More It Reaches guides
          </h2>
          <p className="text-sm text-on-surface-variant leading-relaxed">
            Playing in German? Our{" "}
            <a
              href="/walkthrough/reach-loesung"
              className="text-primary hover:underline"
            >
              it reaches lösung (deutsch)
            </a>{" "}
            walkthrough bundles all five chapters, every confirmed puzzle code, and
            the missable collectible checklist into one German-language solution page.
          </p>
          <p className="text-sm text-on-surface-variant leading-relaxed">
            Want to know where the game runs? Our{" "}
            <a href="/platforms" className="text-primary hover:underline">
              platforms and release status page
            </a>{" "}
            answers, per platform (Steam, PS5, Xbox, Epic), whether It Reaches is
            released — every line labeled by evidence level.
          </p>
        </div>
      </section>
    </>
  );
}
