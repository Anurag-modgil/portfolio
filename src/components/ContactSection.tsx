import { Mail, Github, MapPin, Phone } from "lucide-react";

const socials = [
  { icon: Mail, label: "Email", value: "Vansh1379@gmail.com", href: "mailto:Anuraghr02@gmail.com" },
  { icon: Github, label: "GitHub", value: "github.com/Vansh1379", href: "https://github.com/Vansh1379" },
  { icon: Phone, label: "Phone", value: "+91 70156 69928", href: "tel:+917015669928" },
  { icon: MapPin, label: "Location", value: "Karnal, Haryana, India", href: "#" },
];

export function ContactSection() {
  return (
    <div className="space-y-4">
      <p className="pixel-text">
        Want to collaborate on a project or just say hi? Reach out through any of these channels:
      </p>
      
      <div className="grid gap-3 mt-6">
        {socials.map(({ icon: Icon, label, value, href }) => (
          <a
            key={label}
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
            className="flex items-center gap-4 p-3 border-[2px] border-foreground bg-secondary/30 hover:bg-accent/20 transition-colors"
          >
            <div className="w-10 h-10 border-[2px] border-foreground bg-accent/40 flex items-center justify-center">
              <Icon className="w-6 h-6" />
            </div>
            <div>
              <div className="font-pixel text-[10px] uppercase">{label}</div>
              <div className="pixel-text-sm">{value}</div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
