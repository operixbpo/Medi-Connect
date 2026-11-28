"use client";

import { useState } from "react";
import { Plus } from "@phosphor-icons/react";
import type { FaqItem } from "@/data/site-data";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="faq-list">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question} className="faq-item">
            <button
              type="button"
              className="faq-trigger"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
            >
              <span>{item.question}</span>
              <Plus
                size={18}
                weight="regular"
                className="faq-plus"
                aria-hidden="true"
              />
            </button>
            {isOpen ? <div className="faq-body">{item.answer}</div> : null}
          </div>
        );
      })}
    </div>
  );
}
