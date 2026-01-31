import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    name: "DB Narrator",
    description: "A full-stack application enabling users to chat with databases using natural language and receive human-like AI responses.",
    tech: ["Next.js", "TypeScript", "Node.js", "PostgreSQL"],
    github: "https://github.com/Vansh1379/db-narrator",
    live: "https://db-narrator-o37r.vercel.app/",
  },
  {
    name: "Shoppr",
    description: "A full-stack e-commerce platform with product listings, cart, checkout, Razorpay payments, and JWT authentication.",
    tech: ["React", "Node.js", "MongoDB", "Razorpay"],
    github: "https://github.com/Vansh1379/shoppr",
    live: "https://shoppr-beta.vercel.app/home",
  },
  {
    name: "Sommaire AI",
    description: "An AI-powered PDF summarizer that generates reel-style summaries using LangChain and OpenAI.",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "LangChain"],
    github: "https://github.com/Vansh1379/sommaire-ai",
  },

];

export function ProjectsSection() {
  return (
    <div className="grid gap-4">
      {projects.map((project, i) => (
        <div
          key={i}
          className="border-[2px] border-foreground p-4 bg-secondary/30 hover:bg-accent/20 transition-colors"
        >
          <div className="flex-1">
            <h3 className="pixel-heading pixel-heading-sm mb-2 flex items-center gap-2">
              <span className="text-accent">[{i + 1}]</span>
              {project.name}
            </h3>
            <p className="pixel-text-sm mb-3">{project.description}</p>
            <div className="flex gap-2 flex-wrap mb-3">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="px-2 py-0.5 border border-foreground text-[10px] font-mono uppercase"
                >
                  {t}
                </span>
              ))}
            </div>
            <div className="flex gap-3">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 px-3 py-1 border-[2px] border-foreground bg-card hover:bg-accent/30 transition-colors"
              >
                <Github className="w-4 h-4" />
                <span className="font-pixel text-[8px]">GitHub</span>
              </a>
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 px-3 py-1 border-[2px] border-foreground bg-card hover:bg-accent/30 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span className="font-pixel text-[8px]">Live Demo</span>
                </a>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
