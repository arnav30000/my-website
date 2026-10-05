/**
 * resume.ts — SINGLE SOURCE OF TRUTH for all professional content.
 *
 * Extracted verbatim from Arnav Bhushan's resume (cv.md). Nothing here is
 * invented. Where a link or asset is unknown it is marked with a clearly
 * labelled TODO so it can be filled in without touching component code.
 *
 * To update the site's professional content, edit ONLY this file.
 */

export interface SocialLinks {
  email: string;
  phone: string;
  linkedin: string;
  /** null until a real profile URL is confirmed — the resume PDF links the word "GitHub" but the underlying URL isn't extractable from it. */
  github: string | null;
  resumePdf: string; // path inside /public
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  start: string;
  end: string;
  bullets: string[];
  tech: string[];
  impact?: string;
  /** Live URL of shipped production work, if publicly viewable. */
  link?: string;
}

interface ProjectArchitectureNode {
  label: string;
  detail: string;
}

interface ProjectScreenshot {
  id: string;
  title: string;
  /** Path inside /public, e.g. "/screenshots/lastingwords/lastingwords-01-signin.webp" */
  src: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  tech: string[];
  features: string[];
  domain: string;
  links: {
    demo?: string; // TODO: Add project demo link if available
    repo?: string; // TODO: Add GitHub repo link if available
  };
  /**
   * Architecture is described generically from the resume's stack only.
   * TODO: Replace with real architecture details if you want more precision.
   */
  architecture: ProjectArchitectureNode[];
  /** Real product screenshots, shown in the Screenshots modal when present. */
  screenshots?: ProjectScreenshot[];
}

export interface SkillCategory {
  name: string;
  accent: string; // tailwind-friendly hex used for orbit glow
  skills: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  start: string;
  end: string;
  notes: string;
  modules: string[];
}

export interface CompetitionItem {
  id: string;
  name: string;
  year: string;
  type: string;
  team?: string;
  rank: string;
  rankSuffix?: string;
  result: string;
  context: string;
  score?: string;
  description: string;
  skills: string[];
  accent: string;
}

/** Resume competition results, plus the picoCTF result supplied by Arnav. */
export const competitions: CompetitionItem[] = [
  {
    id: "picoctf",
    name: "picoCTF",
    year: "2026",
    type: "Capture the flag",
    rank: "81",
    rankSuffix: "st",
    result: "Globally",
    context: "Out of 8,700+ teams",
    score: "14,000 / 14,500 points",
    description:
      "Tackled a diverse range of challenges that called for creative thinking and adapting quickly under pressure.",
    skills: ["Creative thinking", "Adaptability", "Problem-solving"],
    accent: "#A3FF5F",
  },
  {
    id: "null-origin",
    name: "Null Origin CTF",
    year: "2026",
    type: "Capture the flag",
    team: "ByteMe",
    rank: "21",
    rankSuffix: "st",
    result: "Overall",
    context: "Out of 1,500+ teams",
    description:
      "Solved challenges across web, reverse engineering, pwn, cryptography and forensics through systematic problem-solving.",
    skills: ["Web", "Reverse engineering", "Pwn", "Cryptography", "Forensics"],
    accent: "#6EE7A8",
  },
  {
    id: "zerodays",
    name: "ZeroDays CTF",
    year: "2026",
    type: "Capture the flag",
    team: "GitHappens",
    rank: "6",
    rankSuffix: "th",
    result: "Open category",
    context: "17th overall",
    description:
      "Investigated unfamiliar systems through testing, debugging and root-cause analysis.",
    skills: ["Testing", "Debugging", "Root-cause analysis"],
    accent: "#2FD8F0",
  },
];

export const profile = {
  name: "Arnav Bhushan",
  // Student-first identity (per request) — experience still lives in the timeline.
  title: "BSc Computer Science · 3rd Year · UCC",
  location: "Cork, Ireland",
  // Tagline distilled from the resume Profile section — no new claims added.
  tagline:
    "Third-year Computer Science student building full-stack and API-driven systems, working toward backend and distributed systems.",
  // Internship-focused one-liner.
  pitch:
    "Open to Software Engineering internships. Full-stack and applied-ML experience across two internships, comfortable in Python, Java, JavaScript, and TypeScript.",
  summary:
    "Third-year (from September 2026) BSc Computer Science student at University College Cork. Full-stack and API integration experience across two internships in edtech and embedded systems. Building toward backend and distributed-systems work.",
};

export const social: SocialLinks = {
  email: "hiitsarnav@gmail.com",
  phone: "+353 89 962 8278",
  linkedin: "https://www.linkedin.com/in/arnav-bhushan-932a9930b/",
  github: null, // TODO: Add real GitHub profile URL — the resume links the word "GitHub" but no URL is extractable from the PDF
  resumePdf: "/resume.pdf",
};

