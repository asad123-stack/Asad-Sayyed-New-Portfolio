'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import styles from './page.module.css';
import { projects, personalInfo } from '@/lib/data';

// Map of unique pastel accent colors and opacities for each project
const PROJECT_COLORS = {
  kyc: { hex: '#60A5FA', tint8: 'rgba(96, 165, 250, 0.08)', tint12: 'rgba(96, 165, 250, 0.12)' },
  surveillance: { hex: '#34D399', tint8: 'rgba(52, 211, 153, 0.08)', tint12: 'rgba(52, 211, 153, 0.12)' },
  behavioral: { hex: '#A78BFA', tint8: 'rgba(167, 139, 250, 0.08)', tint12: 'rgba(167, 139, 250, 0.12)' },
  securebox: { hex: '#FBBF24', tint8: 'rgba(251, 191, 36, 0.08)', tint12: 'rgba(251, 191, 36, 0.12)' },
  watch: { hex: '#F472B6', tint8: 'rgba(244, 114, 182, 0.08)', tint12: 'rgba(244, 114, 182, 0.12)' },
  quadcopter: { hex: '#818CF8', tint8: 'rgba(129, 140, 248, 0.08)', tint12: 'rgba(129, 140, 248, 0.12)' },
  gnss: { hex: '#FB923C', tint8: 'rgba(251, 146, 60, 0.08)', tint12: 'rgba(251, 146, 60, 0.12)' },
  laser: { hex: '#2DD4BF', tint8: 'rgba(45, 212, 191, 0.08)', tint12: 'rgba(45, 212, 191, 0.12)' },
};

