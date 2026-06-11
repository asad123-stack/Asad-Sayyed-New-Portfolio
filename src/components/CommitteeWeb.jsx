'use client';

import React, { useState, useEffect, useRef } from 'react';
import styles from './CommitteeWeb.module.css';

// Node data representing Asad's MUN career structure
const graphNodes = [
  // Center Node (Asad)
  { id: 'asad', label: 'ASAD', radius: 28, type: 'center', color: '#C9A84C' },
  
  // Committee Nodes (Mid-tier)
  { id: 'unsc', label: 'UNSC', radius: 18, type: 'committee', color: '#C0392B', count: 2, confs: ['VIT Pune MUN 2026', 'Sankalpa MUN 2026', 'VIT Pune MUN'], awards: ['High Commission (VIT Pune MUN)'] },
  { id: 'ecosoc', label: 'ECOSOC', radius: 18, type: 'committee', color: '#2980B9', count: 2, confs: ['Lexicon MUN 2025', 'VLP MUN Mumbai'], awards: ['High Commission (VLP MUN Mumbai)'] },
  { id: 'who', label: 'WHO', radius: 18, type: 'committee', color: '#27AE60', count: 1, confs: ['BHISMUN 2025'], awards: [] },
  { id: 'disec', label: 'DISEC', radius: 18, type: 'committee', color: '#E67E22', count: 2, confs: ['IPA MUN', 'DPCOE MUN'], awards: ['Verbal Mention (IPA)', 'Verbal Mention (DPCOE)'] },
  { id: 'hrc', label: 'HRC', radius: 18, type: 'committee', color: '#8E44AD', count: 1, confs: ['Sarvodaya MUN'], awards: ['Verbal Mention (Sarvodaya)'] },
  { id: 'uncsw', label: 'UNCSW', radius: 18, type: 'committee', color: '#C9A84C', count: 1, confs: ['Evolve MUN 2025'], awards: [] },
  { id: 'jpc', label: 'JPC', radius: 18, type: 'committee', color: '#C9A84C', count: 1, confs: ['VIT Pune Youth Parliament 2025'], awards: ['Best Delegate (JPC)'] },
  { id: 'eu', label: 'EU', radius: 18, type: 'committee', color: '#C9A84C', count: 1, confs: ['Flames MUN 2025'], awards: [] },
  { id: 'unesco', label: 'UNESCO', radius: 18, type: 'committee', color: '#C9A84C', count: 1, confs: ['Lexicon Junior MUN 2026'], awards: [] },
  { id: 'aippm', label: 'AIPPM', radius: 18, type: 'committee', color: '#C9A84C', count: 1, confs: ['MIT MUN 2026'], awards: [] },

  // Conference Nodes (Outer-tier)
  { id: 'evolve', label: 'Evolve MUN 2025', radius: 10, type: 'conference', color: '#C9A84C55', role: 'Chairperson', committee: 'UNCSW', award: 'None' },
  { id: 'bhismun', label: 'BHISMUN 2025', radius: 10, type: 'conference', color: '#C9A84C55', role: 'Chairperson', committee: 'WHO', award: 'None' },
  { id: 'yp2025', label: 'Youth Parliament 2025', radius: 10, type: 'conference', color: '#C9A84C55', role: 'Director', committee: 'JPC', award: 'Best Delegate' },
  { id: 'flames', label: 'Flames MUN 2025', radius: 10, type: 'conference', color: '#C9A84C55', role: 'Co-Chair', committee: 'EU', award: 'None' },
  { id: 'vit2026', label: 'VIT Pune MUN 2026', radius: 10, type: 'conference', color: '#C9A84C55', role: 'Rapporteur', committee: 'UNSC', award: 'None' },
  { id: 'lexicon', label: 'Lexicon MUN 2025', radius: 10, type: 'conference', color: '#C9A84C55', role: 'Chairperson', committee: 'ECOSOC', award: 'None' },
  { id: 'lexiconjr', label: 'Lexicon Junior 2026', radius: 10, type: 'conference', color: '#C9A84C55', role: 'Chairperson', committee: 'UNESCO', award: 'None' },
  { id: 'mit', label: 'MIT MUN 2026', radius: 10, type: 'conference', color: '#C9A84C55', role: 'Vice Moderator', committee: 'AIPPM', award: 'None' },
  { id: 'sankalpa', label: 'Sankalpa MUN 2026', radius: 10, type: 'conference', color: '#C9A84C55', role: 'Vice Chairperson', committee: 'UNSC', award: 'None' },
  { id: 'vlp', label: 'VLP MUN Mumbai', radius: 10, type: 'conference', color: '#C9A84C55', role: 'Delegate', committee: 'ECOSOC', award: 'High Commission' },
  { id: 'ipa', label: 'IPA MUN', radius: 10, type: 'conference', color: '#C9A84C55', role: 'Delegate', committee: 'DISEC', award: 'Verbal Mention' },
  { id: 'sarvodaya', label: 'Sarvodaya MUN', radius: 10, type: 'conference', color: '#C9A84C55', role: 'Delegate', committee: 'HRC', award: 'Verbal Mention' },
  { id: 'dpcoe', label: 'DPCOE MUN', radius: 10, type: 'conference', color: '#C9A84C55', role: 'Delegate', committee: 'DISEC', award: 'Verbal Mention' },
];

