import { LucideIcon } from "lucide-react";

interface PixelIconProps {
  icon: LucideIcon;
  label: string;
  onClick?: () => void;
}

export function PixelIcon({ icon: Icon, label, onClick }: PixelIconProps) {
  return (
    <button className="desktop-icon" onClick={onClick}>
      <div className="w-16 h-16 border-[3px] border-foreground bg-accent/30 flex items-center justify-center">
        <Icon className="w-10 h-10" strokeWidth={2} />
      </div>
      <span className="desktop-icon-label">{label}</span>
    </button>
  );
}
