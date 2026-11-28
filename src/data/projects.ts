import raw from "./images.json";

export type Shot = {
  slug: string;
  src: string;
  thumb: string;
  w: number;
  h: number;
  ratio: number;
  lqip: string;
  tint: string;
  caption?: string;
};

type Bank = Record<string, Omit<Shot, "caption">[]>;
const bank = raw as unknown as Bank;

export type Project = {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  client: string;
  role: string;
  year: string;
  discipline: string;
  deliverables: string[];
  blurb: string;
  brief: string;
  approach: string;
  outcome: string[];
  accent: string;
  accent2: string;
  surface: string;
  palette: { hex: string; name: string }[];
  /** [folder, image-slug, caption?] in presentation order */
  shots: [string, string, string?][];
};

const projectDefs: Project[] = [
  {
    slug: "ublc-conference",
    index: "01",
    title: "UBLC Conference 2.0",
    subtitle: "The Future Is Now",
    client: "Unizik Blockchain Lab × PRO, Students' Union Government",
    role: "Graphic Designer — full event identity",
    year: "2024",
    discipline: "Event Identity",
    deliverables: [
      "Event logotype",
      "Speaker series",
      "Stage backdrop",
      "Large-format banners",
      "Printed flyers",
      "Award certificates",
      "Volunteer tags",
    ],
    blurb:
      "A complete visual identity for a blockchain conference at Nnamdi Azikiwe University — from the extruded logotype down to the volunteer lanyard.",
    brief:
      "Unizik Blockchain Lab needed a conference identity that could carry one idea — The Future Is Now: Empowering Africa's Blockchain Leaders — across sixteen different surfaces, from a 1080px Instagram square to a 28-metre stage backdrop, without ever losing its voice.",
    approach:
      "I built the system around a single gesture: an extruded, layered logotype that reads as depth — blocks stacked like a chain. Everything else follows from it. A teal-to-azure gradient carries the eye across every layout, a faint node-and-edge network sits behind the type as texture rather than decoration, and angular chevrons cut the frame to create a consistent place for information. Speaker cards share one grid so a line-up of eleven faces still reads as one announcement.",
    outcome: [
      "16 coordinated pieces shipped across digital and print",
      "One grid system scaled from 1080px square to 36,000px print banner",
      "Full speaker, partnership, countdown and award sub-systems",
    ],
    accent: "#3fb8e8",
    accent2: "#f26522",
    surface: "#06222b",
    palette: [
      { hex: "#06333d", name: "Deep teal" },
      { hex: "#0e6e7f", name: "Lab teal" },
      { hex: "#1e73be", name: "Chain azure" },
      { hex: "#3fb8e8", name: "Signal cyan" },
      { hex: "#f26522", name: "Unizik vermillion" },
    ],
    shots: [
      ["ubl-conference", "ubl-flyer", "Master announcement — the extruded UBLC logotype"],
      ["ubl-conference", "conference-101", "Keynote speaker line-up, one grid for eleven faces"],
      ["ubl-conference", "general-flyer", "General flyer, print resolution"],
      ["ubl-conference", "backdrop", "Main stage backdrop"],
      ["ubl-conference", "stage-banner", "Stage banner, large format"],
      ["ubl-conference", "speaker-abc", "Speaker card — system variant A"],
      ["ubl-conference", "speaker-anaelee", "Speaker card — system variant B"],
      ["ubl-conference", "speaker-oscar", "Speaker card — portrait format"],
      ["ubl-conference", "speaker-flyer-alt", "Alternate speaker layout"],
      ["ubl-conference", "01-day-to-go", "Countdown sequence"],
      ["ubl-conference", "hello-days", "Countdown, large format"],
      ["ubl-conference", "partnership", "Ecosystem partner announcement"],
      ["ubl-conference", "printed-flyer", "Printed handbill"],
      ["ubl-conference", "stage-banner-print", "Stage banner, print file"],
      ["ubl-conference", "award-design", "Award certificate"],
      ["ubl-conference", "volunteer-tag", "Volunteer tag"],
    ],
  },
  {
    slug: "unizik-blockchain-lab",
    index: "02",
    title: "Unizik Blockchain Lab",
    subtitle: "A community, in public",
    client: "Unizik Blockchain Lab",
    role: "Graphic Designer",
    year: "2024 — 2025",
    discipline: "Brand & Social System",
    deliverables: [
      "Social templates",
      "X Spaces artwork",
      "Team announcements",
      "Class promotion",
      "Annual roadmap",
      "Certificates",
    ],
    blurb:
      "The ongoing visual language of a student blockchain lab — threads, spaces, recruit announcements, classes and a year-long roadmap.",
    brief:
      "Past the conference, the lab posts constantly: threads, spaces, classes, new team members, a yearly roadmap. The need was a template system a small team could use weekly without the feed turning into noise.",
    approach:
      "I fixed the constants — the hex-node motif, the azure-to-teal field, one display weight, one caption weight — and let each format own a single variable. Thread headers go ultra-wide and quiet. Recruit cards are portrait-led with a hard vermillion cut. The roadmap is the one place the system is allowed to be dense. Because the constants never move, a scroll through the feed reads as one voice.",
    outcome: [
      "Reusable templates across five recurring post formats",
      "Visual consistency held across two calendar years",
      "Design time per post cut to a fraction of the original",
    ],
    accent: "#1e73be",
    accent2: "#3fb8e8",
    surface: "#081a2e",
    palette: [
      { hex: "#0b1f3a", name: "Lab navy" },
      { hex: "#1e73be", name: "Chain azure" },
      { hex: "#3fb8e8", name: "Signal cyan" },
      { hex: "#f26522", name: "Vermillion cut" },
      { hex: "#f2efe7", name: "Bone" },
    ],
    shots: [
      ["ubl-roadmap", "ubl-2025-roadmap", "2025 roadmap — the system at maximum density"],
      ["ubl-threads", "x-spaces", "X Spaces announcement"],
      ["ubl-threads", "thread-01", "Thread header — ultra-wide format"],
      ["ubl-threads", "thread-02", "Thread header 02"],
      ["ubl-threads", "thread-03", "Thread header 03"],
      ["ubl-threads", "thread-04", "Thread header 04"],
      ["ubl-recruits", "recruit-chidi", "New team recruit announcement"],
      ["ubl-recruits", "recruit-chidimma", "Recruit card — variant"],
      ["ubl-recruits", "recruit-nwankwo", "Recruit card — variant"],
      ["ubl-recruits", "recruit-victor", "Recruit card — variant"],
      ["ubl-defi", "defi-class", "DeFi class promotion"],
      ["ubl-defi", "defi-tutors", "DeFi class — tutor line-up"],
      ["ubl-certificate", "certificate-mozie", "Participation certificate"],
    ],
  },
  {
    slug: "hashrent-ai",
    index: "03",
    title: "HashRent AI",
    subtitle: "Eight slides, one argument",
    client: "HashRent AI",
    role: "Graphic Designer — thread design",
    year: "2024",
    discipline: "Web3 Editorial",
    deliverables: ["Thread cover", "Seven-slide carousel", "Typographic system"],
    blurb:
      "A long-form crypto thread rebuilt as a designed carousel — heavy caps, deep teal-to-black gradients and one oversized brand mark breathing behind the copy.",
    brief:
      "A technical thread about renting GPUs for crypto mining. Dense argument, low attention span. The design had to make eight consecutive slides feel like one continuous read rather than eight separate posts.",
    approach:
      "I set the whole deck on a single teal-to-black gradient and let the brand glyph sit huge and nearly invisible behind the type — the same mark in the same position every slide, so the eye anchors instantly. Headlines run in tight geometric caps at one size only; body copy drops to a single lighter weight. No slide introduces a new rule. The result is a deck you read with your thumb, not your patience.",
    outcome: [
      "8-slide carousel with a single, repeating typographic rule",
      "Brand glyph used as structure instead of a logo lockup",
      "Reusable as a template for later threads",
    ],
    accent: "#3fb8e8",
    accent2: "#0e6e7f",
    surface: "#03171c",
    palette: [
      { hex: "#000000", name: "True black" },
      { hex: "#062028", name: "Abyss teal" },
      { hex: "#0e6e7f", name: "Rent teal" },
      { hex: "#3fb8e8", name: "Signal cyan" },
      { hex: "#ffffff", name: "Paper white" },
    ],
    shots: [
      ["hashrent", "hashrent-01", "Thread cover"],
      ["hashrent", "hashrent-02", "Slide 02"],
      ["hashrent", "hashrent-03", "Slide 03"],
      ["hashrent", "hashrent-04", "Slide 04"],
      ["hashrent", "hashrent-05", "Slide 05"],
      ["hashrent", "hashrent-06", "Slide 06"],
      ["hashrent", "hashrent-07", "Slide 07"],
      ["hashrent", "hashrent-08", "Closing slide"],
    ],
  },
  {
    slug: "anonify",
    index: "04",
    title: "Anonify",
    subtitle: "Acid green and a straw hat",
    client: "Anonify Bot",
    role: "Graphic Designer — thread design",
    year: "2024",
    discipline: "Web3 Editorial",
    deliverables: ["Thread cover", "Seven-slide carousel", "Character art direction"],
    blurb:
      "An anonymous-swap Telegram bot on Blast L2, given a face: acid-green fields, near-black display caps and a recurring 3D character.",
    brief:
      "An anonymity product with no visual identity to speak of. The thread had to be instantly recognisable in a feed where every other crypto post is dark-mode navy.",
    approach:
      "I went the opposite way from the category: a flat acid-green field so saturated it feels like a warning label, with display type in near-black rather than white. A single 3D character — hat down, face hidden — carries the anonymity idea without a word of explanation, and recurs at a different crop on every slide so the deck has rhythm without needing new ideas.",
    outcome: [
      "An identity that is legible at thumbnail size in a crowded feed",
      "Character art direction that states the product's premise visually",
      "8 slides, one colour, zero gradients",
    ],
    accent: "#b8e314",
    accent2: "#1f1304",
    surface: "#2b3a05",
    palette: [
      { hex: "#b8e314", name: "Anonify acid" },
      { hex: "#8fbd06", name: "Deep acid" },
      { hex: "#2a1408", name: "Near-black brown" },
      { hex: "#0d0d0d", name: "Ink" },
      { hex: "#ffffff", name: "Paper white" },
    ],
    shots: [
      ["anokify", "anokify-01", "Thread cover"],
      ["anokify", "anokify-02", "Slide 02"],
      ["anokify", "anokify-03", "Slide 03"],
      ["anokify", "anokify-04", "Slide 04"],
      ["anokify", "anokify-05", "Slide 05"],
      ["anokify", "anokify-06", "Slide 06"],
      ["anokify", "anokify-07", "Slide 07"],
      ["anokify", "anokify-08", "Closing slide"],
    ],
  },
  {
    slug: "eclara",
    index: "05",
    title: "Eclara",
    subtitle: "Built for the stream",
    client: "Eclara",
    role: "Graphic Designer",
    year: "2024 — 2025",
    discipline: "Streaming & Social Identity",
    deliverables: [
      "Stream overlays",
      "X / Twitter banners",
      "Spaces announcements",
      "Live-stream frames",
      "Campaign graphics",
    ],
    blurb:
      "A neon-green identity for a Web3 community that lives on stream — overlays, banners and Spaces art built to survive compression.",
    brief:
      "Eclara's surfaces are hostile: banners get cropped by every client differently, overlays sit on top of moving video, and everything is re-encoded. The identity had to be legible after all of that.",
    approach:
      "Maximum contrast, minimum detail. A single emerald green against true black, a tessellated chevron pattern that holds up under compression instead of turning to mush, and type set heavy enough that a 40% quality re-encode can't touch it. Safe zones are built into every banner so no crop ever loses the mark.",
    outcome: [
      "7 formats from 3:1 banners to square Spaces art",
      "One pattern system readable at any compression level",
      "Crop-safe layouts for every major social client",
    ],
    accent: "#16c473",
    accent2: "#7fe3fb",
    surface: "#021409",
    palette: [
      { hex: "#000000", name: "True black" },
      { hex: "#0b1f12", name: "Forest ink" },
      { hex: "#16c473", name: "Eclara green" },
      { hex: "#3ee88f", name: "Live green" },
      { hex: "#f2efe7", name: "Bone" },
    ],
    shots: [
      ["eclara", "eclara-abstract", "Spaces announcement — WTF is Abstract?"],
      ["eclara", "eclara-livestream", "Live-stream announcement"],
      ["eclara", "eclara-stream-overlay", "Stream overlay, black variant"],
      ["eclara", "eclara-influence", "Campaign graphic"],
      ["eclara", "eclara-modified", "Layout variant"],
      ["eclara", "eclara-twitter-banner", "X banner — 3:1"],
      ["eclara", "eclara-design-01", "Banner variant"],
    ],
  },
  {
    slug: "jotter-covers",
    index: "06",
    title: "Jotter Covers",
    subtitle: "Print, with its own rules",
    client: "Private commissions",
    role: "Graphic Designer",
    year: "2022 — 2024",
    discipline: "Publication & Print",
    deliverables: ["Front covers", "Back covers", "Interior pages", "Print-ready artwork"],
    blurb:
      "A run of personalised jotter and notebook covers — portrait-led, typographically confident, built to survive a real printer.",
    brief:
      "Personalised covers for students and professionals. Each one is a portrait of a single person, which is exactly where most personalised print goes wrong — it becomes a photo with a name on it.",
    approach:
      "I treated each cover as a poster first. The portrait is cut out and composited onto a flat field, then a ghost of the same portrait sits oversized behind it so the layout has depth without adding elements. Names run in a high-contrast serif set large enough to be the second thing you see. Vermillion does the dating and small-print work. Every file is built at print bleed with the fold accounted for, front and back designed as one spread.",
    outcome: [
      "7 covers across front, back and interior spreads",
      "Consistent treatment that still feels personal to each subject",
      "Print-ready artwork with bleed, fold and trim handled",
    ],
    accent: "#f26522",
    accent2: "#f0b429",
    surface: "#141414",
    palette: [
      { hex: "#101010", name: "Charcoal" },
      { hex: "#2b2b2b", name: "Graphite" },
      { hex: "#f26522", name: "Vermillion" },
      { hex: "#f0b429", name: "Gold foil" },
      { hex: "#f7f5f0", name: "Stock white" },
    ],
    shots: [
      ["jotter", "front-123", "Front cover — induction series"],
      ["jotter", "front-uche", "Front cover — variant"],
      ["jotter", "front-mbachu", "Front cover — variant"],
      ["jotter", "clet-modified", "Front cover — modified layout"],
      ["jotter", "chimaobi-front", "Front cover"],
      ["jotter", "chimaobi-back", "Back cover"],
      ["jotter", "chimaobi-pages", "Interior pages"],
    ],
  },
  {
    slug: "crescendo",
    index: "07",
    title: "Crescendo 1.0",
    subtitle: "Gold, bokeh and a score",
    client: "St Cecilia Angelic Voice Choir, Holy Family Parish",
    role: "Graphic Designer",
    year: "2023",
    discipline: "Event Poster",
    deliverables: ["Event poster", "Teaser artwork", "Announcement series"],
    blurb:
      "An evening of hymns and classical renditions, announced with extruded gold type floating in a warm bokeh field of sheet music.",
    brief:
      "A choir concert poster. Warm, ceremonial, unmistakably musical — and it had to work as a square on WhatsApp status, which is where most of its audience would see it.",
    approach:
      "Sheet music runs under everything as texture, not illustration. Warm bokeh lights sit between the layers so the composition has atmosphere and depth before any type lands. Then the title arrives in heavy extruded gold, dimensional enough to read as an object in the scene rather than a label on top of it. Supporting copy stays tight, white and centred, so the gold is the only thing competing for attention.",
    outcome: [
      "A square-first poster that reads at status-thumbnail size",
      "Dimensional type treatment built entirely in Photoshop",
      "Three-piece announcement sequence",
    ],
    accent: "#f0b429",
    accent2: "#f26522",
    surface: "#2b0a04",
    palette: [
      { hex: "#2b0a04", name: "Oxblood" },
      { hex: "#6e1508", name: "Ember red" },
      { hex: "#d2420e", name: "Flame" },
      { hex: "#f0b429", name: "Crescendo gold" },
      { hex: "#ffe9a8", name: "Highlight" },
    ],
    shots: [
      ["choir", "crescendo", "Crescendo 1.0 — main poster"],
      ["choir", "perpetual", "Companion announcement"],
      ["choir", "choir-extra", "Series artwork"],
    ],
  },
  {
    slug: "commissions",
    index: "08",
    title: "Commissions",
    subtitle: "Six years of client work",
    client: "Businesses, churches, associations and individuals",
    role: "Freelance Graphic Designer",
    year: "2020 — 2024",
    discipline: "Print, Certificates & Posters",
    deliverables: ["Certificates", "Campaign posters", "Congratulatory artwork", "Stationery"],
    blurb:
      "Selected freelance work — certificates for health missions, induction posters, empowerment campaigns and a long tail of print.",
    brief:
      "The everyday work that six years of freelancing is actually made of: a certificate that has to look official, an induction poster that has to look proud, a campaign graphic that has to look urgent.",
    approach:
      "Each of these answers to a different register, so I let the register choose the system. Certificates get navy and gold, a blackletter title and strict symmetry — they borrow authority from the form itself. Congratulatory posters go dark and portrait-led with vermillion doing the celebrating. Campaign graphics go loud. What stays constant across all of them is the discipline underneath: one grid, deliberate hierarchy, nothing on the page that isn't earning its place.",
    outcome: [
      "Work delivered for businesses, churches, associations and individuals",
      "Formats from A4 certificates to large-format campaign posters",
      "Direct client collaboration from brief to print-ready file",
    ],
    accent: "#f0b429",
    accent2: "#1e3a5f",
    surface: "#0d1a2b",
    palette: [
      { hex: "#0b1f3a", name: "PANS navy" },
      { hex: "#1e3a5f", name: "Slate navy" },
      { hex: "#e8b84b", name: "Certificate gold" },
      { hex: "#f26522", name: "Vermillion" },
      { hex: "#ffffff", name: "Paper" },
    ],
    shots: [
      ["freelance", "pans-health-mission", "PANS Health Mission certificate of participation"],
      ["freelance", "freelance-poster", "Congratulatory induction poster"],
      ["freelance", "empowerment-101", "Empowerment 101 campaign"],
      ["freelance", "ispor-certificate", "ISPOR certificate"],
    ],
  },
];

