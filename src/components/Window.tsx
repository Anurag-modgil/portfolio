import { ReactNode, useState, useRef, useEffect } from "react";

interface WindowProps {
  title: string;
  children: ReactNode;
  className?: string;
  isOverlay?: boolean;
  zIndex?: number;
  offset?: { x: number; y: number };
  onClose?: () => void;
  onFocus?: () => void;
}

export function Window({ 
  title, 
  children, 
  className = "", 
  isOverlay = false,
  zIndex = 10,
  offset = { x: 0, y: 0 },
  onClose,
  onFocus,
}: WindowProps) {
  const [position, setPosition] = useState({ x: offset.x, y: offset.y });
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const windowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isDragging) return;

    const handleMouseMove = (e: MouseEvent) => {
      const deltaX = e.clientX - dragStart.current.x;
      const deltaY = e.clientY - dragStart.current.y;
      setPosition({
        x: position.x + deltaX,
        y: position.y + deltaY,
      });
      dragStart.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging, position]);

  // Touch support
  useEffect(() => {
    if (!isDragging) return;

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length !== 1) return;
      const touch = e.touches[0];
      const deltaX = touch.clientX - dragStart.current.x;
      const deltaY = touch.clientY - dragStart.current.y;
      setPosition({
        x: position.x + deltaX,
        y: position.y + deltaY,
      });
      dragStart.current = { x: touch.clientX, y: touch.clientY };
    };

    const handleTouchEnd = () => {
      setIsDragging(false);
    };

    document.addEventListener("touchmove", handleTouchMove, { passive: false });
    document.addEventListener("touchend", handleTouchEnd);

    return () => {
      document.removeEventListener("touchmove", handleTouchMove);
      document.removeEventListener("touchend", handleTouchEnd);
    };
  }, [isDragging, position]);

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    onFocus?.();
    setIsDragging(true);
    dragStart.current = { x: e.clientX, y: e.clientY };
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length !== 1) return;
    onFocus?.();
    setIsDragging(true);
    dragStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const overlayStyles = isOverlay ? {
    position: 'fixed' as const,
    top: `calc(50% + ${position.y}px)`,
    left: `calc(50% + ${position.x}px)`,
    transform: 'translate(-50%, -50%)',
    zIndex,
    maxHeight: '80vh',
    maxWidth: '90vw',
    width: 'auto',
    minWidth: '300px',
  } : {};

  return (
    <div 
      ref={windowRef}
      className={`window ${isOverlay ? 'window-overlay' : ''} ${className}`}
      style={overlayStyles}
      onMouseDown={onFocus}
    >
      <div 
        className="window-titlebar cursor-move select-none"
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
      >
        <div className="window-buttons">
          <button 
            className="window-button window-button-close" 
            onClick={(e) => {
              e.stopPropagation();
              onClose?.();
            }}
            aria-label="Close"
          />
          <div className="window-button window-button-minimize" />
          <div className="window-button window-button-maximize" />
        </div>
        <span className="window-title">{title}</span>
        <div className="w-12" /> {/* Spacer for centering */}
      </div>
      <div className={`window-content ${isOverlay ? 'overflow-auto max-h-[calc(80vh-40px)]' : ''}`}>
        {children}
      </div>
    </div>
  );
}
