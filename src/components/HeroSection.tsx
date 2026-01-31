import { useState, useEffect } from "react";

export function HeroSection() {
  const [displayText, setDisplayText] = useState("");
  const fullText = "I'm a Creative Developer";
  
  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      if (i <= fullText.length) {
        setDisplayText(fullText.slice(0, i));
        i++;
      } else {
        clearInterval(timer);
      }
    }, 100);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="text-center py-8">
      <div className="inline-block border-[4px] border-foreground p-8 bg-card shadow-pixel">
        <div className="w-32 h-32 mx-auto mb-6 border-[3px] border-foreground bg-accent/30 flex items-center justify-center">
          <span className="text-6xl">👾</span>
        </div>
        
        <h1 className="pixel-heading pixel-heading-lg mb-4">
          Hello.
        </h1>
        
        <div className="h-8 flex items-center justify-center">
          <span className="pixel-heading pixel-heading-md">
            {displayText}
            <span className="inline-block w-3 h-5 bg-foreground ml-1 animate-blink" />
          </span>
        </div>
        
        <p className="pixel-text mt-6 max-w-md mx-auto">
          Welcome to my pixel-perfect portfolio. 
          Explore using the icons or chat with me in the terminal below!
        </p>
      </div>
    </div>
  );
}
