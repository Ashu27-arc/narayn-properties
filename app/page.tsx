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

      <section className="relative z-10 -mt-12 pb-8" title="Search properties">
        <div className="mx-auto w-[min(1180px,calc(100%-48px))]">
          <SearchPanel />
        </div>
      </section>

      {/* 2. Trust */}
      <section
        className="border-y border-[#e6e5e0] bg-[#f7f7f4] py-8"
        title="Trust and credibility"
      >
        <div className="mx-auto grid w-[min(1180px,calc(100%-48px))] grid-cols-2 gap-6 lg:grid-cols-4">
          {trustItems.map((item) => (
            <div
              key={item.label}
              className="flex items-start gap-3"
              title={item.label}
            >
              <CheckCircle2
                size={18}
                className="mt-1 shrink-0 text-[#fd7501]"
              />
              <div>
                <strong className="block font-['Playfair_Display',serif] text-2xl font-semibold text-[#071b59]">
                  {item.value}
                </strong>
                <span className="text-xs text-[#78818a]">{item.label}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Services */}
      <section className="py-20 md:py-24" title="Our real estate services">
        <div className="mx-auto w-[min(1180px,calc(100%-48px))]">
          <Reveal>
            <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <div className="mb-3 inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-[2px] text-[#fd7501] uppercase">
                  <span className="h-[1px] w-6 bg-[#fd7501]" /> OUR SERVICES
                </div>
                <h2 className="font-['Playfair_Display',serif] text-3xl font-medium leading-[1.15] text-[#071b59] md:text-5xl">
                  Considered advisory
                  <br />
                  <em className="italic text-[#fd7501]">at every step.</em>
                </h2>
              </div>
              <p className="text-sm leading-relaxed text-[#78818a]">
                Whether acquiring a family residence or
                <br />a commercial asset, we guide with clarity.
              </p>
            </div>
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((srv, idx) => {
              const Icon = srv.icon;
              return (
                <Reveal key={srv.title} delay={idx * 80}>
                  <Link
                    href={srv.href}
                    className="group flex h-full flex-col border border-[#e6e5e0] bg-white p-7 transition-all hover:-translate-y-1 hover:border-[#fd7501]/40 hover:shadow-lg"
                    title={`Explore ${srv.title}`}
                  >
                    <div className="mb-5 flex h-12 w-12 items-center justify-center bg-[#f7f7f4] text-[#fd7501] transition-colors group-hover:bg-[#fd7501] group-hover:text-white">
                      <Icon size={22} />
                    </div>
                    <h3 className="font-['Playfair_Display',serif] text-xl font-medium text-[#071b59]">
                      {srv.title}
                    </h3>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#78818a]">
                      {srv.desc}
                    </p>
                    <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#071b59] uppercase transition-colors group-hover:text-[#fd7501]">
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
      <section
        className="mx-auto w-[min(1180px,calc(100%-48px))] py-20 md:py-24"
        title="How it works"
      >
        <Reveal>
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <div className="mb-3 inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-[2px] text-[#fd7501] uppercase">
                <span className="h-[1px] w-6 bg-[#fd7501]" /> HOW IT WORKS
              </div>
              <h2 className="font-['Playfair_Display',serif] text-3xl font-medium leading-[1.15] text-[#071b59] md:text-5xl">
                A clear path
                <br />
                <em className="italic text-[#fd7501]">to your new address.</em>
              </h2>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#071b59] uppercase transition-colors hover:text-[#fd7501]"
              title="Book a consultation"
            >
              Book a consultation <ArrowUpRight size={17} />
            </Link>
          </div>
        </Reveal>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, idx) => (
            <Reveal key={step.num} delay={idx * 80}>
              <div
                className="h-full border border-[#e6e5e0] bg-[#f7f7f4] p-7"
                title={step.title}
              >
                <span className="font-['Playfair_Display',serif] text-3xl font-semibold text-[#fd7501]/80">
                  {step.num}
                </span>
                <h3 className="mt-4 font-['Playfair_Display',serif] text-xl font-medium text-[#071b59]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#78818a]">
                  {step.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 5. Portfolio */}
      <section
        className="mx-auto w-[min(1180px,calc(100%-48px))] py-20 md:py-24"
        title="Property portfolio"
      >
        <Reveal>
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <div className="mb-3 inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-[2px] text-[#fd7501] uppercase">
                <span className="h-[1px] w-6 bg-[#fd7501]" /> THE PORTFOLIO
              </div>
              <h2 className="font-['Playfair_Display',serif] text-3xl font-medium leading-[1.15] text-[#071b59] md:text-5xl">
                Homes worth
                <br />
                <em className="italic text-[#fd7501]">coming home to.</em>
              </h2>
            </div>
            <Link
              href="/buy"
              className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#071b59] uppercase transition-colors hover:text-[#fd7501]"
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

      <section
        className="mx-auto w-[min(1180px,calc(100%-48px))] py-20 md:py-24"
        title="Prime neighbourhoods"
      >
        <Reveal>
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <div className="mb-3 inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-[2px] text-[#fd7501] uppercase">
                <span className="h-[1px] w-6 bg-[#fd7501]" /> FIND YOUR
                NEIGHBOURHOOD
              </div>
              <h2 className="font-['Playfair_Display',serif] text-3xl font-medium leading-[1.15] text-[#071b59] md:text-5xl">
                Distinct places.
                <br />
                <em className="italic text-[#fd7501]">Different stories.</em>
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-[#78818a]">
              From lively city addresses to
              <br />
              quiet residential enclaves.
            </p>
          </div>
        </Reveal>
        <div className="grid gap-6 md:grid-cols-3">
          <Reveal delay={60}>
            <Link
              href="/buy?city=Noida"
              className="group relative block aspect-[4/5] overflow-hidden bg-[#071b59]"
              title="Explore properties in Noida"
            >
              <Image
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1000&q=85&fm=avif"
                alt="Noida skyline and residential towers"
                fill
                sizes="(max-width: 900px) 100vw, 35vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7 text-white">
                <span className="block font-['Playfair_Display',serif] text-3xl font-medium">
                  Noida
                </span>
                <small className="mt-2 inline-flex items-center gap-1.5 text-xs tracking-wider text-white/85 uppercase">
                  Explore neighbourhood <ArrowUpRight size={14} />
                </small>
              </div>
            </Link>
          </Reveal>
          <Reveal delay={140}>
            <Link
              href="/buy?city=Gurugram"
              className="group relative block aspect-[4/5] overflow-hidden bg-[#071b59]"
              title="Explore properties in Gurugram"
            >
              <Image
                src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1000&q=85&fm=avif"
                alt="Gurugram luxury residential architecture"
                fill
                sizes="(max-width: 900px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7 text-white">
                <span className="block font-['Playfair_Display',serif] text-3xl font-medium">
                  Gurugram
                </span>
                <small className="mt-2 inline-flex items-center gap-1.5 text-xs tracking-wider text-white/85 uppercase">
                  Explore neighbourhood <ArrowUpRight size={14} />
                </small>
              </div>
            </Link>
          </Reveal>
          <Reveal delay={220}>
            <Link
              href="/buy?city=Delhi"
              className="group relative block aspect-[4/5] overflow-hidden bg-[#071b59]"
              title="Explore properties in New Delhi"
            >
              <Image
                src="https://images.unsplash.com/photo-1587474260584-136574528ed5?w=1000&q=85&fm=avif"
                alt="New Delhi heritage and avenue"
                fill
                sizes="(max-width: 900px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7 text-white">
                <span className="block font-['Playfair_Display',serif] text-3xl font-medium">
                  New Delhi
                </span>
                <small className="mt-2 inline-flex items-center gap-1.5 text-xs tracking-wider text-white/85 uppercase">
                  Explore neighbourhood <ArrowUpRight size={14} />
                </small>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 6. Why Choose Us / About */}
      <section
        className="grid bg-[#071b59] text-white lg:grid-cols-2"
        title="Why choose Narayan Properties"
      >
        <div className="relative min-h-[380px] lg:min-h-[540px]">
          <Image
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1400&q=85&fm=avif"
            alt="Warm modern living room"
            fill
            sizes="(max-width: 900px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col justify-center p-10 md:p-16 lg:p-20">
          <Reveal>
            <div className="mb-4 inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-[2px] text-white/75 uppercase">
              <span className="h-[1px] w-6 bg-white/60" /> WHY CHOOSE US
            </div>
            <h2 className="font-['Playfair_Display',serif] text-3xl font-medium leading-[1.15] text-white md:text-5xl">
              Space to live.
              <br />
              <em className="italic text-[#fd7501]">Room to grow.</em>
            </h2>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-white/80">
              We believe finding a home should feel as good as living in one. Our
              local experts bring clarity, care and considered advice to every
              move.
            </p>
            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-2 border border-white/40 px-7 py-3.5 text-xs font-semibold tracking-[1.2px] text-white uppercase transition-colors hover:border-[#fd7501] hover:bg-[#fd7501]"
              title="Learn about our approach"
            >
              Our approach <ArrowUpRight size={16} />
            </Link>
            <div className="mt-12 text-[11px] tracking-[2.5px] text-white/50 uppercase">
              06 / ABOUT NARAYAN
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. Testimonials / Reviews */}
      <section
        className="bg-[#f7f7f4] py-20 md:py-24"
        title="Client testimonials and reviews"
      >
        <div className="mx-auto grid w-[min(1180px,calc(100%-48px))] items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div>
              <div className="mb-3 inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-[2px] text-[#fd7501] uppercase">
                <span className="h-[1px] w-6 bg-[#fd7501]" /> CLIENT REVIEWS
              </div>
              <h2 className="font-['Playfair_Display',serif] text-3xl font-medium leading-[1.15] text-[#071b59] md:text-5xl">
                Trusted by families
                <br />
                <em className="italic text-[#fd7501]">&amp; investors.</em>
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#78818a]">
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
      <section
        className="mx-auto w-[min(1180px,calc(100%-48px))] py-20 md:py-24"
        title="Frequently asked questions"
      >
        <Reveal>
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <div className="mb-3 inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-[2px] text-[#fd7501] uppercase">
                <span className="h-[1px] w-6 bg-[#fd7501]" /> FREQUENTLY ASKED
              </div>
              <h2 className="font-['Playfair_Display',serif] text-3xl font-medium leading-[1.15] text-[#071b59] md:text-5xl">
                Clarity before
                <br />
                <em className="italic text-[#fd7501]">you commit.</em>
              </h2>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#071b59] uppercase transition-colors hover:text-[#fd7501]"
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
      <section
        className="mx-auto mb-20 flex w-[min(1180px,calc(100%-48px))] flex-col items-start justify-between gap-8 border border-[#e6e5e0] bg-[#f7f7f4] p-10 md:flex-row md:items-center md:p-16"
        title="Start a conversation"
      >
        <Reveal>
          <div>
            <div className="mb-3 inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-[2px] text-[#fd7501] uppercase">
              <span className="h-[1px] w-6 bg-[#fd7501]" /> YOUR NEXT CHAPTER
            </div>
            <h2 className="font-['Playfair_Display',serif] text-3xl font-medium leading-[1.15] text-[#071b59] md:text-5xl">
              Let’s find your
              <br />
              <em className="italic text-[#fd7501]">kind of place.</em>
            </h2>
          </div>
        </Reveal>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 bg-[#071b59] px-7 py-4 text-xs font-semibold tracking-[1.2px] !text-white uppercase transition-colors hover:bg-[#fd7501]"
          title="Start a conversation with Narayan Properties"
        >
          Start a conversation <ArrowRight size={17} />
        </Link>
      </section>
    </>
  );
}