// Link connections
const graphLinks = [
  // Center to Committees
  { source: 'asad', target: 'unsc', type: 'center-committee' },
  { source: 'asad', target: 'ecosoc', type: 'center-committee' },
  { source: 'asad', target: 'who', type: 'center-committee' },
  { source: 'asad', target: 'disec', type: 'center-committee' },
  { source: 'asad', target: 'hrc', type: 'center-committee' },
  { source: 'asad', target: 'uncsw', type: 'center-committee' },
  { source: 'asad', target: 'jpc', type: 'center-committee' },
  { source: 'asad', target: 'eu', type: 'center-committee' },
  { source: 'asad', target: 'unesco', type: 'center-committee' },
  { source: 'asad', target: 'aippm', type: 'center-committee' },
  
  // Committees to Conferences
  { source: 'uncsw', target: 'evolve', type: 'committee-conference' },
  { source: 'who', target: 'bhismun', type: 'committee-conference' },
  { source: 'jpc', target: 'yp2025', type: 'committee-conference' },
  { source: 'eu', target: 'flames', type: 'committee-conference' },
  { source: 'unsc', target: 'vit2026', type: 'committee-conference' },
  { source: 'ecosoc', target: 'lexicon', type: 'committee-conference' },
  { source: 'unesco', target: 'lexiconjr', type: 'committee-conference' },
  { source: 'aippm', target: 'mit', type: 'committee-conference' },
  { source: 'unsc', target: 'sankalpa', type: 'committee-conference' },
  { source: 'ecosoc', target: 'vlp', type: 'committee-conference' },
  { source: 'disec', target: 'ipa', type: 'committee-conference' },
  { source: 'hrc', target: 'sarvodaya', type: 'committee-conference' },
  { source: 'disec', target: 'dpcoe', type: 'committee-conference' },
];

