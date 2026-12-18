import { ArticleTemplate } from "@/components/templates/ArticleTemplate";
import { QuickAnswer } from "@/components/article/QuickAnswer";
import { Notice } from "@/components/ui/Notice";
import { SourcesAndDisclaimer } from "@/components/article/SourcesAndDisclaimer";
import { Article } from "@/types/article";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "It Reaches The Sewer Walkthrough - Chapter 3 Guide",
  description:
    "The Sewer walkthrough for It Reaches: objectives checklist, the 5861 door code, the half-pipe alignment solution, collectibles, and danger areas with timestamps.",
  alternates: {
    canonical: "https://itreachesguide.com/walkthrough/the-sewer",
  },
};

const article: Article = {
  title: "It Reaches The Sewer Walkthrough - Chapter 3 Guide",
  description:
    "The Sewer chapter walkthrough for It Reaches: objectives, multi-step puzzles, the first family collectibles, DanQ8000 timestamps, and tips.",
  href: "https://itreachesguide.com/walkthrough/the-sewer",
  publishedDate: "2026-07-30",
  updatedDate: "2026-09-08",
  author: "It Reaches Guide Team",
  readingTime: "6 min",
  difficulty: "High",
  lastReviewed: "2026-09-08",
  sources: [
    "Steam store page for It Reaches (App ID 4119360)",
    "DanQ8000 full gameplay walkthrough chapter timestamps",
    "wolker4 100% walkthrough collectible timestamps",
    "Steam Community global achievement statistics",
  ],
};

const breadcrumb = [
  { title: "Home", href: "/" },
  { title: "Walkthrough", href: "/walkthrough" },
  { title: "The Sewer" },
];

const toc = [
  { id: "quick-answer", title: "Quick Answer", level: 1 },
  { id: "chapter-section", title: "The Sewer", level: 2 },
  { id: "chapter-section-overview", title: "Overview", level: 3 },
  { id: "chapter-section-objectives", title: "Objectives", level: 3 },
  { id: "chapter-section-puzzles", title: "Key Puzzles", level: 3 },
  { id: "chapter-section-danger", title: "Danger Areas", level: 3 },
  { id: "chapter-section-collectibles", title: "Collectibles", level: 3 },
  { id: "chapter-section-tips", title: "Tips", level: 3 },
  { id: "whats-next", title: "What's Next", level: 1 },
  { id: "sources", title: "Sources & Disclaimer", level: 1 },
];

const related = [
  {
    title: "Complete Walkthrough",
    description: "All chapters from The Hospital to The Organism.",
    image: "/images/walkthrough.webp",
    href: "/walkthrough",
    tag: "Walkthrough",
  },
  {
    title: "The Basement",
    description: "Previous chapter: prison escape and pistol recovery.",
    image: "/images/walkthrough.webp",
    href: "/walkthrough/the-basement",
    tag: "Walkthrough",
  },
  {
    title: "Collectibles",
    description: "Which chapter each of the five family collectibles is in.",
    image: "/images/story.webp",
    href: "/collectibles",
    tag: "Collectibles",
  },
  {
    title: "Achievements",
    description: "All 20 Steam achievements and unlock conditions.",
    image: "/images/achievements.webp",
    href: "/achievements",
    tag: "Achievements",
  },
];

interface ObjectiveItem {
  text: string;
  unlocks: string;
  missable?: boolean;
}

const objectives: ObjectiveItem[] = [
  {
    text: "Cross the flooded sewer tunnels into the maintenance area.",
    unlocks: "Access to the maintenance wing and the shotgun room.",
  },
  {
    text: "Pick up the shotgun on the table in the maintenance area.",
    unlocks: "Armed and Ready achievement and a ranged answer to big hands.",
    missable: false,
  },
  {
    text: "Find both code halves and enter the 4-digit code 5861 on the keycode door.",
    unlocks: "The code-door room: What's in the Hole? achievement, plus Son's Family Drawing (In good hands.).",
    missable: true,
  },
  {
    text: "Align the half-pipes so exploding balls roll to the fingers in the water tunnel.",
    unlocks: "The route onward through the fingers-guarded water tunnel, and access to the Worn Football room.",
  },
  {
    text: "Collect the Worn Football behind the back-wall door in the half-pipe water area.",
    unlocks: "A great team! achievement.",
    missable: true,
  },
  {
    text: "Rescue Sam from the burning police car and perform CPR.",
    unlocks: "Science and History achievement — the transition to The Sewer Hideout.",
    missable: false,
  },
];

const dangerAreas = [
  "Maintenance wing long corridor (approach to the code door): big hands patrol the flooded stretch here; hug the left wall and listen for splashes. Timestamp reference: 1:45:26–1:58:00.",
  "Half-pipe lower service channel: exploding balls, tight catwalks, and a big hand in the water below. Timestamp reference: 1:58:00–2:20:00.",
  "Fingers-guarded water tunnel and its side rooms: limited escape routes and few hiding spots. Timestamp reference: 2:20:00–2:35:00.",
  "Street-level segment before the Sam rescue: burning police car, minions in the open. Timestamp reference: 2:35:00–2:52:55.",
];

