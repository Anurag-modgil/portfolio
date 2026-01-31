import { ReactNode } from "react";

interface XPIconProps {
  children: ReactNode;
  color?: "blue" | "yellow" | "green" | "red" | "purple" | "orange";
}

const colorMap = {
  blue: "from-blue-400 to-blue-600 border-blue-700",
  yellow: "from-yellow-300 to-yellow-500 border-yellow-600",
  green: "from-green-400 to-green-600 border-green-700",
  red: "from-red-400 to-red-600 border-red-700",
  purple: "from-purple-400 to-purple-600 border-purple-700",
  orange: "from-orange-400 to-orange-600 border-orange-700",
};

export function XPIcon({ children, color = "blue" }: XPIconProps) {
  return (
    <div className={`xp-icon bg-gradient-to-br ${colorMap[color]}`}>
      <div className="xp-icon-inner">
        {children}
      </div>
    </div>
  );
}

// Pre-made XP-style icons for common desktop items
export function FolderIcon() {
  return (
    <XPIcon color="yellow">
      <svg viewBox="0 0 24 24" className="w-8 h-8" fill="currentColor">
        <path d="M3 4a1 1 0 011-1h5.586a1 1 0 01.707.293l1.414 1.414a1 1 0 00.707.293H20a1 1 0 011 1v12a2 2 0 01-2 2H5a2 2 0 01-2-2V4z"/>
      </svg>
    </XPIcon>
  );
}

export function UserIcon() {
  return (
    <XPIcon color="blue">
      <svg viewBox="0 0 24 24" className="w-8 h-8" fill="currentColor">
        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
      </svg>
    </XPIcon>
  );
}

export function MailIcon() {
  return (
    <XPIcon color="green">
      <svg viewBox="0 0 24 24" className="w-8 h-8" fill="currentColor">
        <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
      </svg>
    </XPIcon>
  );
}

export function TerminalIcon() {
  return (
    <XPIcon color="purple">
      <svg viewBox="0 0 24 24" className="w-8 h-8" fill="currentColor">
        <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zM7.5 17l-1.41-1.41L9.67 12 6.09 8.41 7.5 7l5 5-5 5zm8.5 0h-4v-2h4v2z"/>
      </svg>
    </XPIcon>
  );
}

export function GameIcon() {
  return (
    <XPIcon color="red">
      <svg viewBox="0 0 24 24" className="w-8 h-8" fill="currentColor">
        <path d="M21 6H3c-1.1 0-2 .9-2 2v8c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-10 7H8v3H6v-3H3v-2h3V8h2v3h3v2zm4.5 2c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm4-3c-.83 0-1.5-.67-1.5-1.5S18.67 9 19.5 9s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/>
      </svg>
    </XPIcon>
  );
}

export function DocumentIcon() {
  return (
    <XPIcon color="orange">
      <svg viewBox="0 0 24 24" className="w-8 h-8" fill="currentColor">
        <path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/>
      </svg>
    </XPIcon>
  );
}
