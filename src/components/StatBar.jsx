'use client';

import React, { useEffect, useState, useRef } from 'react';
import styles from './StatBar.module.css';

export default function StatBar() {
  const containerRef = useRef(null);
  const [hasStarted, setHasStarted] = useState(false);

  const statsList = [
    { target: 8.7, suffix: "", decimals: 1, label: "CGPA", sub: "VIT Pune", color: "blue" },
    { target: 2, suffix: "", decimals: 0, label: "Patents", sub: "Filed", color: "amber" },
    { target: 10, suffix: "+", decimals: 0, label: "MUN Chairs", sub: "Across MH", color: "amber" },
    { target: 700, suffix: "+", decimals: 0, label: "Hackathon", sub: "Teams Beat", color: "blue" },
    { target: 3, suffix: "", decimals: 0, label: "Active", sub: "Ventures", color: "amber" }
  ];

  const [counts, setCounts] = useState(statsList.map(() => 0));

  // IntersectionObserver — trigger counter on scroll
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        setHasStarted(true);
        observer.disconnect();
      }
    }, { threshold: 0.1 });

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Counter animation
  useEffect(() => {
    if (!hasStarted) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setCounts(statsList.map(s => s.target));
      return;
    }

    const duration = 1800;
    const steps = 50;
    const intervalTime = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      const ease = progress * (2 - progress);

      setCounts(statsList.map(item => {
        const val = ease * item.target;
        return parseFloat(val.toFixed(item.decimals));
      }));

      if (step >= steps) {
        clearInterval(timer);
        setCounts(statsList.map(item => item.target));
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [hasStarted]);

  return (
    <section ref={containerRef} className={styles.barContainer}>
      <div className={styles.grid}>
        {statsList.map((stat, idx) => (
          <div key={idx} className={styles.statBox}>
            <div
              className={`${styles.number} ${
                stat.color === 'amber' ? styles.numberAmber : styles.numberBlue
              }`}
            >
              {counts[idx].toFixed(stat.decimals)}
              {stat.suffix}
            </div>
            <div className={styles.label}>{stat.label}</div>
            <div className={styles.sub}>{stat.sub}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
