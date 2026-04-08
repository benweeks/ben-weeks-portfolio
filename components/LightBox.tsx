"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState, useCallback } from "react";

interface LightBoxProps {
  isOpen: boolean;
  onClose: () => void;
  images: string[];
  initialIndex: number;
}

export default function LightBox({ isOpen, onClose, images, initialIndex }: LightBoxProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  const currentImage = images[currentIndex] || "";
  const isLightImage = currentImage.includes("wilfred_laurier_university") || 
                       currentImage.includes("tung") || // Tung stationery is often white-backed
                       currentImage.endsWith(".png"); // Heuristically, many PNGs in this set expect white

  useEffect(() => {
    if (isOpen) {
      setCurrentIndex(initialIndex);
    }
  }, [isOpen, initialIndex]);

  const onNext = useCallback((e?: React.MouseEvent) => {
    e?.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % images.length);
  }, [images.length]);

  const onPrev = useCallback((e?: React.MouseEvent) => {
    e?.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  }, [images.length]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNext();
      if (e.key === "ArrowLeft") onPrev();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose, onNext, onPrev]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ 
            opacity: 1,
            backgroundColor: isLightImage ? "var(--bg-tone, #f0f0f0)" : "rgba(0, 0, 0, 0.98)" 
          }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            zIndex: 9999,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "zoom-out",
          }}
          onClick={onClose}
        >
          {/* Tone logic for light images */}
          <style jsx>{`
            :root {
              --bg-tone: #f4f4f4;
            }
            @media (prefers-color-scheme: dark) {
              :root {
                --bg-tone: #1a1a1a;
              }
              .dim-glare {
                filter: brightness(0.85) contrast(1.05);
                transition: filter 0.3s ease;
              }
              .dim-glare:hover {
                filter: brightness(1) contrast(1);
              }
            }
          `}</style>

          {/* Navigation Controls */}
          {images.length > 1 && (
            <>
              <button
                onClick={onPrev}
                style={{
                  position: "absolute",
                  left: "2rem",
                  background: "none",
                  border: "none",
                  color: isLightImage ? "black" : "white",
                  cursor: "pointer",
                  padding: "1rem",
                  zIndex: 10000,
                  opacity: 0.5,
                  transition: 'all 0.3s ease'
                }}
                className="hover-opacity"
              >
                <ChevronLeft size={60} strokeWidth={1} />
              </button>
              <button
                onClick={onNext}
                style={{
                  position: "absolute",
                  right: "2rem",
                  background: "none",
                  border: "none",
                  color: isLightImage ? "black" : "white",
                  cursor: "pointer",
                  padding: "1rem",
                  zIndex: 10000,
                  opacity: 0.5,
                  transition: 'all 0.3s ease'
                }}
                className="hover-opacity"
              >
                <ChevronRight size={60} strokeWidth={1} />
              </button>
            </>
          )}

          <motion.div
            key={currentIndex}
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className={isLightImage ? "dim-glare" : ""}
            style={{
              position: "relative",
              width: "85vw",
              height: "85vh",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={images[currentIndex]}
              alt={`Fullscreen ${currentIndex}`}
              fill
              style={{ objectFit: "contain" }}
              unoptimized
            />
          </motion.div>

          <button
            onClick={onClose}
            style={{
              position: "absolute",
              top: "2rem",
              right: "2.5rem",
              background: "none",
              border: "none",
              color: isLightImage ? "black" : "white",
              cursor: "pointer",
              padding: "0.5rem",
              zIndex: 10000,
              transition: 'all 0.3s ease'
            }}
          >
            <X size={40} strokeWidth={1.5} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
