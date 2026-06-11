'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Nav.module.css';

export default function Nav() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: 'Home', path: '/' },
    { name: 'Projects', path: '/projects' },
    { name: 'MUN', path: '/mun' },
    { name: 'Experience', path: '/experience' },
    { name: 'Contact', path: '/contact' }
  ];

  const handleToggle = () => setIsOpen(!isOpen);
  const handleLinkClick = () => setIsOpen(false);

  return (
    <nav className={styles.navbar}>
      <div className={styles.navContainer}>
        {/* Left Logo - Image rendering with hover transitions */}
        <Link href="/" className={styles.logo} onClick={handleLinkClick} aria-label="Asad Sayyed Home">
          <img 
            src="/logo.png" 
            className={styles.navLogo} 
            alt="Asad Sayyed Logo" 
          />
        </Link>

        {/* Center Links (Desktop) */}
        <div className={styles.navLinks}>
          {links.map((link, idx) => {
            const isActive = pathname === link.path;
            return (
              <Link
                key={idx}
                href={link.path}
                className={`${styles.linkItem} ${isActive ? styles.activeLink : ''}`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>

        {/* Right Opportunities Pill */}
        <div className={styles.oppPill}>
          <span className={styles.greenDot} />
          <span className={styles.pillText}>Open to Opportunities</span>
        </div>

        {/* Hamburger Icon */}
        <button 
          className={`${styles.hamburger} ${isOpen ? styles.hamburgerActive : ''}`} 
          onClick={handleToggle}
          aria-label="Toggle menu"
        >
          <span className={styles.bar}></span>
          <span className={styles.bar}></span>
          <span className={styles.bar}></span>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`${styles.mobileMenu} ${isOpen ? styles.menuOpen : ''}`}>
        <div className={styles.mobileLinks}>
          {links.map((link, idx) => {
            const isActive = pathname === link.path;
            return (
              <Link
                key={idx}
                href={link.path}
                className={`${styles.mobileLinkItem} ${isActive ? styles.mobileActiveLink : ''}`}
                onClick={handleLinkClick}
              >
                {link.name}
              </Link>
            );
          })}
          <div className={styles.mobileOppPill}>
            <span className={styles.greenDot} />
            <span className={styles.pillText}>Open to Opportunities</span>
          </div>
        </div>
      </div>
    </nav>
  );
}
