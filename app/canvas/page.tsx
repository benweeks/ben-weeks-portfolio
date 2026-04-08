"use client";

import { motion } from "framer-motion";
import { FileText, Shield, Lightbulb, Users, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function CanvasPage() {
  return (
    <main className="container" style={{ padding: '10vh 0', maxWidth: '1000px' }}>
      <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '4rem', color: 'var(--text-secondary)', textDecoration: 'none' }}>
        <ArrowLeft size={18} /> Back to Public Site
      </Link>

      <section style={{ marginBottom: '8rem' }}>
        <h1 style={{ fontSize: '1.2rem', textTransform: 'uppercase', letterSpacing: '0.2em', opacity: 0.5, marginBottom: '2rem' }}>Private Design Canvas</h1>
        <h2 style={{ fontSize: '4rem', fontWeight: 700, lineHeight: 1.1, letterSpacing: '-0.04em', marginBottom: '2rem' }}>Independent Creative Leader</h2>
        <p style={{ fontSize: '1.8rem', lineHeight: 1.4, color: 'var(--text-secondary)' }}>
          Positioning: Modernizing U.S. financial product experiences through "Strategic Visual Architecture and Information Clarity."
        </p>
      </section>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '4rem', marginBottom: '8rem' }}>
        <div style={{ backgroundColor: 'rgba(255,255,255,0.02)', padding: '2.5rem', borderRadius: '24px', border: '1px solid var(--border-color)' }}>
          <Shield style={{ color: 'var(--accent)', marginBottom: '1.5rem' }} />
          <h3 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '1rem' }}>The Endeavor</h3>
          <p style={{ opacity: 0.7, lineHeight: 1.6 }}>To lead strategic design in the U.S. FinTech sector, specifically focused on creating "trust layers" between complex data and the customer terminal. Leveraging 20 years of depth with BMO, Wealthsimple, and RBC.</p>
        </div>

        <div style={{ backgroundColor: 'rgba(255,255,255,0.02)', padding: '2.5rem', borderRadius: '24px', border: '1px solid var(--border-color)' }}>
          <Lightbulb style={{ color: 'var(--accent)', marginBottom: '1.5rem' }} />
          <h3 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '1rem' }}>Core Value Props</h3>
          <ul style={{ opacity: 0.7, lineHeight: 1.8, paddingLeft: '1.2rem' }}>
            <li>Information Density Management</li>
            <li>Regulatory Clarity (Visual)</li>
            <li>Product Stewardship at Scale</li>
            <li>TN Visa Accessibility (Immediate)</li>
          </ul>
        </div>
      </div>

      <section style={{ marginBottom: '8rem', padding: '4rem', backgroundColor: 'var(--accent)', color: 'black', borderRadius: '32px' }}>
        <h3 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '1.5rem' }}>Strategic Files & Letters</h3>
        <div style={{ display: 'grid', gap: '1rem' }}>
          {['Letter of Recommendation - Khoi Vinh', 'Endorsement - James Sommerville', 'Strategic Overview - EB-1/NIW Draft'].map((file) => (
            <div key={file} style={{ display: 'flex', alignItems: 'center', gap: '1rem', backgroundColor: 'rgba(0,0,0,0.1)', padding: '1rem 1.5rem', borderRadius: '1rem', border: '1px solid rgba(0,0,0,0.1)' }}>
              <FileText size={20} />
              <span style={{ fontWeight: 600 }}>{file}</span>
            </div>
          ))}
        </div>
      </section>

      <section style={{ borderTop: '1px solid var(--border-color)', paddingTop: '4rem' }}>
        <h3 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '2rem' }}>AI Agent Brain / System Prompt</h3>
        <pre style={{ 
          backgroundColor: 'rgba(0,0,0,0.2)', 
          padding: '2rem', 
          borderRadius: '16px', 
          fontSize: '0.9rem', 
          lineHeight: '1.6', 
          color: 'var(--text-secondary)',
          whiteSpace: 'pre-wrap',
          fontFamily: 'monospace'
        }}>
          Independent Creative Leader — 20 years. Depth in FinTech. 
          Case study: BMO ($1.5T assets) - Trust Layer Design.
          U.S. Mobility: TN Visa processing at border. No sponsorship required.
        </pre>
      </section>
    </main>
  );
}
