// src/components/Footer.jsx
import React from 'react';
import Link from 'next/link';
import styles from './Footer.module.css';
import { personalInfo } from '@/lib/data';

export default function Footer() {
  const links = [
    { name: 'Home', path: '/' },
    { name: 'Projects', path: '/projects' },
    { name: 'MUN', path: '/mun' },
    { name: 'Experience', path: '/experience' },
    { name: 'Contact', path: '/contact' }
  ];

  const { bio, socials } = personalInfo;

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        
        {/* Left Column: Custom Logo Image & Bio */}
        <div className={styles.columnLeft}>
          <img 
            src="/logo.png" 
            className={styles.footerLogo} 
            alt="Asad Sayyed" 
          />
          <p className={styles.bio}>
            {bio}
          </p>
        </div>

        {/* Center Column: Quick Nav Links */}
        <div className={styles.columnCenter}>
          <h4 className={styles.sectionHeader}>Navigation</h4>
          <ul className={styles.linkList}>
            {links.map((link, idx) => (
              <li key={idx}>
                <Link href={link.path} className={styles.link}>
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Column: Social Links */}
        <div className={styles.columnRight}>
          <h4 className={styles.sectionHeader}>Connect</h4>
          <div className={styles.socialIcons}>
            
            {/* LinkedIn */}
            {socials.linkedin && (
              <a href={socials.linkedin} target="_blank" rel="noopener noreferrer" className={styles.iconLink} aria-label="LinkedIn">
                <svg viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
                </svg>
              </a>
            )}

            {/* GitHub */}
            {socials.github && (
              <a href={socials.github} target="_blank" rel="noopener noreferrer" className={styles.iconLink} aria-label="GitHub">
                <svg viewBox="0 0 24 24">
                  <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/>
                </svg>
              </a>
            )}

            {/* Email */}
            {socials.email && (
              <a href={`mailto:${socials.email}`} className={styles.iconLink} aria-label="Email">
                <svg viewBox="0 0 24 24">
                  <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0-2-.9-2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                </svg>
              </a>
            )}

            {/* Instagram */}
            {socials.instagram && (
              <a href={socials.instagram} target="_blank" rel="noopener noreferrer" className={styles.iconLink} aria-label="Instagram">
                <svg viewBox="0 0 24 24">
                  <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2a3.6 3.6 0 0 0-3.6 3.6v8.8A3.6 3.6 0 0 0 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6A3.6 3.6 0 0 0 16.4 4H7.6m8.9 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z"/>
                </svg>
              </a>
            )}

          </div>
        </div>

      </div>

      {/* Bottom copyright note */}
      <div className={styles.bottomBar}>
        <div className={styles.bottomContainer}>
          <span>Built with intention.</span>
          <span>&copy; 2025 Asad Sayyed &middot; All Rights Reserved</span>
        </div>
      </div>
    </footer>
  );
}
