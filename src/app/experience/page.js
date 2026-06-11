'use client';

import React, { useState, useEffect, useRef } from 'react';
import styles from './page.module.css';
import SectionDivider from '@/components/SectionDivider';
import Timeline from '@/components/Timeline';
import TagPill from '@/components/TagPill';
import { experience, education, certifications, hackathons, patents, projects, skills } from '@/lib/data';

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
function Counter({ value, duration = 1500, suffix = '' }) {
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

  return <span ref={elementRef} className={styles.statNum}>{count}{suffix}</span>;
}

// Typewriter console terminal OS widget
function ConsoleTerminal() {
  const terminalLines = [
    { key: "scanning experience modules...", val: "" },
    { key: "internships loaded: ", val: "3" },
    { key: "patents filed: ", val: "2" },
    { key: "companies founded: ", val: "2" },
    { key: "open source: ", val: "1 contribution" },
    { key: "status: ", val: "ACTIVELY BUILDING" }
  ];

  const [completedLines, setCompletedLines] = useState([]);
  const [activeLineIdx, setActiveLineIdx] = useState(0);
  const [typedLength, setTypedLength] = useState(0);

  useEffect(() => {
    if (activeLineIdx >= terminalLines.length) return;

    const line = terminalLines[activeLineIdx];
    const totalLength = line.key.length + line.val.length;
    
    let currentLength = 0;
    const interval = setInterval(() => {
      if (currentLength < totalLength) {
        currentLength++;
        setTypedLength(currentLength);
      } else {
        clearInterval(interval);
        setCompletedLines(prev => [...prev, activeLineIdx]);
        setTypedLength(0);
        setActiveLineIdx(prev => prev + 1);
      }
    }, 35); // Speed of character typewriter output

    return () => clearInterval(interval);
  }, [activeLineIdx]);

  return (
    <div className={styles.terminalBox}>
      {/* OS Chrome header bar */}
      <div className={styles.terminalHeader}>
        <div className={styles.terminalDots}>
          <span className={styles.dotClose} />
          <span className={styles.dotMin} />
          <span className={styles.dotMax} />
        </div>
        <div className={styles.terminalTitle}>asad@portfolio:~$ career --status</div>
      </div>
      
      {/* Console details */}
      <div className={styles.terminalBody}>
        {completedLines.map((idx) => {
          const line = terminalLines[idx];
          const isStatus = line.val === "ACTIVELY BUILDING";
          return (
            <div key={idx} className={styles.terminalLine}>
              <span className={styles.promptSign}>&gt; </span>
              <span className={styles.termKey}>{line.key}</span>
              <span className={`${styles.termVal} ${isStatus ? styles.statusPulse : ''}`}>
                {line.val}
              </span>
            </div>
          );
        })}

        {/* currently typing line */}
        {activeLineIdx < terminalLines.length && (
          <div className={styles.terminalLine}>
            <span className={styles.promptSign}>&gt; </span>
            {typedLength <= terminalLines[activeLineIdx].key.length ? (
              <>
                <span className={styles.termKey}>
                  {terminalLines[activeLineIdx].key.substring(0, typedLength)}
                </span>
                <span className={styles.cursor}>_</span>
              </>
            ) : (
              <>
                <span className={styles.termKey}>{terminalLines[activeLineIdx].key}</span>
                <span className={styles.termVal}>
                  {terminalLines[activeLineIdx].val.substring(0, typedLength - terminalLines[activeLineIdx].key.length)}
                </span>
                <span className={styles.cursor}>_</span>
              </>
            )}
          </div>
        )}

        {/* typing finished blinking cursor */}
        {activeLineIdx >= terminalLines.length && (
          <div className={styles.terminalLine}>
            <span className={styles.promptSign}>&gt; </span>
            <span className={styles.cursor}>_</span>
          </div>
        )}
      </div>
    </div>
  );
}

