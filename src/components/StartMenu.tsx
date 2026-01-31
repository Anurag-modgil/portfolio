import { 
  UserIcon, 
  FolderIcon, 
  MailIcon, 
  TerminalIcon, 
  GameIcon, 
  DocumentIcon 
} from "./XPIcons";

interface StartMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenWindow: (windowType: string) => void;
}

const menuItems = [
  { id: "about", icon: <UserIcon />, label: "About Me" },
  { id: "portfolio", icon: <FolderIcon />, label: "Projects" },
  { id: "contact", icon: <MailIcon />, label: "Contact" },
  { id: "terminal", icon: <TerminalIcon />, label: "Terminal" },
  { id: "minesweeper", icon: <GameIcon />, label: "Minesweeper" },
  { id: "resume", icon: <DocumentIcon />, label: "Resume" },
];

export function StartMenu({ isOpen, onClose, onOpenWindow }: StartMenuProps) {
  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 z-40"
        onClick={onClose}
      />
      
      {/* Menu */}
      <div className="start-menu">
        {/* Header */}
        <div className="start-menu-header">
          <div className="w-12 h-12 border-[2px] border-white/30 bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center rounded-sm">
            <span className="text-xl font-bold text-white font-pixel">A</span>
          </div>
          <div className="flex flex-col">
            <span className="font-pixel text-[10px] uppercase text-white">Anurag</span>
            <span className="font-mono text-[9px] text-white/70">Full Stack Developer</span>
          </div>
        </div>

        {/* Menu Items */}
        <div className="start-menu-items">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                onOpenWindow(item.id);
                onClose();
              }}
              className="start-menu-item"
            >
              <div className="w-8 h-8 flex items-center justify-center">
                <div className="scale-50">
                  {item.icon}
                </div>
              </div>
              <span className="font-pixel text-[8px] uppercase">{item.label}</span>
            </button>
          ))}
        </div>

        {/* Footer */}
        <div className="start-menu-footer">
          <div className="start-menu-item opacity-50 cursor-not-allowed">
            <div className="w-8 h-8 flex items-center justify-center text-xl">
              🔌
            </div>
            <span className="font-pixel text-[8px] uppercase">Shut Down</span>
          </div>
        </div>
      </div>
    </>
  );
}
