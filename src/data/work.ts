interface ProjectLink {
  label: string;
  href: string;
}

interface ProductImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface WorkProject {
  slug: string;
  title: string;
  subtitle?: string;
  discipline: string;
  summary: string;
  role: string;
  contribution: string;
  decision: string;
  technologies: string[];
  inspectionTitle: string;
  nodes: { name: string; detail: string }[];
  image: ProductImage;
  links: ProjectLink[];
}

export const workProjects: WorkProject[] = [
  {
    slug: "hari",
    title: "HARI",
    subtitle: "The Missing Keycard",
    discipline: "Interactive game",
    summary: "A missing keycard, an escalating investigation and a detective who happens to be a potato.",
    role: "Independent game developer",
    contribution: "I built a browser escape room around a lost keycard. A cinematic briefing introduces the case, then a series of puzzles gives players evidence to follow. Detective Potato keeps them company.",
    decision: "A player can put the case down and return to it. The browser remembers their progress, while the server checks answers. That split lets the interface give immediate feedback and keeps solutions out of the public briefing.",
    technologies: ["Next.js", "TypeScript", "Browser storage"],
    inspectionTitle: "Follow a player’s progress",
    nodes: [
      { name: "Briefing", detail: "The opening scene introduces the missing keycard and the fictional investigation. Players can skip the boot sequence and begin the case." },
      { name: "Investigation", detail: "Puzzle interactions, sound cues and optional device haptics give feedback as the player examines evidence." },
      { name: "Validation", detail: "Answers are checked server-side before the investigation advances. A saved browser checkpoint lets the player pick up the case later." },
      { name: "Certificate", detail: "Finishing the investigation unlocks a shareable completion certificate." },
    ],
    image: { src: "/work/hari-briefing.webp", alt: "The public HARI case briefing, with its missing keycard and Begin Investigation control.", width: 1440, height: 900 },
    links: [{ label: "Launch investigation", href: "https://hari-keycard-investigation.vercel.app/" }],
  },
  {
    slug: "lastingwords",
    title: "LastingWords",
    discipline: "Full-stack product",
    summary: "A place to write a message, choose who it is for and decide when it should reach them.",
    role: "Full-stack developer",
    contribution: "I built a legacy messaging platform for notes, recordings and uploaded files. The sender can attach media, choose a recipient and set delivery preferences from the same account.",
    decision: "A message has two very different parts. The application tracks the recipient and delivery details in MySQL, while uploaded media lives in S3. PHP connects those records to the sender’s authenticated session.",
    technologies: ["PHP", "MySQL", "AWS S3", "JavaScript"],
    inspectionTitle: "Trace a message",
    nodes: [
      { name: "Account", detail: "The account and sign-in flow establish a PHP session so each sender can manage their own messages." },
      { name: "Compose", detail: "A sender can record video, capture an image or upload a file alongside their written message." },
      { name: "Store", detail: "The upload handler sends media to S3. MySQL keeps account, recipient and message records together." },
      { name: "Schedule", detail: "The message record carries its delivery preference. The dashboard lets the sender review saved messages and their schedule." },
    ],
    image: { src: "/screenshots/lastingwords/lastingwords-04-create-message.webp", alt: "LastingWords compose screen with video recording, image capture and file upload choices.", width: 1600, height: 883 },
    links: [{ label: "View repository", href: "https://github.com/arnav30000/lastwords" }],
  },
  {
    slug: "eldtcertify",
    title: "ELDTCertify",
    discipline: "Education software",
    summary: "An online course platform that takes commercial drivers from enrolment through certification.",
    role: "Software engineer intern · CIVET",
    contribution: "During my CIVET internship I contributed to the architecture and development of an Entry Level Driver Training platform alongside senior engineers. The public site brings learners into the course and certification flow.",
    decision: "The product follows the learner’s sequence of decisions. A prospective driver first needs to identify the right course. An enrolled driver needs to return to coursework and, after completing it, obtain their certificate.",
    technologies: ["Python", "JavaScript"],
    inspectionTitle: "Follow the learner journey",
    nodes: [
      { name: "Choose", detail: "The public course catalogue helps drivers distinguish between the training options before enrolling." },
      { name: "Learn", detail: "An enrolled learner signs in to access coursework online." },
      { name: "Certify", detail: "Course completion leads into certification. My contribution was part of a team effort at CIVET." },
    ],
    image: { src: "/work/eldtcertify.webp", alt: "ELDTCertify’s public homepage showing its driver training course catalogue and a truck on the road.", width: 1440, height: 960 },
    links: [{ label: "Visit platform", href: "https://eldtcertify.com/" }],
  },
  {
    slug: "duniya",
    title: "Duniya",
    discipline: "Production website",
    summary: "A home for the food, retail and business partnerships connecting India and Ireland.",
    role: "Software engineer intern · Duniya Limited",
    contribution: "I worked with design and product to build Duniya’s production website. It introduces the company’s Irish and Indian operations, its brands and the ways a prospective partner can get in touch.",
    decision: "Services, brands and partnerships serve different visitors, but share the same visual language. Reusable React sections kept the pages consistent across desktop and mobile as we iterated through code review.",
    technologies: ["Next.js", "React", "Tailwind CSS"],
    inspectionTitle: "Inspect the public website",
    nodes: [
      { name: "Discovery", detail: "The homepage connects the India–Ireland story to retail, wholesale, partnerships and other activities." },
      { name: "Sections", detail: "Reusable React sections and Tailwind layouts make the content readable across device sizes." },
      { name: "Contact", detail: "The public navigation gives potential partners a direct route to the company’s contact information." },
    ],
    image: { src: "/work/duniya.webp", alt: "Duniya’s production homepage with its India and Ireland landscape composition and partnership links.", width: 1440, height: 960 },
    links: [{ label: "Visit website", href: "https://www.duniya.ie/" }, { label: "View repository", href: "https://github.com/arnav30000/duniya-website" }],
  },
];

