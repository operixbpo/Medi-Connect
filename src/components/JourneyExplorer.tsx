"use client";

import Link from "next/link";
import { useState, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Check, MapPin } from "@phosphor-icons/react";
import { JOURNEY_STAGES } from "@/data/site-data";

export function JourneyExplorer({ idPrefix = "journey" }: { idPrefix?: string }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const stage = JOURNEY_STAGES[activeIndex];

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    let next = idx;
    if (e.key === "ArrowRight") next = (idx + 1) % JOURNEY_STAGES.length;
    else if (e.key === "ArrowLeft")
      next = (idx + JOURNEY_STAGES.length - 1) % JOURNEY_STAGES.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = JOURNEY_STAGES.length - 1;
    else return;

    e.preventDefault();
    setActiveIndex(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div>
      <div
        className="journey-tabs"
        role="tablist"
        aria-label="Patient care journey stages"
      >
        {JOURNEY_STAGES.map((item, idx) => {
          const selected = idx === activeIndex;
          return (
            <button
              key={item.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              id={`${idPrefix}-tab-${idx}`}
              type="button"
              role="tab"
              className="journey-tab"
              aria-selected={selected}
              aria-controls={`${idPrefix}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveIndex(idx)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
            >
              {selected ? (
                <motion.span
                  layoutId={`${idPrefix}-active-tab`}
                  className="journey-tab-bg"
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 420, damping: 34 }
                  }
                />
              ) : null}
              <span className="journey-tab-content">
                <span className="journey-step-badge tabular">{item.step}</span>
                <span className="journey-tab-text">
                  <strong>{item.label}</strong>
                  <span>{item.location}</span>
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={stage.id}
          id={`${idPrefix}-panel`}
          role="tabpanel"
          aria-labelledby={`${idPrefix}-tab-${activeIndex}`}
          className="journey-stage-panel"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        >
          <figure className="journey-stage-media">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={stage.image} alt={stage.alt} loading="lazy" />
            <figcaption>{stage.caption}</figcaption>
          </figure>

          <div className="journey-stage-copy">
            <div className="journey-stage-meta">
              <MapPin size={15} weight="regular" aria-hidden="true" />
              <span>
                Stage {stage.step}: {stage.location}
              </span>
            </div>
            <h3>{stage.title}</h3>
            <p>{stage.summary}</p>
            <ul className="check-list">
              {stage.tasks.map((task) => (
                <li key={task}>
                  <Check size={16} weight="bold" aria-hidden="true" />
                  <span>{task}</span>
                </li>
              ))}
            </ul>
            <Link className="btn btn-primary" href="/plan">
              <span>Plan My Visit</span>
              <span className="btn-badge" aria-hidden="true">
                <ArrowUpRight size={15} weight="bold" />
              </span>
            </Link>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
