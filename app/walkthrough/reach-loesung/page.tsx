import { ArticleTemplate } from "@/components/templates/ArticleTemplate";
import { QuickAnswer } from "@/components/article/QuickAnswer";
import { Notice } from "@/components/ui/Notice";
import { SourcesAndDisclaimer } from "@/components/article/SourcesAndDisclaimer";
import { Article } from "@/types/article";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "reach lösung: Deutsche Komplettlösung – Alle Codes direkt (5861, 3752) auf einer Seite",
  description:
    "reach lösung auf Deutsch, komplett auf einer Seite: alle fünf Kapitel direkt beantwortet, alle Rätsel-Codes (5861, 3752, Käfig-Schloss), Erfolge und Sammelobjekte — ohne Umwege.",
  alternates: {
    canonical: "https://itreachesguide.com/walkthrough/reach-loesung",
  },
};

const article: Article = {
  title: "It Reaches Lösung – reach lösung: Deutsche Komplettlösung",
  description:
    "Die reach lösung auf Deutsch: Quick Answers für alle fünf Kapitel, alle bestätigten Rätsel-Codes, missbare Erfolge und Sammelobjekte — auf einer Seite.",
  href: "https://itreachesguide.com/walkthrough/reach-loesung",
  publishedDate: "2026-09-10",
  updatedDate: "2026-09-10",
  author: "It Reaches Guide Team",
  readingTime: "9 min",
  difficulty: "Mixed",
  lastReviewed: "2026-09-10",
  sources: [
    "Steam store page for It Reaches (App ID 4119360)",
    "DanQ8000 full gameplay walkthrough chapter timestamps",
    "wolker4 100% walkthrough collectible timestamps",
    "Neoseeker It Reaches Walkthrough and Guide",
  ],
};

const breadcrumb = [
  { title: "Home", href: "/" },
  { title: "Walkthrough", href: "/walkthrough" },
  { title: "Lösung (Deutsch)" },
];

const toc = [
  { id: "quick-answer", title: "Quick Answer", level: 1 },
  { id: "kapitel-1", title: "Kapitel 1: The Hospital", level: 2 },
  { id: "kapitel-2", title: "Kapitel 2: The Basement", level: 2 },
  { id: "kapitel-3", title: "Kapitel 3: The Sewer", level: 2 },
  { id: "kapitel-4", title: "Kapitel 4: The Sewer Hideout", level: 2 },
  { id: "kapitel-5", title: "Kapitel 5: The Organism", level: 2 },
  { id: "raetsel-codes", title: "Alle Rätsel-Codes", level: 1 },
  { id: "erfolge", title: "Erfolge-Übersicht", level: 1 },
  { id: "sammelobjekte", title: "Sammelobjekte", level: 1 },
  { id: "suchvarianten", title: "Suchvarianten (Deutsch)", level: 1 },
  { id: "weiterfuehrende-links", title: "Weiterführende Links", level: 1 },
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
    title: "Puzzles & Codes",
    description: "One page per puzzle with the verified solution.",
    image: "/images/puzzle.webp",
    href: "/puzzles",
    tag: "Puzzles",
  },
  {
    title: "Achievements",
    description: "All 20 achievements, including the missable ones.",
    image: "/images/achievements.webp",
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
];

