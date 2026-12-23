import { properties } from "@/lib/properties";
import PropertyCard from "@/components/PropertyCard";
export default function Buy() {
  const items = properties.filter((p) => p.status === "For Sale");
  return (
    <section className="listing-page container">
      <div className="eyebrow">
        <span /> BUY WITH CONFIDENCE
      </div>
      <h1>
        Find a home to <em>call yours.</em>
      </h1>
      <p className="page-intro">
        Explore a handpicked collection of residences across Delhi NCR.
      </p>
      <div className="property-grid">
        {items.map((p) => (
          <PropertyCard key={p.slug} property={p} />
        ))}
      </div>
    </section>
  );
}
