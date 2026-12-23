import { properties } from "@/lib/properties";
import PropertyCard from "@/components/PropertyCard";
export default function Properties() {
  return (
    <section className="listing-page container">
      <div className="eyebrow">
        <span /> THE NARAYAN COLLECTION
      </div>
      <h1>
        Find your <em>place.</em>
      </h1>
      <p className="page-intro">
        A considered collection of homes and spaces selected for the way you
        want to live.
      </p>
      <div className="listing-toolbar">
        <span>{properties.length} properties curated for you</span>
        <select aria-label="Sort properties">
          <option>Recommended</option>
          <option>Price: Low to high</option>
          <option>Price: High to low</option>
        </select>
      </div>
      <div className="property-grid">
        {properties.map((p) => (
          <PropertyCard key={p.slug} property={p} />
        ))}
      </div>
    </section>
  );
}
