"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "Narayn Properties understood exactly what our family needed—quiet surroundings, natural light, and a seamless RERA-verified handover in Faridabad.",
    name: "Aarav & Meera Kapoor",
    role: "Homeowners · Surajkund Road, Faridabad",
  },
  {
    quote:
      "Their market clarity in Mathura and Vrindavan saved us months of searching. Every viewing was curated, transparent, and unhurried.",
    name: "Vikramaditya Singh",
    role: "Private Investor · Vrindavan",
  },
  {
    quote:
      "From commercial site selection to lease structuring, the team handled every detail with rare professionalism and local insight.",
    name: "Priya Nair",
    role: "Founder, Studio Atelier · Mathura",
  },
];

export default function TestimonialSlider() {
  const [index, setIndex] = useState(0);

  const prev = () =>
    setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  const next = () => setIndex((i) => (i + 1) % testimonials.length);

  const item = testimonials[index];

  return (
    <div className="testimonial-card">
      <Quote className="testimonial-quote-icon" size={28} />
      <blockquote>“{item.quote}”</blockquote>
      <div className="testimonial-footer">
        <div>
          <strong>{item.name}</strong>
          <span>{item.role}</span>
        </div>
        <div className="testimonial-controls">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous testimonial"
            className="slider-btn"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next testimonial"
            className="slider-btn"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
