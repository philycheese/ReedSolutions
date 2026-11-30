"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import styles from "./workflow-diagrams.module.css";

function DiagramCard({ title, dark = false, children }: {
  title: string;
  dark?: boolean;
  children: ReactNode;
}) {
  const card = useRef<HTMLElement>(null);
  const titleId = useId();
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    const element = card.current;
    if (!element || !("IntersectionObserver" in window)) return;

    let inView = false;
    const syncPlayback = () => setAnimating(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting && entry.intersectionRatio >= 0.2;
      syncPlayback();
    }, { threshold: 0.2 });

    observer.observe(element);
    document.addEventListener("visibilitychange", syncPlayback);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncPlayback);
    };
  }, []);

  return (
    <figure ref={card} className={dark ? styles.dark : styles.light} aria-labelledby={titleId} data-animate={animating || undefined}>
      <figcaption id={titleId} className={styles.caption}>{title}</figcaption>
      {children}
    </figure>
  );
}

function Connection() {
  return (
    <div className={styles.comparison}>
      <div className={styles.lane}>
        <span className={styles.label}>By hand</span>
        <svg viewBox="0 0 156 54" aria-hidden="true" className={styles.sequence}>
          <path className={styles.manualLine} d="M25 27h106" />
          <g className={styles.manualStep}>
            <rect x="3" y="7" width="39" height="39" rx="8" />
            <path d="M18 22h13v16H18z M14 33h-2V17h14v2" />
          </g>
          <g className={styles.manualStep}>
            <rect x="58.5" y="7" width="39" height="39" rx="8" />
            <circle cx="76" cy="25" r="7" /><path d="m81 30 6 6" />
          </g>
          <g className={styles.manualStep}>
            <rect x="114" y="7" width="39" height="39" rx="8" />
            <path d="M130 19h-4v18h15V19h-4 M130 17h7v5h-7z M130 29h7" />
          </g>
        </svg>
        <span className={styles.action}>Copy, look up, paste</span>
      </div>
      <div className={styles.lane}>
        <span className={styles.label}>Connected</span>
        <svg viewBox="0 0 156 54" aria-hidden="true" className={styles.sequence}>
          <path className={styles.linkBase} d="M44 27h68" />
          <path className={styles.linkFlow} pathLength="1" d="M44 27h68" />
          <g className={styles.linkedTools}>
            <rect x="4" y="7" width="40" height="39" rx="8" />
            <rect x="112" y="7" width="40" height="39" rx="8" />
            <path d="M13 20h22v15H13z M13 20l11 9 11-9 M126 17h9l4 4v15h-13z M134 17v5h5 M129 26h7m-7 4h7" />
          </g>
        </svg>
        <span className={styles.action}>Automatic lookup</span>
      </div>
    </div>
  );
}

function AgentScope() {
  return (
    <svg className={styles.scope} viewBox="0 0 440 148" role="img" aria-label="An AI agent handles routine work and sends exceptions to your team for review.">
      <path className={styles.branchBase} d="M220 55v13q0 8-10 8H105q-9 0-9 9v11 M220 68q0 8 10 8h105q9 0 9 9v11" />
      <path className={styles.agentBranch} pathLength="1" d="M220 55v13q0 8-10 8H105q-9 0-9 9v11" />
      <path className={styles.teamBranch} pathLength="1" d="M220 55v13q0 8 10 8h105q9 0 9 9v11" />
      <g className={styles.agent}>
        <rect x="159" y="9" width="122" height="45" rx="22.5" />
        <path d="m181 21 9 5v11l-9 5-9-5V26z M172 26l9 5 9-5m-9 5v11" />
        <text x="201" y="38">AI agent</text>
      </g>
      <g className={styles.routine}>
        <rect x="8" y="96" width="176" height="43" rx="6" />
        <path d="m25 117 5 5 10-11" />
        <text x="49" y="124">Routine work</text>
      </g>
      <g className={styles.review}>
        <rect x="256" y="96" width="176" height="43" rx="6" />
        <circle cx="282" cy="112" r="4.5" /><path d="M274 126c0-10 16-10 16 0" />
        <text x="299" y="124">Team review</text>
      </g>
    </svg>
  );
}

export function ConnectionDiagram() {
  return <DiagramCard title="Skip the copy and paste"><Connection /></DiagramCard>;
}

export function AgentDiagram() {
  return <DiagramCard dark title="Choose what an agent can do"><AgentScope /></DiagramCard>;
}
