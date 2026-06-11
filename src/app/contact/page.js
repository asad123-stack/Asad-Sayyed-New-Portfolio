'use client';

import React, { useState, useEffect, useRef } from 'react';
import styles from './page.module.css';
import { personalInfo, contactChannels } from '@/lib/data';

// Custom vector icons matching Tabler
function MailIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  );
}

function LinkedInIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function GitHubIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  );
}

function InstagramIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function InfoIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="16" x2="12" y2="12" />
      <line x1="12" y1="8" x2="12.01" y2="8" />
    </svg>
  );
}

// Icon mapper
function ChannelIcon({ name, className }) {
  const n = name.toUpperCase();
  if (n.includes('EMAIL')) return <MailIcon className={className} />;
  if (n.includes('LINKEDIN')) return <LinkedInIcon className={className} />;
  if (n.includes('GITHUB')) return <GitHubIcon className={className} />;
  if (n.includes('INSTAGRAM')) return <InstagramIcon className={className} />;
  return <MailIcon className={className} />;
}

// Helper to wrap sections with intersection observer animations
function AnimatedWrapper({ children, className = '', threshold = 0.15, ...props }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        setVisible(true);
      }
    }, { threshold });

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);

  return (
    <div 
      ref={ref} 
      className={`${styles.section} ${visible ? styles.visible : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export default function Contact() {
  const [todayDate, setTodayDate] = useState('');
  const [latencyVisible, setLatencyVisible] = useState(false);
  const latencyRef = useRef(null);

  // Target percentages for latency visualization
  const latencyBars = [
    { label: "Email", target: 80, time: "< 24 hrs", accentClass: styles.barAmber },
    { label: "LinkedIn", target: 95, time: "< 12 hrs", accentClass: styles.barBlue, badge: "fastest" },
    { label: "GitHub", target: 45, time: "2–3 days", accentClass: styles.barPurple },
    { label: "Instagram", target: 25, time: "varies", accentClass: styles.barPink }
  ];

  useEffect(() => {
    // Dynamically render today's date on mount
    const formatted = new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    }).toUpperCase();
    setTodayDate(formatted);
  }, []);

  // IntersectionObserver for latency progress bars
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        setLatencyVisible(true);
      }
    }, { threshold: 0.3 });

    if (latencyRef.current) observer.observe(latencyRef.current);
    return () => observer.disconnect();
  }, []);

  const openLink = (url) => {
    if (typeof window !== 'undefined') {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <main className={styles.container}>
      <div className={styles.contentWrapper}>
        
        {/* SECTION 1 — HERO: SIGNAL HEADER */}
        <section className={styles.heroSection}>
          <div className={styles.heroLeft}>
            <span className={styles.eyebrow}>OPEN CHANNEL &middot; EST. 2024</span>
            <h1 className={styles.title}>
              Let's Build<br />Something<span className={styles.dotAmber}>.</span>
            </h1>
            <p className={styles.subtitle}>
              I respond within 24 hours. No gatekeeping, no cold templates.
            </p>
          </div>

          <div className={styles.heroRight}>
            <div className={styles.statusBoard}>
              <div className={styles.boardHeader}>
                <span className={styles.greenPulse} />
                <span className={styles.boardTitle}>SIGNAL STATUS &middot; LIVE</span>
              </div>
              <div className={styles.boardBody}>
                {personalInfo.availability.map((avail, idx) => {
                  let label = "ENGAGEMENTS";
                  if (avail.toLowerCase().includes('intern')) label = "INTERNSHIPS";
                  else if (avail.toLowerCase().includes('collab')) label = "RESEARCH COLLAB";
                  else if (avail.toLowerCase().includes('mun')) label = "MUN INVITATIONS";

                  return (
                    <div key={idx} className={styles.boardRow}>
                      <span className={styles.boardLabel}>{label}</span>
                      <span className={styles.acceptBadge}>ACCEPTING</span>
                    </div>
                  );
                })}
              </div>
              <div className={styles.boardFooter}>
                LAST UPDATED: {todayDate || 'PENDING'}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2 — THE TRANSMISSION GRID */}
        <AnimatedWrapper className={styles.gridSection} threshold={0.15}>
          <div className={styles.transmissionGrid}>
            {contactChannels.map((channel, idx) => (
              <div 
                key={idx}
                onClick={() => openLink(channel.url)}
                className={`${styles.transmissionCard} ${
                  channel.accent === 'amber' ? styles.hoverAmber :
                  channel.accent === 'blue' ? styles.hoverBlue :
                  channel.accent === 'purple' ? styles.hoverPurple :
                  styles.hoverPink
                }`}
                style={{ '--i': idx }}
              >
                <div className={styles.cardHeader}>
                  <ChannelIcon name={channel.name} className={styles.channelIcon} />
                  <span className={styles.openTag}>
                    OPEN <span className={styles.arrowIcon}>↗</span>
                  </span>
                </div>
                
                <h3 className={styles.cardTitle}>{channel.name}</h3>
                <span className={styles.cardHandle}>{channel.handle}</span>
                
                <div className={styles.cardDivider} />
                
                <p className={styles.cardDescriptor}>
                  {channel.descriptor}
                </p>
              </div>
            ))}
          </div>
        </AnimatedWrapper>

        {/* SECTION 3 — PREFERRED STACK CONTACT NOTE */}
        <AnimatedWrapper className={styles.noteSection} threshold={0.25}>
          <div className={styles.infoBanner}>
            <InfoIcon className={styles.infoIcon} />
            <p className={styles.infoText}>
              Prefer async? Email is monitored daily. For urgent collabs, LinkedIn DMs get a same-day reply.
            </p>
          </div>
        </AnimatedWrapper>

        {/* SECTION 4 — RESPONSE TIME VISUALIZER */}
        <div ref={latencyRef}>
          <AnimatedWrapper className={styles.latencySection} threshold={0.3}>
            <span className={styles.latencyOverline}>RESPONSE LATENCY</span>
            <div className={styles.latencyBarsContainer}>
              {latencyBars.map((bar, idx) => (
                <div key={idx} className={styles.latencyRow}>
                  <div className={styles.latencyHeader}>
                    <span className={styles.latencyLabel}>
                      {bar.label}
                      {bar.badge && <span className={styles.fastestBadge}>fastest</span>}
                    </span>
                    <span className={styles.latencyTime}>{bar.time}</span>
                  </div>
                  <div className={styles.progressBackground}>
                    <div 
                      className={`${styles.progressBar} ${bar.accentClass}`}
                      style={{ width: latencyVisible ? `${bar.target}%` : '0%' }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </AnimatedWrapper>
        </div>

        {/* SECTION 5 — THE SIGNATURE */}
        <AnimatedWrapper className={styles.signatureSection} threshold={0.5}>
          <div className={styles.signatureContainer}>
            <div className={styles.dividerRow}>
              <div className={styles.sigLine} />
              <svg className={styles.diamondSvg} viewBox="0 0 10 10">
                <polygon points="5,1 9,5 5,9 1,5" fill="#C9A84C" />
              </svg>
              <div className={styles.sigLine} />
            </div>

            <blockquote className={styles.sigQuote}>
              &ldquo;But only in their dreams can men be truly free.&rdquo;
            </blockquote>

            <div className={styles.sigAuthorRow}>
              <span className={styles.sigAuthor}>&mdash; Carpe Diem.</span>
            </div>

            <div className={styles.dividerRow} style={{ marginTop: '2.5rem' }}>
              <div className={styles.sigLine} />
            </div>

            <div className={styles.sigFooter}>
              asad@portfolio &middot; contact open
            </div>
          </div>
        </AnimatedWrapper>

      </div>
    </main>
  );
}
