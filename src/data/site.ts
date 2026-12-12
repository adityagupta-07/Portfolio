// ─────────────────────────────────────────────────────────────
//  Everything you'll want to edit lives in this one file.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Aditya Kumar Gupta",
  initials: "AG",
  tagline: "Built Different 🚀🔥",
  role: "Python & DevOps",
  location: "Kathmandu, Nepal",
  email: "adityagupta.exe@gmail.com",
  url: "https://adityakumargupta.info.np",
  description:
    "Aditya Kumar Gupta — Python and DevOps engineer in Kathmandu, Nepal. Automation, containers, cloud and clean pipelines.",
  socials: {
    github: "https://github.com/adityagupta-07",
    linkedin: "https://www.linkedin.com/in/adityagupta-exe/",
  },
};

// Spotify embed: paste any playlist/album/track URL from Spotify (Share → Copy link).
export const spotify = {
  url: "https://open.spotify.com/playlist/37i9dQZF1DXcBWIGoYBM5M",
};

export const about = [
  "I'm a Python and DevOps person based in Kathmandu. I like turning repetitive, error-prone work into something automated, observable and boring in the best way.",
  "Right now I'm deepening my skills across Linux, containers and the cloud, and shipping small tools along the way.",
];

export const skills = [
  { key: "python", name: "Python", kind: "Language", note: "Automation, scripting & tooling" },
  { key: "java", name: "Java", kind: "Language", note: "Object-oriented fundamentals" },
  { key: "linux", name: "Linux", kind: "Systems", note: "Shell, servers & daily driver" },
  { key: "docker", name: "Docker", kind: "Containers", note: "Packaging apps that run anywhere" },
  { key: "kubernetes", name: "Kubernetes", kind: "Orchestration", note: "Running containers at scale" },
  { key: "aws", name: "AWS", kind: "Cloud", note: "Building and hosting in the cloud" },
];

export const experience = [
  {
    role: "Intern",
    org: "Hands-on, in a working team",
    text: "Learning by shipping: practical work with Python and DevOps tooling, and how real teams build, test and deploy software.",
    tags: ["Python", "Linux", "Docker"],
  },
  {
    role: "Office Administrator",
    org: "Operations & coordination",
    text: "Kept day-to-day operations running smoothly: documentation, coordination and process upkeep. It's where I developed my instinct for automating the repetitive stuff.",
    tags: ["Operations", "Documentation", "Process"],
  },
];

// status: "Deployed" | "In progress" | "Concept"
// Replace the "Concept" entries with your real work whenever you like.
export const projects = [
  {
    title: "Payslip Processor",
    blurb: "A Python tool that takes the pain out of processing payslips: automated, repeatable and fast.",
    stack: ["Python", "Automation"],
    status: "Deployed",
    repo: "https://github.com/adityagupta-07/Payslip-Processor",
    live: "",
    glyph: "₨",
  },
  {
    title: "Pipeline Forge",
    blurb: "A reusable CI/CD template: lint, test, build a Docker image and ship it on every push.",
    stack: ["GitHub Actions", "Docker", "AWS"],
    status: "Concept",
    repo: "https://github.com/adityagupta-07",
    live: "",
    glyph: "⛓",
  },
  {
    title: "Kube Starter",
    blurb: "Opinionated Kubernetes manifests to get a small app from laptop to cluster in minutes.",
    stack: ["Kubernetes", "Docker", "Linux"],
    status: "Concept",
    repo: "https://github.com/adityagupta-07",
    live: "",
    glyph: "☸",
  },
  {
    title: "Ops Toolbox",
    blurb: "A handful of Python scripts for the chores of server life: logs, backups and health checks.",
    stack: ["Python", "Linux", "Bash"],
    status: "Concept",
    repo: "https://github.com/adityagupta-07",
    live: "",
    glyph: "⌘",
  },
];

export const nav = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];
