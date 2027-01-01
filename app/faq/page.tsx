import { ArticleTemplate } from "@/components/templates/ArticleTemplate";
import { getHeroImage } from "@/lib/hero-images";
import { QuickAnswer } from "@/components/article/QuickAnswer";
import { Notice } from "@/components/ui/Notice";
import { SourcesAndDisclaimer } from "@/components/article/SourcesAndDisclaimer";
import { Article } from "@/types/article";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "It Reaches FAQ",
  description:
    "Direct answers on length, chapters, and Steam, plus puzzle codes, achievement unlocks, missables, and endings, each linked to the matching guide.",
  alternates: {
    canonical: "https://itreachesguide.com/faq",
  },
};

const article: Article = {
  title: "It Reaches FAQ",
  description:
    "Direct answers about It Reaches: length, chapters, and platform once; puzzle codes, achievement unlocks, missables, and endings linked to the matching pages. Unknown means unknown.",
  href: "https://itreachesguide.com/faq",
  publishedDate: "2026-07-30",
  updatedDate: "2026-12-21",
  author: "It Reaches Guide Team",
  readingTime: "4 min",
  difficulty: "Easy",
  lastReviewed: "2026-12-21",
  sources: [
    "Steam store page for It Reaches (App ID 4119360)",
    "DanQ8000 full gameplay walkthrough (community footage)",
    "Steam Community global achievement statistics",
  ],
};

const breadcrumb = [
  { title: "Home", href: "/" },
  { title: "FAQ" },
];

const toc = [
  { id: "quick-answer", title: "Quick Answer", level: 1 },
  { id: "basics", title: "Game basics", level: 2 },
  { id: "puzzles", title: "Puzzles and codes", level: 2 },
  { id: "achievements", title: "Achievements", level: 2 },
  { id: "missables-endings", title: "Missables and endings", level: 2 },
  { id: "sources", title: "Sources & Disclaimer", level: 1 },
];

const related = [
  {
    title: "Walkthrough",
    description: "Chapter-by-chapter objectives and missables.",
    image: "/images/walkthrough.webp",
    href: "/walkthrough",
    tag: "Walkthrough",
  },
  {
    title: "Puzzles & Codes",
    description: "One page per puzzle, solutions once verified.",
    image: "/images/puzzle.webp",
    href: "/puzzles",
    tag: "Puzzles",
  },
  {
    title: "Achievements",
    description: "All 20 achievements with missable warnings.",
    image: "/images/achievements.webp",
    href: "/achievements",
    tag: "Achievements",
  },
  {
    title: "Collectibles",
    description: "The five family items and their chapters.",
    image: "/images/story.webp",
    href: "/collectibles",
    tag: "Collectibles",
  },
  {
    title: "Platforms",
    description: "Steam, PS5, Xbox and Epic release status, evidence-labeled.",
    image: "/images/tips.webp",
    href: "/platforms",
    tag: "Platforms",
  },
];

const faq = [
  {
    question: "How long is a full run, and where do you play it?",
    answer:
      "Full-game walkthrough footage runs roughly 4.5 hours across five community-reported chapters. It Reaches is a single-player game on Steam, released May 17, 2026.",
  },
  {
    question: "Where do verified puzzle codes live?",
    answer:
      "Verified codes are published on https://itreachesguide.com/puzzles. A puzzle without a checked solution says so instead of guessing a code.",
  },
  {
    question:
      "Which achievements are missable, and where are the unlock conditions?",
    answer:
      "The five family-collectible achievements and Fully Upgraded are missable. Save before leaving The Sewer and The Sewer Hideout. Unlock conditions for all 20 are on https://itreachesguide.com/achievements. What is he made of?!, Forgiveness, Rest in Pieces, and Early Grave have hidden descriptions and unverified conditions.",
  },
  {
    question: "What is confirmed about endings and family collectibles?",
    answer:
      "The number of endings and their conditions are not officially confirmed. See https://itreachesguide.com/endings. The five family items are missable; which chapter each is in is listed at https://itreachesguide.com/collectibles.",
  },
];

