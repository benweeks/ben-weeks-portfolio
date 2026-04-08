"use client";

import { ExternalLink, Camera, Video, Pen, Copy } from "lucide-react";
import { useState } from "react";

export default function Footer() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText("ben@benweeks.ca");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer style={{ 
      padding: '8rem 0 4rem', 
      borderTop: '1px solid var(--border-color)',
      marginTop: '10rem',
      backgroundColor: 'var(--bg-color)'
    }} className="container">
      <div className="grid-layout" style={{ gap: '4rem' }}>
        
        {/* Left Column */}
        <div style={{ gridColumn: 'span 6' }}>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 600, marginBottom: '4rem' }}>Ben Weeks</h2>
          <p style={{ fontSize: '0.8rem', opacity: 0.5, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
            © BEN WEEKS 2005—2026, ALL RIGHTS RESERVED.
          </p>
        </div>

        {/* Right Column */}
        <div style={{ gridColumn: 'span 6' }}>
          <div style={{ marginBottom: '4rem' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 500, marginBottom: '1.5rem', opacity: 0.8 }}>Let's Connect</h3>
            <button 
              onClick={copyEmail}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.75rem',
                backgroundColor: '#ff7f5c',
                color: 'black',
                padding: '0.75rem 1.75rem',
                borderRadius: '2rem',
                border: 'none',
                fontSize: '1.1rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'transform 0.2s ease',
                position: 'relative'
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
            >
              ben@benweeks.ca <Copy size={18} />
              {copied && <span style={{ fontSize: '0.8rem', position: 'absolute', bottom: '-2.5rem', left: '50%', transform: 'translateX(-50%)', opacity: 0.8 }}>Copied!</span>}
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <p style={{ fontSize: '0.8rem', opacity: 0.5, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Links</p>
            
            <a href="https://linkedin.com/in/benweeks" target="_blank" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none', color: 'inherit', fontSize: '1.1rem', opacity: 0.8 }}>
              <ExternalLink size={20} /> Linkedin
            </a>
            <a href="https://instagram.com/benweeks" target="_blank" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none', color: 'inherit', fontSize: '1.1rem', opacity: 0.8 }}>
              <Camera size={20} /> Instagram
            </a>
            <a href="https://vimeo.com/benweeks" target="_blank" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none', color: 'inherit', fontSize: '1.1rem', opacity: 0.8 }}>
              <Video size={20} /> Vimeo - Motion Portfolio
            </a>
            <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none', color: 'inherit', fontSize: '1.1rem', opacity: 0.8 }}>
              <Pen size={20} /> Drawing Upgrade (Guidebook)
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