export interface ArchiveProject {
  title: string;
  field: string;
  detail: string;
  technologies: string[];
  links?: ProjectLink[];
}

export const archiveProjects: ArchiveProject[] = [
  {
    title: "Watch the Forest",
    field: "Reddit game · In development",
    detail: "A community forest simulation for Reddit. The development build lets players explore a shared landscape, collect ingredients and spend their daily energy on actions that change the world. The project has reached development-subreddit playtesting.",
    technologies: ["Devvit", "React", "Redis"],
  },
  {
    title: "Species Identifier",
    field: "Applied AI",
    detail: "A tool for identifying wildlife from uploaded images and live camera frames. A Next.js interface sends the image to Gemini and presents the resulting species, classification and facts. Retry handling gives a failed request a way to recover.",
    technologies: ["Next.js", "Google Gemini API", "JavaScript"],
  },
  {
    title: "MarketPulse",
    field: "Market data",
    detail: "A dashboard for exploring price action across stocks and gold. A Next.js analysis endpoint connects market data with instrument-specific analysis for the frontend.",
    technologies: ["Next.js", "TypeScript", "Yahoo Finance"],
    links: [{ label: "View repository", href: "https://github.com/arnav30000/marketpulse" }],
  },
  {
    title: "Star Wars Canvas Game",
    field: "Game engine",
    detail: "A sprite-based arcade game built on raw Canvas. The engine brings together tile-map rendering, collisions, movement physics and waves of enemies, including a boss with its own state machine.",
    technologies: ["HTML5 Canvas", "JavaScript"],
    links: [{ label: "Play game", href: "https://arnav30000.github.io/star-wars-topdown-game/Game/" }, { label: "View repository", href: "https://github.com/arnav30000/star-wars-topdown-game" }],
  },
];