const kapitel = [
  {
    id: "kapitel-1",
    nummer: 1,
    titel: "The Hospital",
    dauer: "45-60 min",
    schwierigkeit: "Niedrig",
    quickAnswer:
      "Betrete das Krankenhaus durch den Hof (Erfolg Trespassing), erkunde den ersten und zweiten Stock, entkomme der QTE im Untersuchungszimmer mit schnellen Tasteneingaben und löse das Ouija-Brett-Event aus. Es gibt keine Codes oder Sammelobjekte in diesem Kapitel — einfach der Story folgen.",
    punkte: [
      "Hof betreten: Erfolg \"Trespassing\" pops beim Eintreten.",
      "Erster Stock: Notiz \"Search Warrant\" lesen, Überkletter-Tutorial absolvieren.",
      "Zweiter Stock: Notiz \"Internal Compliance\" finden und die Bein-QTE überstehen.",
      "Ouija-Brett-Zimmer und den Raum mit der Weinen-Stimme abarbeiten, dann zum Kapitelwechsel.",
    ],
  },
  {
    id: "kapitel-2",
    nummer: 2,
    titel: "The Basement",
    dauer: "1-1.5 Stunden",
    schwierigkeit: "Mittel",
    quickAnswer:
      "Das Käfig-Schloss öffnest du mit O = 2, Quadrat = 5, Dreieck = 8. Entkomme aus dem Gefängnisbereich (Escape Artist), hole deine Pistole zurück (Happy Reunion), verstecke dich im Schrank, wenn der Mutant kommt, und sammle den Schlüssel des Elektro-Raums vom Werkbank-Korridor.",
    punkte: [
      "Käfig-Schloss: Zettel unter dem Schloss (Dreieck = Armezahl = 8), dein Käfig ist Nr. 5 (Quadrat = 5), Käfig 6 zeigt Kreis über 2 (O = 2). Eingabe: O=2, Quadrat=5, Dreieck=8.",
      "Flucht aus dem Gefängnisbereich → Erfolg \"Escape Artist\" (nicht missbar).",
      "Pistole wiederfinden → Erfolg \"Happy Reunion\" (nicht missbar).",
      "Schlüssel vom Werkbank-Korridor nehmen; der Mutant erscheint sofort — in den nahen Schrank, nur bei Aufforderung den Atem anhalten.",
      "Elektro-Tür öffnen und roten Schalter ziehen; danach eine Fluchtsequenz — rennen, nicht im Elektro-Raum verstecken.",
      "Tipp für \"Sharp Senses\" und \"What is he made of?!\": einen Minion mit dem Messer töten, bzw. William Blake im Experimentierbereich anschießen.",
    ],
  },
  {
    id: "kapitel-3",
    nummer: 3,
    titel: "The Sewer",
    dauer: "1.5-2 Stunden",
    schwierigkeit: "Hoch",
    quickAnswer:
      "Die Kanaltür (Keycode-Tür) öffnet sich mit dem Code 5861. Im Code-Raum den Sohn-Familien-Zeichnung aus der fleischigen Wand holen. Danach die Halbrohre ausrichten: beide Geländer-Schalter ziehen, dann die Knöpfe in der Reihenfolge 1, 4, 1, 3 drücken. Die Shotgun liegt im Wartungsbereich, und Sam aus dem brennenden Polizeiauto retten (CPR) beendet das Kapitel.",
    punkte: [
      "Shotgun im Wartungsbereich auf dem Tisch nehmen → Erfolg \"Armed and Ready\".",
      "Code-Hälften finden: 58** hinter dem Regal, **61 an der Wand bei der zweiten roten Zyste. Vollcode: 5861.",
      "Im Code-Raum: Wand-Loch erreichen → Sohn-Familien-Zeichnung (\"In good hands.\", missbar) plus \"What's in the Hole?\".",
      "Halbrohre: Katwalk-Ventil drehen, Schalter ziehen; oben erstes Ventil 2× drehen, mittleren Knopf drücken, zweites Ventil 2× drehen; Bretter mit dem Messer zerbrechen, Schalter ziehen; am Vier-Knopf-Panel beide Schalter ziehen, dann Knöpfe 1, 4, 1, 3.",
      "Worn Football im Halbrohr-Bereich: ins Wasser, Tür an der Rückwand öffnen, Schalter ziehen, in die Wand greifen (\"A great team!\", missbar).",
      "Sam aus dem brennenden Polizeiauto retten und CPR ausführen → \"Science and History\" und Kapitelwechsel.",
    ],
  },
  {
    id: "kapitel-4",
    nummer: 4,
    titel: "The Sewer Hideout",
    dauer: "1-1.5 Stunden",
    schwierigkeit: "Sehr hoch",
    quickAnswer:
      "Die vier Ventil-Sätze so drehen, dass die Rohre die vorgegebenen Richtungen zeigen (ein Ton bestätigt jeden Satz). Der Maschinenraum-Türcode ist 3752 — dahinter liegt das Toy Carousel. Toy Police Car und Hunde-Foto sind ebenfalls in diesem Kapitel und alle missbar. Den Cage Monster im Dampfrohr-Bereich mit Schüssen töten (Early Grave), und am Ende der unendlichen Blake-Verfolgung entkommen.",
    punkte: [
      "Ventile Satz 1 (2 Griffe): links 2× runter, rechts 1× links. Satz 2 (3 Griffe): links 1× hoch, Mitte lassen, rechts 1× links. Satz 3 (4 Griffe): 1× hoch, 2× runter, 1× runter, 2× links. Satz 4 (Tunnel, 2 Griffe): links 1× runter, rechts 1× links.",
      "Handshot: eine Venus Hand Trap anschießen, bevor sie dich packt (missbar).",
      "Toy Police Car: dunkler Korridor rechts vom Schreibtisch mit der Guilt-Notiz, in die fleischige Wand greifen (missbar).",
      "Hunde-Foto: im gefluteten unteren Bereich Steine werfen, um die Hände wegzulocken, dann in die Wand greifen (missbar).",
      "Maschinenraum: Code 3752 eingeben, Toy Carousel aus der Wand holen (missbar).",
      "Cage Monster im Dampfrohr-Bereich mit Schüssen töten → \"Early Grave\" (missbar).",
    ],
  },
  {
    id: "kapitel-5",
    nummer: 5,
    titel: "The Organism",
    dauer: "45-60 min",
    schwierigkeit: "Sehr hoch",
    quickAnswer:
      "Finger-Gatter öffnest du, indem du die leuchtend roten Blasen an den Wänden anschießt. Im Sprengstoff-Bereich den Cage Monster mit Schüssen schwächen, aber den letzten Treffer mit einem roten Explosionsfass setzen (Rest in Pieces). Danach das Spiel abschließen → Erfolg \"Forgiveness\".",
    punkte: [
      "Jeweils die rote Blase an der Wand neben dem blockierten Durchgang anschießen — die Finger ziehen sich zurück.",
      "Vor Blakes erster Verfolgung: Werkbank erreichen, indem du die Blase rechts davon sprengst.",
      "Cage Monster-Kampf: mit Schüssen Schaden machen, den finalen Treffer aber durch eine Fass-Explosion setzen → \"Rest in Pieces\".",
      "Sammle VOR diesem Kapitel alle missbaren Erfolge und Sammelobjekte — hier gibt es keine Rückkehr.",
    ],
  },
];

