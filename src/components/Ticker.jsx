// src/components/Ticker.jsx
import React from 'react';
import styles from './Ticker.module.css';

export default function Ticker({ items = [] }) {
  if (!items || items.length === 0) return null;

  return (
    <div className={styles.tickerContainer}>
      <div className={styles.tickerTrack}>
        <div className={styles.tickerList}>
          {items.map((item, idx) => (
            <span key={idx} className={styles.tickerItem}>
              <span className={styles.pulseDot} />
              {item}
            </span>
          ))}
        </div>
        {/* Duplicate list to achieve continuous loop */}
        <div className={styles.tickerList} aria-hidden="true">
          {items.map((item, idx) => (
            <span key={`dup-${idx}`} className={styles.tickerItem}>
              <span className={styles.pulseDot} />
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
