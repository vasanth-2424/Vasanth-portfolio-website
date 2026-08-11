import { useState, useEffect } from "react";
import { motion } from "motion/react";

export function CursorGlow() {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      
      // Check if hovering over clickable element
      const target = e.target as HTMLElement;
      const clickable = target.closest("button, a, input, textarea, [role='button'], .cursor-pointer");
      setIsHovered(!!clickable);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden hidden md:block">
      {/* Primary Ambient Glow */}
      <motion.div
        className="absolute w-[450px] h-[450px] rounded-full bg-[#5850E5]/15 blur-[120px] pointer-events-none"
        animate={{
          x: mousePosition.x - 225,
          y: mousePosition.y - 225,
          scale: isHovered ? 1.3 : 1,
        }}
        transition={{
          type: "spring",
          damping: 25,
          stiffness: 120,
          mass: 0.5,
        }}
      />
      {/* Small Precise Cursor Dot */}
      <motion.div
        className="absolute w-4 h-4 rounded-full bg-[#5850E5]/40 border border-[#5850E5]/60 pointer-events-none backdrop-blur-sm shadow-[0_0_15px_#5850E5]"
        animate={{
          x: mousePosition.x - 8,
          y: mousePosition.y - 8,
          scale: isHovered ? 2.5 : 1,
          opacity: isHovered ? 0.8 : 0.4
        }}
        transition={{
          type: "spring",
          damping: 30,
          stiffness: 300,
          mass: 0.2,
        }}
      />
    </div>
  );
}
