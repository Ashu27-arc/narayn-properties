"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=2200&q=90&fm=avif",
    alt: "Contemporary luxury home in Faridabad",
    eyebrow: "CURATED HOMES. CONSIDERED LIVING.",
    titleLine1: "Find a place",
    titleEm: "to belong.",
    subtitle:
      "Exceptional properties, thoughtfully matched to the way you want to live.",
    caption: "A quieter kind of luxury · Faridabad",
    href: "/buy",
    cta: "Discover our properties",
  },
  {
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=2200&q=90&fm=avif",
    alt: "Architectural villa in Faridabad",
    eyebrow: "SURAJKUND ROAD · FARIDABAD",
    titleLine1: "Architecture",
    titleEm: "with soul.",
    subtitle:
      "Private residences and penthouses crafted for light, space, and serenity.",
    caption: "Private Villa Enclave · Faridabad",
    href: "/buy?city=Faridabad",
    cta: "Explore Faridabad homes",
  },
  {
    image:
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=2200&q=90&fm=avif",
    alt: "Modern residence in Vrindavan",
    eyebrow: "CHHATIKARA ROAD · VRINDAVAN",
    titleLine1: "Elevated",
    titleEm: "city living.",
    subtitle:
      "Green boulevards, seamless connectivity, and timeless residential design.",
    caption: "Green Park Residences · Vrindavan",
    href: "/buy?city=Vrindavan",
    cta: "Explore Vrindavan homes",
  },
  {
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=2200&q=90&fm=avif",
    alt: "Grade-A commercial workspace in Mathura",
    eyebrow: "PRIME COMMERCIAL · MATHURA",
    titleLine1: "Spaces built",
    titleEm: "for ambition.",
    subtitle:
      "Flagship offices, retail addresses, and high-yield commercial investments.",
    caption: "Grade-A Commercial · Mathura",
    href: "/commercial",
    cta: "View commercial spaces",
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () =>
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);

  const active = slides[current];

  return (
    <section className="hero" aria-roledescription="carousel" aria-label="Featured residences">
      {slides.map((slide, idx) => (
        <Image
          key={slide.image}
          className={`hero-img ${idx === current ? "hero-img-active" : "hero-img-hidden"}`}
          src={slide.image}
          alt={slide.alt}
          fill
          priority={idx === 0}
          sizes="100vw"
        />
      ))}
      <div className="hero-shade" />

      <div className="container hero-content">
        <div className="eyebrow light">
          <span /> {active.eyebrow}
        </div>
        <h1>
          {active.titleLine1}
          <br />
          <em style={{ color: "#fd7501" }}>{active.titleEm}</em>
        </h1>
        <p>{active.subtitle}</p>
        <Link href={active.href} className="hero-discover">
          {active.cta} <ArrowDownRight size={18} />
        </Link>
      </div>

      <div className="hero-controls">
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous slide"
          className="hero-arrow"
        >
          <ChevronLeft size={18} />
        </button>
        <div className="hero-dots">
          {slides.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setCurrent(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`hero-dot ${idx === current ? "active" : ""}`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next slide"
          className="hero-arrow"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      <div className="hero-index">
        {String(current + 1).padStart(2, "0")} <span />{" "}
        {String(slides.length).padStart(2, "0")}
      </div>
      <div className="hero-caption">{active.caption}</div>
    </section>
  );
}
