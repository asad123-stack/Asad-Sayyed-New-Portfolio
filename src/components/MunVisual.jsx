'use client';

import React, { useState, useEffect } from 'react';
import styles from './MunVisual.module.css';
import { chairs, awards } from '@/lib/data';

export default function MunVisual() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [displayedRecords, setDisplayedRecords] = useState([]);
  const [animating, setAnimating] = useState(false);

  // Unified lists of all records enriched with flags, cities, and tiers
  const unifiedRecords = [
    ...chairs.map(c => ({
      ...c,
      recordType: 'chair', // Executive Board
      accent: 'gold',
      location: c.location || 'Pune',
      flag: '🇮🇳',
      displayTitle: c.conference,
      displayRole: c.role,
      displayBadge: c.committee,
      displayMeta: `${c.year} &middot; ${c.location || 'Pune'}`
    })),
    ...awards.map(a => {
      const isMumbai = a.conference.includes('Mumbai') || a.conference.includes('VLP');
      return {
        ...a,
        recordType: 'award', // Laurels
        accent: a.type === 'amber' ? 'gold' : 'silver',
        location: isMumbai ? 'Mumbai' : 'Pune',
        flag: '🇮🇳',
        displayTitle: a.conference,
        displayRole: a.award,
        displayBadge: a.type === 'amber' ? 'Laurel' : 'Mention',
        displayMeta: isMumbai ? `${a.award} &middot; Mumbai` : `${a.award} &middot; Pune`
      };
    })
  ];

  // Filters configuration matching operations room theme
  const filters = [
    { label: 'All Records (17)', id: 'All' },
    { label: 'Executive Board (10)', id: 'Chair' },
    { label: 'Laurels & Awards (7)', id: 'Award' },
    { label: 'Mumbai Network (3)', id: 'Mumbai' },
    { label: 'Pune Network (13)', id: 'Pune' }
  ];

  // Trigger grid animation when filter changes
  useEffect(() => {
    setAnimating(true);
    const timer = setTimeout(() => {
      const filtered = unifiedRecords.filter(rec => {
        if (activeFilter === 'All') return true;
        if (activeFilter === 'Chair') return rec.recordType === 'chair';
        if (activeFilter === 'Award') return rec.recordType === 'award';
        if (activeFilter === 'Mumbai') return rec.location === 'Mumbai';
        if (activeFilter === 'Pune') return rec.location === 'Pune';
        return true;
      });
      setDisplayedRecords(filtered);
      setAnimating(false);
    }, 200);

    return () => clearTimeout(timer);
  }, [activeFilter]);

  // Helper to fetch star ratings for awards
  const getStarRating = (awardName) => {
    if (!awardName) return '';
    const name = awardName.toLowerCase();
    if (name.includes('best') || name.includes('first')) return '★★★';
    if (name.includes('high') || name.includes('commission')) return '★★';
    return '★';
  };

  // Helper to fetch role badges
  const getRoleBadge = (rec) => {
    if (rec.recordType === 'chair') return { text: 'EB', class: styles.badgeEB };
    if (rec.role && rec.role.toLowerCase().includes('chair')) return { text: 'EB', class: styles.badgeEB };
    if (rec.recordType === 'award') return { text: 'DEL', class: styles.badgeDEL };
    return { text: 'OC', class: styles.badgeOC };
  };

  return (
    <div className={styles.container}>
      {/* Filter Tabs styled as Manila Folder tabs */}
      <div className={styles.tabContainer}>
        {filters.map(f => (
          <button
            key={f.id}
            className={`${styles.folderTab} ${activeFilter === f.id ? styles.folderTabActive : ''}`}
            onClick={() => setActiveFilter(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Dossier Grid Layout */}
      <div className={`${styles.dossierGrid} ${animating ? styles.gridAnimating : ''}`}>
        {displayedRecords.map((rec, idx) => {
          const badge = getRoleBadge(rec);
          return (
            <div key={idx} className={styles.dossierRecordCard}>
              <div className={styles.recordCardTop}>
                
                {/* Header elements: Flag and Role Type */}
                <div className={styles.recordHeaderRow}>
                  <span className={`${styles.roleBadge} ${badge.class}`}>
                    {badge.text}
                  </span>
                  <span className={styles.flagBadge}>{rec.flag}</span>
                </div>

                {/* Conference Title */}
                <h3 className={styles.recordTitle}>{rec.displayTitle}</h3>
                
                {/* Specific Role details */}
                <p className={styles.recordDesc}>
                  {rec.recordType === 'chair' ? (
                    <>Chaired committee as <strong>{rec.displayRole}</strong></>
                  ) : (
                    <>Represented and accladed with <strong>{rec.displayRole}</strong></>
                  )}
                </p>

                {/* Star rating for award plaque */}
                {rec.recordType === 'award' && (
                  <div className={styles.ratingStars} title={rec.displayRole}>
                    {getStarRating(rec.displayRole)}
                  </div>
                )}
              </div>

              {/* Bottom Details block */}
              <div className={styles.recordCardBottom}>
                <span 
                  className={styles.recordMeta}
                  dangerouslySetInnerHTML={{ __html: rec.displayMeta }}
                />
                <span className={styles.recordCommittee}>{rec.displayBadge}</span>
              </div>

            </div>
          );
        })}
      </div>
    </div>
  );
}
