import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  Building2,
  CheckCircle2,
  Home as HomeIcon,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import SearchPanel from "@/components/SearchPanel";
import HeroSlider from "@/components/HeroSlider";
import PropertySlider from "@/components/PropertySlider";
import TestimonialSlider from "@/components/TestimonialSlider";
import FaqAccordion from "@/components/FaqAccordion";
import Reveal from "@/components/Reveal";
import { properties } from "@/lib/properties";

const trustItems = [
  { value: "100%", label: "RERA Verified Listings" },
  { value: "12+ Yrs", label: "Delhi NCR Market Insight" },
  { value: "850+", label: "Successful Handovers" },
  { value: "40+", label: "Neighbourhood Experts" },
];

const services = [
  {
    icon: HomeIcon,
    title: "Luxury Residential",
    desc: "Curated villas, penthouses, and boutique apartments across New Delhi, Gurugram, and Noida.",
    href: "/buy",
  },
  {
    icon: Building2,
    title: "Commercial Spaces",
    desc: "Grade-A office floors, high-street retail, and flagship spaces in prime business districts.",
    href: "/commercial",
  },
  {
    icon: TrendingUp,
    title: "Investment Advisory",
    desc: "Data-backed portfolio guidance, pre-launch access, and rental yield optimization.",
    href: "/contact",
  },
  {
    icon: ShieldCheck,
    title: "Legal & RERA Care",
    desc: "Complete title verification, RERA compliance checks, and transparent closing support.",
    href: "/about",
  },
];

