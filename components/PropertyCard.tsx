import Image from "next/image";
import Link from "next/link";
import {
  BedDouble,
  Bath,
  Ruler,
  ArrowUpRight,
  Heart,
  MapPin,
} from "lucide-react";
import type { Property } from "@/lib/properties";
export default function PropertyCard({ property }: { property: Property }) {
  return (
    <article className="property-card">
      <div className="property-image">
        <Image
          src={property.image}
          alt={property.title}
          fill
          sizes="(max-width: 700px) 100vw, 33vw"
        />
        <span className="property-status">
          {property.tag || property.status}
        </span>
        <button className="favorite" aria-label="Save property">
          <Heart size={17} />
        </button>
      </div>
      <div className="property-info">
        <div className="property-location">
          <MapPin size={14} />
          {property.location}
        </div>
        <div className="property-title-row">
          <h3>{property.title}</h3>
          <strong>{property.price}</strong>
        </div>
        <div className="property-meta">
          <span>
            <BedDouble />
            {property.beds || "—"} Beds
          </span>
          <span>
            <Bath />
            {property.baths} Baths
          </span>
          <span>
            <Ruler />
            {property.area}
          </span>
        </div>
        <Link href={`/properties/${property.slug}`} className="card-link">
          View property <ArrowUpRight size={16} />
        </Link>
      </div>
    </article>
  );
}
