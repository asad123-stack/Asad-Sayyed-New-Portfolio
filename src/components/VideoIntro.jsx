'use client';

import React, { useState, useEffect, useRef } from 'react';
import styles from './VideoIntro.module.css';
import CinematicLayer from './CinematicLayer';
import HeroContent from './HeroContent';

export default function VideoIntro() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [showSoundBadge, setShowSoundBadge] = useState(true);
  const [mounted, setMounted] = useState(false);

  const fgVideoRef = useRef(null);
  const bgVideoRef = useRef(null);
  const nextSectionRef = useRef(null);

  // Set mounted state to prevent hydration issues
  useEffect(() => {
    setMounted(true);

    // Auto-hide the "Tap for sound" badge after 4 seconds
    const timer = setTimeout(() => {
      setShowSoundBadge(false);
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  // Sync background video timing with foreground video
  const handleTimeUpdate = () => {
    if (fgVideoRef.current && bgVideoRef.current) {
      const fgTime = fgVideoRef.current.currentTime;
      const bgTime = bgVideoRef.current.currentTime;

      // If they drift by more than 0.25s, sync them up
      if (Math.abs(fgTime - bgTime) > 0.25) {
        bgVideoRef.current.currentTime = fgTime;
      }
    }
  };

  // Sync play/pause states
  const togglePlay = () => {
    if (!fgVideoRef.current || !bgVideoRef.current) return;

    if (isPlaying) {
      fgVideoRef.current.pause();
      bgVideoRef.current.pause();
      setIsPlaying(false);
    } else {
      fgVideoRef.current.play().catch(err => console.log("Play interrupted:", err));
      bgVideoRef.current.play().catch(err => console.log("Play interrupted:", err));
      setIsPlaying(true);
    }
  };

  // Sync mute/unmute states
  const toggleMute = () => {
    if (!fgVideoRef.current || !bgVideoRef.current) return;

    const newMuted = !isMuted;
    fgVideoRef.current.muted = newMuted;
    bgVideoRef.current.muted = newMuted;
    setIsMuted(newMuted);

    // If the user manually interacts with audio, hide the badge immediately
    setShowSoundBadge(false);
  };

  // Click handler for scroll indicator
  const scrollToNextSection = () => {
    const nextElem = document.getElementById('next-section');
    if (nextElem) {
      nextElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (!mounted) {
    // Return empty shell matching layout background color to avoid hydration mismatch
    return <div className={styles.heroContainer} style={{ backgroundColor: '#080C14' }}></div>;
  }

  return (
    <>
      {/* Fullscreen Sticky Hero Section */}
      <section className={styles.heroContainer}>
        {/* Background Blurred Ambient Duplicate */}
        <div className={styles.bgVideoContainer}>
          <video
            ref={bgVideoRef}
            className={styles.bgVideo}
            src="/hero-video.mp4"
            autoPlay
            loop
            muted
            playsInline
          />
          {/* Deep cinematic blue-black color overlay */}
          <div className={styles.bgColorOverlay} />
        </div>

        {/* Cinematic Vertical Vignette Overlay */}
        <div className={styles.cinematicOverlay} />

        {/* Three.js Cinematic Layer */}
        <div className={styles.canvasContainer}>
          <CinematicLayer />
        </div>

        {/* Hero Content Grid (Left Video, Right Text) */}
        <div className={styles.contentGrid}>
          {/* Left: Foreground widescreen video */}
          <div className={styles.videoContent}>
            <div className={styles.fgVideoWrapper}>
              {/* Tap for sound float badge */}
              <div className={`${styles.tapForSoundBadge} ${!showSoundBadge ? styles.tapForSoundHidden : ''}`}>
                Tap for sound
              </div>

              <video
                ref={fgVideoRef}
                className={styles.fgVideo}
                src="/hero-video.mp4"
                autoPlay
                loop
                muted={isMuted}
                playsInline
                preload="metadata"
                onTimeUpdate={handleTimeUpdate}
                onClick={toggleMute}
                style={{ cursor: 'pointer' }}
              />
            </div>
          </div>

          {/* Right: Hero Content Panel */}
          <HeroContent />
        </div>

        {/* Scroll Down Indicator */}
        <div className={styles.scrollIndicator} onClick={scrollToNextSection}>
          <div className={styles.scrollLine} />
          <svg className={styles.scrollChevron} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>

        {/* Bottom Right Controls */}
        <div className={styles.videoControls}>
          {/* Mute / Unmute Button */}
          <button
            className={styles.controlButton}
            onClick={toggleMute}
            aria-label={isMuted ? "Unmute video" : "Mute video"}
          >
            {isMuted ? (
              // Speaker Muted Icon
              <svg viewBox="0 0 24 24">
                <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.21.05-.42.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.03c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z" />
              </svg>
            ) : (
              // Speaker Unmuted Icon
              <svg viewBox="0 0 24 24">
                <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
              </svg>
            )}
          </button>

          {/* Play / Pause Button */}
          <button
            className={styles.controlButton}
            onClick={togglePlay}
            aria-label={isPlaying ? "Pause video" : "Play video"}
          >
            {isPlaying ? (
              // Pause Icon
              <svg viewBox="0 0 24 24">
                <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
              </svg>
            ) : (
              // Play Icon
              <svg viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </button>
        </div>
      </section>

      {/* Next Section (Targets Scroll Down) */}
      <section id="next-section" className={styles.nextSection}>
        <div className={styles.nextSectionContent}>
          <h2 className={styles.nextSectionTitle}>Intersection of Leadership &amp; Engineering</h2>
          <p className={styles.nextSectionBody}>
            Asad Sayyed operates at the unique convergence of secure system designs, technological entrepreneurship, and international policy. Moving from deep technical layers of firmware exploitation and AI/ML algorithms to diplomatic negotiations and corporate leadership, this portfolio represents a multidisciplinary journey.
          </p>
        </div>
      </section>
    </>
  );
}
