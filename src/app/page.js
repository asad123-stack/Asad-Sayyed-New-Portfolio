'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import styles from './page.module.css';
import VideoIntro from '@/components/VideoIntro';
import Card from '@/components/Card';
import TagPill from '@/components/TagPill';
import SectionDivider from '@/components/SectionDivider';
import StatBar from '@/components/StatBar';
import { projects, identityStrip, personalInfo, currentlyBuilding } from '@/lib/data';

export default function Home() {
  const [stripVisible, setStripVisible] = useState(false);
  const [cardsVisible, setCardsVisible] = useState(false);
  const [buildVisible, setBuildVisible] = useState(false);

  const stripRef = useRef(null);
  const cardsRef = useRef(null);
  const buildRef = useRef(null);

  // IntersectionObserver — Identity Triptych
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setStripVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (stripRef.current) {
      observer.observe(stripRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // IntersectionObserver — Featured Projects
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setCardsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (cardsRef.current) {
      observer.observe(cardsRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // IntersectionObserver — Currently Building
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setBuildVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (buildRef.current) {
      observer.observe(buildRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // First 3 featured projects
  const featuredProjects = projects.slice(0, 3);

  // Dot class helper
  const getDotClass = (dotType) => {
    if (dotType === 'amber') return styles.dotAmber;
    if (dotType === 'blue') return styles.dotBlue;
    return styles.dotSplit;
  };

  // Accent bar class helper
  const getAccentBarClass = (dotType) => {
    if (dotType === 'amber') return styles.accentBarAmber;
    if (dotType === 'blue') return styles.accentBarBlue;
    return styles.accentBarSplit;
  };

  // One-liner map for featured projects
  const oneLiners = {
    kyc: 'Automated identity verification in 16–40 seconds.',
    surveillance: 'Distributed drone fleet with <5% false-positive intrusion detection.',
    behavioral: '60–80% false alert reduction through temporal behavioral modelling.'
  };

  return (
    <main className={`${styles.homeContainer} page-transition`}>
      {/* SECTION 1: Video Hero */}
      <VideoIntro />

      {/* SECTION 2: Identity Triptych */}
      <section ref={stripRef} className={styles.identityStrip}>
        {identityStrip.map((col, idx) => (
          <div
            key={idx}
            className={`${styles.identityCol} ${stripVisible ? styles.colVisible : ''}`}
            style={{ transitionDelay: `${idx * 0.15}s` }}
          >
            <div className={`${styles.accentBar} ${getAccentBarClass(col.dotType)}`} />
            <div className={styles.colHeader}>
              <span className={`${styles.dot} ${getDotClass(col.dotType)}`} />
              <h2 className={styles.colTitle}>{col.title}</h2>
            </div>
            <p className={styles.colBody}>{col.body}</p>
          </div>
        ))}
      </section>

      {/* SECTION 3: Featured Projects */}
      <section className={styles.sectionWrapper}>
        <SectionDivider label="Selected Work" />

        <div ref={cardsRef} className={styles.featuredGrid}>
          {featuredProjects.map((proj, idx) => (
            <div
              key={proj.id}
              className={`${styles.projectCardWrapper} ${cardsVisible ? styles.cardVisible : ''}`}
              style={{ transitionDelay: `${idx * 0.15}s` }}
            >
              <Card type={proj.accent === 'amber' ? 'amber' : 'blue'}>
                <div className={styles.projectCardContent}>
                  <div className={styles.cardTop}>
                    <span
                      className={styles.projectTag}
                      style={{ color: proj.accent === 'amber' ? '#C9A84C' : '#3B82F6' }}
                    >
                      {proj.tag}
                    </span>
                    <h3 className={styles.projectTitle}>{proj.title}</h3>
                    <p className={styles.projectOneLiner}>
                      {oneLiners[proj.id] || proj.description}
                    </p>

                    <div className={styles.pillsRow}>
                      {proj.tech.slice(0, 5).map((techName, tIdx) => (
                        <TagPill key={tIdx} type={proj.accent === 'amber' ? 'amber' : 'blue'}>
                          {techName}
                        </TagPill>
                      ))}
                    </div>
                  </div>

                  <div className={styles.cardBottom}>
                    <Link
                      href={`/projects#${proj.id}`}
                      className={styles.projectCTA}
                      style={{ color: proj.accent === 'amber' ? '#C9A84C' : '#3B82F6' }}
                    >
                      View Project &rarr;
                    </Link>
                  </div>
                </div>
              </Card>
            </div>
          ))}
        </div>

        <div className={styles.viewAllWrapper}>
          <Link href="/projects" className={styles.viewAllLink}>
            View all projects &rarr;
          </Link>
        </div>
      </section>

      {/* SECTION 4: Stats Bar */}
      <StatBar />

      {/* SECTION 5: Currently Building */}
      <section ref={buildRef} className={styles.buildSection}>
        <SectionDivider label="Currently Building" />

        <div className={styles.buildGrid}>
          {currentlyBuilding.map((card, idx) => (
            <div
              key={idx}
              className={`
                ${styles.buildCard}
                ${card.size === 'large' ? styles.buildLarge : ''}
                ${buildVisible ? styles.buildCardVisible : styles.buildCardHidden}
              `}
              style={{ transitionDelay: `${idx * 0.15}s` }}
            >
              <div
                className={`${styles.buildAccentBar} ${
                  card.accent === 'amber' ? styles.buildAccentAmber : styles.buildAccentBlue
                }`}
              />
              <span
                className={`${styles.buildTag} ${
                  card.accent === 'amber' ? styles.buildTagAmber : styles.buildTagBlue
                }`}
              >
                {card.tag}
              </span>
              <h3 className={styles.buildTitle}>{card.title}</h3>
              <p className={styles.buildBody}>{card.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 6: Signature Sign-Off */}
      <section className={styles.signatureBlock}>
        <div className={styles.diamondRow}>
          <div className={styles.diamondLine} />
          <div className={styles.diamondIcon} />
          <div className={styles.diamondLine} />
        </div>

        <p className={styles.signatureQuote}>
          &ldquo;{personalInfo.tagline}&rdquo;
        </p>

        <p className={styles.signatureAuthor}>
          — {personalInfo.firstName} {personalInfo.lastName}, 2025
        </p>

        <p className={styles.signatureStatus}>
          SIGNAL :: STANDBY
        </p>
      </section>
    </main>
  );
}
