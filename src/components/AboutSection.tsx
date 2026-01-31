export function AboutSection() {
  return (
    <div className="space-y-4">
      <h2 className="pixel-heading pixel-heading-md">Hello, I'm Anurag!</h2>
      <p className="pixel-text">
        I am a self-motivated and enthusiastic software engineer with a strong 
        background in full-stack development. I love quickly mastering new 
        technologies and solving complex problems.
      </p>
      <p className="pixel-text">
        Currently pursuing B.Tech in Computer Science at JMIT, Radaur. 
        When I'm not coding, you'll find me exploring AI integrations, 
        building cool web apps, or learning new frameworks.
      </p>
      
      <div className="mt-6">
        <h3 className="pixel-heading pixel-heading-sm mb-3">Technical Skills</h3>
        <div className="space-y-3">
          <div>
            <span className="pixel-text-sm text-muted-foreground">Frontend:</span>
            <div className="flex gap-2 mt-1 flex-wrap">
              {["Next.js", "React", "TypeScript", "Tailwind CSS"].map((skill) => (
                <span key={skill} className="px-3 py-1 border-[2px] border-foreground bg-accent/30 font-pixel text-[8px]">
                  {skill}
                </span>
              ))}
            </div>
          </div>
          <div>
            <span className="pixel-text-sm text-muted-foreground">Backend:</span>
            <div className="flex gap-2 mt-1 flex-wrap">
              {["Node.js", "Express", "PostgreSQL", "MongoDB"].map((skill) => (
                <span key={skill} className="px-3 py-1 border-[2px] border-foreground bg-accent/30 font-pixel text-[8px]">
                  {skill}
                </span>
              ))}
            </div>
          </div>
          <div>
            <span className="pixel-text-sm text-muted-foreground">AI & Tools:</span>
            <div className="flex gap-2 mt-1 flex-wrap">
              {["OpenAI API", "LangChain", "Docker", "Git"].map((skill) => (
                <span key={skill} className="px-3 py-1 border-[2px] border-foreground bg-accent/30 font-pixel text-[8px]">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
