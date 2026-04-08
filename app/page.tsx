"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, Globe, Camera, Zap, Plus, Hamburger, Brush, GraduationCap, MountainSnow, Landmark } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { projects, illustrations } from "@/data/projects";
import TextReveal from "@/components/TextReveal";
import EndeavorSection from "@/components/EndeavorSection";
import SearchAgent from "@/components/SearchAgent";
import LightBox from "@/components/LightBox";
import { useState } from "react";

export default function Home() {
  const [lightBox, setLightBox] = useState({ isOpen: false, initialIndex: 0 });

  const openLightBox = (index: number) => {
    setLightBox({ isOpen: true, initialIndex: index });
  };

  return (
    <main className="container" style={{ paddingTop: '15vh', paddingBottom: '10vh' }}>
      <div className="grid-layout">
        
        {/* Main Introduction */}
        <div style={{ gridColumn: '1 / -1', marginBottom: '8rem' }}>
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.15,
                },
              },
            }}
            style={{ fontSize: 'clamp(4rem, 8vw, 7rem)', lineHeight: 1.1, letterSpacing: '-0.03em', fontWeight: 700, display: 'flex', flexWrap: 'wrap', gap: '0.3em' }}
          >
            {["Ben", "Weeks."].map((word, idx) => (
              <motion.span 
                key={idx}
                variants={{
                  hidden: { opacity: 0, y: 40, rotateX: -60 },
                  visible: { opacity: 1, y: 0, rotateX: 0, transition: { type: "spring", damping: 15, stiffness: 100 } }
                }}
                style={{ display: 'inline-block', transformOrigin: "bottom" }}
              >
                {word}
              </motion.span>
            ))}
          </motion.div>
          <TextReveal delay={0.2}>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', lineHeight: 1.2, letterSpacing: '-0.02em', fontWeight: 500, marginTop: '1.5rem', color: 'var(--text-primary)', maxWidth: '1100px' }}>
              Independent Creative Leader — 20 years of experience in illustration, motion, and brand strategy.
            </h2>
          </TextReveal>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            style={{ marginTop: '4rem', display: 'flex', gap: '4rem', fontSize: '1.25rem' }}
            className="text-secondary"
          >
            <p>Toronto EST. 2005</p>
            <p>Clients include Pentagram, NYT, Canada Goose</p>
          </motion.div>
        </div>

        {/* Press & Awards Section */}
        <div style={{ gridColumn: '1 / -1', marginBottom: '8rem', padding: '3rem 0', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "0px 0px -100px 0px" }}
            transition={{ duration: 1 }}
          >
            <h3 style={{ fontSize: '1rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '2rem' }}>Selected Press & Awards</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4rem', alignItems: 'center', opacity: 0.7, filter: 'grayscale(100%)', mixBlendMode: 'luminosity' }}>
              <span style={{ fontSize: '1.5rem', fontWeight: 600, letterSpacing: '-0.02em' }}>The New York Times</span>
              <span style={{ fontSize: '1.5rem', fontWeight: 600, letterSpacing: '-0.02em' }}>Webby Awards</span>
              <span style={{ fontSize: '1.5rem', fontWeight: 600, letterSpacing: '-0.02em' }}>American Illustration</span>
              <span style={{ fontSize: '1.5rem', fontWeight: 600, letterSpacing: '-0.02em' }}>Applied Arts</span>
              <span style={{ fontSize: '1.5rem', fontWeight: 600, letterSpacing: '-0.02em' }}>Communication Arts</span>
            </div>
          </motion.div>
        </div>

        {/* Strategic Endeavor Vision - MOVED TO /CANVAS */}

        <div style={{ gridColumn: '1 / -1', marginBottom: '10rem' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 style={{ fontSize: '2.5rem', display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
              Discover my work <ArrowDownRight style={{ width: '2.5rem', height: '2.5rem', color: 'var(--accent)' }}/>
            </h2>
            <SearchAgent />
          </motion.div>
        </div>

        {/* Trusted By Logo Cloud */}
        <div style={{ gridColumn: '1 / -1', marginBottom: '8rem', borderTop: '1px solid var(--border-color)', paddingTop: '4rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem' }}>
            <p style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.2em', opacity: 0.5 }}>Selected Clients & Partners</p>
            <p className="text-secondary" style={{ fontSize: '0.9rem' }}>TRUSTED BY GLOBAL BRANDS</p>
          </div>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(5, 1fr)', 
            gap: '2rem',
            opacity: 0.9
          }}>
            {[
              "The New York Times", "Canada Goose", "Xbox", "Honda", "Wealthsimple",
              "Pentagram", "Landor", "Cossette", "McCann", "Microsoft", "BMO", "RBC"
            ].map((client) => (
              <div key={client} style={{ 
                padding: '1.5rem', 
                border: '1px solid var(--border-color)', 
                borderRadius: '12px', 
                fontSize: '1.1rem', 
                fontWeight: 600, 
                textAlign: 'center',
                backgroundColor: 'rgba(255,255,255,0.02)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '80px',
                letterSpacing: '-0.02em'
              }}>
                {client}
              </div>
            ))}
          </div>
        </div>

        {/* Design & Product Grid */}
        <div className="interactive-cursor-area" style={{ gridColumn: '1 / -1', marginBottom: '12rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '4rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '2rem' }}>
            <TextReveal><h2 style={{ fontSize: '3rem', fontWeight: 600 }}>Design & Product</h2></TextReveal>
            <p className="text-secondary" style={{ fontSize: '1.2rem', paddingBottom: '0.5rem' }}>01 — SELECTED WORKS</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '4rem' }}>
            {projects.filter(p => p.category.includes('Design') || p.category.includes('Strategy')).map((project) => (
              <Link key={project.slug} href={`/projects/${project.slug}`} style={{ textDecoration: 'none' }}>
                <motion.div 
                  initial={{ opacity: 0, scale: 0.98, y: 30 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                  className={project.isHighContrast ? "glare-fix-container" : ""}
                  style={{ aspectRatio: '16/10', backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-color)', borderRadius: '24px', padding: '3rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)', cursor: 'pointer', overflow: 'hidden', position: 'relative' }} 
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'scale(0.985) translateY(-5px)';
                    e.currentTarget.style.borderColor = 'var(--accent)';
                  }} 
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'scale(1) translateY(0)';
                    e.currentTarget.style.borderColor = 'var(--border-color)';
                  }}
                >
                  <div className="image-overlay-fix" style={{ position: 'absolute', inset: 0, zIndex: 1, transition: 'opacity 0.4s ease' }}>
                     {/* For cards without specific hero images, we use a placeholder color or gradient */}
                     <div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0) 100%)' }} />
                  </div>

                  <div style={{ position: 'relative', zIndex: 2, opacity: 0.8 }}>
                      {project.slug === 'weight-watchers' && <Hamburger style={{ width: '2rem', height: '2rem', color: 'var(--accent)' }} />}
                      {project.slug === 'wealthsimple' && <Brush style={{ width: '2rem', height: '2rem', color: 'var(--accent)' }} />}
                      {project.slug === 'canada-goose' && <MountainSnow style={{ width: '2rem', height: '2rem', color: 'var(--accent)' }} />}
                      {project.slug === 'saas-learning-platform' && <GraduationCap style={{ width: '2rem', height: '2rem', color: 'var(--accent)' }} />}
                      {project.slug === 'bmo-motion-designer' && <Landmark style={{ width: '2rem', height: '2rem', color: 'var(--accent)' }} />}
                    </div>

                  <div style={{ position: 'relative', zIndex: 2 }}>
                    <h3 style={{ fontSize: '2.5rem', fontWeight: 600, marginBottom: '0.5rem', letterSpacing: '-0.02em' }}>{project.title}</h3>
                    <p className="text-secondary" style={{ fontSize: '1.2rem', opacity: 0.8 }}>{project.role}</p>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>

        {/* Illustration & Motion Section */}
        <div className="interactive-cursor-area" style={{ gridColumn: '1 / -1', marginBottom: '12rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '4rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '2rem' }}>
            <TextReveal><h2 style={{ fontSize: '3rem', fontWeight: 600 }}>Illustration & Motion</h2></TextReveal>
            <p className="text-secondary" style={{ fontSize: '1.2rem', paddingBottom: '0.5rem' }}>02 — CRAFT & MOVEMENT</p>
          </div>
          
          {/* Main Illustration Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem', marginBottom: '4rem' }}>
            {illustrations.map((ill, i) => (
              <motion.div 
                key={ill.id}
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className={ill.isHighContrast ? "glare-fix-container" : ""}
                style={{ 
                  aspectRatio: '1/1', 
                  backgroundColor: 'rgba(255,255,255,0.03)', 
                  border: '1px solid var(--border-color)', 
                  borderRadius: '16px', 
                  overflow: 'hidden',
                  position: 'relative',
                  cursor: 'pointer',
                  transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--accent)';
                  const img = e.currentTarget.querySelector('img');
                  if (img) img.style.transform = 'scale(1.05)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border-color)';
                  const img = e.currentTarget.querySelector('img');
                  if (img) img.style.transform = 'scale(1)';
                }}
                onClick={() => openLightBox(i)}
              >
                <div className="image-overlay-fix" style={{ position: 'relative', width: '100%', height: '100%', transition: 'opacity 0.4s ease' }}>
                  <Image 
                    src={ill.src} 
                    alt={ill.title} 
                    fill 
                    style={{ 
                      objectFit: 'cover', 
                      objectPosition: ill.focalPoint ? `${ill.focalPoint.x}% ${ill.focalPoint.y}%` : 'center',
                      transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)' 
                    }}
                    unoptimized
                  />
                </div>
              </motion.div>
            ))}
          </div>

          <div style={{ textAlign: 'center' }}>
            <Link href="/temp-gallery" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', textDecoration: 'none', border: '1px solid var(--border-color)', padding: '0.75rem 1.5rem', borderRadius: '2rem', transition: 'all 0.3s ease' }} onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.color = 'var(--text-primary)'; }} onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border-color)'; e.currentTarget.style.color = 'var(--text-secondary)'; }}>
              <Plus size={18} /> View All 369 Scraped Images (Tool)
            </Link>
          </div>
        </div>

        {/* Footer / Archive Link */}
        <div style={{ gridColumn: '1 / -1', paddingTop: '10rem', borderTop: '1px solid var(--border-color)', textAlign: 'center' }}>
           <h3 style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>Looking for the archive?</h3>
           <p className="text-secondary" style={{ fontSize: '1.2rem', marginBottom: '3rem', maxWidth: '600px', margin: '0 auto 3rem' }}>
             Dive into 20 years of sketches, bad words, and letterpress experiments.
           </p>
           <Link href="/archive" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem', fontSize: '1.5rem', color: 'var(--accent)', textDecoration: 'none', fontWeight: 600 }}>
             View Full Archive <ArrowDownRight />
           </Link>
        </div>
        
      </div>

      <LightBox 
        isOpen={lightBox.isOpen} 
        onClose={() => setLightBox({ ...lightBox, isOpen: false })} 
        images={illustrations.map(ill => ill.src)}
        initialIndex={lightBox.initialIndex} 
      />

      <style jsx global>{`
        @media (prefers-color-scheme: dark) {
          .glare-fix-container .image-overlay-fix {
            opacity: 0.7;
            filter: brightness(0.9) contrast(1.1);
          }
          .glare-fix-container:hover .image-overlay-fix {
            opacity: 1;
            filter: brightness(1) contrast(1);
          }
        }
      `}</style>
    </main>
  );
}
