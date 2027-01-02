import { ArticleTemplate } from "@/components/templates/ArticleTemplate";
import { getHeroImage } from "@/lib/hero-images";
import { QuickAnswer } from "@/components/article/QuickAnswer";
import { Notice } from "@/components/ui/Notice";
import { ProgressTable } from "@/components/article/ProgressTable";
import { BeforeYouStart } from "@/components/article/BeforeYouStart";
import { ChapterSection } from "@/components/article/ChapterSection";
import { SourcesAndDisclaimer } from "@/components/article/SourcesAndDisclaimer";
import { HowToSchema } from "@/components/seo/HowToSchema";
import {
  chapters,
  getAchievement,
  getCollectible,
  getPuzzle,
} from "@/lib/game-data";
import { Article } from "@/types/article";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "It Reaches Walkthrough - Chapter by Chapter",
  description:
    "It Reaches walkthrough covering the five chapters confirmed by two independent community walkthroughs: The Hospital, The Basement, The Sewer, The Sewer Hideout, and The Organism. Objectives, missables, and next steps.",
  alternates: {
    canonical: "https://itreachesguide.com/walkthrough",
  },
};

const article: Article = {
  title: "It Reaches Walkthrough: All Five Chapters",
  description:
    "A chapter-by-chapter walkthrough of It Reaches with objectives, missables, puzzle links, and achievement checkpoints. Chapter structure confirmed by two independent community walkthroughs.",
  href: "/walkthrough",
  publishedDate: "2026-05-20",
  updatedDate: "2026-12-22",
  author: "It Reaches Guide Team",
  readingTime: "12 min",
  difficulty: "Medium",
  lastReviewed: "2026-12-22",
  status: "complete",
  sources: [
    "Steam store page for It Reaches (App ID 4119360)",
    "DanQ8000, 'IT REACHES Full Game Walkthrough' (YouTube, chapter markers)",
    "Neoseeker It Reaches Walkthrough and Guide (Berserker, last edited Aug 17, 2026)",
    "Steam Community global achievement statistics",
  ],
};

const breadcrumb = [
  { title: "Home", href: "/" },
  { title: "Walkthrough" },
];

const toc = [
  { id: "how-it-reaches-is-played", title: "How It Reaches Is Played", level: 2 },
  { id: "controls-and-core-loop", title: "Controls and the Core Loop", level: 2 },
  { id: "first-ten-minutes", title: "First Ten Minutes in The Hospital", level: 2 },
  { id: "rules-that-end-a-run", title: "Rules That End a Run", level: 2 },
  { id: "gameplay-five-chapters", title: "Gameplay on the Five Chapters", level: 2 },
  { id: "deutsch-loesung", title: "Deutsche Lösung", level: 2 },
  { id: "play-on", title: "Jump to Your Chapter and Codes", level: 2 },
  { id: "quick-answer", title: "Quick Answer", level: 2 },
  { id: "jump-to-chapter", title: "Which Chapter Are You In?", level: 2 },
  { id: "chapter-quick-answers", title: "Chapter Quick Answers", level: 2 },
  { id: "before-you-start", title: "Before You Start", level: 2 },
  { id: "chapter-overview", title: "Chapter Overview", level: 2 },
  ...chapters.map((c) => ({ id: `chapter-${c.order}`, title: c.name, level: 2 })),
  { id: "easy-to-miss", title: "Easy-to-Miss Achievements and Collectibles", level: 2 },
  { id: "stuck-next-step", title: "Stuck? Your Next Step", level: 2 },
  { id: "completion-checklist", title: "Completion Checklist", level: 2 },
  { id: "evidence", title: "Evidence Levels and Version Note", level: 2 },
  { id: "faq", title: "FAQ", level: 2 },
];

