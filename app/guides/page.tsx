import { CollectionPageSchema } from "@/components/seo/CollectionPageSchema";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";
import { FAQSchema } from "@/components/seo/FAQSchema";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { Container } from "@/components/layout/Container";
import { Hero } from "@/components/sections/Hero";
import { GuideStats } from "@/components/sections/GuideStats";
import { GameProgression } from "@/components/sections/GameProgression";
import { GuideCard } from "@/components/cards/GuideCard";
import { Button } from "@/components/ui/Button";
import { FAQ } from "@/components/article/FAQ";
import { QuickAnswer } from "@/components/article/QuickAnswer";
import { SourcesAndDisclaimer } from "@/components/article/SourcesAndDisclaimer";
import {
  getGuideCategories,
  getGuideStats,
  getGuideProgression,
  getGuideUpdatedDate,
  type GuideCategory,
} from "@/lib/guides";
import { Map, Puzzle, Trophy, Skull, BookOpen, Award } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "It Reaches Trophy Guide — Codes, Achievements & Chapter Walkthroughs",
  description:
    "The It Reaches trophy guide and full guide hub: every puzzle code, achievement, collectible, chapter walkthrough, and ending — each claim labeled by evidence level.",
  alternates: {
    canonical: "https://itreachesguide.com/guides",
  },
};

const iconMap: Record<string, React.ReactNode> = {
  map: <Map size={20} />,
  puzzle: <Puzzle size={20} />,
  trophy: <Trophy size={20} />,
  skull: <Skull size={20} />,
  book: <BookOpen size={20} />,
  award: <Award size={20} />,
};

const chapters = [
  { name: "Chapter 1: The Hospital", href: "/walkthrough/the-hospital", time: "15-25 min" },
  { name: "Chapter 2: The Basement", href: "/walkthrough/the-basement", time: "70-90 min" },
  { name: "Chapter 3: The Sewer", href: "/walkthrough/the-sewer", time: "1.5-2 hours" },
  { name: "Chapter 4: The Sewer Hideout", href: "/walkthrough/the-sewer-hideout", time: "1-1.5 hours" },
  { name: "Chapter 5: The Organism", href: "/walkthrough/the-organism", time: "15-25 min" },
  { name: "reach lösung (German solution)", href: "/walkthrough/reach-loesung", time: "~9 min read" },
];

const readingOrder = [
  {
    title: "1. Quick answers and puzzle codes",
    description:
      "If you are blocked by a specific lock, start with the puzzles hub. One page per puzzle gives the location, the clue chain, and the verified code. About 4 minutes for the hub, 2 minutes per puzzle page.",
    href: "/puzzles",
    time: "~4 min",
  },
  {
    title: "2. Your chapter walkthrough",
    description:
      "Open the chapter you are playing to see objectives, danger areas, and missables before you take a chapter exit. Each chapter page takes 5-6 minutes to read.",
    href: "/walkthrough",
    time: "~12 min full",
  },
  {
    title: "3. Achievement planning",
    description:
      "Before long chapters, scan the achievements page for missable warnings and global unlock rates. About 6 minutes, then 2 minutes per achievement detail page.",
    href: "/achievements",
    time: "~6 min",
  },
  {
    title: "4. Endings and FAQ",
    description:
      "Finish with the endings page to see what is verified about the conclusion, and the FAQ for length, saves, and platform questions.",
    href: "/endings",
    time: "~5 min",
  },
];

const guideFaq = [
  {
    question: "What is the sewer door code in It Reaches?",
    answer:
      "5861. The first half (58**) is behind the shelf in the maintenance area, the second half (**61) is on the wall near the second red cyst. Full clue chain on the sewer door code page under /puzzles/sewer-door-code.",
  },
  {
    question: "How many chapters does It Reaches have?",
    answer:
      "Five chapters are visible in full-game walkthrough footage: The Hospital, The Basement, The Sewer, The Sewer Hideout, and The Organism. These names are community-reported, not officially confirmed by the developer.",
  },
  {
    question: "Which achievements are missable?",
    answer:
      "The five collectible achievements (Toy Police Car, dog photograph, Toy Carousel, son's drawing, Worn Football) plus Fully Upgraded. Save before leaving The Sewer and The Sewer Hideout. Conditions are on the achievements page and its 20 detail pages.",
  },
  {
    question: "Does It Reaches have multiple endings?",
    answer:
      "Unknown. No official source confirms a number of endings or their conditions. The endings page separates verified facts from unverified claims and never guesses.",
  },
  {
    question: "Where do I find verified puzzle codes?",
    answer:
      "On the puzzles and codes hub. Every confirmed puzzle has its own page; codes are published only after verification against two independent sources. Unverified codes are never printed.",
  },
];

