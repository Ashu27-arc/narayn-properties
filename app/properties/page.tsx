import { properties } from "@/lib/properties";
import PropertyCard from "@/components/PropertyCard";

export default function Properties() {
  return (
    <section className="mx-auto w-[min(1180px,calc(100%-48px))] py-16 md:py-24">
      <div className="mb-4 inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-[2px] text-[#fd7501] uppercase">
        <span className="h-[1px] w-6 bg-[#fd7501]" /> THE NARAYAN COLLECTION
      </div>
      <h1 className="font-['Playfair_Display',serif] text-4xl font-medium leading-[1.1] tracking-[-0.02em] text-[#071b59] md:text-6xl">
        Find your <em className="italic text-[#fd7501]">place.</em>
      </h1>
      <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#78818a]">
        A considered collection of homes and spaces selected for the way you
        want to live.
      </p>

      <div className="mt-10 flex flex-col items-start justify-between gap-4 border-y border-[#e6e5e0] py-4 text-sm text-[#78818a] sm:flex-row sm:items-center">
        <span>{properties.length} properties curated for you</span>
        <select
          aria-label="Sort properties"
          className="border border-[#e6e5e0] bg-white px-4 py-2 text-xs font-medium text-[#17233f] outline-none transition-colors focus:border-[#071b59]"
        >
          <option>Recommended</option>
          <option>Price: Low to high</option>
          <option>Price: High to low</option>
        </select>
      </div>

      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {properties.map((p) => (
          <PropertyCard key={p.slug} property={p} />
        ))}
      </div>
    </section>
  );
}