const related = [
  {
    title: "Puzzles & Codes",
    description: "Exact solutions for every confirmed puzzle.",
    image: "/images/puzzle.webp",
    href: "/puzzles",
    tag: "Puzzles",
  },
  {
    title: "Achievements",
    description: "All 20 achievements with unlock conditions and missables.",
    image: "/images/monster.webp",
    href: "/achievements",
    tag: "Achievements",
  },
  {
    title: "Collectibles",
    description: "The five missable family items, chapter by chapter.",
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
    question: "How many chapters are in It Reaches?",
    answer:
      "Five: The Hospital, The Basement, The Sewer, The Sewer Hideout, and The Organism. Two independent community walkthroughs agree on this structure; there is no official chapter list.",
  },
  {
    question: "How long is It Reaches?",
    answer:
      "About 4-6 hours for a first playthrough, and 8-10 hours for completionists hunting all 20 achievements and five collectibles.",
  },
  {
    question: "How many achievements does It Reaches have?",
    answer:
      "20 Steam achievements. Four are hidden: What is he made of?!, Forgiveness, Rest in Pieces, and Early Grave.",
  },
  {
    question: "Are there missable achievements or collectibles?",
    answer:
      "Yes. The five family collectibles (Toy Police Car, dog photograph, Toy Carousel, son's drawing, Worn Football) are missable, and the achievements tied to them too. Handshot, Touchy Subject, Sharp Senses, What is he made of?!, Early Grave, and Rest in Pieces are also easy to miss. Save before each chapter transition.",
  },
  {
    question: "Is there a point of no return?",
    answer:
      "Chapter transitions are the practical points of no return — you cannot return to earlier chapters. Clean up collectibles, upgrades, and combat achievements before moving on, especially before The Organism.",
  },
  {
    question: "Is It Reaches on consoles?",
    answer:
      "PC (Steam) and PS5 per player reports; the official Steam page confirms Windows. Treat any other platform as unconfirmed.",
  },
];

const missableSlugs = [
  "bring-your-child-to-work-day",
  "fetch",
  "round-and-round-we-go",
  "in-good-hands",
  "a-great-team",
  "handshot",
  "touchy-subject",
  "sharp-senses",
  "what-is-he-made-of",
  "early-grave",
  "rest-in-pieces",
  "fully-upgraded",
];

