import { ReactNode } from "react";

interface DesktopIconProps {
  icon: ReactNode;
  label: string;
  onClick?: () => void;
}

export function DesktopIcon({ icon, label, onClick }: DesktopIconProps) {
  return (
    <button
      className="desktop-icon group"
      onClick={onClick}
    >
      <div className="xp-icon-container group-hover:bg-accent/20 transition-colors">
        {icon}
      </div>
      <span className="desktop-icon-label mt-1 group-hover:bg-accent/50 px-1">{label}</span>
    </button>
  );
}
