"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "Are all properties listed with Narayan Properties RERA-verified?",
    a: "Yes. Every residential and commercial project we represent across New Delhi, Gurugram, and Noida undergoes strict RERA registration, title, and legal due diligence before being presented to our clients.",
  },
  {
    q: "Which prime locations in Delhi NCR do you specialize in?",
    a: "We specialize in South & Central New Delhi, Gurugram (Golf Course Road, DLF Phase 1–5, Sohna Road), and Noida (Sector 44, Sector 150, and Noida Expressway).",
  },
  {
    q: "Do you assist NRI buyers and commercial real estate investors?",
    a: "Absolutely. Our advisory desk provides end-to-end support for NRI documentation, FEMA compliance, rental yield analysis, and Grade-A commercial leasing.",
  },
  {
    q: "How can I schedule a private property viewing?",
    a: "You can request a private tour directly through any property page, call us at +91 12345 67890, or submit an enquiry on our Contact page.",
  },
];

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="faq-list">
      {faqs.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.q} className={`faq-item ${isOpen ? "open" : ""}`}>
            <button
              type="button"
              className="faq-question"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
            >
              <span>{item.q}</span>
              {isOpen ? <Minus size={18} /> : <Plus size={18} />}
            </button>
            {isOpen && <p className="faq-answer">{item.a}</p>}
          </div>
        );
      })}
    </div>
  );
}