function hydrate(p: Project) {
  const shots: Shot[] = [];
  for (const [folder, slug, caption] of p.shots) {
    const found = bank[folder]?.find((i) => i.slug === slug);
    if (found) shots.push({ ...found, caption });
  }
  return { ...p, images: shots, cover: shots[0] };
}

export type HydratedProject = ReturnType<typeof hydrate>;

export const projects: HydratedProject[] = projectDefs.map(hydrate);

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);

export const allShots: Shot[] = projects.flatMap((p) => p.images);

/** A hand-picked, visually varied set for the 3D corridor. */
export const corridorShots = (() => {
  const pick: [string, string][] = [
    ["ublc-conference", "ubl-flyer"],
    ["anonify", "anokify-01"],
    ["crescendo", "crescendo"],
    ["hashrent-ai", "hashrent-01"],
    ["eclara", "eclara-abstract"],
    ["jotter-covers", "front-123"],
    ["ublc-conference", "conference-101"],
    ["unizik-blockchain-lab", "ubl-2025-roadmap"],
    ["commissions", "freelance-poster"],
    ["eclara", "eclara-livestream"],
    ["anonify", "anokify-04"],
    ["ublc-conference", "speaker-anaelee"],
    ["hashrent-ai", "hashrent-05"],
    ["unizik-blockchain-lab", "x-spaces"],
    ["jotter-covers", "front-uche"],
    ["commissions", "pans-health-mission"],
    ["crescendo", "perpetual"],
    ["ublc-conference", "partnership"],
    ["unizik-blockchain-lab", "defi-class"],
    ["eclara", "eclara-stream-overlay"],
    ["anonify", "anokify-06"],
    ["ublc-conference", "01-day-to-go"],
  ];
  const out: { shot: Shot; project: HydratedProject }[] = [];
  for (const [pslug, islug] of pick) {
    const proj = projects.find((p) => p.slug === pslug);
    const shot = proj?.images.find((i) => i.slug === islug);
    if (proj && shot) out.push({ shot, project: proj });
  }
  return out;
})();

export const stats = [
  { value: "6+", label: "Years designing", note: "Since 2020" },
  { value: String(projects.length).padStart(2, "0"), label: "Case studies", note: "Selected" },
  { value: String(allShots.length), label: "Pieces shipped", note: "In this archive" },
  { value: "5", label: "Organisations", note: "Led or supported" },
];
