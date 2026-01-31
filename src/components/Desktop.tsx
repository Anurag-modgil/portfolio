import { useState, useCallback } from "react";
import { DesktopIcon } from "./DesktopIcon";
import { Window } from "./Window";
import { AboutSection } from "./AboutSection";
import { ProjectsSection } from "./ProjectsSection";
import { ContactSection } from "./ContactSection";
import { Terminal } from "./Terminal";
import { Minesweeper } from "./Minesweeper";
import { Taskbar } from "./Taskbar";
import { StartMenu } from "./StartMenu";
import {
  UserIcon,
  FolderIcon,
  MailIcon,
  TerminalIcon,
  GameIcon,
  DocumentIcon
} from "./XPIcons";
import me from "./me.png";

type WindowType = "about" | "portfolio" | "contact" | "terminal" | "minesweeper";

interface WindowState {
  isOpen: boolean;
  zIndex: number;
}

const icons: { id: WindowType | "resume"; icon: React.ReactNode; label: string }[] = [
  { id: "about", icon: <UserIcon />, label: "About Me" },
  { id: "portfolio", icon: <FolderIcon />, label: "Projects" },
  { id: "contact", icon: <MailIcon />, label: "Contact" },
  { id: "terminal", icon: <TerminalIcon />, label: "Terminal" },
  { id: "minesweeper", icon: <GameIcon />, label: "Minesweeper" },
  { id: "resume", icon: <DocumentIcon />, label: "Resume" },
];

const windowConfigs: Record<WindowType, { title: string; offset: { x: number; y: number } }> = {
  about: { title: "About_Anurag.txt", offset: { x: 0, y: 0 } },
  portfolio: { title: "Projects.exe", offset: { x: 30, y: 30 } },
  contact: { title: "Contact.cfg", offset: { x: 60, y: 60 } },
  terminal: { title: "Terminal.exe - AI Chat", offset: { x: 90, y: 90 } },
  minesweeper: { title: "Minesweeper", offset: { x: -60, y: -30 } },
};

export function Desktop() {
  const [windows, setWindows] = useState<Record<WindowType, WindowState>>({
    about: { isOpen: false, zIndex: 0 },
    portfolio: { isOpen: false, zIndex: 0 },
    contact: { isOpen: false, zIndex: 0 },
    terminal: { isOpen: false, zIndex: 0 },
    minesweeper: { isOpen: false, zIndex: 0 },
  });

  const [topZIndex, setTopZIndex] = useState(10);
  const [startMenuOpen, setStartMenuOpen] = useState(false);

  const openWindow = useCallback((type: WindowType) => {
    setTopZIndex((prev) => prev + 1);
    setWindows((prev) => ({
      ...prev,
      [type]: { isOpen: true, zIndex: topZIndex + 1 },
    }));
  }, [topZIndex]);

  const closeWindow = useCallback((type: WindowType) => {
    setWindows((prev) => ({
      ...prev,
      [type]: { ...prev[type], isOpen: false },
    }));
  }, []);

  const bringToFront = useCallback((type: WindowType) => {
    setTopZIndex((prev) => prev + 1);
    setWindows((prev) => ({
      ...prev,
      [type]: { ...prev[type], zIndex: topZIndex + 1 },
    }));
  }, [topZIndex]);

  const handleOpenFromMenu = useCallback((windowId: string) => {
    if (windowId === "resume") {
      window.open("/resume.pdf", "_blank");
    } else {
      openWindow(windowId as WindowType);
    }
  }, [openWindow]);

  const handleIconClick = useCallback((id: WindowType | "resume") => {
    if (id === "resume") {
      window.open("/resume.pdf", "_blank");
    } else {
      openWindow(id);
    }
  }, [openWindow]);

  const renderWindowContent = (type: WindowType) => {
    switch (type) {
      case "about":
        return <AboutSection />;
      case "portfolio":
        return <ProjectsSection />;
      case "contact":
        return <ContactSection />;
      case "terminal":
        return (
          <div className="h-[400px]">
            <Terminal />
          </div>
        );
      case "minesweeper":
        return <Minesweeper />;
    }
  };

  return (
    <div className="desktop-container">
      {/* Desktop Icons - Left Side */}
      <div className="desktop-icons">
        {icons.map((item) => (
          <DesktopIcon
            key={item.id}
            icon={item.icon}
            label={item.label}
            onClick={() => handleIconClick(item.id)}
          />
        ))}
      </div>

      {/* Center Logo/Avatar */}
      <div className="desktop-center">
        <div className="w-62 h-62">
          <img src={me} alt="Anurag" className="w-full h-full object-cover" />
        </div>
        <h1 className="pixel-heading pixel-heading-md mt-4 text-center">
          Anurag
        </h1>
        <p className="pixel-text-sm text-muted-foreground mt-2 text-center">
          Full Stack Developer
        </p>
      </div>

      {/* Floating Windows */}
      {(Object.keys(windows) as WindowType[]).map((type) => {
        const windowState = windows[type];
        const config = windowConfigs[type];

        if (!windowState.isOpen) return null;

        return (
          <Window
            key={type}
            title={config.title}
            isOverlay
            zIndex={windowState.zIndex}
            offset={config.offset}
            onClose={() => closeWindow(type)}
            onFocus={() => bringToFront(type)}
          >
            {type === "about" || type === "portfolio" || type === "contact" ? (
              <div className="window-inner-content">
                {renderWindowContent(type)}
              </div>
            ) : (
              renderWindowContent(type)
            )}
          </Window>
        );
      })}

      {/* Start Menu */}
      <StartMenu
        isOpen={startMenuOpen}
        onClose={() => setStartMenuOpen(false)}
        onOpenWindow={handleOpenFromMenu}
      />

      {/* Taskbar */}
      <Taskbar onMenuClick={() => setStartMenuOpen(!startMenuOpen)} />
    </div>
  );
}