const DEFAULT_COLORS = { 
  hex: '#10B981', 
  tint8: 'rgba(16, 185, 129, 0.08)', 
  tint12: 'rgba(16, 185, 129, 0.12)' 
};

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [displayProject, setDisplayProject] = useState(null);
  
  // Transition states
  const [fadeState, setFadeState] = useState('in');
  const [filterAnimating, setFilterAnimating] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  const rightPanelRef = useRef(null);
  const filters = ['All', 'AI/ML', 'Embedded', 'Security', 'Hardware'];

  // Handle mobile detection
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 1024);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Handle scroll progress calculations
  useEffect(() => {
    const handleRightPanelScroll = () => {
      if (!rightPanelRef.current) return;
      const el = rightPanelRef.current;
      const scrollTop = el.scrollTop;
      const scrollHeight = el.scrollHeight - el.clientHeight;
      if (scrollHeight > 0) {
        setScrollProgress((scrollTop / scrollHeight) * 100);
      } else {
        setScrollProgress(0);
      }
    };

    const handleWindowScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollHeight > 0) {
        setScrollProgress((scrollTop / scrollHeight) * 100);
      } else {
        setScrollProgress(0);
      }
    };

    const rightPanelEl = rightPanelRef.current;
    
    // Register appropriate listener depending on layout mode
    if (rightPanelEl && !isMobile) {
      rightPanelEl.addEventListener('scroll', handleRightPanelScroll);
      handleRightPanelScroll(); // initial call
    } else {
      window.addEventListener('scroll', handleWindowScroll);
      handleWindowScroll(); // initial call
    }

    return () => {
      if (rightPanelEl) rightPanelEl.removeEventListener('scroll', handleRightPanelScroll);
      window.removeEventListener('scroll', handleWindowScroll);
    };
  }, [activeFilter, isMobile, displayProject]);

  // Handle escape key to close details / modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Handle the fade-out/fade-in state swap for the left panel terminal
  useEffect(() => {
    setFadeState('out');
    const timer = setTimeout(() => {
      setDisplayProject(selectedProject);
      setFadeState('in');
    }, 200);
    return () => clearTimeout(timer);
  }, [selectedProject]);

  // Filter change animation trigger
  const handleFilterClick = (filter) => {
    setFilterAnimating(true);
    setActiveFilter(filter);
    setSelectedProject(null);
    setTimeout(() => {
      setFilterAnimating(false);
    }, 150);
  };

  // Filter projects by category mapping
  const filteredProjects = projects.filter((project) => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'AI/ML') return project.categories.includes('AI & ML');
    if (activeFilter === 'Embedded') return project.categories.includes('IoT & Hardware');
    if (activeFilter === 'Security') return project.categories.includes('Security');
    if (activeFilter === 'Hardware') return project.categories.includes('IoT & Hardware') || project.tag.includes('HARDWARE');
    return true;
  });

  // Get project one-liner
  const getOneLiner = (description) => {
    if (!description) return '';
    const firstPeriod = description.indexOf('.');
    if (firstPeriod === -1) return description;
    return description.substring(0, firstPeriod + 1);
  };

  // Select project click handler
  const handleCardClick = (project) => {
    if (selectedProject && selectedProject.id === project.id) {
      setSelectedProject(null);
    } else {
      setSelectedProject(project);
    }
  };

  // Fetch color attributes
  const getActiveColors = () => {
    if (!selectedProject) return DEFAULT_COLORS;
    return PROJECT_COLORS[selectedProject.id] || DEFAULT_COLORS;
  };

  const activeColor = getActiveColors();

  // CSS variables structure injected dynamically to the root wrapper
  const activeColorVariables = {
    '--active-accent': activeColor.hex,
    '--active-accent-tint-8': activeColor.tint8,
    '--active-accent-tint-12': activeColor.tint12,
  };

  return (
    <main 
      className={`${styles.container} page-transition`}
      style={activeColorVariables}
    >
      {/* LEFT PANEL — "TERMINAL DETAIL VIEW" */}
      <section className={styles.leftPanel}>
        <div 
          className={`${styles.leftContentWrapper} ${fadeState === 'in' ? styles.leftContentFadeIn : ''}`}
        >
          {!displayProject ? (
            /* Welcome / Idle State */
            <div className={styles.welcomeContent}>
              <span className={styles.welcomeEyebrow}>System Console</span>
              <h1 className={styles.welcomeTitle}>
                {personalInfo.firstName} {personalInfo.lastName}
              </h1>
              <p className={styles.welcomeBio}>
                {personalInfo.bio}
                <span className={styles.cursor} />
              </p>
            </div>
          ) : (
            /* Selected Project State */
            <div className={styles.specsContent}>
              <div className={styles.specsHeader}>
                <span className={styles.loadedLabel}>
                  &gt; LOADED: {displayProject.title}
                </span>
                {!isMobile && (
                  <button 
                    className={styles.closeBtn}
                    onClick={() => setSelectedProject(null)}
                  >
                    Unload [ESC]
                  </button>
                )}
              </div>
              
              {/* Title Block (Delay 0ms) */}
              <div className={styles.staggerBlock} style={{ animationDelay: '0ms' }}>
                <h2 className={styles.specsTitle}>{displayProject.title}</h2>
              </div>

              {/* Description Block (Delay 80ms) */}
              <div className={styles.staggerBlock} style={{ animationDelay: '80ms' }}>
                <p className={styles.specsDescription}>{displayProject.description}</p>
              </div>

              {/* Tech Stack Block (Delay 160ms) */}
              <div className={styles.staggerBlock} style={{ animationDelay: '160ms' }}>
                <div className={styles.specsLabel}>Tech Stack</div>
                <div className={styles.specsPills}>
                  {displayProject.tech.map((t, idx) => (
                    <span key={idx} className={styles.specsPill}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Separator Block (Delay 240ms) */}
              <div className={styles.staggerBlock} style={{ animationDelay: '240ms' }}>
                <hr className={styles.separator} />
              </div>

              {/* Action Block (Delay 320ms) */}
              <div className={styles.staggerBlock} style={{ animationDelay: '320ms' }}>
                <div className={styles.specsLabel}>Action Registry</div>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <a 
                    href={displayProject.github || "https://github.com/asadzdt"} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className={styles.githubBtn}
                  >
                    <svg viewBox="0 0 24 24">
                      <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/>
                    </svg>
                    Source Code
                  </a>
                  {displayProject.accent === 'amber' ? (
                    <span className={styles.specsBadge}>Patent Filed</span>
                  ) : (
                    displayProject.tag.includes('FINALIST') && (
                      <span className={styles.specsBadge}>Hackathon Finalist</span>
                    )
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Panel Elements: Status Log & Scroll Progress */}
        <div className={styles.leftFooter}>
          <div className={styles.leftPulseText}>
            <span className={styles.pulseDot} />
            <span>
              {!selectedProject 
                ? 'Waiting for project select' 
                : 'Project schema successfully loaded'}
            </span>
          </div>
        </div>

        {/* Thin 2px scroll progress line */}
        <div className={styles.scrollProgressContainer}>
          <div 
            className={styles.scrollProgressLine}
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      </section>

      {/* RIGHT PANEL — PROJECT FEED */}
      <section 
        ref={rightPanelRef} 
        className={styles.rightPanel}
      >
        {/* Category Filters */}
        <div className={styles.filterBar}>
          {filters.map((filter) => (
            <button
              key={filter}
              className={`${styles.filterBtn} ${activeFilter === filter ? styles.filterBtnActive : ''}`}
              onClick={() => handleFilterClick(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Project Cards Feed */}
        <div className={`${styles.cardFeed} ${filterAnimating ? styles.cardFeedAnimating : ''}`}>
          {filteredProjects.map((project, idx) => {
            const colors = PROJECT_COLORS[project.id] || DEFAULT_COLORS;
            const isSelected = selectedProject && selectedProject.id === project.id;
            const projectNumber = String(idx + 1).padStart(2, '0');
            
            // Tech stack display limits (limit to 3, show +N more if extra exist)
            const maxTechTags = 3;
            const hasMoreTags = project.tech.length > maxTechTags;
            const visibleTags = project.tech.slice(0, maxTechTags);
            const remainingCount = project.tech.length - maxTechTags;

            return (
              <div
                key={project.id}
                className={`${styles.projectCard} ${isSelected ? styles.projectCardActive : ''}`}
                style={{
                  '--card-accent': colors.hex,
                  '--card-accent-tint-8': colors.tint8,
                  '--card-accent-tint-12': colors.tint12
                }}
                onClick={() => handleCardClick(project)}
              >
                <span className={styles.cardNumber}>NO.{projectNumber}</span>
                <h2 className={styles.cardTitle}>{project.title}</h2>
                <p className={styles.cardOneLiner}>
                  {getOneLiner(project.description)}
                </p>
                <div className={styles.cardTags}>
                  {visibleTags.map((tag, tagIdx) => (
                    <span key={tagIdx} className={styles.cardTag}>
                      {tag}
                    </span>
                  ))}
                  {hasMoreTags && (
                    <span className={styles.cardTagMore}>
                      +{remainingCount} more
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA Banner */}
        <div className={styles.ctaSection}>
          <h3 className={styles.ctaText}>
            Have a problem that needs building? Let's write some code.
          </h3>
          <Link href="/contact" className={styles.btnPrimary}>
            Get In Touch
          </Link>
        </div>
      </section>

      {/* MOBILE BOTTOM SHEET MODAL */}
      <div 
        className={`${styles.mobileModalOverlay} ${selectedProject && isMobile ? styles.mobileModalOverlayOpen : ''}`}
        onClick={() => setSelectedProject(null)}
      >
        <div 
          className={`${styles.mobileModalSheet} ${selectedProject && isMobile ? styles.mobileModalSheetOpen : ''}`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className={styles.mobileDragHandle} />
          
          {selectedProject && (
            <>
              <div className={styles.mobileModalHeader}>
                <span className={styles.welcomeEyebrow}>Loaded Specification</span>
                <button 
                  className={styles.closeBtn}
                  onClick={() => setSelectedProject(null)}
                >
                  Close [ESC]
                </button>
              </div>

              <h2 className={styles.specsTitle} style={{ fontSize: '28px', marginBottom: '1rem' }}>
                {selectedProject.title}
              </h2>
              <p className={styles.specsDescription} style={{ fontSize: '15px', lineHeight: '1.6' }}>
                {selectedProject.description}
              </p>

              <div className={styles.specsLabel} style={{ marginTop: '1.5rem' }}>Tech Stack</div>
              <div className={styles.specsPills}>
                {selectedProject.tech.map((t, idx) => (
                  <span key={idx} className={styles.specsPill}>
                    {t}
                  </span>
                ))}
              </div>

              <hr className={styles.separator} />

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.5rem' }}>
                <a 
                  href={selectedProject.github || "https://github.com/asadzdt"} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className={styles.githubBtn}
                >
                  <svg viewBox="0 0 24 24">
                    <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/>
                  </svg>
                  GitHub Code
                </a>
                {selectedProject.accent === 'amber' ? (
                  <span className={styles.specsBadge}>Patent Filed</span>
                ) : (
                  selectedProject.tag.includes('FINALIST') && (
                    <span className={styles.specsBadge}>Hackathon Finalist</span>
                  )
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