export const education: EducationItem = {
  degree: "BSc Computer Science (Honours)",
  institution: "University College Cork",
  start: "2024",
  end: "2028",
  notes: "First-class honours trajectory.",
  modules: [
    "Algorithms",
    "Data Structures",
    "Networking",
    "Operating Systems",
    "Databases",
    "Computer Architecture",
    "Web Development",
    "Logic Design",
    "Data Science in Python",
  ],
};

export const experience: ExperienceItem[] = [
  {
    role: "Software Engineer Intern",
    company: "Duniya Limited",
    location: "Dublin",
    start: "Oct 2025",
    end: "Present",
    bullets: [
      "Building the company website in React (Next.js) and Tailwind CSS, focused on reusable component architecture and responsive layouts shipped to production.",
      "Collaborating with design and product on UI implementation, working iteratively through code review in a small engineering team.",
    ],
    tech: ["React", "Next.js", "Tailwind CSS"],
    impact: "Production frontend with modern React patterns",
    link: "https://www.duniya.ie/",
  },
  {
    role: "Software Engineer Intern",
    company: "CIVET Global Technology Services",
    location: "Delhi",
    start: "Mar 2024",
    end: "Aug 2024",
    bullets: [
      "Trained RNN, LSTM, and hybrid transformer models for the AURORA AI framework alongside senior engineers; contributed code reviewed in production.",
      "Prepared image datasets for CNN and GAN training, including preprocessing pipelines across multiple neural network architectures.",
      "Contributed to architecture and development of an end-to-end ELDT e-learning platform, internal ERP tools, and AI fintech systems.",
    ],
    tech: ["Python", "RNN", "LSTM", "Transformers", "CNN", "GAN"],
    impact: "Applied ML in a production setting",
    link: "https://eldtcertify.com/",
  },
];

export const projects: ProjectItem[] = [
  {
    id: "eldtcertify",
    title: "ELDTCertify: ELDT E-Learning Platform",
    tagline: "End-to-end certification platform for CIVET",
    description:
      "An end-to-end e-learning and certification platform for ELDT (Entry Level Driver Training), built during the CIVET Global Technology Services internship and shipped to production.",
    tech: ["Python", "JavaScript"],
    features: [
      "End-to-end learner flow: coursework through certification",
      "Contributed to architecture and production development alongside senior engineers at CIVET",
      "Live production deployment",
    ],
    domain: "Edtech / Full-stack",
    links: {
      demo: "https://eldtcertify.com/",
      // TODO: Add GitHub repo link if available
    },
    architecture: [
      { label: "Platform", detail: "End-to-end ELDT e-learning and certification flow" },
      { label: "Delivery", detail: "Built and shipped during CIVET internship" },
    ],
  },
  {
    id: "species-identifier",
    title: "AI-Powered Species Identifier",
    tagline: "Streaming inference from image & live video",
    description:
      "A streaming inference pipeline accepting both image uploads and live-video frame capture, with sub-2-second end-to-end latency on most inputs.",
    tech: ["Next.js", "Tailwind CSS", "Google Gemini API", "JavaScript"],
    features: [
      "Streaming inference for image uploads and live-video frame capture",
      "Sub-2-second end-to-end latency on most inputs",
      "Structured JSON output (name, species, classification, facts) via consistent prompt engineering",
      "Retry/backoff and graceful degradation when the Gemini API fails or times out",
      "React + Tailwind UI with live video/canvas preview and error-resilient async handling",
    ],
    domain: "Applied AI / Full-stack",
    links: {
      demo: "https://species-identify.vercel.app/",
      // TODO: Add GitHub repo link
    },
    architecture: [
      { label: "Frontend", detail: "Next.js + Tailwind UI, live video/canvas preview" },
      { label: "Inference", detail: "Streaming pipeline, prompt engineering, retry/backoff" },
      { label: "API", detail: "Google Gemini API: structured JSON output" },
      { label: "Deployment", detail: "Next.js: Vercel-ready build" },
    ],
  },
  {
    id: "lastingwords",
    title: "LastingWords: Legacy Messaging Platform",
    tagline: "Posthumous message delivery, built to last",
    description:
      "A full-stack platform for storing and delivering posthumous messages, focused on long-term content preservation and data integrity.",
    tech: ["PHP", "MySQL", "AWS S3", "JavaScript", "Google Sign-In"],
    features: [
      "Session-based authentication with Google Sign-In integration",
      "Scalable file upload pipeline to AWS S3 with structured pricing tiers for storage duration",
      "Long-term content preservation: data integrity guarantees and encrypted-at-rest media",
      "Delivery scheduling for time-released messages",
      "Dead-man-switch trigger logic with a recipient verification flow",
    ],
    domain: "Backend / Full-stack",
    links: {
      // TODO: Add project demo link
      // TODO: Add GitHub repo link
    },
    architecture: [
      { label: "Frontend", detail: "JavaScript UI, Google Sign-In flow" },
      { label: "Backend", detail: "PHP: session auth, delivery scheduling, dead-man-switch logic" },
      { label: "Database", detail: "MySQL: accounts, messages, pricing tiers" },
      { label: "Storage", detail: "AWS S3: encrypted-at-rest media uploads" },
    ],
    screenshots: [
      {
        id: "signin",
        title: "Sign in",
        src: "/screenshots/lastingwords/lastingwords-01-signin.webp",
      },
      {
        id: "dashboard-welcome",
        title: "Dashboard welcome",
        src: "/screenshots/lastingwords/lastingwords-02-dashboard-welcome.webp",
      },
      {
        id: "dashboard",
        title: "Dashboard",
        src: "/screenshots/lastingwords/lastingwords-03-dashboard.webp",
      },
      {
        id: "create-message",
        title: "Create a message",
        src: "/screenshots/lastingwords/lastingwords-04-create-message.webp",
      },
      {
        id: "message-details",
        title: "Message details & recipients",
        src: "/screenshots/lastingwords/lastingwords-05-message-details.webp",
      },
      {
        id: "view-messages",
        title: "View messages",
        src: "/screenshots/lastingwords/lastingwords-06-view-messages.webp",
      },
    ],
  },
  {
    id: "topdown-shooter",
    title: "Top-Down Shooter (Star Wars themed)",
    tagline: "Canvas game engine from scratch",
    description:
      "A sprite-animated arcade game built on raw HTML5 Canvas with enemy AI, physics, and a boss state machine.",
    tech: ["HTML5 Canvas", "Vanilla JavaScript"],
    features: [
      "Enemy AI: stormtrooper patterns and a Darth Vader boss state machine",
      "Collision detection, physics, scoring, power-ups, and cheat codes",
      "Sprite animation and asset/event handling at scale",
    ],
    domain: "Game / Systems",
    links: {
      // TODO: Add project demo link
      // TODO: Add GitHub repo link
    },
    architecture: [
      { label: "Render", detail: "HTML5 Canvas draw loop, sprite animation" },
      { label: "Logic", detail: "Vanilla JS: physics, collision, scoring" },
      { label: "AI", detail: "Enemy patterns + boss state machine" },
      { label: "Assets", detail: "Event-driven asset handling" },
    ],
  },
];

