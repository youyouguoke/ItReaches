import { ArticleTemplate } from "@/components/templates/ArticleTemplate";
import { getHeroImage } from "@/lib/hero-images";
import { QuickAnswer } from "@/components/article/QuickAnswer";
import { Notice } from "@/components/ui/Notice";
import { VerificationBadge } from "@/components/ui/VerificationBadge";
import { steamGame } from "@/lib/game-data";
import { Article } from "@/types/article";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "It Reaches on Steam, PS5, Xbox and Epic — Release Status",
  description:
    "Where It Reaches is released and where it is not: Steam release date, PS5 player reports, and Xbox/Epic status, each answer labeled by evidence level.",
  alternates: {
    canonical: "https://itreachesguide.com/platforms",
  },
};

const article: Article = {
  title: "It Reaches on Steam, PS5, Xbox and Epic — Release Status",
  description:
    "Direct answers on where It Reaches is released: the official Steam release date, what is known about PS5, and why Xbox and Epic have no confirmed status. Every line carries an evidence label.",
  href: "https://itreachesguide.com/platforms",
  publishedDate: "2027-01-01",
  updatedDate: "2027-01-01",
  author: "It Reaches Guide Team",
  readingTime: "3 min",
  difficulty: "Easy",
  lastReviewed: "2027-01-01",
  sources: [
    "Steam store page for It Reaches (App ID 4119360)",
    "Player reports of PS5 runs (Steam Community discussions)",
  ],
};

const breadcrumb = [{ title: "Home", href: "/" }, { title: "Platforms & Release Status" }];

const toc = [
  { id: "quick-answer", title: "Quick Answer", level: 1 },
  { id: "steam", title: "Steam / PC", level: 2 },
  { id: "ps5", title: "PS5", level: 2 },
  { id: "xbox", title: "Xbox", level: 2 },
  { id: "epic", title: "Epic Games Store", level: 2 },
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
    description: "All 20 achievements with unlock conditions.",
    image: "/images/achievements.webp",
    href: "/achievements",
    tag: "Achievements",
  },
  {
    title: "FAQ",
    description: "Length, chapters, saves, and platform basics.",
    image: "/images/tips.webp",
    href: "/faq",
    tag: "FAQ",
  },
];

const platforms = [
  {
    name: "Steam / PC (Windows)",
    status: "Released — May 17, 2026",
    verification: "verified" as const,
    detail:
      "Confirmed on the official Steam store page (App ID 4119360). Single-player, Windows, full controller support.",
  },
  {
    name: "PS5",
    status: "No official announcement — player reports only",
    verification: "community" as const,
    detail:
      "Some players report playing It Reaches on PS5, but there is no official announcement, store listing, or release date from Emberflight Games. We do not print a PS5 release date.",
  },
  {
    name: "Xbox",
    status: "No official announcement",
    verification: "unverified" as const,
    detail:
      "No official announcement, listing, or date for Xbox Series X|S exists in our sources. Any Xbox date you see elsewhere is speculation.",
  },
  {
    name: "Epic Games Store",
    status: "No official announcement",
    verification: "unverified" as const,
    detail:
      "No official announcement, listing, or date for the Epic Games Store exists in our sources. We do not guess one.",
  },
];

const faq = [
  {
    question: "Is It Reaches on Steam?",
    answer:
      "Yes. It Reaches released on Steam for Windows on May 17, 2026, confirmed on the official Steam store page (App ID 4119360).",
  },
  {
    question: "Is It Reaches on PS5?",
    answer:
      "There is no official announcement of a PS5 release. Some players report running It Reaches on PS5, but that is community-reported only — we do not print a PS5 release date.",
  },
  {
    question: "Is It Reaches on Xbox?",
    answer:
      "No official announcement, Xbox Store listing, or release date exists in our sources. Any Xbox date seen elsewhere is speculation.",
  },
  {
    question: "Is It Reaches on the Epic Games Store?",
    answer:
      "No official announcement, Epic listing, or release date exists in our sources. We do not guess one.",
  },
];

