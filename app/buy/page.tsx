import { properties } from "@/lib/properties";
import PropertyCard from "@/components/PropertyCard";

export default function Buy() {
  const items = properties.filter((p) => p.status === "For Sale");
  return (
    <section className="mx-auto w-[min(1180px,calc(100%-48px))] py-16 md:py-24">
      <div className="mb-4 inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-[2px] text-[#fd7501] uppercase">
        <span className="h-[1px] w-6 bg-[#fd7501]" /> BUY WITH CONFIDENCE
      </div>
      <h1 className="font-['Playfair_Display',serif] text-4xl font-medium leading-[1.1] tracking-[-0.02em] text-[#071b59] md:text-6xl">
        Find a home to <em className="italic text-[#fd7501]">call yours.</em>
      </h1>
      <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#78818a]">
        Explore a handpicked collection of residences across Faridabad, Mathura,
        and Vrindavan.
      </p>
      <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((p) => (
          <PropertyCard key={p.slug} property={p} />
        ))}
      </div>
    </section>
  );
}
