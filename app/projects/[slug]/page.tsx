"use client";

import { use } from "react";
import { getProjectBySlug } from "@/data/projects";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import LightBox from "@/components/LightBox";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  // Unwrap params using React.use for Next.js 15+ compatibility
  const resolvedParams = use(params);
  const project = getProjectBySlug(resolvedParams.slug);
  const router = useRouter();
  const [lightBox, setLightBox] = useState({ isOpen: false, initialIndex: 0 });

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // If LightBox is NOT open, Escape goes back home
      if (e.key === "Escape" && !lightBox.isOpen) {
        router.push('/');
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightBox.isOpen, router]);

  if (!project) return <div>Project not found</div>;

  const openLightBox = (index: number) => {
    setLightBox({ isOpen: true, initialIndex: index });
  };

  return (
    <main className="container" style={{ paddingTop: '15vh', paddingBottom: '10vh' }}>
      <div className="grid-layout">
        <div style={{ gridColumn: '1 / -1', marginBottom: '2rem' }}>
          <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', opacity: 0.7, transition: 'opacity 0.2s', textDecoration: 'none' }}>
            <ArrowLeft style={{ width: '1rem', height: '1rem' }} /> Back to home
          </Link>
        </div>

        <div style={{ gridColumn: '1 / 10', marginBottom: '6rem' }}>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            {project.title}
          </motion.h1>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            style={{ marginTop: '2rem', display: 'flex', gap: '3rem', fontSize: '1.25rem', paddingTop: '2rem', borderTop: '1px solid var(--border-color)' }}
            className="text-secondary"
          >
            <div>
              <strong style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '0.5rem', fontWeight: 600 }}>Role</strong>
              {project.role}
            </div>
            <div>
              <strong style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '0.5rem', fontWeight: 600 }}>Client</strong>
              {project.client}
            </div>
            <div>
              <strong style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '0.5rem', fontWeight: 600 }}>Year</strong>
              {project.year}
            </div>
          </motion.div>
        </div>

        {/* Modular Sections Renderer */}
        <div style={{ gridColumn: '1 / -1', display: 'flex', flexDirection: 'column', gap: '8rem' }}>
          {project.sections.map((section, idx) => {
            if (section.type === 'intro' || section.type === 'text') {
              return (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                  style={{ gridColumn: '1 / 9', maxWidth: '800px', fontSize: section.type === 'intro' ? '1.75rem' : '1.25rem', lineHeight: 1.6, color: section.type === 'intro' ? 'var(--text-primary)' : 'var(--text-secondary)' }}
                >
                  <p>{section.content}</p>
                </motion.div>
              );
            }

            if (section.type === 'image') {
              const isGrid = section.layout === 'grid' && section.src && section.src.length > 1;
              return (
                <div 
                  key={idx} 
                  style={{ 
                    display: 'grid', 
                    gridTemplateColumns: isGrid ? 'repeat(2, 1fr)' : '1fr', 
                    gap: '2rem',
                    width: section.layout === 'contained' ? '80%' : '100%',
                    margin: section.layout === 'contained' ? '0 auto' : '0'
                  }}
                >
                  {section.src?.map((image, imgIdx) => (
                    <motion.div 
                      key={imgIdx}
                      initial={{ opacity: 0, scale: 0.98, y: 30 }}
                      whileInView={{ opacity: 1, scale: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: imgIdx * 0.1 }}
                      className={project.isHighContrast ? "glare-fix-container" : ""}
                      style={{ 
                        aspectRatio: isGrid ? '1/1' : '16/9', 
                        borderRadius: '32px', 
                        overflow: 'hidden', 
                        border: '1px solid var(--border-color)',
                        position: 'relative'
                      }}
                    >
                      <div className="image-overlay-fix" style={{ position: 'relative', width: '100%', height: '100%', transition: 'opacity 0.4s ease' }}>
                        <Image src={image} alt={`Project image ${imgIdx}`} fill style={{ objectFit: 'cover' }} unoptimized />
                      </div>
                    </motion.div>
                  ))}
                  {section.caption && <p style={{ gridColumn: '1 / -1', textAlign: 'center', opacity: 0.5, fontSize: '0.9rem' }}>{section.caption}</p>}
                </div>
              );
            }

            if (section.type === 'video') {
              return (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  style={{ 
                    aspectRatio: '16/9', 
                    borderRadius: '40px', 
                    overflow: 'hidden', 
                    background: 'black',
                    border: '1px solid var(--border-color)'
                  }}
                >
                  {section.videoType === 'vimeo' ? (
                    <iframe 
                      src={`https://player.vimeo.com/video/${section.videoId}?h=0&title=0&byline=0&portrait=0`} 
                      style={{ width: '100%', height: '100%' }} 
                      frameBorder="0" 
                      allow="autoplay; fullscreen; picture-in-picture" 
                      allowFullScreen
                    ></iframe>
                  ) : (
                    <video src={section.videoId} controls style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  )}
                </motion.div>
              );
            }

            if (section.type === 'spacer') {
              return <div key={idx} style={{ height: '5rem' }} />;
            }

            return null;
          })}
        </div>
      </div>

      <LightBox 
        isOpen={lightBox.isOpen} 
        onClose={() => setLightBox({ ...lightBox, isOpen: false })} 
        images={project.sections.filter(s => s.type === 'image').flatMap(s => s.src || [])}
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
