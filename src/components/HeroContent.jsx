'use client';

import React, { useEffect, useRef } from 'react';
import styles from './VideoIntro.module.css';
import { homeHeroData } from '@/lib/data';
import gsap from 'gsap';
import Link from 'next/link';

export default function HeroContent() {
  const containerRef = useRef(null);
  const eyebrowRef = useRef(null);
  const nameLine1Ref = useRef(null);
  const nameLine2Ref = useRef(null);
  const bioRef = useRef(null);
  const statusBoardRef = useRef(null);
  const ctaRowRef = useRef(null);

  const { signalStatus, heroBio } = homeHeroData;

  useEffect(() => {
    if (!containerRef.current) return;

    // Detect prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mult = prefersReducedMotion ? 0.2 : 1.0;

    // Grab elements
    const eyebrow = eyebrowRef.current;
    const nameSpan1 = nameLine1Ref.current;
    const nameSpan2 = nameLine2Ref.current;
    const bio = bioRef.current;
    const statusBoard = statusBoardRef.current;
    const ctaRow = ctaRowRef.current;
    const ctaButtons = ctaRow ? ctaRow.children : [];

    // Set initial states
    gsap.set(eyebrow, { opacity: 0 });
    gsap.set(bio, { opacity: 0 });
    gsap.set(statusBoard, { opacity: 0, y: 20 });
    gsap.set(ctaRow, { opacity: 0 });
    gsap.set(ctaButtons, { opacity: 0, y: 15 });

    if (prefersReducedMotion) {
      gsap.set([nameSpan1, nameSpan2], { y: '0%', opacity: 0 });
    } else {
      gsap.set([nameSpan1, nameSpan2], { y: '100%', opacity: 0 });
    }

    // GSAP Timeline
    const tl = gsap.timeline();

    // 1. Eyebrow fades in (0.4s delay)
    tl.to(eyebrow, {
      opacity: 1,
      duration: 0.6 * mult,
      ease: 'power2.out',
    }, 0.4 * mult);

    // 2. First name slides up (0.6s delay)
    if (prefersReducedMotion) {
      tl.to(nameSpan1, {
        opacity: 1,
        duration: 0.6 * mult,
        ease: 'power2.out',
      }, 0.6 * mult);

      tl.to(nameSpan2, {
        opacity: 1,
        duration: 0.6 * mult,
        ease: 'power2.out',
      }, 1.0 * mult);
    } else {
      tl.to(nameSpan1, {
        y: '0%',
        opacity: 1,
        duration: 1.0 * mult,
        ease: 'power4.out',
      }, 0.6 * mult);

      // 3. Last name slides up (1.0s delay)
      tl.to(nameSpan2, {
        y: '0%',
        opacity: 1,
        duration: 1.0 * mult,
        ease: 'power4.out',
      }, 1.0 * mult);
    }

    // 4. Bio fades in (1.4s delay)
    tl.to(bio, {
      opacity: 1,
      duration: 0.8 * mult,
      ease: 'power2.out',
    }, 1.4 * mult);

    // 5. Signal Status Board fades in + slides up (1.8s delay)
    tl.to(statusBoard, {
      opacity: 1,
      y: 0,
      duration: 0.8 * mult,
      ease: 'power3.out',
    }, 1.8 * mult);

    // 6. CTA buttons stagger in (2.2s delay)
    tl.to(ctaRow, {
      opacity: 1,
      duration: 0.01,
    }, 2.2 * mult);

    tl.to(ctaButtons, {
      opacity: 1,
      y: 0,
      duration: 0.6 * mult,
      stagger: 0.15 * mult,
      ease: 'back.out(1.4)',
    }, 2.2 * mult);

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <div ref={containerRef} className={styles.textContent}>
      {/* Overline */}
      <div ref={eyebrowRef} className={styles.eyebrow}>
        SIGNAL :: ACTIVE · LOCATION :: PUNE, IN
      </div>

      {/* Display Name */}
      <h1 className={styles.displayNameContainer}>
        <span className={styles.nameLine}>
          <span ref={nameLine1Ref} className={styles.nameSpan}>Asad</span>
        </span>
        <span className={styles.nameLine}>
          <span ref={nameLine2Ref} className={styles.nameSpan}>
            Sayyed<span className={styles.amberDot}>.</span>
          </span>
        </span>
      </h1>

      {/* Bio */}
      <p ref={bioRef} className={styles.bioText}>
        {heroBio}
      </p>

      {/* Signal Status Board */}
      <div ref={statusBoardRef} className={styles.statusBoard}>
        {/* Header */}
        <div className={styles.statusHeader}>
          <span className={styles.greenDot} />
          <span className={styles.statusHeaderText}>Signal Active</span>
        </div>

        {/* Status Rows */}
        {signalStatus.map((item, idx) => (
          <div key={idx} className={styles.statusRow}>
            <span className={styles.statusLabel}>{item.label}</span>
            <span
              className={`${styles.statusBadge} ${
                item.accent === 'amber' ? styles.badgeAmber : styles.badgeBlue
              }`}
            >
              {item.status}
            </span>
          </div>
        ))}

        {/* Footer */}
        <div className={styles.statusFooter}>
          <span className={styles.statusFooterText}>Last Updated · Jun 2025</span>
        </div>
      </div>

      {/* CTA Buttons */}
      <div ref={ctaRowRef} className={styles.ctaRow}>
        <Link href="/projects" className={`${styles.ctaButton} ${styles.ctaAmber}`}>
          View Projects →
        </Link>
        <Link href="/contact" className={`${styles.ctaButton} ${styles.ctaBlue}`}>
          Open Channel →
        </Link>
      </div>
    </div>
  );
}