const steps = [
  {
    num: "01",
    title: "Discovery & Brief",
    desc: "Share your lifestyle, location, and budget preferences with a dedicated senior advisor.",
  },
  {
    num: "02",
    title: "Curated Private Tours",
    desc: "Experience handpicked residences and commercial spaces tailored to your exact brief.",
  },
  {
    num: "03",
    title: "Legal & RERA Verification",
    desc: "Our legal desk conducts thorough title, RERA, and valuation due diligence.",
  },
  {
    num: "04",
    title: "Seamless Handover",
    desc: "From negotiation to registration and possession, we manage every detail with care.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: "Narayan Properties",
  description:
    "Trusted luxury residential and commercial real estate advisory in New Delhi, Gurugram, and Noida.",
  areaServed: ["New Delhi", "Gurugram", "Noida", "Delhi NCR"],
  telephone: "+91-12345-67890",
  email: "hello@narayanproperties.in",
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 1. Hero */}
      <HeroSlider />

      <section className="search-section" title="Search properties">
        <div className="container">
          <SearchPanel />
        </div>
      </section>

      {/* 2. Trust */}
      <section className="trust-band" title="Trust and credibility">
        <div className="container trust-grid">
          {trustItems.map((item) => (
            <div key={item.label} className="trust-item" title={item.label}>
              <CheckCircle2 size={18} className="trust-icon" />
              <div>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Services */}
      <section className="section services-section" title="Our real estate services">
        <div className="container">
          <Reveal>
            <div className="section-heading">
              <div>
                <div className="eyebrow" style={{ color: "#fd7501" }}>
                  <span /> OUR SERVICES
                </div>
                <h2>
                  Considered advisory
                  <br />
                  <em style={{ color: "#fd7501" }}>at every step.</em>
                </h2>
              </div>
              <p className="heading-note">
                Whether acquiring a family residence or
                <br />a commercial asset, we guide with clarity.
              </p>
            </div>
          </Reveal>
          <div className="services-grid">
            {services.map((srv, idx) => {
              const Icon = srv.icon;
              return (
                <Reveal key={srv.title} delay={idx * 80}>
                  <Link
                    href={srv.href}
                    className="service-card"
                    title={`Explore ${srv.title}`}
                  >
                    <div className="service-icon">
                      <Icon size={22} />
                    </div>
                    <h3>{srv.title}</h3>
                    <p>{srv.desc}</p>
                    <span className="service-link">
                      Explore <ArrowUpRight size={15} />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. How It Works */}
      <section className="section container how-section" title="How it works">
        <Reveal>
          <div className="section-heading">
            <div>
              <div className="eyebrow" style={{ color: "#fd7501" }}>
                <span /> HOW IT WORKS
              </div>
              <h2>
                A clear path
                <br />
                <em style={{ color: "#fd7501" }}>to your new address.</em>
              </h2>
            </div>
            <Link
              href="/contact"
              className="text-link"
              title="Book a consultation"
            >
              Book a consultation <ArrowUpRight size={17} />
            </Link>
          </div>
        </Reveal>
        <div className="how-grid">
          {steps.map((step, idx) => (
            <Reveal key={step.num} delay={idx * 80}>
              <div className="how-card" title={step.title}>
                <span className="how-num">{step.num}</span>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 5. Portfolio */}
      <section className="section container" title="Property portfolio">
        <Reveal>
          <div className="section-heading">
            <div>
              <div className="eyebrow" style={{ color: "#fd7501" }}>
                <span /> THE PORTFOLIO
              </div>
              <h2>
                Homes worth
                <br />
                <em style={{ color: "#fd7501" }}>coming home to.</em>
              </h2>
            </div>
            <Link
              href="/buy"
              className="text-link"
              title="View all properties"
            >
              View all properties <ArrowUpRight size={17} />
            </Link>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <PropertySlider items={properties} />
        </Reveal>
      </section>

      <section className="section container locations-section" title="Prime neighbourhoods">
        <Reveal>
          <div className="section-heading">
            <div>
              <div className="eyebrow" style={{ color: "#fd7501" }}>
                <span /> FIND YOUR NEIGHBOURHOOD
              </div>
              <h2>
                Distinct places.
                <br />
                <em style={{ color: "#fd7501" }}>Different stories.</em>
              </h2>
            </div>
            <p className="heading-note">
              From lively city addresses to
              <br />
              quiet residential enclaves.
            </p>
          </div>
        </Reveal>
        <div className="location-grid">
          <Reveal delay={60}>
            <Link
              href="/buy?city=Noida"
              className="location-tile loc-one"
              title="Explore properties in Noida"
            >
              <Image
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1000&q=85&fm=avif"
                alt="Noida skyline and residential towers"
                fill
                sizes="(max-width: 900px) 100vw, 35vw"
              />
              <span>Noida</span>
              <small>
                Explore neighbourhood <ArrowUpRight />
              </small>
            </Link>
          </Reveal>
          <Reveal delay={140}>
            <Link
              href="/buy?city=Gurugram"
              className="location-tile loc-two"
              title="Explore properties in Gurugram"
            >
              <Image
                src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1000&q=85&fm=avif"
                alt="Gurugram luxury residential architecture"
                fill
                sizes="(max-width: 900px) 100vw, 33vw"
              />
              <span>Gurugram</span>
              <small>
                Explore neighbourhood <ArrowUpRight />
              </small>
            </Link>
          </Reveal>
          <Reveal delay={220}>
            <Link
              href="/buy?city=Delhi"
              className="location-tile loc-three"
              title="Explore properties in New Delhi"
            >
              <Image
                src="https://images.unsplash.com/photo-1587474260584-136574528ed5?w=1000&q=85&fm=avif"
                alt="New Delhi heritage and avenue"
                fill
                sizes="(max-width: 900px) 100vw, 33vw"
              />
              <span>New Delhi</span>
              <small>
                Explore neighbourhood <ArrowUpRight />
              </small>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 6. Why Choose Us / About */}
      <section className="editorial" title="Why choose Narayan Properties">
        <div className="editorial-image">
          <Image
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1400&q=85&fm=avif"
            alt="Warm modern living room"
            fill
            sizes="(max-width: 900px) 100vw, 50vw"
          />
        </div>
        <div className="editorial-copy">
          <Reveal>
            <div className="eyebrow light">
              <span /> WHY CHOOSE US
            </div>
            <h2>
              Space to live.
              <br />
              <em style={{ color: "#fd7501" }}>Room to grow.</em>
            </h2>
            <p>
              We believe finding a home should feel as good as living in one. Our
              local experts bring clarity, care and considered advice to every
              move.
            </p>
            <Link
              href="/about"
              className="button button-outline editorial-btn"
              title="Learn about our approach"
            >
              Our approach <ArrowUpRight size={16} />
            </Link>
            <div className="editorial-number">06 / ABOUT NARAYAN</div>
          </Reveal>
        </div>
      </section>

      {/* 7. Testimonials / Reviews */}
      <section className="section testimonials-section" title="Client testimonials and reviews">
        <div className="container testimonials-grid">
          <Reveal>
            <div>
              <div className="eyebrow" style={{ color: "#fd7501" }}>
                <span /> CLIENT REVIEWS
              </div>
              <h2>
                Trusted by families
                <br />
                <em style={{ color: "#fd7501" }}>&amp; investors.</em>
              </h2>
              <p className="heading-note">
                Every move is personal. Hear from clients who found their
                addresses with Narayan Properties.
              </p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <TestimonialSlider />
          </Reveal>
        </div>
      </section>

      {/* 8. FAQ */}
      <section className="section container faq-section" title="Frequently asked questions">
        <Reveal>
          <div className="section-heading">
            <div>
              <div className="eyebrow" style={{ color: "#fd7501" }}>
                <span /> FREQUENTLY ASKED
              </div>
              <h2>
                Clarity before
                <br />
                <em style={{ color: "#fd7501" }}>you commit.</em>
              </h2>
            </div>
            <Link
              href="/contact"
              className="text-link"
              title="Ask a question"
            >
              Ask a question <ArrowUpRight size={17} />
            </Link>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <FaqAccordion />
        </Reveal>
      </section>

      {/* 9. Final CTA Panel */}
      <section className="section container final-cta" title="Start a conversation">
        <Reveal>
          <div>
            <div className="eyebrow" style={{ color: "#fd7501" }}>
              <span /> YOUR NEXT CHAPTER
            </div>
            <h2>
              Let’s find your
              <br />
              <em style={{ color: "#fd7501" }}>kind of place.</em>
            </h2>
          </div>
        </Reveal>
        <Link
          href="/contact"
          className="button button-dark"
          title="Start a conversation with Narayan Properties"
        >
          Start a conversation <ArrowRight size={17} />
        </Link>
      </section>
    </>
  );
}
