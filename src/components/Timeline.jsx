'use client';

import React, { useEffect, useRef, useState } from 'react';
import styles from './Timeline.module.css';

export default function Timeline({ items = [] }) {
  const [visibleItems, setVisibleItems] = useState(new Set());
  const itemRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute('data-index'), 10);
            setVisibleItems((prev) => {
              const next = new Set(prev);
              next.add(index);
              return next;
            });
          }
        });
      },
      { threshold: 0.15 }
    );

    itemRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, [items]);

  if (!items || items.length === 0) return null;

  return (
    <div className={styles.timelineContainer}>
      {items.map((item, idx) => {
        const isLeadership = item.type === 'leadership';
        const isVisible = visibleItems.has(idx);

        return (
          <div
            key={idx}
            ref={(el) => (itemRefs.current[idx] = el)}
            data-index={idx}
            className={`${styles.timelineRow} ${isVisible ? styles.visible : ''}`}
            style={{ '--i': idx }}
          >
            {/* Year Stamp */}
            <div className={`${styles.yearStamp} ${isLeadership ? styles.yearAmber : styles.yearBlue}`}>
              {item.year}
            </div>

            {/* Vertical Line and Circle Node */}
            <div className={styles.nodeColumn}>
              <div 
                className={`${styles.nodeCircle} ${isLeadership ? styles.circleAmber : styles.circleBlue}`} 
              />
              {idx < items.length - 1 && (
                <div 
                  className={`${styles.nodeLine} ${
                    isLeadership 
                      ? (items[idx + 1].type === 'leadership' ? styles.lineAmber : styles.lineGradientAmberToBlue)
                      : (items[idx + 1].type === 'leadership' ? styles.lineGradientBlueToAmber : styles.lineBlue)
                  }`} 
                />
              )}
            </div>

            {/* Details Content Box */}
            <div className={`${styles.contentBlock} ${isLeadership ? styles.hoverAmber : styles.hoverBlue}`}>
              <div className={styles.headerRow}>
                <div className={styles.headerLeft}>
                  {/* Role Badge */}
                  <span className={`${styles.roleBadge} ${isLeadership ? styles.badgeAmber : styles.badgeBlue}`}>
                    {isLeadership ? 'LEADERSHIP' : 'ENGINEERING'}
                  </span>
                  
                  {/* Job Title & Company */}
                  <span className={styles.titleText}>
                    <strong className={styles.roleTitle}>{item.title}</strong>
                    <span className={styles.atSymbol}> @ </span>
                    <span className={styles.companyName}>{item.company}</span>
                  </span>

                  {/* Duration */}
                  <span className={styles.durationText}>({item.period})</span>
                </div>

                {/* Tech Stack Tags on the right */}
                {item.tags && item.tags.length > 0 && (
                  <div className={styles.techPills}>
                    {item.tags.map((tag, tIdx) => (
                      <span key={tIdx} className={styles.techPill}>
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Description */}
              <p className={styles.descriptionText}>
                {item.description}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
