"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { JOURNEY_CHECKLIST, JOURNEY_FAQS } from "@/data/site-data";
import { JourneyExplorer } from "@/components/JourneyExplorer";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ClosingBand } from "@/components/ClosingBand";

export function JourneyView() {
  const [checked, setChecked] = useState<boolean[]>(() =>
    JOURNEY_CHECKLIST.map(() => false),
  );
  const prefersReducedMotion = useReducedMotion();

  const toggleItem = (idx: number) => {
    setChecked((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  const checkedCount = checked.filter(Boolean).length;
  const pct = (checkedCount / JOURNEY_CHECKLIST.length) * 100;

  return (
    <main id="main">
      <section className="page-intro">
        <div className="container">
          <h1>Every step, clearly connected.</h1>
          <p className="lead">
            Explore how MediConnect helps before travel, on arrival, during your
            stay and after you return home to Bangladesh.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <JourneyExplorer idPrefix="page-journey" />
        </div>
      </section>

      <section className="section section-band">
        <div className="container split-section">
          <div>
            <h2>Prepare for a calmer departure.</h2>
            <p style={{ marginTop: 14 }}>
              Use this checklist to prepare for a conversation with your
              coordinator. Your hospital may request additional documents.
            </p>
            <p
              className="tabular"
              aria-live="polite"
              style={{
                marginTop: 20,
                fontWeight: 700,
                color: "var(--accent)",
                fontSize: "0.95rem",
              }}
            >
              {checkedCount} of {JOURNEY_CHECKLIST.length} planning steps
              checked
            </p>
          </div>

          <div className="checklist-card">
            <div className="progress-track" aria-hidden="true">
              <motion.div
                className="progress-fill"
                initial={false}
                animate={{ width: `${pct}%` }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.22,
                  ease: [0.16, 1, 0.3, 1],
                }}
              />
            </div>

            {JOURNEY_CHECKLIST.map((item, idx) => (
              <label
                key={item}
                className={`checklist-item${checked[idx] ? " checked" : ""}`}
              >
                <input
                  type="checkbox"
                  checked={checked[idx]}
                  onChange={() => toggleItem(idx)}
                />
                <span>{item}</span>
              </label>
            ))}

            <p className="caption">
              A planning aid only. Your selections stay in your browser and are
              not saved or sent.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-narrow">
          <div className="section-head">
            <h2>Questions along the way.</h2>
          </div>
          <FaqAccordion items={JOURNEY_FAQS} />
        </div>
      </section>

      <ClosingBand />
    </main>
  );
}