// Custom Hexagonal Radar Chart using SVG
function RadarChart() {
  const cx = 200;
  const cy = 200;
  const R = 120;
  
  const axesLabels = [
    "Languages",
    "Security",
    "Web Dev",
    "IoT/Embedded",
    "ML/AI",
    "Tools & DevOps"
  ];

  // Data sets scored out of 10
  const currentProf = [9, 8, 8, 9, 8, 7];
  const targetProf = [10, 10, 9, 10, 10, 9];

  // Helper to compute vertices of hexagons
  const getHexagonPoints = (r) => {
    const points = [];
    for (let i = 0; i < 6; i++) {
      const angle = (i * 60 - 90) * Math.PI / 180;
      points.push(`${cx + r * Math.cos(angle)},${cy + r * Math.sin(angle)}`);
    }
    return points.join(' ');
  };

  const currentPoints = currentProf.map((v, i) => {
    const r = R * (v / 10);
    const angle = (i * 60 - 90) * Math.PI / 180;
    return `${cx + r * Math.cos(angle)},${cy + r * Math.sin(angle)}`;
  }).join(' ');

  const targetPoints = targetProf.map((v, i) => {
    const r = R * (v / 10);
    const angle = (i * 60 - 90) * Math.PI / 180;
    return `${cx + r * Math.cos(angle)},${cy + r * Math.sin(angle)}`;
  }).join(' ');

  return (
    <div className={styles.radarWrapper}>
      <svg className={styles.radarSvg} viewBox="0 0 400 400">
        {/* Radar Background grid lines (5 concentric hexagons) */}
        {[1, 2, 3, 4, 5].map(j => (
          <polygon
            key={j}
            points={getHexagonPoints(R * (j / 5))}
            className={styles.radarGridHex}
          />
        ))}

        {/* Axes lines */}
        {Array.from({ length: 6 }).map((_, i) => {
          const angle = (i * 60 - 90) * Math.PI / 180;
          const x2 = cx + R * Math.cos(angle);
          const y2 = cy + R * Math.sin(angle);
          return (
            <line
              key={i}
              x1={cx}
              y1={cy}
              x2={x2}
              y2={y2}
              className={styles.radarGridAxis}
            />
          );
        })}

        {/* Current Proficiency Polygon (Filled Amber) */}
        <polygon
          points={currentPoints}
          className={styles.radarCurrentPolygon}
        />

        {/* Target Proficiency Polygon (Dashed Blue Outline) */}
        <polygon
          points={targetPoints}
          className={styles.radarTargetPolygon}
        />

        {/* Vertices circles for Current Proficiency */}
        {currentProf.map((v, i) => {
          const r = R * (v / 10);
          const angle = (i * 60 - 90) * Math.PI / 180;
          return (
            <circle
              key={i}
              cx={cx + r * Math.cos(angle)}
              cy={cy + r * Math.sin(angle)}
              r="4"
              className={styles.radarCurrentVertex}
            />
          );
        })}

        {/* Labels at outer tips */}
        {axesLabels.map((label, i) => {
          const angle = (i * 60 - 90) * Math.PI / 180;
          const labelOffset = 22;
          const lx = cx + (R + labelOffset) * Math.cos(angle);
          const ly = cy + (R + labelOffset) * Math.sin(angle) + 4; // slight vertical correction
          
          let textAnchor = "middle";
          if (Math.cos(angle) > 0.1) textAnchor = "start";
          else if (Math.cos(angle) < -0.1) textAnchor = "end";

          return (
            <text
              key={i}
              x={lx}
              y={ly}
              textAnchor={textAnchor}
              className={styles.radarAxisLabel}
            >
              {label}
            </text>
          );
        })}
      </svg>

      {/* Radar Legend */}
      <div className={styles.radarLegend}>
        <div className={styles.legendItem}>
          <span className={styles.radarLegendDotAmber} />
          <span>Current Level</span>
        </div>
        <div className={styles.legendItem}>
          <span className={styles.radarLegendDotBlue} />
          <span>Target Level</span>
        </div>
      </div>
    </div>
  );
}

// Icon SVG Renderers
function CertificateIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="7" />
      <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
    </svg>
  );
}

function TournamentIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
      <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
      <path d="M4 22h16" />
      <path d="M10 14.66V17c0 .55-.45 1-1 1H4v2h16v-2h-5c-.55 0-1-.45-1-1v-2.34" />
      <path d="M12 2a6 6 0 0 1 6 6v3.5c0 1.66-1.34 3-3 3H9c-1.66 0-3-1.34-3-3V8a6 6 0 0 1 6-6z" />
    </svg>
  );
}

function LockIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}

export default function Experience() {
  // Extract all technology stack strings in projects to filter star highlights
  const projectTech = new Set(projects.flatMap(p => p.tech));

  return (
    <main className={styles.container}>
      {/* SECTION 1 — HERO: SPLIT COMMAND HEADER */}
      <section className={styles.heroSection}>
        <div className={styles.heroLeft}>
          <span className={styles.eyebrow}>ENGINEERING &amp; LEADERSHIP RECORD</span>
          <h1 className={styles.title}>Asad Sayyed</h1>
          <div className={styles.heroGoldLine} />
          <p className={styles.bioText}>
            IoT &amp; Cybersecurity engineer, B2B tech founder, and senior MUN diplomat. Building robust physical platforms and high-stakes consensus models.
          </p>
        </div>
        
        <div className={styles.heroRight}>
          <ConsoleTerminal />
        </div>
      </section>

      {/* SECTION 2 — CAREER STATS BAR */}
      <section className={styles.statsSection}>
        <div className={styles.statsContainer}>
          <div className={styles.statItem}>
            <Counter value="3" suffix="+" />
            <span className={styles.statLabel}>Years Active</span>
          </div>
          <div className={styles.statItem}>
            <Counter value="3" />
            <span className={styles.statLabel}>Internships</span>
          </div>
          <div className={styles.statItem}>
            <Counter value="2" />
            <span className={styles.statLabel}>Patents Filed</span>
          </div>
          <div className={styles.statItem}>
            <Counter value="2" />
            <span className={styles.statLabel}>Companies Led</span>
          </div>
          <div className={styles.statItem}>
            <Counter value="9" />
            <span className={styles.statLabel}>Conferences</span>
          </div>
        </div>
      </section>

      <div className={styles.pageBody}>
        {/* SECTION 3 — THE TIMELINE (MISSION LOG) */}
        <AnimatedSection>
          <SectionDivider label="Timeline" />
          <Timeline items={experience} />
        </AnimatedSection>

        {/* SECTION 4 — EDUCATION (PODIUM) */}
        <AnimatedSection className={styles.eduSection}>
          <SectionDivider label="Education" />
          <div className={styles.eduPodium}>
            {/* Primary/Featured (VIT Pune) */}
            {education.filter(e => e.highlight).map((edu, idx) => (
              <div key={idx} className={styles.eduCardFeatured}>
                <div className={styles.eduCardHeader}>
                  <div>
                    <h3 className={styles.eduInstFeatured}>{edu.institution}</h3>
                    <p className={styles.eduDegreeFeatured}>{edu.degree}</p>
                  </div>
                  <span className={styles.statusBadgeCurrent}>Current</span>
                </div>
                <div className={styles.eduCardBottom}>
                  <div className={styles.scoreRow}>
                    <span className={styles.scoreLabel}>Academic Standard</span>
                    <span className={styles.scoreValueFeatured}>{edu.score}</span>
                  </div>
                  <span className={styles.eduYearFeatured}>{edu.period}</span>
                </div>
              </div>
            ))}

            {/* Secondary Grid NMFC and Crescent */}
            <div className={styles.eduGridSecondary}>
              {education.filter(e => !e.highlight).map((edu, idx) => (
                <div key={idx} className={styles.eduCardSecondary}>
                  <div className={styles.eduCardHeader}>
                    <div>
                      <h3 className={styles.eduInstSecondary}>{edu.institution}</h3>
                      <p className={styles.eduDegreeSecondary}>{edu.degree}</p>
                    </div>
                    <span className={styles.statusBadgeCompleted}>Completed</span>
                  </div>
                  <div className={styles.eduCardBottom}>
                    <div className={styles.scoreRow}>
                      <span className={styles.scoreLabel}>Final Score</span>
                      <span className={styles.scoreValueSecondary}>{edu.score}</span>
                    </div>
                    <span className={styles.eduYearSecondary}>{edu.period}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* SECTION 5 — ACHIEVEMENTS FEED */}
        <AnimatedSection className={styles.achieveSection}>
          <SectionDivider label="Achievements Feed" />
          <div className={styles.achieveFeed}>
            {/* Certifications */}
            {certifications.map((cert, idx) => (
              <div key={`cert-${idx}`} className={`${styles.achieveCard} ${styles.achieveCertHover}`}>
                <div className={styles.achieveIconBoxAmber}>
                  <CertificateIcon className={styles.achieveIcon} />
                </div>
                <div className={styles.achieveContent}>
                  <h4 className={styles.achieveTitle}>{cert.name}</h4>
                  <p className={styles.achieveIssuer}>{cert.issuer}</p>
                </div>
                <div className={styles.achieveMetaRow}>
                  <span className={styles.achieveYear}>{cert.date.split(' ').pop()}</span>
                </div>
              </div>
            ))}

            {/* Hackathons */}
            {hackathons.map((hack, idx) => (
              <div key={`hack-${idx}`} className={`${styles.achieveCard} ${styles.achieveHackHover}`}>
                <div className={styles.achieveIconBoxBlue}>
                  <TournamentIcon className={styles.achieveIcon} />
                </div>
                <div className={styles.achieveContent}>
                  <h4 className={styles.achieveTitle}>{hack.name}</h4>
                  <p className={styles.achieveIssuer}>{hack.project}</p>
                </div>
                <div className={styles.achieveMetaRow}>
                  <span className={styles.rankBadge}>{hack.rank}</span>
                  <span className={styles.achieveYear}>2025</span>
                </div>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* SECTION 6 — SKILLS RADAR & MATRIX */}
        <AnimatedSection className={styles.skillsSection}>
          <SectionDivider label="Skill Matrix" />
          
          {/* Top half: Radar Chart */}
          <div className={styles.skillsRadarArea}>
            <h3 className={styles.subSectionTitle}>System Command Analysis</h3>
            <RadarChart />
          </div>

          {/* Bottom half: Tag Grid Matrix */}
          <div className={styles.skillsGridArea}>
            <div className={styles.skillsGrid}>
              {Object.entries(skills).map(([category, tagList], idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <div key={idx} className={styles.skillCategoryCard}>
                    <h4 className={`${styles.categoryHeader} ${isEven ? styles.headerAmber : styles.headerBlue}`}>
                      {category}
                    </h4>
                    <div className={styles.categoryTags}>
                      {tagList.map((skillName, sIdx) => {
                        const inTechStack = projectTech.has(skillName);
                        return (
                          <div 
                            key={sIdx} 
                            className={`${styles.skillTagWrap} ${isEven ? styles.tagHoverAmber : styles.tagHoverBlue}`}
                          >
                            <TagPill type={isEven ? 'amber' : 'blue'}>
                              {skillName}
                              {inTechStack && <span className={styles.techStar}> ★</span>}
                            </TagPill>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </AnimatedSection>

        {/* SECTION 7 — PATENTS SPOTLIGHT STRIP */}
        <AnimatedSection className={styles.patentsSection}>
          <SectionDivider label="Patents spotlight" />
          <div className={styles.patentsGrid}>
            {patents.map((pat, idx) => (
              <div key={idx} className={styles.patentCard}>
                {/* Stamp */}
                <div className={styles.patentStamp}>PATENT FILED</div>
                
                {/* Content */}
                <div className={styles.patentCardHeader}>
                  <LockIcon className={styles.patentLockIcon} />
                  <span className={styles.patentNumber}>{pat.number}</span>
                </div>
                
                <h3 className={styles.patentTitle}>{pat.title}</h3>
                
                <div className={styles.patentCardBottom}>
                  <span className={styles.patentLabel}>Official Filing</span>
                  <span className={styles.patentYear}>{pat.year}</span>
                </div>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </main>
  );
}
