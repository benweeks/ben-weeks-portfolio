"use client";

import { motion } from "framer-motion";
import TextReveal from "./TextReveal";

export default function EndeavorSection() {
  return (
    <section style={{ gridColumn: '1 / -1', padding: '10rem 0', borderTop: '1px solid var(--border-color)' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '2rem' }}>
        
        {/* Left: The Framework */}
        <div style={{ gridColumn: '1 / 6' }}>
          <h2 style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--accent)', marginBottom: '2rem', fontWeight: 600 }}>Strategic Framework</h2>
          <div style={{ fontSize: '2.5rem', lineHeight: 1.2, fontWeight: 600, letterSpacing: '-0.02em' }}>
            <TextReveal>Strategic Visual Architecture</TextReveal>
            <TextReveal delay={0.1}>& Information Clarity</TextReveal>
          </div>
        </div>

        {/* Right: The Utility */}
        <div style={{ gridColumn: '7 / 13', display: 'flex', flexDirection: 'column', gap: '3rem' }}>
          <div>
            <p style={{ fontSize: '1.5rem', lineHeight: 1.5, color: 'var(--text-primary)', marginBottom: '2rem' }}>
              With 20 years of experience in <strong>brand storytelling and cross-market design</strong>, I specialize in the architecture of trust.
            </p>
            <p className="text-secondary" style={{ fontSize: '1.2rem', lineHeight: 1.6 }}>
              My work transforms dense, high-stakes information into transparent and intuitive experiences. From leading creative teams at scale to consulting for U.S. FinTech modernization, I design the visual systems that bridge the gap between complex institutions and public confidence.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', paddingTop: '3rem', borderTop: '1px solid var(--border-color)' }}>
            <div>
              <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '1rem', opacity: 0.5 }}>Proven Scale</h4>
              <p style={{ fontSize: '1rem', lineHeight: 1.4 }}>
                Visual systems deployed for BMO ($1.5T assets), RBC Investor Services, and Wealthsimple ($100B AUA).
              </p>
            </div>
            <div>
              <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '1rem', opacity: 0.5 }}>Network & Trust</h4>
              <p style={{ fontSize: '1rem', lineHeight: 1.4 }}>
                Endorsed by leaders at Adobe, Coca-Cola, and MoMA for a singular artistic vision and market sense.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