const codes = [
  {
    name: "Käfig-Schloss (The Basement)",
    code: "O = 2, Quadrat = 5, Dreieck = 8",
    hinweis: "Dreieck = Armezahl der Papierfigur (8), Quadrat = deine Käfignummer (5), Kreis = 2 laut Zettel in Käfig 6.",
    href: "/puzzles/cage-lock-code",
  },
  {
    name: "Kanaltür-Code (The Sewer)",
    code: "5861",
    hinweis: "Erste Hälfte 58** hinter dem Regal im Wartungsbereich, zweite Hälfte **61 an der Wand bei der zweiten roten Zyste.",
    href: "/puzzles/sewer-door-code",
  },
  {
    name: "Halbrohr-Puzzle (The Sewer)",
    code: "Beide Schalter → Knöpfe 1, 4, 1, 3",
    hinweis: "Zuerst beide Geländer-Schalter ziehen, dann die vier Knöpfe in dieser Reihenfolge drücken, damit die explodierenden Bälle zu den Fingern rollen.",
    href: "/puzzles/half-pipe-puzzle",
  },
  {
    name: "Maschinenraum-Code (The Sewer Hideout)",
    code: "3752",
    hinweis: "Betonfragment neben der Tür zeigt den Hinweis; dahinter liegt das Toy Carousel in der Wand.",
    href: "/puzzles/machine-room-code",
  },
  {
    name: "Ventil-Entwässerung (The Sewer Hideout)",
    code: "Satz1: L×2(runter), R×1(links) · Satz2: ×1(hoch), -, ×1(links) · Satz3: ×1(hoch), ×2(runter), ×1(runter), ×2(links) · Satz4: ×1(runter), ×1(links)",
    hinweis: "Ein Bestätigungston ertönt bei jedem korrekt gedrehten Ventil-Satz.",
    href: "/puzzles/valve-drainage",
  },
];

