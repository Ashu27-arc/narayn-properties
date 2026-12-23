import { properties } from "@/lib/properties";
import PropertyCard from "@/components/PropertyCard";
export default function Rent() {
  const items = properties.filter((p) => p.status === "For Rent");
  return (
    <section className="listing-page container">
      <div className="eyebrow">
        <span /> RENTAL COLLECTION
      </div>
      <h1>
        A better way to <em>rent.</em>
      </h1>
      <p className="page-intro">
        Thoughtful spaces, flexible choices and a smoother move.
      </p>
      <div className="property-grid">
        {items.map((p) => (
          <PropertyCard key={p.slug} property={p} />
        ))}
      </div>
    </section>
  );
}
