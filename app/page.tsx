import Image from "next/image";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowUpRight,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import SearchPanel from "@/components/SearchPanel";
import PropertyCard from "@/components/PropertyCard";
import { properties } from "@/lib/properties";
export default function Home() {
  return (
    <>
      <section className="hero">
        <Image
          className="hero-img"
          src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=2200&q=90"
          alt="Contemporary luxury home"
          fill
          priority
          sizes="100vw"
        />
        <div className="hero-shade" />
        <div className="container hero-content">
          <div className="eyebrow light">
            <span /> CURATED HOMES. CONSIDERED LIVING.
          </div>
          <h1>
            Find a place
            <br />
            to <em>belong.</em>
          </h1>
          <p>
            Exceptional properties, thoughtfully matched
            <br />
            to the way you want to live.
          </p>
          <Link href="/buy" className="hero-discover">
            Discover our properties <ArrowDownRight size={18} />
          </Link>
        </div>
        <div className="hero-index">
          01 <span /> 04
        </div>
        <div className="hero-caption">A quieter kind of luxury · New Delhi</div>
      </section>
      <section className="search-section">
        <div className="container">
          <SearchPanel />
        </div>
      </section>
      <section className="section container">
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
        <div className="property-grid">
          {properties.slice(0, 3).map((p) => (
            <PropertyCard key={p.slug} property={p} />
          ))}
        </div>
      </section>
      <section className="editorial">
        <div className="editorial-image">
          <Image
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1400&q=85"
            alt="Warm modern living room"
            fill
            sizes="50vw"
          />
        </div>
        <div className="editorial-copy">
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
        </div>
      </section>
      <section className="section container locations-section">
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
        <div className="location-grid">
          <Link href="/buy?city=Noida" className="location-tile loc-one">
            <Image
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1000&q=85"
              alt="Noida city"
              fill
            />
            <span>Noida</span>
            <small>
              Explore neighbourhood <ArrowUpRight />
            </small>
          </Link>
          <Link href="/buy?city=Gurugram" className="location-tile loc-two">
            <Image
              src="https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=1000&q=85"
              alt="Gurugram architecture"
              fill
            />
            <span>Gurugram</span>
            <small>
              Explore neighbourhood <ArrowUpRight />
            </small>
          </Link>
          <Link href="/buy?city=Delhi" className="location-tile loc-three">
            <Image
              src="https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=1000&q=85"
              alt="New Delhi"
              fill
            />
            <span>New Delhi</span>
            <small>
              Explore neighbourhood <ArrowUpRight />
            </small>
          </Link>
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
      <section className="section container final-cta">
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
        <Link href="/contact" className="button button-dark">
          Start a conversation <ArrowRight size={17} />
        </Link>
      </section>
    </>
  );
}