export default function PlatformsPage() {
  return (
    <ArticleTemplate
      article={article}
      breadcrumb={breadcrumb}
      toc={toc}
      faq={faq}
      related={related}
      verification="verified"
      heroImage={getHeroImage("walkthrough")}
    >
      <section id="quick-answer" className="mb-12 scroll-mt-24">
        <QuickAnswer title="Quick Answer" as="h2">
          It Reaches is released on <strong>Steam for Windows PC</strong> (May 17,
          2026, official). There is <strong>no official announcement</strong> for
          PS5, Xbox, or the Epic Games Store — PS5 runs exist only as player
          reports. Every line below carries its evidence label; we do not invent
          release dates.
        </QuickAnswer>

        <div className="mt-8 space-y-3">
          {platforms.map((p) => (
            <div
              key={p.name}
              className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 p-5 bg-surface-container-low border border-white/5"
            >
              <div className="flex-grow">
                <div className="font-headline-sm text-foreground mb-1">{p.name}</div>
                <div className="text-sm text-on-surface-variant">{p.status}</div>
              </div>
              <VerificationBadge status={p.verification} />
            </div>
          ))}
        </div>
      </section>

      <section id="steam" className="mb-12 scroll-mt-24">
        <h2 className="font-headline-md text-foreground mb-6 border-b border-white/5 pb-2">
          Steam / PC — Released
        </h2>
        <p className="text-on-surface-variant leading-relaxed mb-4">
          It Reaches released on Steam for Windows on <strong>May 17, 2026</strong>.{" "}
          <VerificationBadge status="verified" className="ml-2" />
        </p>
        <p className="text-on-surface-variant leading-relaxed mb-4">
          Source: the official Steam store page ({steamGame.appId ? `App ID ${steamGame.appId}` : "App ID 4119360"}) at{" "}
          <a
            href="https://store.steampowered.com/app/4119360/It_Reaches/"
            className="text-primary hover:underline"
            rel="nofollow noopener"
          >
            store.steampowered.com/app/4119360
          </a>
          . The page also lists single-player mode, full controller support, 20
          Steam achievements, and a price of $14.99.
        </p>
        <p className="text-on-surface-variant leading-relaxed">
          Playing on Steam? Start with the{" "}
          <a href="/walkthrough" className="text-primary hover:underline">
            chapter-by-chapter walkthrough
          </a>{" "}
          and keep the{" "}
          <a href="/puzzles" className="text-primary hover:underline">
            puzzles and codes pages
          </a>{" "}
          open for the exact codes.
        </p>
      </section>

      <section id="ps5" className="mb-12 scroll-mt-24">
        <h2 className="font-headline-md text-foreground mb-6 border-b border-white/5 pb-2">
          PS5 — No official announcement
        </h2>
        <p className="text-on-surface-variant leading-relaxed mb-4">
          There is <strong>no official announcement</strong> of a PS5 release, no
          PlayStation Store listing, and no release date from the developer.{" "}
          <VerificationBadge status="community" className="ml-2" />
        </p>
        <p className="text-on-surface-variant leading-relaxed">
          What exists is community-reported: some players describe running It
          Reaches on PS5. That is consistent with playing on PC and streaming or
          via other means, and it is not evidence of a PS5 port or a date. When an
          official announcement appears, this page updates first.
        </p>
      </section>

      <section id="xbox" className="mb-12 scroll-mt-24">
        <h2 className="font-headline-md text-foreground mb-6 border-b border-white/5 pb-2">
          Xbox — No official announcement
        </h2>
        <p className="text-on-surface-variant leading-relaxed">
          There is <strong>no official announcement</strong> of an Xbox release and
          no Xbox Store listing or date in our sources.{" "}
          <VerificationBadge status="unverified" className="ml-2" />
        </p>
      </section>

      <section id="epic" className="mb-12 scroll-mt-24">
        <h2 className="font-headline-md text-foreground mb-6 border-b border-white/5 pb-2">
          Epic Games Store — No official announcement
        </h2>
        <p className="text-on-surface-variant leading-relaxed">
          There is <strong>no official announcement</strong> of an Epic Games Store
          release and no Epic listing or date in our sources.{" "}
          <VerificationBadge status="unverified" className="ml-2" />
        </p>
      </section>

      <section id="sources" className="mb-12 scroll-mt-24">
        <h2 className="font-headline-md text-foreground mb-6 border-b border-white/5 pb-2">
          Sources &amp; Disclaimer
        </h2>
        <p className="text-on-surface-variant leading-relaxed mb-4">
          Evidence levels: <strong>Verified</strong> means the claim comes from the
          official Steam store page or developer channels. <strong>Community
          reported</strong> means players report it but nothing official confirms
          it. <strong>Unverified</strong> means no evidence either way — for those
          we state plainly that there is no official announcement instead of
          guessing a date.
        </p>
        <p className="text-on-surface-variant leading-relaxed">
          This page was last reviewed on <strong>2027-01-01</strong> against the
          Steam Launch Version. It links only to what we can verify.
        </p>
      </section>

      <Notice variant="info" title="Already playing? Jump straight in" titleAs="h3">
        Use the{" "}
        <a href="/walkthrough" className="text-primary hover:underline">
          walkthrough chapters
        </a>{" "}
        for objectives and missables, the{" "}
        <a href="/puzzles" className="text-primary hover:underline">
          puzzles and codes pages
        </a>{" "}
        for verified solutions, and the{" "}
        <a href="/achievements" className="text-primary hover:underline">
          achievements page
        </a>{" "}
        for all 20 unlock conditions.
      </Notice>
    </ArticleTemplate>
  );
}
