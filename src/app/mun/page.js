'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import styles from './page.module.css';
import MunVisual from '@/components/MunVisual';
import CommitteeWeb from '@/components/CommitteeWeb';
import { chairs, awards, munPhilosophy, ocEntries, outreachSchools, laGrandeProject } from '@/lib/data';

// Helper to wrap sections with intersection observer animations
function AnimatedSection({ children, className = '', ...props }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        setVisible(true);
      }
    }, { threshold: 0.15 });

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={ref} 
      className={`${styles.section} ${visible ? styles.visible : ''} ${className}`}
      {...props}
    >
      {children}
    </section>
  );
}

// Live numeric counter component using requestAnimationFrame
function Counter({ value, duration = 1500 }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);
  const [triggered, setTriggered] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !triggered) {
        setTriggered(true);
        let start = 0;
        const end = parseInt(value, 10);
        if (start === end) return;

        let startTime = null;
        const animate = (timestamp) => {
          if (!startTime) startTime = timestamp;
          const progress = Math.min((timestamp - startTime) / duration, 1);
          setCount(Math.floor(progress * (end - start) + start));
          if (progress < 1) {
            requestAnimationFrame(animate);
          } else {
            setCount(end); // ensure exact count at the end
          }
        };
        requestAnimationFrame(animate);
      }
    }, { threshold: 0.1 });

    if (elementRef.current) observer.observe(elementRef.current);
    return () => observer.disconnect();
  }, [value, triggered, duration]);

  return <span ref={elementRef} className={styles.statNum}>{count}</span>;
}

