"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function CustomCursor() {
  const [hasMouse, setHasMouse] = useState(true);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) {
       setHasMouse(false);
       return;
    }

    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;

      if (
        window.getComputedStyle(target).cursor === "pointer" || 
        target.tagName.toLowerCase() === "a" || 
        target.tagName.toLowerCase() === "button" ||
        target.closest('a') ||
        target.closest('button')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener("mousemove", updateMousePosition);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", updateMousePosition);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, []);

  if (!hasMouse) return null;

  return (
    <>
      {/* Revert back to 100% custom dot cursor on all components */}
      <style dangerouslySetInnerHTML={{__html: `* { cursor: none !important; }`}} />
      
      <motion.div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          // Base size 60px scaled down to 20px (0.33 scale)
          // This keeps it high-res on 4K/Retina displays
          width: "60px",
          height: "60px",
          borderRadius: "50%",
          backgroundColor: "var(--accent)", 
          pointerEvents: "none",
          zIndex: 99999,
          mixBlendMode: "difference",
          willChange: "transform",
          border: "none",
          overflow: "visible", // Ensure no clipping
        }}
        initial={{ scale: 0.33 }}
        animate={{
          x: mousePosition.x - 30, // Centering 60px circle
          y: mousePosition.y - 30,
          scale: isHovering ? 1.5 : 0.33, // 1.5x of 60px = 90px wide on hover
          background: isHovering ? "rgba(255,255,255,0)" : "var(--accent)", 
          boxShadow: isHovering ? "0 0 0 1px var(--accent)" : "0 0 0 0px var(--accent)"
        }}
        transition={{ type: "spring", stiffness: 450, damping: 30, mass: 0.4 }}
      />
    </>
  );
}