const erfolge = [
  {
    name: "Escape Artist / Happy Reunion",
    kapitel: "The Basement",
    hinweis: "Story-Erfolge: Gefängnis entkommen und Pistole zurückholen. Nicht missbar.",
  },
  {
    name: "Sharp Senses",
    kapitel: "The Basement",
    hinweis: "Von einem Minion greifen lassen und mit dem Messer töten (Kapitel 2). Missbar.",
  },
  {
    name: "What is he made of?!",
    kapitel: "The Basement",
    hinweis: "Versteuchter Erfolg: William Blake mit der Pistole anschießen. Missbar.",
  },
  {
    name: "Armed and Ready / Science and History",
    kapitel: "The Sewer",
    hinweis: "Shotgun im Wartungsbereich; Sam retten beendet das Kapitel. Nicht missbar.",
  },
  {
    name: "Touchy Subject",
    kapitel: "The Sewer",
    hinweis: "Von einer großen Hand töten lassen — Neustart am Checkpoint. Missbar.",
  },
  {
    name: "What's in the Hole? / In good hands. / A great team!",
    kapitel: "The Sewer",
    hinweis: "Wand-Loch im 5861-Code-Raum und Worn Football im Halbrohr-Bereich. Letztere beide missbar.",
  },
  {
    name: "Handshot / Early Grave",
    kapitel: "The Sewer Hideout",
    hinweis: "Venus Hand Trap anschießen bzw. Cage Monster im Dampfrohr-Bereich erschießen. Missbar.",
  },
  {
    name: "\"Bring your child to work\" - Day / Fetch! / Round and round we go.",
    kapitel: "The Sewer Hideout",
    hinweis: "Toy Police Car, Hunde-Foto und Toy Carousel — alle drei missbar.",
  },
  {
    name: "Rest in Pieces / Forgiveness",
    kapitel: "The Organism",
    hinweis: "Finaler Treffer am Cage Monster per Explosionsfass; Forgiveness für den Spieldurchlauf.",
  },
  {
    name: "Fully Upgraded",
    kapitel: "Beliebig (Werkbank)",
    hinweis: "Nur Upgrade Bolts in eine Waffe (Pistole) investieren. Global nur ~3.7% — missbar.",
  },
];

const sammelobjekte = [
  {
    name: "Sohn-Familien-Zeichnung",
    kapitel: "The Sewer",
    ort: "Im 5861-Code-Raum, in die fleischige Wand greifen.",
    erfolg: "In good hands.",
  },
  {
    name: "Worn Football",
    kapitel: "The Sewer",
    ort: "Halbrohr-Bereich: ins Wasser, Tür an der Rückwand, Schalter, in die Wand greifen.",
    erfolg: "A great team!",
  },
  {
    name: "Toy Police Car",
    kapitel: "The Sewer Hideout",
    ort: "Dunkler Korridor rechts vom Schreibtisch mit der Guilt-Notiz.",
    erfolg: "\"Bring your child to work\" - Day",
  },
  {
    name: "Foto des Familienhundes",
    kapitel: "The Sewer Hideout",
    ort: "Gefluteter unterer Bereich: Steine werfen, um Hände wegzulocken, dann in die Wand.",
    erfolg: "Fetch!",
  },
  {
    name: "Toy Carousel",
    kapitel: "The Sewer Hideout",
    ort: "Maschinenraum hinter der Tür mit dem Code 3752.",
    erfolg: "Round and round we go.",
  },
];

