import { User, Folder, Mail, Terminal } from "lucide-react";

interface QuickLinksProps {
  onNavigate: (section: string) => void;
}

export function QuickLinks({ onNavigate }: QuickLinksProps) {
  const links = [
    { icon: User, label: "About", section: "about" },
    { icon: Folder, label: "Projects", section: "projects" },
    { icon: Mail, label: "Contact", section: "contact" },
    { icon: Terminal, label: "Terminal", section: "terminal" },
  ];

  return (
    <div className="flex flex-wrap justify-center gap-4 my-8">
      {links.map(({ icon: Icon, label, section }) => (
        <button
          key={section}
          onClick={() => onNavigate(section)}
          className="pixel-link"
        >
          <div className="w-8 h-8 border-[2px] border-foreground bg-accent/40 flex items-center justify-center">
            <Icon className="w-5 h-5" />
          </div>
          {label}
        </button>
      ))}
    </div>
  );
}