export default function WalkthroughPage() {
  return (
    <ArticleTemplate
      article={article}
      breadcrumb={breadcrumb}
      toc={toc}
      faq={faq}
      related={related}
      verification="community"
      heroImage={getHeroImage("walkthrough")}
    >
      <HowToSchema
        title="It Reaches Walkthrough"
        description="Complete the five chapters of It Reaches: The Hospital, The Basement, The Sewer, The Sewer Hideout, and The Organism."
        steps={chapters.map((c) => ({
          name: c.name,
          text: c.summary,
        }))}
        totalTime="300"
      />

      <p className="text-on-surface-variant leading-relaxed mb-8">
        Hint: pan the body camera before you step in, and answer the on-screen prompt. The direct answer is the next section.
      </p>

      <section id="how-it-reaches-is-played" className="mb-12 scroll-mt-24">
        <h2 className="font-headline-md text-foreground mb-6 border-b border-white/5 pb-2">
          How It Reaches is played — the direct answer first
        </h2>
        <p className="text-on-surface-variant leading-relaxed mb-4">
          The direct answer to how to play reach is this: move in a body-camera view, one chapter at a time, solve the note or lock in the room you are in, hide or clear the grab prompt when a threat closes in, and only then take the chapter exit.
        </p>
        <p className="text-on-surface-variant leading-relaxed mb-4">
          It Reaches is a first-person horror game. You play officer Jason Thompson on Windows via Steam. There is no separate combat arena and no official control manual in our sources. The loop two independent community walkthroughs show is explore, interact, survive the prompt, collect, then leave. Evidence: Community reported for the camera and the loop. Evidence: Verified for Windows on the Steam store page, which this page already records. Any other platform, including PS5, is only a player report and stays unconfirmed.
        </p>
        <p className="text-on-surface-variant leading-relaxed">
          After this how-to-play answer, open the chapter you are in, then check codes on the{" "}
          <a href="/puzzles" className="text-primary hover:underline">
            puzzles page
          </a>
          . German readers go to the{" "}
          <a href="/walkthrough/reach-loesung" className="text-primary hover:underline">
            German solution page
          </a>
          . Chapters:{" "}
          <a href="/walkthrough/the-hospital" className="text-primary hover:underline">
            The Hospital
          </a>
          ,{" "}
          <a href="/walkthrough/the-basement" className="text-primary hover:underline">
            The Basement
          </a>
          ,{" "}
          <a href="/walkthrough/the-sewer" className="text-primary hover:underline">
            The Sewer
          </a>
          ,{" "}
          <a href="/walkthrough/the-sewer-hideout" className="text-primary hover:underline">
            The Sewer Hideout
          </a>
          ,{" "}
          <a href="/walkthrough/the-organism" className="text-primary hover:underline">
            The Organism
          </a>
          .
        </p>
      </section>

      <section id="controls-and-core-loop" className="mb-12 scroll-mt-24">
        <h2 className="font-headline-md text-foreground mb-6 border-b border-white/5 pb-2">
          Controls and the core loop (each claim labeled by evidence)
        </h2>
        <p className="text-on-surface-variant leading-relaxed mb-4">
          No official keybind chart is in our sources. Do not treat a keyboard or controller glyph as confirmed. Each action below is only what the evidence supports.
        </p>
        <ul className="space-y-3 text-on-surface-variant leading-relaxed list-disc list-inside mb-6">
          <li>
            <strong>Look through the body camera.</strong> The Hospital opens on officer Jason Thompson&apos;s body camera, and threats sit in blind spots until you pan. Evidence: Community reported (The Hospital chapter page and DanQ8000 footage). Not an official control diagram.
          </li>
          <li>
            <strong>Flashlight.</strong> Dark corridors are called out as dangerous without flashlight backup, so the light is a limited tool. Evidence: Community reported (The Hospital danger note). Battery numbers are not published here.
          </li>
          <li>
            <strong>Interact and reach.</strong> You read notes, pick up keys and weapons, and reach into holes in walls. Evidence: Verified for the reach action (Steam achievement &quot;What&apos;s in the Hole?&quot;). Note and key use: Community reported.
          </li>
          <li>
            <strong>Vault.</strong> The first floor teaches a vault during exploration. Evidence: Community reported (The Hospital key events). The exact button is Unverified.
          </li>
          <li>
            <strong>Knife prompt.</strong> When a minion grabs you, use the knife on the prompted input to survive. Evidence: Verified (Steam achievement Sharp Senses).
          </li>
          <li>
            <strong>Hide and hold breath.</strong> In the Basement maintenance wing you hide in a locker and hold your breath only when prompted. Evidence: Community reported (Electrical Room key route, two walkthroughs). The button glyph is Unverified.
          </li>
          <li>
            <strong>Throw stones.</strong> Stones lure hands in water away from a landing spot. Evidence: Community reported (Venus Hand Traps and the dog-photograph route).
          </li>
          <li>
            <strong>Shoot.</strong> The pistol, and later the shotgun, are used on traps, on William Blake for one achievement, and on the Cage Monster. Evidence: Verified that those shots are achievement triggers (Handshot, What is he made of?!, Early Grave, Rest in Pieces). Ammo economy is Community reported.
          </li>
          <li>
            <strong>Workbench upgrade.</strong> Spend an Upgrade Bolt at a workbench. Evidence: Verified (First Upgrade). Putting every bolt into the handgun is the community tip for Fully Upgraded, and that achievement is missable.
          </li>
        </ul>
        <p className="text-on-surface-variant leading-relaxed">
          <strong>Core loop.</strong> Read the room, solve the lock or valve in front of you, survive the stalk or prompt, pick up the missable item if this chapter has one, then take the exit. Chapter transitions do not let you return. Evidence: Community reported (two independent walkthroughs agree on the five-chapter structure and on chapter transitions as the practical point of no return). This is not an official game manual.
        </p>
      </section>

      <section id="first-ten-minutes" className="mb-12 scroll-mt-24">
        <h2 className="font-headline-md text-foreground mb-6 border-b border-white/5 pb-2">
          Original example: your first ten minutes in The Hospital
        </h2>
        <p className="text-on-surface-variant leading-relaxed mb-4">
          This is an original example of a first sitting in The Hospital, written for this page. It is not a frame-accurate route from footage. The beats are Community reported from the chapter record: courtyard entry, the Search Warrant note, and the vaulting tutorial. Button glyphs are Unverified, so this example does not invent them.
        </p>
        <ol className="space-y-3 text-on-surface-variant leading-relaxed list-decimal list-inside">
          <li>
            <strong>Minutes 0-2, the call.</strong> You are at St. Mary&apos;s on a trespass report. The main doors are boarded. You do not hunt for a code. You walk the courtyard and enter the building. That entry is the Trespassing achievement, and it is the story start, not a secret.
          </li>
          <li>
            <strong>Minutes 2-6, the camera.</strong> Pan the body camera into the corners before you commit to a dark corridor, and use the flashlight to read. A dark corridor with no light left is the danger the Hospital page already flags. This opening is still teaching the frame, not asking you to fight.
          </li>
          <li>
            <strong>Minutes 6-10, the first floor.</strong> Read the Search Warrant note. Take the vault the game teaches here, then check side surfaces for documents. Stay with that floor. The leg-stuck QTE in the second-floor examination room is the next beat, not part of this first ten minutes.
          </li>
        </ol>
        <p className="text-on-surface-variant leading-relaxed mt-4">
          A scripted appearance can happen in this chapter (Community reported), but there is still no code to enter. The Hospital has no confirmed code puzzle and no family collectible. If you are already hunting a keypad, use the{" "}
          <a href="/walkthrough/the-hospital" className="text-primary hover:underline">
            Hospital chapter page
          </a>{" "}
          before you guess a route.
        </p>
      </section>

      <section id="rules-that-end-a-run" className="mb-12 scroll-mt-24">
        <h2 className="font-headline-md text-foreground mb-6 border-b border-white/5 pb-2">
          The rules that end a run: QTEs, hiding, chases
        </h2>
        <p className="text-on-surface-variant leading-relaxed mb-4">
          A failed survival prompt ends the attempt and puts you back at the area checkpoint. It does not, by itself, erase an earlier chapter. Three rules cover the deaths the walkthroughs actually describe.
        </p>
        <h3 className="font-headline-sm text-foreground mb-3">QTEs</h3>
        <p className="text-on-surface-variant leading-relaxed mb-4">
          Clear the on-screen prompt. The second-floor examination room in The Hospital has a leg-stuck QTE you have to get through before the chapter continues. Evidence: Community reported (chapter key events; the German solution page describes surviving that QTE with quick inputs). The exact keys are Unverified, so they are not printed here. A minion grab is the verified form of the same rule: survive it by using your knife on the prompt (Sharp Senses, official achievement text). We do not have an official line that every missed QTE is a unique death animation, so that extra detail stays Unverified.
        </p>
        <h3 className="font-headline-sm text-foreground mb-3">Hiding</h3>
        <p className="text-on-surface-variant leading-relaxed mb-4">
          When the Mutant enters after you take the Electrical Room key, the hide is the locker, and you hold your breath only when the game asks. Standing in the open, or hiding in the single-exit electrical room once the chase starts, is how that encounter ends the attempt. Evidence: Community reported (Electrical Room key steps, two walkthroughs). A big hand that grabs and kills you is the verified death of this type: you restart at the checkpoint (Touchy Subject).
        </p>
        <h3 className="font-headline-sm text-foreground mb-3">Chases</h3>
        <p className="text-on-surface-variant leading-relaxed">
          If the sequence is a chase, run the route. Do not stop to search, and do not duck into a dead-end room. The Basement red-switch sequence is a run. The Sewer Hideout ends in an unlimited-stamina chase from William Blake. Evidence: Community reported. Getting caught ends that attempt. It is not a puzzle you can solve in place.
        </p>
      </section>

      <section id="gameplay-five-chapters" className="mb-12 scroll-mt-24">
        <h2 className="font-headline-md text-foreground mb-6 border-b border-white/5 pb-2">
          How the gameplay maps onto the five chapters
        </h2>
        <p className="text-on-surface-variant leading-relaxed mb-4">
          The same loop changes job each chapter. Five chapters are confirmed by two independent community walkthroughs, not by an official list. Evidence: Community reported.
        </p>
        <ol className="space-y-3 text-on-surface-variant leading-relaxed list-decimal list-inside">
          <li>
            <a href="/walkthrough/the-hospital" className="text-primary hover:underline">
              The Hospital
            </a>{" "}
            — learn the camera, the flashlight, notes, and a vault. One QTE on the second floor. No confirmed code and no family collectible.
          </li>
          <li>
            <a href="/walkthrough/the-basement" className="text-primary hover:underline">
              The Basement
            </a>{" "}
            — the loop adds a real lock (the cage), a locker hide, the pistol, and the knife counter. This is the first chapter where hiding and a prompt can end the attempt.
          </li>
          <li>
            <a href="/walkthrough/the-sewer" className="text-primary hover:underline">
              The Sewer
            </a>{" "}
            — exploration becomes a code door, a half-pipe routing puzzle, and stealth around big hands. Two missable family items sit in this chapter. Leave the digits for the puzzles page.
          </li>
          <li>
            <a href="/walkthrough/the-sewer-hideout" className="text-primary hover:underline">
              The Sewer Hideout
            </a>{" "}
            — valve sets, Venus Hand Traps, three more missable family items, a Cage Monster you can shoot, then Blake&apos;s chase. Clean up before the exit.
          </li>
          <li>
            <a href="/walkthrough/the-organism" className="text-primary hover:underline">
              The Organism
            </a>{" "}
            — shoot red blisters to open finger gates, then the explosives fight. This is the ending chapter. Missables from earlier chapters are already gone if you passed those transitions.
          </li>
        </ol>
      </section>

      <section id="deutsch-loesung" className="mb-12 scroll-mt-24">
        <h2 lang="de" className="font-headline-md text-foreground mb-6 border-b border-white/5 pb-2">
          Deutsch? Die komplette Lösung auf einer Seite
        </h2>
        <p lang="de" className="text-on-surface-variant leading-relaxed mb-4">
          Die komplette Lösung steht auf einer Seite: alle fünf Kapitel, die bestätigten Codes und die Sammelobjekte.
        </p>
        <p className="text-on-surface-variant leading-relaxed">
          German readers should leave this English how-to-play page and use the{" "}
          <a href="/walkthrough/reach-loesung" className="text-primary hover:underline">
            deutsche It Reaches Lösung
          </a>
          . That page is the one-page German solution. It does not replace the chapter pages if you want the English room-by-room route.
        </p>
      </section>

      <section id="play-on" className="mb-12 scroll-mt-24">
        <h2 className="font-headline-md text-foreground mb-6 border-b border-white/5 pb-2">
          Play on: jump to your chapter and the exact codes
        </h2>
        <p className="text-on-surface-variant leading-relaxed mb-4">
          Jump to the chapter you are playing, then check the exact code on the puzzles page. Do not start with a guessed digit.
        </p>
        <ol className="space-y-3 text-on-surface-variant leading-relaxed list-decimal list-inside mb-4">
          <li>
            <a href="/walkthrough/the-hospital" className="text-primary hover:underline">
              The Hospital
            </a>{" "}
            — opening chapter, camera, and the first QTE.
          </li>
          <li>
            <a href="/walkthrough/the-basement" className="text-primary hover:underline">
              The Basement
            </a>{" "}
            — cage lock, locker hide, and the pistol.
          </li>
          <li>
            <a href="/walkthrough/the-sewer" className="text-primary hover:underline">
              The Sewer
            </a>{" "}
            — door code and half-pipe. The digits live on the puzzle pages.
          </li>
          <li>
            <a href="/walkthrough/the-sewer-hideout" className="text-primary hover:underline">
              The Sewer Hideout
            </a>{" "}
            — valves, machine-room code, and missable family items.
          </li>
          <li>
            <a href="/walkthrough/the-organism" className="text-primary hover:underline">
              The Organism
            </a>{" "}
            — final chapter and ending sequence.
          </li>
        </ol>
        <p className="text-on-surface-variant leading-relaxed">
          Exact codes, once verified, are on the{" "}
          <a href="/puzzles" className="text-primary hover:underline">
            puzzles and codes page
          </a>
          . If you read German, use{" "}
          <a href="/walkthrough/reach-loesung" className="text-primary hover:underline">
            /walkthrough/reach-loesung
          </a>{" "}
          instead of hunting those codes in English.
        </p>
      </section>

      <section id="quick-answer" className="mb-12 scroll-mt-24">
        <QuickAnswer title="Quick Answer" as="h2">
          <p className="mb-2">
            <strong>Five chapters are confirmed by two independent community walkthroughs:</strong>{" "}
            {chapters.map((c) => c.name).join(", ")}.
          </p>
          <p>
            DanQ8000&apos;s full-game footage shows chapter-select markers for exactly these five
            chapters, and the Neoseeker written guide independently matches the same structure.
            It is not officially confirmed by Emberflight Games. This page is the full reach game walkthrough: it gives objectives,
            missables, and next steps per chapter, and links to dedicated puzzle, achievement,
            and collectible pages. Use the chapter list below to jump straight to the reach
            chapter you are playing.
          </p>
        </QuickAnswer>
      </section>

      <section id="jump-to-chapter" className="mb-12 scroll-mt-24">
        <h2 className="font-headline-md text-foreground mb-6 border-b border-white/5 pb-2">
          Which Chapter Are You In? Jump to a Chapter
        </h2>
        <p className="text-on-surface-variant leading-relaxed mb-4">
          Each reach chapter has its own page with objectives, puzzle links, danger areas, and
          tips. Pick the one you are in:
        </p>
        <ol className="space-y-3 text-on-surface-variant leading-relaxed list-decimal list-inside">
          {chapters.map((c) => (
            <li key={c.slug}>
              <a href={`/walkthrough/${c.slug}`} className="text-primary hover:underline">
                {c.name}
              </a>{" "}
              — {c.playtime}, {c.difficulty} difficulty.
            </li>
          ))}
        </ol>
        <p className="text-on-surface-variant leading-relaxed mt-4">
          If you are on the last chapter, the dedicated{" "}
          <a href="/walkthrough/the-organism" className="text-primary hover:underline">
            the organism chapter walkthrough
          </a>{" "}
          covers the conclusion, final encounter, and last collectible checks. To confirm
          nothing missable was left behind, check the{" "}
          <a href="/collectibles" className="text-primary hover:underline">
            collectibles page
          </a>{" "}
          before the final transition.
        </p>
      </section>

      <section id="chapter-quick-answers" className="mb-12 scroll-mt-24">
        <h2 className="font-headline-md text-foreground mb-6 border-b border-white/5 pb-2">
          Chapter Quick Answers: One Sentence per Chapter
        </h2>
        <p className="text-on-surface-variant leading-relaxed mb-6">
          The direct answer for each of the five chapters, in play order. The link in each answer opens the full chapter page with objectives, danger areas, and missables.
        </p>
        <div className="space-y-6">
          <QuickAnswer title="The Hospital — Quick Answer" as="h3">
            <p>
              The Hospital is the opening chapter: enter the building for Trespassing, learn the body camera, flashlight, and vault on the first floor, clear the second-floor leg-stuck QTE, and leave — there is no confirmed code and no family collectible here.{" "}
              <a href="/walkthrough/the-hospital" className="text-primary hover:underline">
                Full Hospital route
              </a>
              .
            </p>
          </QuickAnswer>
          <QuickAnswer title="The Basement — Quick Answer" as="h3">
            <p>
              The Basement is the prison chapter: escape the cells for Escape Artist, recover the pistol for Happy Reunion, hide in the locker when the Mutant comes for the Electrical Room key, and counter minion grabs with the knife before taking the exit to The Sewer.{" "}
              <a href="/walkthrough/the-basement" className="text-primary hover:underline">
                Full Basement route
              </a>
              .
            </p>
          </QuickAnswer>
          <QuickAnswer title="The Sewer — Quick Answer" as="h3">
            <p>
              The Sewer&apos;s keycode door opens with 5861 and the half-pipe alignment is solved with the button order 1, 4, 1, 3 — collect Son&apos;s Family Drawing and the Worn Football before the transition, because both are missable.{" "}
              Need the full clue chain? See the{" "}
              <a href="/puzzles/sewer-door-code" className="text-primary hover:underline">
                sewer door code
              </a>{" "}
              page.{" "}
              <a href="/walkthrough/the-sewer" className="text-primary hover:underline">
                Full Sewer route
              </a>
              .
            </p>
          </QuickAnswer>
          <QuickAnswer title="The Sewer Hideout — Quick Answer" as="h3">
            <p>
              The Sewer Hideout is the missable-cleanup chapter: work the valve sets and Venus Hand Traps, collect the three remaining family items including the Toy Police Car, and survive William Blake&apos;s unlimited-stamina chase to reach The Organism.{" "}
              <a href="/walkthrough/the-sewer-hideout" className="text-primary hover:underline">
                Full Sewer Hideout route
              </a>
              .
            </p>
          </QuickAnswer>
          <QuickAnswer title="The Organism — Quick Answer" as="h3">
            <p>
              The Organism is the final chapter: shoot the red blisters to open the finger gates, win the explosives fight, and reach the ending — earlier missables are already gone if you passed those chapter transitions.{" "}
              <a href="/walkthrough/the-organism" className="text-primary hover:underline">
                Full Organism route
              </a>
              .
            </p>
          </QuickAnswer>
        </div>
      </section>

      <BeforeYouStart
        estimatedTime="4-6 hours (8-10 for completionists)"
        difficulty="Medium-High"
        missables={[
          "Five family collectibles across The Sewer and The Sewer Hideout — all missable after chapter transitions.",
          "Handshot, Touchy Subject, Sharp Senses, What is he made of?!, Early Grave, Rest in Pieces.",
          "Fully Upgraded — only spend Upgrade Bolts on one weapon (the handgun).",
        ]}
        achievements="20 Steam achievements; 4 hidden (What is he made of?!, Forgiveness, Rest in Pieces, Early Grave)."
      />

      <div className="my-12">
        <ProgressTable
          chapters={chapters.map((c) => ({
            chapter: `${c.order}. ${c.name}`,
            playtime: c.playtime,
            puzzle:
              c.puzzles.length > 0
                ? c.puzzles
                    .map((s) => getPuzzle(s)?.name.split(" (")[0] ?? s)
                    .join(", ")
                : "—",
            boss: c.boss ?? "—",
            collectibles:
              c.collectibles.length > 0
                ? c.collectibles
                    .map((s) => getCollectible(s)?.name ?? s)
                    .join(", ")
                : "—",
            difficulty: c.difficulty,
          }))}
        />
      </div>

      {chapters.map((chapter) => (
        <ChapterSection
          key={chapter.slug}
          id={`chapter-${chapter.order}`}
          number={chapter.order}
          title={chapter.name}
          estimatedTime={chapter.playtime}
          difficulty={chapter.difficulty}
          missable={chapter.collectibles.length > 0}
          overview={<>{chapter.summary}</>}
          objectives={chapter.keyEvents}
          puzzles={
            <>
              {chapter.puzzles.length > 0 ? (
                <ul className="list-disc list-inside space-y-2">
                  {chapter.puzzles.map((slug) => {
                    const puzzle = getPuzzle(slug);
                    if (!puzzle) return null;
                    return (
                      <li key={slug}>
                        <a href={`/puzzles/${slug}`} className="text-primary hover:underline">
                          {puzzle.name}
                        </a>{" "}
                        {puzzle.solution ? (
                          <>— solution: <strong>{puzzle.solution}</strong></>
                        ) : (
                          "— mechanic guide"
                        )}
                      </li>
                    );
                  })}
                </ul>
              ) : (
                "No named puzzles in this chapter — exploration and pursuit sequences."
              )}
            </>
          }
          dangerAreas={[chapter.boss ?? "Environmental hazards and pursuit sequences."]}
          collectibles={chapter.collectibles.map((slug) => {
            const collectible = getCollectible(slug);
            const achievement = collectible
              ? getAchievement(collectible.achievement)
              : null;
            return collectible
              ? `${collectible.name} — unlocks "${achievement?.name ?? "an achievement"}". Location: ${collectible.location}`
              : slug;
          })}
          tips={[
            chapter.collectibles.length > 0
              ? `Collect all ${chapter.collectibles.length} item${chapter.collectibles.length > 1 ? "s" : ""} before leaving — chapter transitions are points of no return.`
              : "No missable collectibles in this chapter.",
            ...chapter.achievements
              .map((s) => getAchievement(s))
              .filter((a) => a && a.missable === true)
              .map((a) => `Missable here: ${a!.name} — ${a!.howToUnlock}`),
          ]}
        />
      ))}

      <section id="easy-to-miss" className="mb-12 scroll-mt-24">
        <h2 className="font-headline-md text-foreground mb-6 border-b border-white/5 pb-2">
          Easy-to-Miss Achievements and Collectibles
        </h2>
        <p className="text-on-surface-variant leading-relaxed mb-4">
          The five family collectibles (Toy Police Car, dog photograph, Toy Carousel,
          son&apos;s drawing, Worn Football) are all missable, and so are the achievements tied to
          them. Handshot, Touchy Subject, Sharp Senses, What is he made of?!, Early Grave, Rest in
          Pieces, and Fully Upgraded are also easy to miss. Details on the{" "}
          <a href="/achievements" className="text-primary hover:underline">
            achievements page
          </a>{" "}
          and the{" "}
          <a href="/collectibles" className="text-primary hover:underline">
            collectibles page
          </a>
          ; each item also has its own page under /collectibles.
        </p>
      </section>

      <section id="stuck-next-step" className="mb-12 scroll-mt-24">
        <h2 className="font-headline-md text-foreground mb-6 border-b border-white/5 pb-2">
          Stuck? Your Next Step: the Puzzle and Achievement Pages
        </h2>
        <p className="text-on-surface-variant leading-relaxed mb-4">
          If a specific puzzle is blocking you, the{" "}
          <a href="/puzzles" className="text-primary hover:underline">
            puzzles hub
          </a>{" "}
          has one page per puzzle with the verified solution. If an achievement did not pop,
          check its condition and missable warning on the{" "}
          <a href="/achievements" className="text-primary hover:underline">
            achievements page
          </a>{" "}
          before the next chapter transition.
        </p>
      </section>

      <section id="completion-checklist" className="mb-12 scroll-mt-24">
        <h2 className="font-headline-md text-foreground mb-6 border-b border-white/5 pb-2">
          Completion Checklist
        </h2>
        <p className="text-on-surface-variant leading-relaxed mb-4">
          Before finishing The Organism, make sure you have:
        </p>
        <ul className="space-y-3 text-on-surface-variant leading-relaxed list-disc list-inside">
          <li>
            All five family collectibles (see the{" "}
            <a href="/collectibles" className="text-primary hover:underline">
              Collectibles hub
            </a>
            ).
          </li>
          <li>
            The missable achievements:{" "}
            {missableSlugs.map((slug, i) => {
              const a = getAchievement(slug);
              return a ? (
                <span key={slug}>
                  <a href={`/achievements/${slug}`} className="text-primary hover:underline">
                    {a.name}
                  </a>
                  {i < missableSlugs.length - 1 ? ", " : ""}
                </span>
              ) : null;
            })}
            .
          </li>
          <li>One fully upgraded weapon for Fully Upgraded.</li>
        </ul>
      </section>

      <Notice variant="info" title="Spoiler policy" titleAs="h3">
        This walkthrough contains story and progression spoilers. For puzzle solutions without
        story context, use the{" "}
        <a href="/puzzles" className="text-primary hover:underline">
          Puzzles hub
        </a>
        .
      </Notice>

      <section id="evidence" className="mb-12 scroll-mt-24">
        <h2 className="font-headline-md text-foreground mb-6 border-b border-white/5 pb-2">
          Evidence Levels and Version Note
        </h2>
        <p className="text-on-surface-variant leading-relaxed mb-4">
          Every claim on this site carries an evidence level. Verified means official
          sources (the Steam store page, Steam achievement data, developer patch notes).
          Community reported means two independent community walkthroughs (DanQ8000&apos;s
          full-game footage and the Neoseeker written guide) agree, with nothing official.
          Unverified means a single source, inference, or unknown — and those claims are
          labeled, never guessed. The chapter structure on this page is community reported:
          no official chapter list exists.
        </p>
        <p className="text-on-surface-variant leading-relaxed">
          This reach walkthrough reflects the Steam Launch Version of It Reaches and was
          last reviewed on 2026-12-22. Puzzle solutions and collectible locations are added
          to their own pages only after verification against footage.
        </p>
      </section>

      <SourcesAndDisclaimer
        lastReviewed="2026-12-22"
        sources={article.sources ?? []}
      />
    </ArticleTemplate>
  );
}