export default function ReachLoesungPage() {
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
          Die reach lösung für It Reaches in Kurzform: Die Kanaltür in The Sewer öffnet{" "}
          <strong>5861</strong>, der Maschinenraum in The Sewer Hideout <strong>3752</strong>,{" "}
          das Käfig-Schloss in The Basement <strong>O=2, Quadrat=5, Dreieck=8</strong>, und das{" "}
          Halbrohr-Puzzle löst du mit beiden Schaltern, dann den Knöpfen <strong>1, 4, 1, 3</strong>.{" "}
          Alle fünf Kapitel (The Hospital bis The Organism) haben unten einen eigenen Quick Answer,
          dazu die Erfolge- und Sammelobjekte-Übersicht. Kapitelwechsel sind Punkte ohne Rückkehr —
          Sammelobjekte immer vorher einsammeln.
        </QuickAnswer>
      </section>

      {kapitel.map((k) => (
        <section key={k.id} id={k.id} className="mb-14 scroll-mt-24">
          <div className="flex items-center gap-4 mb-6 border-b border-white/5 pb-2">
            <span className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/20 text-primary font-display text-lg font-bold">
              {k.nummer}
            </span>
            <h2 className="font-headline-md text-foreground">Kapitel {k.nummer}: {k.titel}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="p-4 bg-surface-container-low border border-white/5">
              <div className="text-[10px] uppercase tracking-widest font-label text-on-surface-variant/60 mb-1">Geschätzte Zeit</div>
              <div className="text-foreground font-body">{k.dauer}</div>
            </div>
            <div className="p-4 bg-surface-container-low border border-white/5">
              <div className="text-[10px] uppercase tracking-widest font-label text-on-surface-variant/60 mb-1">Schwierigkeit</div>
              <div className="text-foreground font-body">{k.schwierigkeit}</div>
            </div>
          </div>
          <h3 className="font-headline-sm text-foreground mb-3">Quick Answer</h3>
          <p className="text-on-surface-variant mb-6 leading-relaxed">{k.quickAnswer}</p>
          <h3 className="font-headline-sm text-foreground mb-3">Schritt für Schritt</h3>
          <ol className="list-decimal list-inside space-y-2 text-on-surface-variant leading-relaxed">
            {k.punkte.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </ol>
        </section>
      ))}

      <section id="raetsel-codes" className="mb-14 scroll-mt-24">
        <h2 className="font-headline-md text-foreground mb-6 border-b border-white/5 pb-2">
          Alle Rätsel-Codes
        </h2>
        <div className="space-y-3">
          {codes.map((c) => (
            <div key={c.name} className="p-5 bg-surface-container-low border border-white/5">
              <div className="font-headline-sm text-foreground mb-1">{c.name}</div>
              <div className="text-primary font-display text-lg mb-2">{c.code}</div>
              <p className="text-sm text-on-surface-variant leading-relaxed mb-2">{c.hinweis}</p>
              <a href={c.href} className="text-sm text-primary hover:underline">Zur Rätsel-Seite</a>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-on-surface-variant">
          Alle Codes sind gegen zwei unabhängige Community-Quellen geprüft. Weitere Details auf der{" "}
          <a href="/puzzles" className="text-primary hover:underline">Rätsel- und Codes-Seite</a>.
        </p>
      </section>

      <section id="erfolge" className="mb-14 scroll-mt-24">
        <h2 className="font-headline-md text-foreground mb-6 border-b border-white/5 pb-2">
          Erfolge-Übersicht (20 insgesamt)
        </h2>
        <ul className="space-y-3 text-on-surface-variant leading-relaxed">
          {erfolge.map((e, i) => (
            <li key={i} className="p-4 bg-surface-container-low border border-white/5">
              <strong className="text-foreground">{e.name}</strong> — {e.kapitel}: {e.hinweis}
            </li>
          ))}
        </ul>
        <Notice variant="warning" title="Missbar-Warnung" titleAs="h3">
          Die fünf Familien-Sammelobjekte und ihre Erfolge sind nach dem jeweiligen Kapitelwechsel
          nicht mehr erreichbar. Vor jedem Kapitelwechsel manuell speichern.
        </Notice>
      </section>

      <section id="sammelobjekte" className="mb-14 scroll-mt-24">
        <h2 className="font-headline-md text-foreground mb-6 border-b border-white/5 pb-2">
          Sammelobjekte (5, alle missbar)
        </h2>
        <ul className="list-disc list-inside space-y-2 text-on-surface-variant leading-relaxed">
          {sammelobjekte.map((s, i) => (
            <li key={i}>
              <strong className="text-foreground">{s.name}</strong> ({s.kapitel}) — {s.ort} Unlocks{" "}
              <em>{s.erfolg}</em>.
            </li>
          ))}
        </ul>
      </section>

      <section id="suchvarianten" className="mb-14 scroll-mt-24">
        <h2 lang="de" className="font-headline-md text-foreground mb-6 border-b border-white/5 pb-2">
          Diese Seite löst reach — egal wie du suchst
        </h2>
        <p lang="de" className="text-on-surface-variant leading-relaxed">
          Ob du nach <strong>reach lösung</strong>, <strong>it reaches lösung</strong>,{" "}
          <strong>reach spiel lösung</strong>, <strong>it reaches Lösung deutsch</strong> oder{" "}
          <strong>reach Komplettlösung</strong> suchst — diese Seite ist die deutsche
          Komplettlösung für It Reaches: alle fünf Kapitel direkt beantwortet und alle
          Rätsel-Codes auf dieser einen Seite. Zurück zur{" "}
          <a href="/" className="text-primary hover:underline">Startseite</a> oder zum{" "}
          <a href="/walkthrough" className="text-primary hover:underline">Walkthrough</a>.
        </p>
      </section>

      <section id="weiterfuehrende-links" className="mb-16 scroll-mt-24">
        <h2 className="font-headline-md text-foreground mb-6 border-b border-white/5 pb-2">
          Weiterführende Links
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <a href="/walkthrough" className="block p-6 bg-surface-container-low border border-white/5 hover:border-primary/30 transition-colors">
            <div className="text-[10px] uppercase tracking-widest font-label text-primary mb-2">Walkthrough Hub</div>
            <div className="text-foreground font-headline-sm mb-1">It Reaches Walkthrough</div>
            <div className="text-sm text-on-surface-variant">Alle fünf Kapitel im Detail, auf Englisch.</div>
          </a>
          <a href="/puzzles" className="block p-6 bg-surface-container-low border border-white/5 hover:border-primary/30 transition-colors">
            <div className="text-[10px] uppercase tracking-widest font-label text-primary mb-2">Rätsel &amp; Codes</div>
            <div className="text-foreground font-headline-sm mb-1">Puzzles Hub</div>
            <div className="text-sm text-on-surface-variant">Eine Seite pro Rätsel mit geprüfter Lösung.</div>
          </a>
        </div>
        <p className="mt-6 text-sm text-on-surface-variant">
          Mehr Kapitel-Details findest du in der{" "}
          <a href="/walkthrough" className="text-primary hover:underline">kompletten Reach-Walkthrough</a>,
          einzelne Codes auf der{" "}
          <a href="/puzzles" className="text-primary hover:underline">Rätsel-Seite</a>.
        </p>
      </section>

      <SourcesAndDisclaimer
        lastReviewed={article.lastReviewed}
        sources={article.sources}
      />

      <Notice variant="warning" title="Evidence note" titleAs="h3">
        Kapitelgrenzen folgen den Kapitelmarken in DanQ8000s Vollspiel-Walkthrough (Community-Quelle,
        nicht offiziell bestätigt). Codes und Sammelobjekt-Orte sind gegen zwei unabhängige Quellen geprüft.
      </Notice>
    </ArticleTemplate>
  );
}
