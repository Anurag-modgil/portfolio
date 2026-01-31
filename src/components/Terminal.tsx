import { useState, useRef, useEffect, KeyboardEvent } from "react";
import { supabase } from "@/integrations/supabase/client";

interface Message {
  type: "input" | "output" | "error" | "system";
  content: string;
}

const WELCOME_MESSAGE = `
╔══════════════════════════════════════════════════════════════╗
║                    ANURAG'S TERMINAL v1.0                    ║
║══════════════════════════════════════════════════════════════║
║  Welcome! I'm an AI assistant. Ask me anything about Anurag! ║
║                                                              ║
║  Quick commands:                                             ║
║  > help     - Show available commands                        ║
║  > about    - Learn about Anurag                             ║
║  > skills   - View technical skills                          ║
║  > projects - See projects                                   ║
║  > contact  - Get contact information                        ║
║  > clear    - Clear the terminal                             ║
║                                                              ║
║  💬 Or just type any question to chat with AI!               ║
║     Try: "What projects has Anurag built?"                   ║
╚══════════════════════════════════════════════════════════════╝
`;

const COMMANDS: Record<string, string> = {
  help: `
Available Commands:
  help     - Show this help message
  about    - Learn about Anurag
  skills   - Display technical skills
  projects - List projects
  contact  - Show contact information
  clear    - Clear terminal screen
  
💬 Or type any question to chat with AI!
   Example: "Tell me about DB Narrator project"
`,
  about: `
╔═══════════════════════════════════════╗
║           ABOUT ANURAG                ║
╠═══════════════════════════════════════╣
║  👨‍💻 Full Stack Developer              ║
║  🎓 B.Tech CS @ JMIT (2022-2026)      ║
║  📍 Karnal, Haryana, India            ║
║  🚀 Building with AI & Web Tech       ║
╚═══════════════════════════════════════╝

Self-motivated software engineer with experience
at GeMind and Rudra Infocom. Passionate about
AI integrations and full-stack development.
`,
  skills: `
╔═══════════════════════════════════════════════════════════╗
║                    TECHNICAL SKILLS                        ║
╠═══════════════════════════════════════════════════════════╣
║  FRONTEND     │ Next.js, React, TypeScript, Tailwind      ║
║  BACKEND      │ Node.js, Express, PostgreSQL, MongoDB     ║
║  AI & TOOLS   │ OpenAI API, LangChain, Docker, Git        ║
║  ORM          │ Prisma, SQL                               ║
╚═══════════════════════════════════════════════════════════╝
`,
  projects: `
╔═══════════════════════════════════════════════════════════╗
║                      PROJECTS                              ║
╠═══════════════════════════════════════════════════════════╣
║  [1] DB Narrator     - Chat with databases using NL + AI  ║
║  [2] Shoppr          - E-commerce with Razorpay payments  ║
║  [3] Sommaire AI     - AI PDF summarizer with LangChain   ║
║  [4] Retro Portfolio - This XP-style portfolio site!      ║
╚═══════════════════════════════════════════════════════════╝

Ask the AI for more details about any project!
`,
  contact: `
╔═══════════════════════════════════════════════════════════╗
║                    CONTACT INFO                            ║
╠═══════════════════════════════════════════════════════════╣
║  📧 Email    │ Anuraghr02@gmail.com                       ║
║  🐙 GitHub   │ github.com/Vansh1379                      ║
║  📱 Phone    │ +91 70156 69928                            ║
║  📍 Location │ Karnal, Haryana, India                     ║
╚═══════════════════════════════════════════════════════════╝
`,
};

export function Terminal() {
  const [messages, setMessages] = useState<Message[]>([
    { type: "system", content: WELCOME_MESSAGE }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const outputRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [messages]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleCommand = async (cmd: string) => {
    const trimmedCmd = cmd.trim().toLowerCase();

    // Add user input to messages
    setMessages(prev => [...prev, { type: "input", content: `> ${cmd}` }]);
    setInput("");

    if (trimmedCmd === "clear") {
      setMessages([{ type: "system", content: WELCOME_MESSAGE }]);
      return;
    }

    if (COMMANDS[trimmedCmd]) {
      setMessages(prev => [...prev, { type: "output", content: COMMANDS[trimmedCmd] }]);
      return;
    }

    // If not a built-in command, send to AI
    setIsLoading(true);
    try {
      const response = await supabase.functions.invoke("chat", {
        body: { message: cmd }
      });

      if (response.error) {
        throw new Error(response.error.message);
      }

      const aiResponse = response.data?.response || "No response received.";
      setMessages(prev => [...prev, { type: "output", content: `AI: ${aiResponse}` }]);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Unknown error";
      setMessages(prev => [...prev, { type: "error", content: `ERROR: ${errorMessage}` }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && input.trim() && !isLoading) {
      handleCommand(input);
    }
  };

  return (
    <div className="terminal h-full flex flex-col">
      <div
        ref={outputRef}
        className="terminal-output flex-1 min-h-0"
      >
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`whitespace-pre-wrap mb-2 ${msg.type === "error" ? "text-red-500" : ""
              } ${msg.type === "input" ? "terminal-prompt" : ""}`}
          >
            {msg.content}
          </div>
        ))}
        {isLoading && (
          <div className="flex items-center gap-2">
            <span className="terminal-prompt">Processing</span>
            <span className="animate-pulse">...</span>
          </div>
        )}
      </div>

      <div className="flex items-center border-t-[3px] border-foreground/30 pt-2 mt-2">
        <span className="terminal-prompt mr-2">{">"}</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 bg-transparent outline-none font-mono text-lg"
          style={{ color: "hsl(var(--terminal-text))" }}
          placeholder={isLoading ? "Processing..." : "Type a command or message..."}
          disabled={isLoading}
        />
        <span className="terminal-cursor" />
      </div>
    </div>
  );
}