export const skillCategories: SkillCategory[] = [
  {
    name: "Languages",
    accent: "#2FD8F0",
    skills: ["Python", "Java", "JavaScript", "TypeScript", "C", "SQL", "PHP"],
  },
  {
    name: "Frontend",
    accent: "#4C7DFF",
    skills: ["React", "Next.js", "Tailwind CSS", "HTML5", "Node.js"],
  },
  {
    name: "AI / ML",
    accent: "#8B6BFF",
    skills: ["RNN", "LSTM", "Transformers", "CNN", "GAN", "Gemini API"],
  },
  {
    name: "Systems & Cloud",
    accent: "#2FD8F0",
    skills: ["Unix/Linux", "Docker", "Git", "AWS S3"],
  },
  {
    name: "Databases",
    accent: "#6EE7A8",
    skills: ["MySQL", "SQL"],
  },
  {
    name: "Practices",
    accent: "#4C7DFF",
    skills: ["TDD", "Agile", "Object-Oriented Design", "REST API Integration"],
  },
  {
    name: "Testing",
    accent: "#8B6BFF",
    skills: ["JUnit 5", "JavaFX Test", "Browser DevTools"],
  },
];

/** Derived data for the Resume Intelligence Panel — inferred safely, no exaggeration. */
export const resumeIntelligence = {
  technicalStack: ["Python", "Java", "TypeScript", "React/Next.js", "PHP/MySQL", "Docker"],
  bestFitRoles: [
    "Full-Stack Engineering Intern",
    "Frontend Engineering Intern",
    "Backend Engineering Intern",
    "Applied ML / AI Engineering Intern",
  ],
  projectDomains: ["Applied AI", "Full-stack web", "Backend systems", "Game/Canvas engines"],
  mainStrengths: [
    "API integration & prompt engineering",
    "Reusable, responsive React components",
    "Error-resilient async systems",
    "Applied ML model training",
  ],
  toolsUsed: ["Next.js", "Tailwind CSS", "Gemini API", "AWS S3", "MySQL", "Docker", "Git", "JUnit 5"],
  educationSnapshot: "BSc Computer Science (Honours), University College Cork, 2024–2028",
};
