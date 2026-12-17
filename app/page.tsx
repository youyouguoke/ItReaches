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
    <HomeTemplate
      siteConfig={siteConfig}
      docCategories={docCategories}
      latestUpdates={latestUpdates}
      faqItems={faqItems}
    />
  );
}
