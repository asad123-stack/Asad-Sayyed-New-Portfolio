// src/components/SectionDivider.jsx
import React from 'react';
import styles from './SectionDivider.module.css';

export default function SectionDivider({ label, className = '' }) {
  return (
    <div className={`${styles.dividerContainer} ${className}`}>
      <span className={styles.dividerLabel}>{label}</span>
      <div className={styles.dividerLine} />
    </div>
  );
}