export default function MUN() {

  // Generate dots for the concentric semicircular General Assembly seating diagram
  const generateSeats = () => {
    const seats = [];
    const centerX = 480;
    const centerY = 390;
    const radiuses = [160, 210, 260, 310, 360];
    const dotCount = [18, 24, 30, 36, 42];
    
    radiuses.forEach((r, arcIdx) => {
      const count = dotCount[arcIdx];
      for (let i = 0; i <= count; i++) {
        const angle = 195 + (i / count) * 150; // Spread across a semicircular arc
        const rad = (angle * Math.PI) / 180;
        const x = centerX + r * Math.cos(rad);
        const y = centerY + r * Math.sin(rad);
        
        // Circular sweep animation delays based on angle
        const delay = ((i / count) * 2 + arcIdx * 0.15).toFixed(2);
        
        seats.push({ x, y, delay, id: `seat-${arcIdx}-${i}` });
      }
    });
    return seats;
  };

  const seats = generateSeats();





  // Helper to fetch committee-specific color badge styling
  const getCommitteeColor = (commName) => {
    if (!commName) return '#C9A84C';
    const name = commName.toUpperCase();
    if (name.includes('UNSC')) return '#EF4444'; // Red
    if (name.includes('ECOSOC')) return '#3B82F6'; // Blue
    if (name.includes('WHO')) return '#10B981'; // Green
    return '#C9A84C'; // Gold
  };

  return (
    <main className={styles.container}>
      {/* SECTION 1 — HERO: THE ASSEMBLY HALL */}
      <section className={styles.heroSection}>
        {/* UN emblem rotating vector */}
        <div className={styles.unEmblemContainer}>
          <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="50" cy="50" r="45" />
            <circle cx="50" cy="50" r="32" />
            <circle cx="50" cy="50" r="18" />
            <ellipse cx="50" cy="50" rx="45" ry="12" />
            <ellipse cx="50" cy="50" rx="45" ry="24" />
            <ellipse cx="50" cy="50" rx="12" ry="45" />
            <ellipse cx="50" cy="50" rx="24" ry="45" />
            <line x1="5" y1="50" x2="95" y2="50" />
            <line x1="50" y1="5" x2="50" y2="95" />
            {/* Simple Wreath paths left/right */}
            <path d="M22 65 C 10 50, 10 25, 30 18" strokeWidth="2" />
            <path d="M78 65 C 90 50, 90 25, 70 18" strokeWidth="2" />
          </svg>
        </div>

        {/* Assembly Hall seating diagram dots */}
        <svg className={styles.seatingDiagram} viewBox="0 0 960 400" preserveAspectRatio="xMidYMid slice">
          {seats.map((seat) => (
            <circle
              key={seat.id}
              cx={seat.x}
              cy={seat.y}
              r="2.5"
              className={styles.seatDot}
              style={{ animationDelay: `${seat.delay}s` }}
            />
          ))}
        </svg>

        <div className={styles.heroContent}>
          <span className={styles.heroEyebrow}>Diplomatic Protocol</span>
          <h1 className={styles.heroTitle}>DIPLOMATIC RECORD</h1>
          <p className={styles.heroSubtitle}>
            Model United Nations &middot; 17 Engagements &middot; 9 Conferences
          </p>
          <div className={styles.heroGoldLine} />
        </div>
      </section>

      {/* SECTION 2 — LIVE STATS BAR */}
      <section className={styles.statsSection}>
        <div className={styles.statsContainer}>
          <div className={styles.statItem}>
            <Counter value="9" />
            <div className={styles.statLabelRow}>
              <span className={styles.statIcon}>🏢</span>
              <span>Conferences</span>
            </div>
          </div>
          <div className={styles.statItem}>
            <Counter value="10" />
            <div className={styles.statLabelRow}>
              <span className={styles.statIcon}>🔨</span>
              <span>Chairs Held</span>
            </div>
          </div>
          <div className={styles.statItem}>
            <Counter value="7" />
            <div className={styles.statLabelRow}>
              <span className={styles.statIcon}>🏆</span>
              <span>Laurels &amp; Awards</span>
            </div>
          </div>
          <div className={styles.statItem}>
            <Counter value="3" />
            <div className={styles.statLabelRow}>
              <span className={styles.statIcon}>🏫</span>
              <span>Schools Trained</span>
            </div>
          </div>
        </div>
      </section>



      {/* SECTION 3 — THE COMMITTEE WEB */}
      <AnimatedSection className={styles.mapSection}>
        <div className={styles.webHeader}>
          <div className={styles.webOverline} />
          <h2 className={styles.webTitle}>THE COMMITTEE WEB</h2>
          <p className={styles.webSubtitle}>
            A network of every diplomatic engagement &mdash; hover to explore
          </p>
        </div>
        <CommitteeWeb />
      </AnimatedSection>

      {/* SECTION 4 — ORGANIZING COMMITTEE ROLES (TIER 1) */}
      <AnimatedSection className={styles.ocSection}>
        <h2 className={styles.ocSectionTitle}>Organizing Committee &amp; Command</h2>
        <div className={styles.timelineRow}>
          {ocEntries.map((entry, idx) => (
            <div key={idx} className={styles.ocCard} style={{ '--i': idx }}>
              <span className={styles.flagBadge}>🇮🇳</span>
              <h3 className={styles.ocRoleTitle}>{entry.role}</h3>
              <p className={styles.ocMeta}>{entry.institution}</p>
            </div>
          ))}
        </div>
      </AnimatedSection>

      {/* SECTION 5 — CHAIRING RECORD (TIER 2) — "THE DAIS" */}
      <AnimatedSection className={styles.daisSection}>
        <div className={styles.daisHeaderRow}>
          <h2 className={styles.daisTitle}>The Dais</h2>
          <span className={styles.chairStamp}>Chair Stamp</span>
        </div>

        <div className={styles.chairGrid}>
          {chairs.slice(0, 6).map((chair, idx) => {
            const committeeColor = getCommitteeColor(chair.committee);
            return (
              <div 
                key={idx} 
                className={styles.dossierCard}
                style={{ '--i': idx }}
              >
                <div className={styles.dossierHeader}>
                  <h3 className={styles.dossierTitle}>{chair.conference}</h3>
                  <span className={styles.dossierYear}>{chair.year}</span>
                </div>
                <div className={styles.dossierMeta}>
                  <span>🇮🇳</span>
                  <span>{chair.role}</span>
                  <span 
                    className={styles.committeeBadge}
                    style={{ 
                      color: committeeColor, 
                      borderColor: committeeColor + '30',
                      backgroundColor: committeeColor + '10',
                      border: '1px solid'
                    }}
                  >
                    {chair.committee}
                  </span>
                </div>
                <span className={styles.agendaLabel}>AGENDA / INSTRUCTIONS</span>
                <p className={styles.agendaText}>
                  Brokering international alignment on high-stakes geopolitical matters under formal UN Rules of Procedure.
                </p>
              </div>
            );
          })}
        </div>
      </AnimatedSection>

      {/* SECTION 6 — AWARDS WALL (TIER 3) */}
      <AnimatedSection className={styles.awardsSection}>
        <div className={styles.awardsHeader}>
          <div className={styles.awardsLine} />
          <h2 className={styles.awardsTitle}>Honours Board</h2>
          {/* Small UN emblem centered */}
          <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5" className={styles.emblemSmall}>
            <circle cx="50" cy="50" r="45" />
            <ellipse cx="50" cy="50" rx="45" ry="15" />
            <ellipse cx="50" cy="50" rx="15" ry="45" />
            <line x1="5" y1="50" x2="95" y2="50" />
            <line x1="50" y1="5" x2="50" y2="95" />
            <path d="M22 65 C 10 50, 10 25, 30 18" strokeWidth="2" />
            <path d="M78 65 C 90 50, 90 25, 70 18" strokeWidth="2" />
          </svg>
          <div className={styles.awardsLine} />
        </div>

        <div className={styles.awardsGrid}>
          {awards.slice(0, 6).map((award, idx) => {
            const isTrophy = award.type === 'amber';
            return (
              <div 
                key={idx} 
                className={`${styles.plaqueCard} ${isTrophy ? styles.plaqueGold : styles.plaqueSilver}`}
                style={{ '--i': idx }}
              >
                {/* Wreath paths */}
                <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2" className={styles.wreathIcon}>
                  <path d="M 30,70 C 15,55 15,35 35,25" />
                  <path d="M 70,70 C 85,55 85,35 65,25" />
                  <circle cx="50" cy="55" r="5" fill="currentColor" />
                </svg>
                <h3 className={styles.plaqueTitle}>{award.award}</h3>
                <span className={styles.plaqueMeta}>
                  {award.conference}
                </span>
              </div>
            );
          })}
        </div>
      </AnimatedSection>

      {/* SECTION 7 — INTERACTIVE DOSSIER (UNVisual) */}
      <AnimatedSection className={styles.dossierSection}>
        <div className={styles.daisHeaderRow} style={{ marginBottom: '1.5rem' }}>
          <h2 className={styles.daisTitle}>Diplomatic Database</h2>
        </div>
        <MunVisual />
      </AnimatedSection>

      {/* SECTION 8 — TRAINING & SCHOOL SESSIONS */}
      <AnimatedSection className={styles.outreachSection}>
        <div className={styles.outreachContainer}>
          <div className={styles.outreachBriefing}>
            <span className={styles.briefingTag}>Training Program</span>
            <h3 className={styles.briefingTitle}>SkillSphere Education</h3>
            <span className={styles.briefingDate}>Oct 2025 &mdash; Present</span>
            <p className={styles.briefingBody}>
              Conducted mock MUN conferences and trained 100+ students in public speaking, structured argumentation, debate technique, and UN Rules of Procedure across premium educational institutes in Pune.
            </p>
          </div>

          <div className={styles.missionLog}>
            {outreachSchools.map((school, idx) => {
              // Extract school initials for circular placeholder
              const initials = school.name
                .split(' ')
                .slice(0, 3)
                .map(w => w[0])
                .join('');
                
              return (
                <div key={idx} className={styles.missionNode}>
                  <span className={styles.diamondNode} />
                  <div className={styles.crestPlaceholder}>{initials}</div>
                  <div className={styles.schoolDetails}>
                    <h4 className={styles.schoolName}>{school.name}</h4>
                    <span className={styles.schoolLoc}>{school.location}</span>
                    <span className={styles.completeBadge}>Training Complete</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </AnimatedSection>

      {/* SECTION 9 — PHILOSOPHY QUOTE */}
      <section className={styles.philosophySection}>
        <div className={styles.resolutionDoc}>
          <span className={styles.resolutionHeader}>
            RESOLUTION MUN/ASAD/001 &middot; GENERAL ASSEMBLY
          </span>
          <div className={styles.resolutionDivider} />
          <blockquote className={styles.resolutionQuote}>
            &ldquo;{munPhilosophy.quote}&rdquo;
          </blockquote>
          <div className={styles.resolutionDivider} style={{ marginBottom: '2rem' }} />
          <p className={styles.resolutionFooter}>
            <strong>Consensus Brokering Philosophy:</strong> {munPhilosophy.body}
          </p>
        </div>
      </section>

      {/* SECTION 10 — LA GRANDE MUN (CURRENT PROJECT) */}
      <AnimatedSection className={styles.laGrandeSection}>
        <div className={styles.laGrandeCard}>
          <div className={styles.projectText}>
            <div className={styles.projectBadgeRow}>
              <span className={styles.activeBadge}>
                <span className={styles.pulseRed} />
                Active Project
              </span>
              {laGrandeProject.tags.map((tag, tIdx) => (
                <span key={tIdx} className={styles.laGrandeTag}>
                  {tag}
                </span>
              ))}
            </div>
            <h3 className={styles.projectTitle}>{laGrandeProject.title}</h3>
            <p className={styles.projectBody}>
              {laGrandeProject.body}
            </p>
            <a 
              href={laGrandeProject.link} 
              target="_blank" 
              rel="noopener noreferrer" 
              className={styles.projectCTA}
            >
              Join the Circuit &rarr;
            </a>
          </div>

          {/* Animated 3D Wireframe Globe */}
          <div className={styles.globeContainer}>
            <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.8" className={styles.globeSvg}>
              <circle cx="50" cy="50" r="45" />
              <ellipse cx="50" cy="50" rx="45" ry="8" />
              <ellipse cx="50" cy="50" rx="8" ry="45" />
              <ellipse cx="50" cy="50" rx="45" ry="18" />
              <ellipse cx="50" cy="50" rx="18" ry="45" />
              <ellipse cx="50" cy="50" rx="45" ry="28" />
              <ellipse cx="50" cy="50" rx="28" ry="45" />
              <ellipse cx="50" cy="50" rx="45" ry="38" />
              <ellipse cx="50" cy="50" rx="38" ry="45" />
              <line x1="5" y1="50" x2="95" y2="50" />
              <line x1="50" y1="5" x2="50" y2="95" />
            </svg>
          </div>
        </div>
      </AnimatedSection>
    </main>
  );
}