export default function TheSewerPage() {
  return (
    <ArticleTemplate
      article={article}
      breadcrumb={breadcrumb}
      toc={toc}
      faq={[]}
      related={related}
      verification="community"
    >
      <section id="quick-answer" className="mb-12 scroll-mt-24">
        <QuickAnswer title="Quick Answer" as="h2">
          This page is the full It Reaches the sewer walkthrough for Chapter 3. The keycode
          door opens with the <strong>sewer door code 5861</strong>, and the half pipe
          puzzle solution is to pull both railing switches then press the buttons in the
          order <strong>1,4,1,3</strong>.
          Grab both missable collectibles before leaving — chapter transitions are points
          of no return. Full sewer puzzle solutions are linked from each puzzle below.
        </QuickAnswer>
      </section>

      <section id="chapter-section" className="mb-16 scroll-mt-24">
        <div className="flex items-center gap-4 mb-6 border-b border-white/5 pb-2">
          <span className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/20 text-primary font-display text-lg font-bold">
            3
          </span>
          <h2 className="font-headline-md text-foreground">Chapter 3: The Sewer</h2>
          <span className="ml-auto text-[10px] uppercase tracking-widest font-label text-warning bg-warning/10 border border-warning/30 px-2 py-1">
            Missable Content
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="p-4 bg-surface-container-low border border-white/5">
            <div className="text-[10px] uppercase tracking-widest font-label text-on-surface-variant/60 mb-1">
              Estimated Time
            </div>
            <div className="text-foreground font-body">1.5-2 hours (60-80 min main route)</div>
          </div>
          <div className="p-4 bg-surface-container-low border border-white/5">
            <div className="text-[10px] uppercase tracking-widest font-label text-on-surface-variant/60 mb-1">
              Difficulty
            </div>
            <div className="text-foreground font-body">High</div>
          </div>
        </div>

        <h3 id="chapter-section-overview" className="font-headline-sm text-foreground mb-3">
          Overview
        </h3>
        <div className="text-on-surface-variant mb-6 leading-relaxed">
          <p className="mb-3">
            When it reaches the sewer, It Reaches chapter 3 moves the action beneath the
            prison and hospital into flooded tunnels and maintenance areas patrolled by big
            hands and minions. Based on DanQ8000&apos;s chapter markers, this chapter runs
            from approximately <strong>1:45:26 to 2:52:55</strong> in the full-game
            walkthrough footage.
          </p>
          <p>
            This the sewer walkthrough page gives you a checkable objectives list, exact
            sewer puzzle solutions (5861 and the half-pipe sequence), named collectibles
            with achievement links, and the danger areas where patrols concentrate. Puzzles
            become more complex here, and both family collectibles in this chapter are
            missable.
          </p>
        </div>

        <h3 id="chapter-section-objectives" className="font-headline-sm text-foreground mb-3">
          Objectives
        </h3>
        <p className="text-sm text-on-surface-variant mb-3">
          Tick each step off as you play. Items marked <strong>Cannot be missed</strong>{" "}
          unlock automatically; everything else must be done before the chapter
          transition.
        </p>
        <ul className="space-y-3 mb-6 text-on-surface-variant leading-relaxed">
          {objectives.map((item, index) => (
            <li key={index} className="flex items-start gap-3">
              <input
                type="checkbox"
                className="mt-1 accent-[color:var(--color-primary,#6ea8fe)]"
                aria-label={item.text}
              />
              <span>
                {item.text}{" "}
                <em className="text-sm">
                  Unlocks: {item.unlocks}
                  {item.missable ? " — Missable: do it before leaving the chapter." : " — Cannot be missed."}
                </em>
              </span>
            </li>
          ))}
        </ul>

        <h3 id="chapter-section-puzzles" className="font-headline-sm text-foreground mb-3">
          Key Puzzles
        </h3>
        <div className="text-on-surface-variant mb-6 leading-relaxed">
          <p className="mb-3">
            Both sewer puzzle solutions for this chapter are verified against two
            independent community walkthroughs:
          </p>
          <ol className="list-decimal list-inside space-y-2">
            <li>
              <strong>Sewer 4-Digit Door Code</strong> — the code is{" "}
              <strong>5861</strong>: the first half (58**) is behind the shelf in the
              maintenance area, the second half (**61) is on the wall near the second red
              cyst. Full clue chain on the{" "}
              <a href="/puzzles/sewer-door-code" className="text-primary hover:underline">
                sewer door code puzzle page
              </a>
              .
            </li>
            <li>
              <strong>Half-Pipe Alignment</strong> — pull both railing switches, then
              press the four buttons in the order <strong>1, 4, 1, 3</strong> so the
              exploding balls roll freely to the fingers in the water area. Step-by-step
              on the{" "}
              <a href="/puzzles/half-pipe" className="text-primary hover:underline">
                half-pipe puzzle page
              </a>
              .
            </li>
          </ol>
        </div>

        <h3 id="chapter-section-danger" className="font-headline-sm text-foreground mb-3">
          Danger Areas
        </h3>
        <ul className="list-disc list-inside space-y-2 mb-6 text-on-surface-variant leading-relaxed">
          {dangerAreas.map((area, index) => (
            <li key={index}>{area}</li>
          ))}
        </ul>
        <p className="text-sm text-on-surface-variant mb-6">
          All segments fall inside the chapter window 1:45:26–2:52:55 in DanQ8000&apos;s
          footage.
        </p>

        <h3 id="chapter-section-collectibles" className="font-headline-sm text-foreground mb-3">
          Sewer Collectibles
        </h3>
        <ul className="list-disc list-inside space-y-2 mb-6 text-on-surface-variant leading-relaxed">
          <li>
            <strong>Son&apos;s Family Drawing</strong> — inside the 5861 code-door room
            (pick it up the moment you enter, before exploring further), reach into the
            fleshy wall. Unlocks{" "}
            <a href="/achievements/in-good-hands" className="text-primary hover:underline">
              In good hands.
            </a>{" "}
            (missable).
          </li>
          <li>
            <strong>Worn Football</strong> — in the half-pipe area (grab it while solving
            the alignment, before you open the gate onward), drop into the water, open the
            back-wall door, pull the switch, then reach inside the wall. Unlocks{" "}
            <a href="/achievements/a-great-team" className="text-primary hover:underline">
              A great team!
            </a>{" "}
            (missable).
          </li>
          <li>
            <strong>Toy Police Car</strong> is <em>not</em> in this chapter — it is in The
            Sewer Hideout and unlocks{" "}
            <a
              href="/achievements/bring-your-child-to-work-day"
              className="text-primary hover:underline"
            >
              &quot;Bring your child to work&quot; - Day
            </a>
            .
          </li>
        </ul>

        <h3 id="chapter-section-tips" className="font-headline-sm text-foreground mb-3">
          Tips
        </h3>
        <ul className="list-disc list-inside space-y-2 mb-6 text-on-surface-variant leading-relaxed">
          <li>Explore every side passage before moving on — both collectibles here are missable.</li>
          <li>Save manually before the code door, before the half-pipe panel, and before entering The Sewer Hideout — checkpoints do not preserve missable pickups.</li>
          <li>Big hands use camera blind spots near corners and low ceilings in flooded rooms; peek with short camera turns instead of running past.</li>
          <li>Use sound cues to detect big hands in flooded sections; stones lure hands away from landing spots.</li>
          <li>Want the Touchy Subject achievement? Let a big hand in the tunnels kill you once — it restarts at the checkpoint.</li>
        </ul>

        <Notice variant="warning" title="Evidence Note" titleAs="h3">
          <p className="mb-2">
            <strong>Chapter 3: The Sewer</strong> -- estimated 1.5-2 hours, difficulty High.
          </p>
          <p>
            Chapter boundaries and the 1:45:26–2:52:55 window are based on chapter markers
            in community walkthrough footage (single source, not officially confirmed). The
            5861 code and half-pipe sequence are cross-checked between two independent
            sources.
          </p>
        </Notice>
      </section>

      <section id="whats-next" className="mb-16 scroll-mt-24">
        <h2 className="font-headline-md text-foreground mb-6 border-b border-white/5 pb-2">
          What&apos;s Next
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <a href="/walkthrough" className="block p-6 bg-surface-container-low border border-white/5 hover:border-primary/30 transition-colors">
            <div className="text-[10px] uppercase tracking-widest font-label text-primary mb-2">Walkthrough Hub</div>
            <div className="text-foreground font-headline-sm mb-1">It Reaches Walkthrough</div>
            <div className="text-sm text-on-surface-variant">All five chapters, chapter overview, and the completion checklist.</div>
          </a>
          <a href="/walkthrough/the-sewer-hideout" className="block p-6 bg-surface-container-low border border-white/5 hover:border-primary/30 transition-colors">
            <div className="text-[10px] uppercase tracking-widest font-label text-primary mb-2">Next Chapter</div>
            <div className="text-foreground font-headline-sm mb-1">The Sewer Hideout</div>
            <div className="text-sm text-on-surface-variant">William Blake&apos;s Hideout, the Toy Police Car, and the Science and History continuation.</div>
          </a>
        </div>
        <p className="mt-6 text-sm text-on-surface-variant">
          Continue the story on the{" "}
          <a href="/walkthrough/the-sewer-hideout" className="text-primary hover:underline">
            Sewer Hideout walkthrough
          </a>
          , or return to the{" "}
          <a href="/walkthrough" className="text-primary hover:underline">
            full It Reaches walkthrough
          </a>
          , or the{" "}
          <a href="/walkthrough/the-organism" className="text-primary hover:underline">
            the organism chapter walkthrough
          </a>
          .
        </p>
      </section>

      <SourcesAndDisclaimer
        lastReviewed={article.lastReviewed}
        sources={article.sources}
      />

      <Notice variant="warning" title="Evidence note" titleAs="h3">
        Chapter boundaries follow chapter markers in DanQ8000&apos;s full-game walkthrough (community source, not officially confirmed). Collectible routes and puzzle solutions are published only after verification.
      </Notice>
    </ArticleTemplate>
  );
}
