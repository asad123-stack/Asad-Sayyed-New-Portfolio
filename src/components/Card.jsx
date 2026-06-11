// src/components/Card.jsx
import React from 'react';
import styles from './Card.module.css';

export default function Card({ children, type = 'blue', className = '', ...props }) {
  const cardClass = `${styles.card} ${
    type === 'amber' ? styles.cardAmber : styles.cardBlue
  } ${className}`;

  return (
    <div className={cardClass} {...props}>
      {children}
    </div>
  );
}
