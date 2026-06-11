'use client';

import React, { useState } from 'react';
import styles from './FootprintMap.module.css';
import Card from './Card';
import TagPill from './TagPill';

export default function FootprintMap() {
  const [selectedCity, setSelectedCity] = useState('Pune');

  // Conferences data grouped by city
  const cityData = {
    Pune: {
      name: "Pune",
      coordinates: "18.5204° N, 73.8567° E",
      stats: { chaired: 9, awards: 2, roles: ["Conference Director", "Chairperson", "Rapporteur", "Trainer"] },
      conferences: [
        { name: "Pune Model United Nations", role: "Conference Director", committee: "OC" },
        { name: "VIT Pune MUN", role: "Under Secretary General", committee: "OC" },
        { name: "VIT Pune Youth Parliament", role: "Director", committee: "JPC" },
        { name: "Evolve MUN", role: "Chairperson", committee: "UNCSW" },
        { name: "BHISMUN", role: "Chairperson", committee: "WHO" },
        { name: "Flames MUN", role: "Co-Chair", committee: "EU" },
        { name: "Lexicon MUN", role: "Chairperson", committee: "ECOSOC" },
        { name: "Lexicon Junior MUN", role: "Chairperson", committee: "UNESCO" },
        { name: "MIT MUN", role: "Vice Moderator", committee: "AIPPM" },
        { name: "Sankalpa MUN", role: "Vice Chairperson", committee: "UNSC" }
      ]
    },
    Mumbai: {
      name: "Mumbai",
      coordinates: "19.0760° N, 72.8777° E",
      stats: { chaired: 1, awards: 1, roles: ["Delegate", "Award Winner"] },
      conferences: [
        { name: "VLP MUN Mumbai", role: "High Commission Award", committee: "Delegate" }
      ]
    }
  };

  const activeData = cityData[selectedCity];

  return (
    <div className={styles.mapSection}>
      <div className={styles.mapGrid}>
        
        {/* Left Side: Stylized Vector Maharashtra Map */}
        <div className={styles.mapContainer}>
          <div className={styles.mapTitleBlock}>
            <span className={styles.mapCoordinates}>{activeData.coordinates}</span>
            <h3 className={styles.mapTitle}>Diplomatic Footprint</h3>
          </div>
          
          <svg viewBox="0 0 500 400" className={styles.mapSvg}>
            {/* Coordinate Grid Background */}
            <defs>
              <pattern id="radar-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1" fill="rgba(232, 168, 64, 0.08)" />
                <line x1="0" y1="20" x2="20" y2="20" stroke="rgba(255, 255, 255, 0.015)" strokeWidth="0.5" />
                <line x1="20" y1="0" x2="20" y2="20" stroke="rgba(255, 255, 255, 0.015)" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#radar-grid)" />

            {/* Stylized State Outline of Maharashtra */}
            <path
              d="M 120 70 L 250 50 L 400 110 L 430 190 L 370 270 L 280 250 L 220 310 L 140 360 L 95 270 L 75 220 L 85 160 Z"
              className={styles.mapOutline}
            />

            {/* Grid coordinate lines */}
            <line x1="75" y1="50" x2="75" y2="360" stroke="rgba(232, 168, 64, 0.05)" strokeDasharray="3 3" />
            <line x1="250" y1="50" x2="250" y2="360" stroke="rgba(232, 168, 64, 0.05)" strokeDasharray="3 3" />
            <line x1="400" y1="50" x2="400" y2="360" stroke="rgba(232, 168, 64, 0.05)" strokeDasharray="3 3" />
            <line x1="75" y1="220" x2="430" y2="220" stroke="rgba(232, 168, 64, 0.05)" strokeDasharray="3 3" />

            {/* Beacons */}
            {/* Mumbai Beacon */}
            <g 
              className={`${styles.beacon} ${selectedCity === 'Mumbai' ? styles.beaconActive : ''}`} 
              onClick={() => setSelectedCity('Mumbai')}
            >
              <circle cx="75" cy="220" r="16" className={styles.beaconPulse} />
              <circle cx="75" cy="220" r="5" className={styles.beaconDot} />
              <text x="75" y="202" className={styles.beaconLabel}>Mumbai</text>
            </g>

            {/* Pune Beacon */}
            <g 
              className={`${styles.beacon} ${selectedCity === 'Pune' ? styles.beaconActive : ''}`} 
              onClick={() => setSelectedCity('Pune')}
            >
              <circle cx="125" cy="255" r="16" className={styles.beaconPulse} />
              <circle cx="125" cy="255" r="5" className={styles.beaconDot} />
              <text x="125" y="238" className={styles.beaconLabel}>Pune</text>
            </g>
          </svg>
          
          <div className={styles.mapInstructions}>
            * Click pulsing coordinate nodes to inspect regional records
          </div>
        </div>

        {/* Right Side: Regional Records Display */}
        <div className={styles.detailsContainer}>
          <Card type="amber" className={styles.detailsCard}>
            <div className={styles.detailsHeader}>
              <span className={styles.cityTag}>MH Region</span>
              <h4 className={styles.cityName}>{activeData.name} Records</h4>
            </div>

            {/* Regional Stats */}
            <div className={styles.cityStatsGrid}>
              <div className={styles.cityStatBox}>
                <span className={styles.statNum}>{activeData.stats.chaired}</span>
                <span className={styles.statLabel}>Conferences</span>
              </div>
              <div className={styles.cityStatBox}>
                <span className={styles.statNum}>{activeData.stats.awards}</span>
                <span className={styles.statLabel}>Awards/Dirs</span>
              </div>
            </div>

            <div className={styles.rolesRow}>
              {activeData.stats.roles.map((r, rIdx) => (
                <TagPill key={rIdx} type="amber" className={styles.roleTag}>
                  {r}
                </TagPill>
              ))}
            </div>

            {/* Regional Conferences list */}
            <div className={styles.confListWrapper}>
              <h5 className={styles.listHeader}>Conferences Log</h5>
              <div className={styles.confScrollArea}>
                {activeData.conferences.map((conf, cIdx) => (
                  <div key={cIdx} className={styles.confRow}>
                    <div className={styles.confInfo}>
                      <span className={styles.confTitle}>{conf.name}</span>
                      <span className={styles.confRole}>{conf.role}</span>
                    </div>
                    <span className={styles.confComm}>{conf.committee}</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>

      </div>
    </div>
  );
}
