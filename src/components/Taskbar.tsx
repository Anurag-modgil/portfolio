import { useEffect, useState } from "react";

interface TaskbarProps {
  onMenuClick?: () => void;
}

export function Taskbar({ onMenuClick }: TaskbarProps) {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="taskbar z-50">
      <div className="flex items-center gap-4">
        <button 
          className="start-button"
          onClick={onMenuClick}
        >
          <span className="text-lg">🪟</span>
          <span>START</span>
        </button>
        <div className="h-6 w-[3px] bg-foreground" />
        <span className="font-pixel text-[8px] uppercase tracking-wide">
          Portfolio OS v1.0
        </span>
      </div>
      
      <div className="marquee flex-1 mx-8 overflow-hidden">
        <span className="marquee-content font-mono text-lg">
          ★★★ Welcome to my retro portfolio ★★★ Built with pixels and passion ★★★ Type in the terminal to chat with AI ★★★
        </span>
      </div>
      
      <div className="flex items-center gap-4">
        <span className="font-mono text-xl">
          {time.toLocaleTimeString()}
        </span>
      </div>
    </div>
  );
}