export default async function GuidesPage() {
  const categories = await Promise.resolve(getGuideCategories());
  const stats = await Promise.resolve(getGuideStats());
  const progression = await Promise.resolve(getGuideProgression());
  const updated = await Promise.resolve(getGuideUpdatedDate());

  const grouped = categories.reduce<Record<string, GuideCategory[]>>(
    (acc, category) => {
      const group = category.category || "Guides";
      if (!acc[group]) acc[group] = [];
      acc[group].push(category);
      return acc;
    },
    {}
  );

  const collectionItems = categories.map((category) => ({
    title: category.title,
    description: category.description,
    href: category.href,
    image: category.image,
  }));

  return (
    <>
      <CollectionPageSchema
        name="It Reaches Guides"
        description="Complete guide directory for It Reaches: walkthroughs, puzzles, endings, monster strategies, story lore, and achievements."
        url="/guides"
        itemList={collectionItems}
      />
      <BreadcrumbSchema
        items={[
          { title: "Home", href: "/" },
          { title: "Guides" },
        ]}
      />
      <FAQSchema items={guideFaq} />
      <Breadcrumb items={[{ title: "Home", href: "/" }, { title: "Guides" }]} />

      <Hero
        title="It Reaches Trophy Guide & Guides"
        subtitle="The complete It Reaches trophy guide and game guide hub that answers first and links second: the most-searched codes up top, then achievements, the chapter walkthrough, and endings — each claim labeled Verified, Community reported, or Unverified."
        background="/images/hero.webp"
        features={[
          "Quick answers",
          "Puzzles",
          "Achievements",
          "Walkthrough",
          "Endings",
          "FAQ",
        ]}
        primaryCta={{ label: "Browse Puzzles", href: "/puzzles" }}
        secondaryCta={{ label: "Chapter Walkthrough", href: "/walkthrough" }}
        trust={{
          coverage: [
            "Puzzles & codes",
            "All 20 achievements",
            "5 collectibles",
            "5-chapter walkthrough",
            "Ending status",
            "Evidence-labeled claims",
          ],
          lastReviewed: updated,
          version: "Steam Launch Version",
        }}
      />

      <section id="quick-answer" className="bg-surface py-16 border-y border-white/5 scroll-mt-24">
        <Container>
          <div className="max-w-4xl">
            <QuickAnswer title="Quick Answer: stuck right now?" as="h2">
              <p className="mb-3">
                <strong>The sewer door code is 5861.</strong> The first half
                (58**) hides behind the shelf in the maintenance area; the
                second half (**61) is on the wall near the second red cyst.
                Full clue chain on the{" "}
                <Link href="/puzzles/sewer-door-code" className="text-primary hover:underline">
                  sewer door code page
                </Link>
                .
              </p>
              <p className="mb-3">
                Other frequent blockers, one click each: the{" "}
                <Link href="/puzzles/cage-lock-code" className="text-primary hover:underline">cage lock</Link>{" "}
                in the basement prison (O=2, Square=5, Triangle=8 — details on
                its page), the{" "}
                <Link href="/puzzles/machine-room-code" className="text-primary hover:underline">machine room code</Link>{" "}
                in the Sewer Hideout (3752), the{" "}
                <Link href="/puzzles/half-pipe-puzzle" className="text-primary hover:underline">half-pipe alignment</Link>{" "}
                (buttons 1, 4, 1, 3), and the{" "}
                <Link href="/puzzles/valve-drainage" className="text-primary hover:underline">valve drainage sets</Link>.
                Every solution lives on its own{" "}
                <Link href="/puzzles" className="text-primary hover:underline">puzzle page</Link> — this hub
                routes you there instead of repeating the code sheets.
              </p>
              <p>
                Not blocked by a code? Use{" "}
                <Link href="/achievements" className="text-primary hover:underline">Achievements</Link> for
                unlock conditions and missable warnings, or the{" "}
                <Link href="/walkthrough" className="text-primary hover:underline">Walkthrough</Link> to
                place yourself in a chapter and see what to do next.
              </p>
            </QuickAnswer>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/achievements" variant="primary">
                Trophy Guide &amp; Achievements
              </Button>
              <Button href="/puzzles" variant="secondary">
                All Puzzle Codes
              </Button>
              <Button href="/walkthrough" variant="outline">
                Chapter Walkthrough
              </Button>
              {chapters.map((chapter) => (
                <Button key={chapter.href} href={chapter.href} variant="ghost">
                  {chapter.name}
                </Button>
              ))}
            </div>
            <p className="text-sm text-on-surface-variant mt-4">
              This page is the it reaches trophy guide overview: jump straight to the
              achievements (trophies), every verified puzzle code, or the exact
              chapter walkthrough you are playing — no extra clicks.
            </p>
          </div>
        </Container>
      </section>

      <GuideStats stats={stats} />

      <section id="chapter-guides" className="mt-section-gap mb-16 scroll-mt-24">
        <Container>
          <div className="max-w-4xl">
            <h2 className="font-headline-md text-foreground mb-6 border-b border-white/5 pb-2">
              Pick your chapter — walkthrough guides with estimated time
            </h2>
            <p className="text-on-surface-variant leading-relaxed mb-6">
              Each chapter page is a focused walkthrough: objectives you can tick
              off, danger areas where patrols concentrate, and the missables you
              must collect before the one-way chapter transition. Reading time is
              listed per page; playing time depends on exploration and deaths.
            </p>
            <ul className="space-y-3">
              {chapters.map((chapter) => (
                <li key={chapter.href}>
                  <Link
                    href={chapter.href}
                    className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 p-4 bg-surface-container-low border border-white/5 hover:border-primary transition-colors"
                  >
                    <span className="font-headline-sm text-foreground">{chapter.name}</span>
                    <span className="text-sm text-on-surface-variant font-mono">{chapter.time}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section id="achievements-hub" className="mb-16 scroll-mt-24">
        <Container>
          <div className="max-w-4xl">
            <h2 className="font-headline-md text-foreground mb-6 border-b border-white/5 pb-2">
              Achievements: conditions, missables, and detail pages
            </h2>
            <p className="text-on-surface-variant leading-relaxed mb-4">
              It Reaches has 20 Steam achievements. The{" "}
              <Link href="/achievements" className="text-primary hover:underline">achievements overview</Link>{" "}
              lists every name with its official description, global unlock rate,
              and a missable warning; each entry links to a{" "}
              <Link href="/achievements/fully-upgraded" className="text-primary hover:underline">per-achievement detail page</Link>{" "}
              with step-by-step unlock instructions and the evidence level. Four
              achievements have hidden Steam descriptions — three have confirmed
              methods, one stays labeled community reported. The rarest is Fully
              Upgraded at 3.7% global unlock.
            </p>
            <p className="text-on-surface-variant leading-relaxed">
              Plan one playthrough instead of a replay: the overview includes a
              safe save order, so you clear missables before each chapter exit.
              Hidden-achievement conditions are tracked on their pages and
              updated the moment they are verified against evidence.
            </p>
          </div>
        </Container>
      </section>

      <section id="codes-directory" className="mb-16 scroll-mt-24">
        <Container>
          <div className="max-w-4xl">
            <h2 className="font-headline-md text-foreground mb-6 border-b border-white/5 pb-2">
              Puzzle code quick reference — links only, no duplicated sheets
            </h2>
            <p className="text-on-surface-variant leading-relaxed mb-6">
              This hub deliberately does not re-copy code tables. Each confirmed
              puzzle has one canonical page with its location, clue chain, and
              verified solution, so answers never drift out of sync. Open the{" "}
              <Link href="/puzzles" className="text-primary hover:underline">puzzles and codes hub</Link> and
              pick the entry matching where you are stuck.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Link href="/puzzles/sewer-door-code" className="block p-5 bg-surface-container-low border border-white/5 hover:border-primary transition-colors">
                <div className="text-[10px] uppercase tracking-widest font-label text-primary mb-2">The Sewer</div>
                <div className="text-foreground font-headline-sm">Sewer 4-Digit Door Code</div>
              </Link>
              <Link href="/puzzles/cage-lock-code" className="block p-5 bg-surface-container-low border border-white/5 hover:border-primary transition-colors">
                <div className="text-[10px] uppercase tracking-widest font-label text-primary mb-2">The Basement</div>
                <div className="text-foreground font-headline-sm">Cage Lock Code</div>
              </Link>
              <Link href="/puzzles/machine-room-code" className="block p-5 bg-surface-container-low border border-white/5 hover:border-primary transition-colors">
                <div className="text-[10px] uppercase tracking-widest font-label text-primary mb-2">The Sewer Hideout</div>
                <div className="text-foreground font-headline-sm">Machine Room Door Code</div>
              </Link>
              <Link href="/puzzles/half-pipe-puzzle" className="block p-5 bg-surface-container-low border border-white/5 hover:border-primary transition-colors">
                <div className="text-[10px] uppercase tracking-widest font-label text-primary mb-2">The Sewer</div>
                <div className="text-foreground font-headline-sm">Half-Pipe Alignment</div>
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <section id="reading-order" className="mb-16 scroll-mt-24">
        <Container>
          <div className="max-w-4xl">
            <h2 className="font-headline-md text-foreground mb-6 border-b border-white/5 pb-2">
              Recommended reading order, with time per guide
            </h2>
            <p className="text-on-surface-variant leading-relaxed mb-6">
              Most visitors arrive with one blocker and leave in under five
              minutes. If you want to plan a whole run, this order costs the
              least reading for the most completion safety.
            </p>
            <div className="space-y-4">
              {readingOrder.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block p-5 bg-surface-container-low border border-white/5 hover:border-primary transition-colors"
                >
                  <div className="flex items-center justify-between gap-4 mb-1">
                    <span className="font-headline-sm text-foreground">{item.title}</span>
                    <span className="text-sm text-on-surface-variant font-mono">{item.time}</span>
                  </div>
                  <p className="text-sm text-on-surface-variant leading-relaxed">{item.description}</p>
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="mb-section-gap">
        <Container>
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="font-headline-md text-foreground mb-2">Complete Guides</h2>
              <p className="text-on-surface-variant">
                Organized by topic so you can find the exact help you need.
              </p>
            </div>
            <div className="text-sm text-on-surface-variant font-mono">
              Updated: {updated}
            </div>
          </div>

          <div className="space-y-16">
            {Object.entries(grouped).map(([category, items]) => (
              <div key={category}>
                <h3 className="font-headline-sm text-foreground mb-4 pb-2 border-b border-white/5">
                  {category}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {items
                    .sort((a, b) => (a.order || 0) - (b.order || 0))
                    .map((guide) => (
                      <GuideCard
                        key={guide.slug}
                        title={guide.title}
                        description={guide.description}
                        image={guide.image}
                        href={guide.href}
                        icon={iconMap[guide.iconName || "map"]}
                        readingTime={guide.readingTime}
                        updated={guide.updated}
                        difficulty={guide.difficulty}
                        coverage={guide.coverage}
                      />
                    ))}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <GameProgression steps={progression} />

      <section id="endings-hub" className="mb-16 scroll-mt-24">
        <Container>
          <div className="max-w-4xl">
            <h2 className="font-headline-md text-foreground mb-6 border-b border-white/5 pb-2">
              Endings: what is verified and what stays unknown
            </h2>
            <p className="text-on-surface-variant leading-relaxed">
              The number of endings and their unlock conditions are not
              officially confirmed. The{" "}
              <Link href="/endings" className="text-primary hover:underline">endings page</Link> states
              what walkthrough footage verifies — a concluding sequence in the
              final chapter — and refuses to invent ending names or trigger
              lists. The four hidden achievements may relate to the
              story&apos;s conclusion; that connection is unverified and stays
              labeled as such.
            </p>
          </div>
        </Container>
      </section>

      <section id="troubleshooting" className="mb-16 scroll-mt-24">
        <Container>
          <div className="max-w-4xl">
            <h2 className="font-headline-md text-foreground mb-6 border-b border-white/5 pb-2">
              Troubleshooting common blockers
            </h2>
            <ul className="space-y-4 text-on-surface-variant leading-relaxed list-disc list-inside">
              <li>
                <strong>A code does not work.</strong> Re-check the puzzle page
                before anything else — codes on this site are verified against
                two independent sources, and the page lists exactly where both
                halves or clues sit. If you are entering 5861 on the sewer
                keypad and it fails, you are likely at a different door; match
                the door to the{" "}
                <Link href="/puzzles" className="text-primary hover:underline">puzzle list</Link> first.
              </li>
              <li>
                <strong>An achievement did not pop.</strong> Check its detail
                page under <Link href="/achievements" className="text-primary hover:underline">/achievements</Link> for
                the missable flag and the exact trigger. Missable achievements
                cannot be earned after their chapter transition — reload the
                save you made before the exit.
              </li>
              <li>
                <strong>You lost a collectible.</strong> Chapter transitions are
                one-way. The chapter pages list each missable item with its
                pickup point so you can confirm it was collected before
                leaving; the collectibles guide maps all five family items to
                their chapters.
              </li>
              <li>
                <strong>You are lost between chapters.</strong> Open the{" "}
                <Link href="/walkthrough" className="text-primary hover:underline">walkthrough hub</Link>,
                match what you last did to the objectives list, and take the
                next step from there — every chapter page links forward and
                backward.
              </li>
            </ul>
          </div>
        </Container>
      </section>

      <section className="mb-16">
        <Container>
          <div className="max-w-3xl">
            <FAQ items={guideFaq} />
            <p className="text-sm text-on-surface-variant mt-6">
              More questions — length, saves, platforms, and missables — are
              answered on the <Link href="/faq" className="text-primary hover:underline">full FAQ page</Link>.
            </p>
          </div>
        </Container>
      </section>

      <SourcesAndDisclaimer
        lastReviewed={updated}
        sources={[
          "Steam store page for It Reaches (App ID 4119360)",
          "Steam Community global achievement statistics",
          "DanQ8000 full gameplay walkthrough (chapter structure)",
        ]}
      />
    </>
  );
}