export default function CommitteeWeb() {
  const containerRef = useRef(null);
  const svgRef = useRef(null);
  const [d3Loaded, setD3Loaded] = useState(false);
  const [tooltip, setTooltip] = useState({ visible: false, x: 0, y: 0, title: '', lines: [] });
  const [toast, setToast] = useState({ visible: false, message: '' });

  // Load D3 script dynamically on mount
  useEffect(() => {
    if (window.d3) {
      setD3Loaded(true);
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/d3@7';
    script.async = true;
    script.onload = () => setD3Loaded(true);
    document.body.appendChild(script);

    return () => {
      // clean up if necessary
    };
  }, []);

  // Initialize and run D3 force simulation
  useEffect(() => {
    if (!d3Loaded || !svgRef.current || !containerRef.current) return;
    
    const d3 = window.d3;
    const width = containerRef.current.clientWidth;
    const height = 440; // canvas height offset by labels/legend
    
    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove(); // clean re-renders

    // Deep clone data to allow simulation mutations safely
    const nodes = JSON.parse(JSON.stringify(graphNodes));
    const links = JSON.parse(JSON.stringify(graphLinks));

    // Entry animation "explode": nodes start clustered at center
    nodes.forEach(n => {
      n.x = width / 2;
      n.y = height / 2;
      if (n.type === 'center') {
        n.fx = width / 2;
        n.fy = height / 2;
      }
    });

    // Create D3 Force simulation
    const simulation = d3.forceSimulation(nodes)
      .force("link", d3.forceLink(links).id(d => d.id).distance(d => d.type === "center-committee" ? 110 : 60))
      .force("charge", d3.forceManyBody().strength(-240))
      .force("center", d3.forceCenter(width / 2, height / 2))
      .force("collision", d3.forceCollide().radius(d => d.radius + 12));

    // Draw Links
    const link = svg.append("g")
      .selectAll("line")
      .data(links)
      .enter()
      .append("line")
      .attr("stroke", d => d.type === "center-committee" ? "#C9A84C" : "#FFFFFF")
      .attr("stroke-width", d => d.type === "center-committee" ? 2.5 : 1)
      .attr("stroke-opacity", d => d.type === "center-committee" ? 0.6 : 0.2)
      .style("transition", "stroke-opacity 0.3s ease, stroke-width 0.3s ease");

    // Draw Nodes
    const node = svg.append("g")
      .selectAll("g")
      .data(nodes)
      .enter()
      .append("g")
      .attr("cursor", d => d.type === 'center' ? 'default' : 'grab')
      .call(d3.drag()
        .on("start", dragstarted)
        .on("drag", dragged)
        .on("end", dragended)
      );

    // Draw circles inside node groups
    node.append("circle")
      .attr("r", d => d.radius)
      .attr("fill", d => d.color || "#C9A84C")
      .attr("stroke", d => d.type === 'center' ? 'none' : '#0A0F1E')
      .attr("stroke-width", 1.5)
      .style("transition", "opacity 0.3s ease, transform 0.2s ease");

    // Pulsing circle for Center node
    node.filter(d => d.type === 'center')
      .append("circle")
      .attr("r", 28)
      .attr("class", styles.centerPulseRing);

    // Draw Text Labels inside/below node groups
    node.append("text")
      .attr("text-anchor", "middle")
      .attr("dy", d => d.type === 'center' ? 4 : d.radius + 14)
      .attr("fill", d => d.type === 'center' ? '#0A0F1E' : '#F0EDE6')
      .style("font-family", d => d.type === 'center' ? 'var(--font-jetbrains-mono), monospace' : 'var(--font-dm-sans), sans-serif')
      .style("font-size", d => d.type === 'center' ? '11px' : d.type === 'committee' ? '11px' : '9px')
      .style("font-weight", d => d.type === 'center' ? '700' : '500')
      .style("opacity", d => d.type === 'conference' ? 0.7 : 1)
      .style("pointer-events", "none")
      .style("transition", "opacity 0.3s ease")
      .text(d => d.label);

    // Tick coordinates update
    simulation.on("tick", () => {
      link
        .attr("x1", d => d.source.x)
        .attr("y1", d => d.source.y)
        .attr("x2", d => d.target.x)
        .attr("y2", d => d.target.y);

      node
        .attr("transform", d => `translate(${d.x}, ${d.y})`);
    });

    // Node drag handlers
    function dragstarted(event, d) {
      if (d.type === 'center') return;
      if (!event.active) simulation.alphaTarget(0.3).restart();
      d.fx = d.x;
      d.fy = d.y;
    }

    function dragged(event, d) {
      if (d.type === 'center') return;
      d.fx = event.x;
      d.fy = event.y;
    }

    function dragended(event, d) {
      if (d.type === 'center') return;
      if (!event.active) simulation.alphaTarget(0);
      d.fx = null;
      d.fy = null;
    }

    // Interactivity: Hover effects
    node.on("mouseenter", (event, d) => {
      // PING effect on Center Node
      if (d.type === 'center') {
        node.selectAll("circle").style("opacity", 1);
        node.selectAll("text").style("opacity", 1);
        link.style("stroke-opacity", 0.9).style("stroke-width", d => d.type === "center-committee" ? 3.5 : 1.5);
        
        setTimeout(() => {
          node.selectAll("circle").style("opacity", 1);
          node.selectAll("text").style("opacity", n => n.type === 'conference' ? 0.7 : 1);
          link.style("stroke-opacity", l => l.type === 'center-committee' ? 0.6 : 0.2)
              .style("stroke-width", d => d.type === "center-committee" ? 2.5 : 1);
        }, 600);
        return;
      }

      // Check linked connections
      const connectedNodeIds = new Set([d.id, 'asad']);
      links.forEach(l => {
        const sourceId = l.source.id || l.source;
        const targetId = l.target.id || l.target;
        if (sourceId === d.id) connectedNodeIds.add(targetId);
        if (targetId === d.id) connectedNodeIds.add(sourceId);
      });

      // Apply opacity fade out to unconnected paths
      node.selectAll("circle").style("opacity", n => connectedNodeIds.has(n.id) ? 1 : 0.1);
      node.selectAll("text").style("opacity", n => connectedNodeIds.has(n.id) ? 1 : 0.1);
      link.style("stroke-opacity", l => {
        const sId = l.source.id || l.source;
        const tId = l.target.id || l.target;
        return (sId === d.id || tId === d.id) ? 0.8 : 0.05;
      });

      // Build Tooltip specifications
      let title = d.label;
      let lines = [];

      if (d.type === 'committee') {
        lines.push(`Total Chaired: ${d.count} times`);
        if (d.confs && d.confs.length > 0) {
          lines.push(`Timeline: ${d.confs.join(', ')}`);
        }
        if (d.awards && d.awards.length > 0) {
          lines.push(`Awards: ${d.awards.join(', ')}`);
        }
      } else if (d.type === 'conference') {
        lines.push(`Role: ${d.role}`);
        lines.push(`Committee: ${d.committee}`);
        if (d.award && d.award !== 'None') {
          lines.push(`Accolade: ${d.award}`);
        }
      }

      setTooltip({
        visible: true,
        x: event.pageX,
        y: event.pageY,
        title,
        lines
      });
    });

    node.on("mousemove", (event) => {
      setTooltip(prev => ({
        ...prev,
        x: event.pageX,
        y: event.pageY
      }));
    });

    node.on("mouseleave", () => {
      // Settle all elements back to default opacity levels
      node.selectAll("circle").style("opacity", 1);
      node.selectAll("text").style("opacity", n => n.type === 'conference' ? 0.7 : 1);
      link.style("stroke-opacity", l => l.type === 'center-committee' ? 0.6 : 0.2);
      
      setTooltip(prev => ({ ...prev, visible: false }));
    });

    // Click behavior - triggering a custom dispatcher
    node.on("click", (event, d) => {
      const promptText = `Tell me more about Asad's ${d.label} experience`;
      
      setToast({
        visible: true,
        message: `Prompt Copied: "${promptText}"`
      });

      // Call global assistant hook if present
      if (typeof window.sendPrompt === 'function') {
        window.sendPrompt(promptText);
      }

      // Dispatch browser custom event
      const customEvent = new CustomEvent('assistant-prompt', { detail: promptText });
      window.dispatchEvent(customEvent);
    });

    return () => {
      simulation.stop();
    };

  }, [d3Loaded]);

  // Toast automatically hides after timeout
  useEffect(() => {
    if (toast.visible) {
      const timer = setTimeout(() => {
        setToast({ visible: false, message: '' });
      }, 3500);
      return () => clearTimeout(timer);
    }
  }, [toast.visible]);

  return (
    <div ref={containerRef} className={styles.container}>
      {/* Legend Annotation row above the graph */}
      <div className={styles.legendRow}>
        <div className={styles.legendItem}>
          <span className={styles.legendDot} style={{ backgroundColor: '#C9A84C' }} />
          <span>You</span>
        </div>
        <div className={styles.legendItem}>
          <span className={styles.legendDot} style={{ backgroundColor: '#C0392B' }} />
          <span>Committee</span>
        </div>
        <div className={styles.legendItem}>
          <span className={styles.legendDot} style={{ backgroundColor: 'rgba(201, 168, 76, 0.35)' }} />
          <span>Conference</span>
        </div>
      </div>

      {/* Top right corner live graph details */}
      <div className={styles.liveCounter}>
        24 NODES &middot; 13 CONFERENCES &middot; 10 COMMITTEES
      </div>

      {/* Canvas Element */}
      <svg ref={svgRef} className={styles.svgCanvas} />

      {/* Instructions below the graph */}
      <div className={styles.instructionText}>
        HOVER ANY NODE TO INSPECT &middot; DRAG TO EXPLORE &middot; CLICK TO QUEUE PROMPT
      </div>

      {/* Absolutely positioned Tooltip */}
      {tooltip.visible && (
        <div 
          className={styles.mapTooltip}
          style={{
            left: tooltip.x - (containerRef.current ? containerRef.current.getBoundingClientRect().left : 0),
            top: tooltip.y - (containerRef.current ? containerRef.current.getBoundingClientRect().top : 0),
            transform: 'translate(-50%, -115%)',
            pointerEvents: 'none'
          }}
        >
          <div className={styles.tooltipTitle}>{tooltip.title}</div>
          <div className={styles.tooltipDetails}>
            {tooltip.lines.map((line, idx) => (
              <div key={idx}>{line}</div>
            ))}
          </div>
        </div>
      )}

      {/* Copied/Queued Prompt Toast */}
      {toast.visible && (
        <div className={styles.toast}>
          <span className={styles.toastIcon}>🇺🇳</span>
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}
