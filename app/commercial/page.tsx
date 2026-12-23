import { properties } from "@/lib/properties";
import PropertyCard from "@/components/PropertyCard";
export default function Commercial() {
  const items = properties.filter((p) => p.type === "Commercial");
  return (
    <section className="listing-page container">
      <div className="eyebrow">
        <span /> WORKPLACE & RETAIL
      </div>
      <h1>
        Make room for <em>what’s next.</em>
      </h1>
      <p className="page-intro">
        Commercial spaces designed to support your next chapter of growth.
      </p>
      <div className="property-grid">
        {items.map((p) => (
          <PropertyCard key={p.slug} property={p} />
        ))}
      </div>
    </section>
  );
}
