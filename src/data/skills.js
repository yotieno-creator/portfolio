// "working" = things I have used on real work. "exploring" = still learning.
// Move an item up only when it is true. No percentages by design.
export const skillCategories = [
  {
    id: "ai-practice",
    title: "AI-assisted work",
    icon: "Sparkles",
    description: "How I use AI to produce professional output.",
    working: [
      { name: "Prompt engineering", use: "Writing clear, staged prompts to get reliable results." },
      { name: "Professional documents", use: "CVs, cover letters, formal letters and reports." },
      { name: "Presentations", use: "Structuring and designing slide decks." },
      { name: "Logo and brand generation", use: "Generating and refining logo concepts." },
      { name: "AI-assisted software development", use: "Building and debugging apps with Claude Code." },
    ],
    exploring: ["AI agents", "Retrieval-augmented generation (RAG)", "Workflow automation"],
  },
  {
    id: "web-dev",
    title: "Web development",
    icon: "Code",
    description: "Building and deploying front-end applications.",
    working: [
      { name: "React", use: "Component-based interfaces in my weather, travel and finance apps." },
      { name: "JavaScript (ES6+)", use: "Application logic and API calls." },
      { name: "Tailwind CSS", use: "Responsive styling." },
      { name: "Vite", use: "Development and build tooling." },
      { name: "Git and GitHub", use: "Version control and public repositories." },
      { name: "Vercel", use: "Deploying live sites." },
    ],
    exploring: ["TypeScript", "Next.js", "Node.js", "PostgreSQL"],
  },
];
