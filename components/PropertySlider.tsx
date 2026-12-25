"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import PropertyCard from "@/components/PropertyCard";
import type { Property } from "@/lib/properties";

export default function PropertySlider({ items }: { items: Property[] }) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (direction: number) => {
    const el = trackRef.current;
    if (!el) return;
    const cardWidth = el.firstElementChild
      ? (el.firstElementChild as HTMLElement).offsetWidth + 24
      : 380;
    el.scrollBy({ left: direction * cardWidth, behavior: "smooth" });
  };

  return (
    <div className="property-slider-wrap">
      <div className="slider-nav-bar">
        <button
          type="button"
          onClick={() => scrollByCard(-1)}
          aria-label="Previous properties"
          className="slider-btn"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          type="button"
          onClick={() => scrollByCard(1)}
          aria-label="Next properties"
          className="slider-btn"
        >
          <ChevronRight size={18} />
        </button>
      </div>
      <div className="property-slider-track" ref={trackRef}>
        {items.map((p) => (
          <div key={p.slug} className="property-slide-item">
            <PropertyCard property={p} />
          </div>
        ))}
      </div>
    </div>
  );
}
