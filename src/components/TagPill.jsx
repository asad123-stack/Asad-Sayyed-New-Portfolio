// src/components/TagPill.jsx
import React from 'react';
import styles from './TagPill.module.css';

export default function TagPill({ children, type = 'blue', className = '', ...props }) {
  const pillClass = `${styles.pill} ${
    type === 'amber' ? styles.pillAmber : styles.pillBlue
  } ${className}`;

  return (
    <span className={pillClass} {...props}>
      {children}
    </span>
  );
}
