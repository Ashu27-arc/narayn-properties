import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  Building2,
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

      <HeroSlider />

      <section className="search-section">
        <div className="container">
          <SearchPanel />
        </div>
      </section>

      <section className="section container">
        <Reveal>
          <div className="section-heading">
            <div>
              <div className="eyebrow">
                <span /> THE COLLECTION
              </div>
              <h2>
                Homes worth
                <br />
                <em>coming home to.</em>
              </h2>
            </div>
            <Link href="/buy" className="text-link">
              View all properties <ArrowUpRight size={17} />
            </Link>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <PropertySlider items={properties} />
        </Reveal>
      </section>

      <section className="section services-section">
        <div className="container">
          <Reveal>
            <div className="section-heading">
              <div>
                <div className="eyebrow">
                  <span /> OUR EXPERTISE
                </div>
                <h2>
                  Considered advisory
                  <br />
                  <em>at every step.</em>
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
                  <Link href={srv.href} className="service-card">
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

      <section className="editorial">
        <div className="editorial-image">
          <Image
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1400&q=85"
            alt="Warm modern living room"
            fill
            sizes="(max-width: 900px) 100vw, 50vw"
          />
        </div>
        <div className="editorial-copy">
          <Reveal>
            <div className="eyebrow light">
              <span /> MORE THAN AN ADDRESS
            </div>
            <h2>
              Space to live.
              <br />
              <em>Room to grow.</em>
            </h2>
            <p>
              We believe finding a home should feel as good as living in one. Our
              local experts bring clarity, care and considered advice to every
              move.
            </p>
            <Link href="/about" className="button button-outline">
              Our approach <ArrowUpRight size={16} />
            </Link>
            <div className="editorial-number">02 / OUR PHILOSOPHY</div>
          </Reveal>
        </div>
      </section>

      <section className="section container locations-section">
        <Reveal>
          <div className="section-heading">
            <div>
              <div className="eyebrow">
                <span /> FIND YOUR NEIGHBOURHOOD
              </div>
              <h2>
                Distinct places.
                <br />
                <em>Different stories.</em>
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
            <Link href="/buy?city=Noida" className="location-tile loc-one">
              <Image
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1000&q=85"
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
            <Link href="/buy?city=Gurugram" className="location-tile loc-two">
              <Image
                src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1000&q=85"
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
            <Link href="/buy?city=Delhi" className="location-tile loc-three">
              <Image
                src="https://images.unsplash.com/photo-1587474260584-136574528ed5?w=1000&q=85"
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

      <section className="section testimonials-section">
        <div className="container testimonials-grid">
          <Reveal>
            <div>
              <div className="eyebrow">
                <span /> CLIENT STORIES
              </div>
              <h2>
                Trusted by families
                <br />
                <em>&amp; investors.</em>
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

      <section className="stats-band">
        <div className="container stats-inner">
          <div>
            <strong>12+</strong>
            <span>Years of local insight</span>
          </div>
          <div>
            <strong>
              850<span>+</span>
            </strong>
            <span>Successful moves</span>
          </div>
          <div>
            <strong>40</strong>
            <span>Neighbourhood experts</span>
          </div>
          <div className="stats-cta">
            <p>
              Good moves begin
              <br />
              with a conversation.
            </p>
            <Link href="/contact">
              Talk to our team <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section container faq-section">
        <Reveal>
          <div className="section-heading">
            <div>
              <div className="eyebrow">
                <span /> FREQUENTLY ASKED
              </div>
              <h2>
                Clarity before
                <br />
                <em>you commit.</em>
              </h2>
            </div>
            <Link href="/contact" className="text-link">
              Ask a question <ArrowUpRight size={17} />
            </Link>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <FaqAccordion />
        </Reveal>
      </section>

      <section className="section container final-cta">
        <Reveal>
          <div>
            <div className="eyebrow">
              <span /> YOUR NEXT CHAPTER
            </div>
            <h2>
              Let’s find your
              <br />
              <em>kind of place.</em>
            </h2>
          </div>
        </Reveal>
        <Link href="/contact" className="button button-dark">
          Start a conversation <ArrowRight size={17} />
        </Link>
      </section>
    </>
  );
}
