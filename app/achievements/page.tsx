import { ArticleTemplate } from "@/components/templates/ArticleTemplate";
import { getHeroImage } from "@/lib/hero-images";
import { QuickAnswer } from "@/components/article/QuickAnswer";
import { Notice } from "@/components/ui/Notice";
import { Badge } from "@/components/ui/Badge";
import { VerificationBadge } from "@/components/ui/VerificationBadge";
import { achievements, chapterName, collectibles } from "@/lib/game-data";
import { Article } from "@/types/article";
import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: {
    absolute: "It Reaches Achievements: All 20 With Unlock Conditions",
  },
  description:
    "All 20 It Reaches achievements with official unlock conditions, missable warnings and a detail page for each. Check which you can still unlock.",
  alternates: {
    canonical: "https://itreachesguide.com/achievements",
  },
};

const article: Article = {
  title: "It Reaches Achievements - All 20 Steam Achievements",
  description:
    "Every Steam achievement for It Reaches with official descriptions, global unlock rates, missable warnings, and links to per-achievement detail pages.",
  href: "https://itreachesguide.com/achievements",
  publishedDate: "2026-07-30",
  updatedDate: "2026-09-08",
  author: "It Reaches Guide Team",
  readingTime: "6 min",
  difficulty: "Normal",
  lastReviewed: "2026-09-08",
  sources: [
    "Steam Community global achievements for It Reaches (App ID 4119360)",
    "Official achievement names and descriptions from Steam",
  ],
};

const breadcrumb = [
  { title: "Home", href: "/" },
  { title: "Achievements" },
];

const toc = [
  { id: "quick-answer", title: "Quick Answer", level: 1 },
  { id: "list", title: "All 20 Achievements", level: 1 },
  { id: "missable", title: "The Six Missable Achievements", level: 1 },
  { id: "handshot-example", title: "Handshot: From Inputs to Unlock", level: 1 },
  { id: "safe-order", title: "The Safe Save Order", level: 1 },
  { id: "hidden", title: "Hidden Achievements: Confirmed vs Unconfirmed", level: 1 },
  { id: "evidence", title: "Evidence and Verification Date", level: 1 },
  { id: "completion", title: "Completion Tips", level: 1 },
  { id: "faq", title: "Frequently Asked Questions", level: 1 },
];

const related = [
  {
    title: "Collectibles",
    description: "The five family items tied to achievements.",
    image: "/images/story.webp",
    href: "/collectibles",
    tag: "Collectibles",
  },
  {
    title: "Walkthrough",
    description: "Chapter-by-chapter progression.",
    image: "/images/walkthrough.webp",
    href: "/walkthrough",
    tag: "Walkthrough",
  },
  {
    title: "Endings",
    description: "Ending status and hidden triggers.",
    image: "/images/endings.webp",
    href: "/endings",
    tag: "Endings",
  },
  {
    title: "FAQ",
    description: "Chapters, saves, and completion questions.",
    image: "/images/tips.webp",
    href: "/faq",
    tag: "FAQ",
  },
];

const faq = [
  {
    question: "How many achievements are in It Reaches?",
    answer:
      "20. Names, descriptions, and global unlock rates are official Steam Community data.",
  },
  {
    question: "Which achievements are missable?",
    answer:
      "The five collectible achievements (Toy Police Car, dog photograph, Toy Carousel, son's drawing, Worn Football) and Fully Upgraded. Save before leaving The Sewer and The Sewer Hideout.",
  },
  {
    question: "What about the hidden achievements?",
    answer:
      "What is he made of?!, Forgiveness, Rest in Pieces, and Early Grave have hidden descriptions. Their conditions are unverified and are not guessed.",
  },
  {
    question: "What is the rarest achievement?",
    answer:
      "Fully Upgraded at 3.7% global unlock. Among hidden ones, Early Grave is rarest at 5.8%.",
  },
];

