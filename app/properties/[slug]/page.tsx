import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  BedDouble,
  Bath,
  Ruler,
  MapPin,
  ArrowLeft,
  CheckCircle2,
} from "lucide-react";
import { properties } from "@/lib/properties";
export function generateStaticParams() {
  return properties.map((p) => ({ slug: p.slug }));
}
export default async function PropertyDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = properties.find((x) => x.slug === slug);
  if (!p) notFound();
  return (
    <section className="detail-page container">
      <Link href="/properties" className="back-link">
        <ArrowLeft size={16} /> Back to properties
      </Link>
      <div className="detail-hero">
        <Image src={p.image} alt={p.title} fill priority sizes="100vw" />
      </div>
      <div className="detail-layout">
        <div>
          <div className="eyebrow">
            <span /> {p.status.toUpperCase()}
          </div>
          <h1>{p.title}</h1>
          <p className="detail-location">
            <MapPin size={16} />
            {p.location}
          </p>
          <div className="detail-facts">
            <span>
              <BedDouble />
              {p.beds || "—"} Bedrooms
            </span>
            <span>
              <Bath />
              {p.baths} Bathrooms
            </span>
            <span>
              <Ruler />
              {p.area}
            </span>
          </div>
          <h2>About this property</h2>
          <p className="detail-description">
            {p.description} Designed around comfort and considered details, this
            property offers a balanced setting for everyday life. Get in touch
            with our team to arrange a private viewing and learn more.
          </p>
          <h2>Property highlights</h2>
          <ul className="highlight-list">
            <li>
              <CheckCircle2 /> Thoughtfully planned interiors
            </li>
            <li>
              <CheckCircle2 /> Excellent connectivity
            </li>
            <li>
              <CheckCircle2 /> Quality fittings and finishes
            </li>
          </ul>
        </div>
        <aside className="enquiry-card">
          <span className="enquiry-label">ASKING PRICE</span>
          <strong>{p.price}</strong>
          <p>
            Interested in this property? Our property advisor will help you with
            the next steps.
          </p>
          <Link href="/contact" className="button button-dark full-button">
            Request a viewing
          </Link>
          <a
            href="https://wa.me/911234567890"
            className="button button-outline full-button"
          >
            WhatsApp an advisor
          </a>
          <small>Property ID: M-{p.slug.slice(0, 5).toUpperCase()}</small>
        </aside>
      </div>
    </section>
  );
}