export default function FAQPage() {
  return (
    <ArticleTemplate
      article={article}
      breadcrumb={breadcrumb}
      toc={toc}
      faq={faq}
      related={related}
      verification="verified"
      heroImage={getHeroImage("faq")}
    >
      <section id="quick-answer" className="mb-12 scroll-mt-24">
        <QuickAnswer title="Quick Answer" as="h2">
          It Reaches is a single-player Steam horror game of about 4.5 hours,
          with five community-reported chapters and 20 achievements. Puzzle
          codes, unlock conditions, missables, and endings are answered below
          and linked to the matching guide. Anything unconfirmed is marked
          Unknown.
        </QuickAnswer>
      </section>

      <section id="basics" className="mb-12 scroll-mt-24">
        <h2 className="font-headline-md text-foreground mb-6 border-b border-white/5 pb-2">
          Game basics
        </h2>
        <div className="space-y-6 text-on-surface-variant leading-relaxed">
          <p>
            Full-game walkthrough footage runs roughly 4.5 hours. Your time
            will vary with exploration and deaths.
          </p>
          <p>
            Five chapters are visible in that footage: The Hospital, The
            Basement, The Sewer, The Sewer Hideout, and The Organism. The
            chapter list is community-reported, not officially confirmed.
          </p>
          <p>
            It Reaches is a single-player game on Steam, released May 17, 2026.
            Emberflight Games developed it. You control officer Jason Thompson
            through a police body camera inside an abandoned hospital and its
            underground facilities.
          </p>
          <p>
            Chapter select is not confirmed in official sources. Manual saves
            are available in-game, but the exact save-point rules are not
            officially documented — save often and keep separate slots before
            chapter transitions.
          </p>
        </div>
      </section>

      <section id="puzzles" className="mb-12 scroll-mt-24">
        <h2 className="font-headline-md text-foreground mb-6 border-b border-white/5 pb-2">
          Puzzles and codes
        </h2>
        <div className="space-y-6 text-on-surface-variant leading-relaxed">
          <p>
            Verified puzzle codes are on the{" "}
            <a href="/puzzles" className="text-primary hover:underline">
              puzzles and codes page
            </a>
            . A page without a checked solution tells you where to look instead
            of guessing a code.
          </p>
          <p>
            Confirmed puzzle types are key retrieval, locked gates, cage locks,
            code doors, valve or power routing, and other interactive objects.
            Codes are usually in nearby documents, notes, whiteboards, or
            environmental details within one or two rooms of the lock.
          </p>
        </div>
      </section>

      <section id="achievements" className="mb-12 scroll-mt-24">
        <h2 className="font-headline-md text-foreground mb-6 border-b border-white/5 pb-2">
          Achievements
        </h2>
        <div className="space-y-6 text-on-surface-variant leading-relaxed">
          <p>
            It Reaches has 20 Steam achievements. Names, descriptions, and
            global unlock rates are official data, and each unlock condition is
            on the{" "}
            <a href="/achievements" className="text-primary hover:underline">
              achievements page
            </a>
            .
          </p>
          <p>
            The five family-collectible achievements and Fully Upgraded are
            missable. Save before leaving The Sewer and The Sewer Hideout.
          </p>
          <p>
            What is he made of?!, Forgiveness, Rest in Pieces, and Early Grave
            have hidden descriptions on Steam. Their unlock conditions are
            unverified — we do not guess.
          </p>
        </div>
      </section>

      <section id="missables-endings" className="mb-12 scroll-mt-24">
        <h2 className="font-headline-md text-foreground mb-6 border-b border-white/5 pb-2">
          Missables and endings
        </h2>
        <div className="space-y-6 text-on-surface-variant leading-relaxed">
          <p>
            The five family collectibles are missable: two in The Sewer and
            three in The Sewer Hideout. The{" "}
            <a href="/collectibles" className="text-primary hover:underline">
              collectibles page
            </a>{" "}
            lists which chapter each item is in. Exact pickup points are added
            after footage verification.
          </p>
          <p>
            The number of endings is not officially confirmed. The{" "}
            <a href="/endings" className="text-primary hover:underline">
              endings page
            </a>{" "}
            states what is known and does not guess unlock conditions.
          </p>
          <p>
            Whether collectibles change the ending is unverified. No official
            source confirms a collectible effect on the outcome.
          </p>
        </div>
      </section>

      <SourcesAndDisclaimer
        lastReviewed={article.lastReviewed}
        sources={article.sources}
      />

      <Notice variant="warning" title="Unknown means unknown" titleAs="h3">
        If a question has no confirmed answer, we say so instead of guessing.
        Answers about release date, developer, protagonist, perspective, and
        achievement list are official Steam data. Chapter structure is
        community-reported from walkthrough footage.
      </Notice>
    </ArticleTemplate>
  );
}