export default function AchievementsPage() {
  const hidden = achievements.filter((a) => a.hidden);
  const coreMissables = achievements.filter(
    (a) =>
      a.slug === "fully-upgraded" ||
      collectibles.some((c) => c.achievement === a.slug)
  );

  return (
    <ArticleTemplate
      article={article}
      breadcrumb={breadcrumb}
      toc={toc}
      faq={faq}
      related={related}
      verification="verified"
      heroImage={getHeroImage("achievements")}
    >
      <section id="quick-answer" className="mb-12 scroll-mt-24">
        <QuickAnswer title="Quick Answer" as="h2">
          <p className="mb-2">
            <strong>Direct answer:</strong> It Reaches has 20 Steam achievements.
            Most story and combat achievements unlock naturally; six are
            missable achievements (the five collectible achievements plus Fully
            Upgraded). Four have hidden descriptions — three of those have
            confirmed unlock methods, one is still officially unconfirmed.
          </p>
          <p className="text-on-surface-variant">
            This page is a complete it reaches trophy guide and steam
            achievements guide: it lists all achievements with their official
            conditions, global unlock rates, missable warnings, and a detail
            page for each, so you can plan one playthrough that earns all steam
            achievements without a replay.
          </p>
        </QuickAnswer>
        <Notice variant="info" title="On-site achievement database" titleAs="h3">
          This site&apos;s achievement database: official unlock conditions for
          all 20 achievements, global unlock rates, missable warnings, and a
          detail page for each. Every entry below links to its achievement
          detail page, and each detail page links back to the matching chapter
          walkthrough.
        </Notice>
      </section>

      <section id="list" className="mb-12">
        <h2 className="font-headline-md text-foreground mb-6 border-b border-white/5 pb-2">
          All 20 Achievements
        </h2>
        <div className="space-y-3">
          {achievements.map((achievement) => (
            <Link
              key={achievement.slug}
              href={`/achievements/${achievement.slug}`}
              className="group flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 p-5 bg-surface-container-low border border-white/5 hover:border-primary transition-all"
            >
              <div className="flex-grow">
                <div className="flex items-center gap-3 mb-1">
                  <span className="font-headline-sm text-foreground">
                    {achievement.name}
                  </span>
                  {achievement.hidden && <Badge variant="warning">Hidden</Badge>}
                  {achievement.missable === true && (
                    <Badge variant="warning">Missable</Badge>
                  )}
                </div>
                <div className="text-sm text-on-surface-variant">
                  {achievement.description} — {chapterName(achievement.chapter)} —{" "}
                  {achievement.global} of players
                </div>
              </div>
              <div className="flex items-center gap-4">
                <VerificationBadge status={achievement.verification} />
                <ArrowRight
                  size={16}
                  className="text-primary group-hover:translate-x-1 transition-transform"
                />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section id="missable" className="mb-12">
        <h2 className="font-headline-md text-foreground mb-6 border-b border-white/5 pb-2">
          The Six Missable Achievements
        </h2>
        <p className="text-on-surface-variant leading-relaxed mb-4">
          Six of the 20 achievements can be permanently missed on a playthrough:
          the five collectible achievements tied to the family items, plus Fully
          Upgraded if you spread Upgrade Bolts across more than one weapon. Each
          entry below lists its chapter, its official unlock condition, and its
          global unlock rate. Chapter transitions are one-way, so every one of
          these must be done before you leave its chapter.
        </p>
        <div className="space-y-3">
          {coreMissables.map((achievement) => (
            <div
              key={achievement.slug}
              className="p-5 bg-surface-container-low border border-warning/20"
            >
              <div className="flex items-center gap-3 mb-2">
                <Link
                  href={`/achievements/${achievement.slug}`}
                  className="font-headline-sm text-foreground hover:text-primary transition-colors"
                >
                  {achievement.name}
                </Link>
                <Badge variant="warning">Missable</Badge>
              </div>
              <div className="text-sm text-on-surface-variant mb-2">
                Chapter:{" "}
                {achievement.chapter === "any" ? (
                  chapterName(achievement.chapter)
                ) : (
                  <Link
                    href={`/walkthrough/${achievement.chapter}`}
                    className="text-primary hover:underline"
                  >
                    {chapterName(achievement.chapter)} walkthrough
                  </Link>
                )}
              </div>
              <div className="text-sm text-on-surface-variant mb-2">
                Condition: {achievement.howToUnlock}
              </div>
              <div className="text-sm text-on-surface-variant">
                Global unlock rate: {achievement.global}
              </div>
            </div>
          ))}
        </div>
        <p className="text-sm text-on-surface-variant mt-4">
          All five family collectibles live in The Sewer and The Sewer Hideout —
          two in The Sewer, three in The Sewer Hideout. Their routes are on the{" "}
          <a href="/walkthrough/the-sewer" className="text-primary hover:underline">
            The Sewer walkthrough
          </a>{" "}
          and the{" "}
          <a
            href="/walkthrough/the-sewer-hideout"
            className="text-primary hover:underline"
          >
            The Sewer Hideout walkthrough
          </a>
          .
        </p>
      </section>

      <section id="handshot-example" className="mb-12">
        <h2 className="font-headline-md text-foreground mb-6 border-b border-white/5 pb-2">
          Worked Example: Handshot, From Inputs to Unlock
        </h2>
        <p className="text-on-surface-variant leading-relaxed mb-4">
          Handshot (41.2% global unlock, missable, The Sewer Hideout) asks you
          to shoot a Venus Hand Trap — the hands along floors and in water that
          grab and hold you. It is a good example of how a small achievement
          depends on the right inputs at the right moment in the right chapter.
        </p>
        <ol className="list-decimal list-inside space-y-3 text-on-surface-variant leading-relaxed">
          <li>
            <strong>Reach the drainage pool.</strong> Enter The Sewer Hideout
            and play forward to the first drainage pool area. This is where
            Venus Hand Traps first appear; the route there is in the{" "}
            <a
              href="/walkthrough/the-sewer-hideout"
              className="text-primary hover:underline"
            >
              Sewer Hideout walkthrough
            </a>
            .
          </li>
          <li>
            <strong>Recognize the trap.</strong> A Venus Hand Trap sits flat on
            the floor or just under the water surface. Step close and it
            animates; walk onto it and it grabs you. Breaking free with the
            prompted button survives the grab, but only shooting counts for the
            achievement.
          </li>
          <li>
            <strong>Ready a gun.</strong> Equip the handgun or the shotgun.
            Ammunition is limited in this chapter, so one handgun round is the
            economical choice.
          </li>
          <li>
            <strong>Shoot before it grabs you.</strong> Aim at the hand while it
            is still flat and fire once, before it reaches you. Shooting a trap
            that has already grabbed you does not count.
          </li>
          <li>
            <strong>Confirm the unlock.</strong> The achievement pops
            immediately on the kill. If it does not, reload the save you made
            before the pool and try a different trap — do not continue past the
            chapter exit, because the achievement becomes unobtainable after the
            transition.
          </li>
        </ol>
        <p className="text-sm text-on-surface-variant mt-4">
          Full counterplay (stones, breaking free, water behavior) is on the{" "}
          <a href="/puzzles/venus-hand-traps" className="text-primary hover:underline">
            Venus Hand Traps puzzle page
          </a>
          , and the condition and rate are on the{" "}
          <a href="/achievements/handshot" className="text-primary hover:underline">
            Handshot achievement page
          </a>
          .
        </p>
      </section>

      <section id="safe-order" className="mb-12">
        <h2 className="font-headline-md text-foreground mb-6 border-b border-white/5 pb-2">
          The Safe Order: Save Before Every Chapter Transition
        </h2>
        <p className="text-on-surface-variant leading-relaxed mb-4">
          Chapter transitions are the only true points of no return in It
          Reaches. Dying only restarts a checkpoint; leaving a chapter is
          permanent. The safe order is therefore simple: clear every missable
          achievement and collectible in the chapter you are in, make a manual
          save into a fresh slot, and only then take the chapter exit.
        </p>
        <ol className="list-decimal list-inside space-y-2 text-on-surface-variant leading-relaxed">
          <li>
            Before leaving The Basement: Sharp Senses and What is he made of?!
            are both tied to this chapter — check them off.
          </li>
          <li>
            Before leaving The Sewer: collect the son&apos;s family drawing and
            the Worn Football, and pick up Touchy Subject by letting a big hand
            kill you once.
          </li>
          <li>
            Before leaving The Sewer Hideout: the dog photograph, Toy Police
            Car, Toy Carousel, Handshot, and Early Grave all live here.
          </li>
          <li>
            Before entering The Organism: confirm Fully Upgraded is done — a
            last-chance workbench check is far cheaper than a replay.
          </li>
        </ol>
        <Notice variant="warning" title="Save before chapter transitions" titleAs="h3">
          The Sewer and The Sewer Hideout contain all five family collectibles.
          Once you leave a chapter, uncollected items may be gone for the rest
          of the playthrough. A separate save slot per chapter lets you step
          back one chapter without replaying the whole game.
        </Notice>
      </section>

      <section id="hidden" className="mb-12">
        <h2 className="font-headline-md text-foreground mb-6 border-b border-white/5 pb-2">
          Hidden Achievements: Confirmed vs Unconfirmed
        </h2>
        <p className="text-on-surface-variant leading-relaxed mb-4">
          Four of the 20 achievements have hidden descriptions on Steam. We keep
          them in two separate buckets and do not guess at conditions.
        </p>
        <ul className="space-y-3 text-on-surface-variant leading-relaxed list-disc list-inside">
          <li>
            <strong>
              Confirmed — method reproduced in two independent community
              walkthroughs:
            </strong>{" "}
            <Link
              href="/achievements/what-is-he-made-of"
              className="text-primary hover:underline"
            >
              What is he made of?! (15.2%)
            </Link>{" "}
            — shoot William Blake once you have the handgun in The Basement;{" "}
            <Link
              href="/achievements/rest-in-pieces"
              className="text-primary hover:underline"
            >
              Rest in Pieces (8.3%)
            </Link>{" "}
            — the final hit on the Cage Monster must be a red explosive barrel;{" "}
            <Link
              href="/achievements/early-grave"
              className="text-primary hover:underline"
            >
              Early Grave (5.8%)
            </Link>{" "}
            — kill the Cage Monster with gunfire in the Sewer Hideout steam pipe
            area.
          </li>
          <li>
            <strong>Not officially confirmed:</strong>{" "}
            <Link
              href="/achievements/forgiveness"
              className="text-primary hover:underline"
            >
              Forgiveness (24.8%)
            </Link>{" "}
            — the community consistently reports it unlocks for completing the
            game, which is low-risk, but it is not official client text, so it
            stays labeled as community reported.
          </li>
        </ul>
      </section>

      <section id="evidence" className="mb-12">
        <h2 className="font-headline-md text-foreground mb-6 border-b border-white/5 pb-2">
          Evidence and Verification Date
        </h2>
        <p className="text-on-surface-variant leading-relaxed mb-4">
          Every claim on this page carries an evidence level. Verified means the
          name, description, or condition comes from official Steam achievement
          data or developer patch notes. Community reported means two
          independent community sources (full-game footage and a written
          walkthrough) agree. Unverified means the evidence is not there yet —
          those conditions are tracked, never guessed.
        </p>
        <p className="text-on-surface-variant leading-relaxed mb-4">
          Achievement names, official descriptions, and chapter assignments come
          from the Steam Community achievement data for It Reaches (App ID
          4119360). Global unlock rates are a community-reported snapshot and
          shift over time; treat them as a rarity guide, not a guarantee. Unlock
          methods were cross-checked against the DanQ8000 full-game walkthrough
          and the Neoseeker written guide.
        </p>
        <p className="text-on-surface-variant leading-relaxed">
          This page was last reviewed and re-checked against the current Steam
          version on <strong>2026-09-08</strong>. When a hidden-achievement
          condition is confirmed against evidence, the achievement&apos;s detail
          page is updated first and this overview follows.
        </p>
      </section>

      <section id="completion" className="mb-12">
        <h2 className="font-headline-md text-foreground mb-6 border-b border-white/5 pb-2">
          Completion Tips
        </h2>
        <ul className="space-y-4 text-on-surface-variant leading-relaxed list-disc list-inside">
          <li>
            <strong>Save often:</strong> use separate slots before each chapter
            transition.
          </li>
          <li>
            <strong>Route the collectibles:</strong> two in The Sewer, three in
            The Sewer Hideout — see the Collectibles page.
          </li>
          <li>
            <strong>Prioritize one weapon</strong> if you want Fully Upgraded;
            resources are limited.
          </li>
          <li>
            <strong>Planned deaths:</strong> Touchy Subject requires dying to a
            big hand enemy.
          </li>
          <li>
            <strong>Hidden achievements:</strong> {hidden.length} descriptions
            are hidden on Steam; conditions are tracked on their pages as
            verification progresses.
          </li>
        </ul>
      </section>
    </ArticleTemplate>
  );
}
