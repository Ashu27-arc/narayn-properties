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
    <section className="mx-auto w-[min(1180px,calc(100%-48px))] py-12 md:py-20">
      <Link
        href="/properties"
        className="mb-8 inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#071b59] uppercase transition-colors hover:text-[#fd7501]"
      >
        <ArrowLeft size={16} /> Back to properties
      </Link>

      <div className="relative aspect-[16/9] max-h-[540px] w-full overflow-hidden bg-[#f7f7f4]">
        <Image
          src={p.image}
          alt={p.title}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>

      <div className="mt-12 grid items-start gap-12 lg:grid-cols-[1.45fr_0.85fr] lg:gap-16">
        <div>
          <div className="mb-4 inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-[2px] text-[#fd7501] uppercase">
            <span className="h-[1px] w-6 bg-[#fd7501]" />{" "}
            {p.status.toUpperCase()}
          </div>
          <h1 className="font-['Playfair_Display',serif] text-3xl font-medium leading-[1.15] text-[#071b59] md:text-5xl">
            {p.title}
          </h1>
          <p className="mt-4 flex items-center gap-2 text-sm text-[#78818a]">
            <MapPin size={16} className="shrink-0 text-[#fd7501]" />
            {p.location}
          </p>

          <div className="mt-8 flex flex-wrap gap-6 border-y border-[#e6e5e0] py-5 text-sm font-medium text-[#17233f]">
            <span className="flex items-center gap-2.5">
              <BedDouble size={18} className="text-[#fd7501]" />
              {p.beds || "—"} Bedrooms
            </span>
            <span className="flex items-center gap-2.5">
              <Bath size={18} className="text-[#fd7501]" />
              {p.baths} Bathrooms
            </span>
            <span className="flex items-center gap-2.5">
              <Ruler size={18} className="text-[#fd7501]" />
              {p.area}
            </span>
          </div>

          <h2 className="mt-10 font-['Playfair_Display',serif] text-2xl font-medium text-[#071b59]">
            About this property
          </h2>
          <p className="mt-4 text-[15px] leading-[1.8] text-[#78818a]">
            {p.description} Designed around comfort and considered details, this
            property offers a balanced setting for everyday life. Get in touch
            with our team to arrange a private viewing and learn more.
          </p>

          <h2 className="mt-10 font-['Playfair_Display',serif] text-2xl font-medium text-[#071b59]">
            Property highlights
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-[#17233f]">
            <li className="flex items-center gap-3">
              <CheckCircle2 size={18} className="shrink-0 text-[#fd7501]" />
              Thoughtfully planned interiors
            </li>
            <li className="flex items-center gap-3">
              <CheckCircle2 size={18} className="shrink-0 text-[#fd7501]" />
              Excellent connectivity
            </li>
            <li className="flex items-center gap-3">
              <CheckCircle2 size={18} className="shrink-0 text-[#fd7501]" />
              Quality fittings and finishes
            </li>
          </ul>
        </div>

        <aside className="border border-[#e6e5e0] bg-[#f7f7f4] p-7 sm:p-9 lg:sticky lg:top-8">
          <span className="block text-[11px] font-semibold tracking-[2px] text-[#78818a] uppercase">
            ASKING PRICE
          </span>
          <strong className="mt-2 block font-['Playfair_Display',serif] text-3xl font-semibold text-[#071b59]">
            {p.price}
          </strong>
          <p className="mt-4 text-sm leading-relaxed text-[#78818a]">
            Interested in this property? Our property advisor will help you with
            the next steps.
          </p>

          <div className="mt-7 flex flex-col gap-3">
            <Link
              href="/contact"
              className="inline-flex w-full items-center justify-center bg-[#071b59] px-6 py-3.5 text-xs font-semibold tracking-[1.2px] text-white uppercase transition-colors hover:bg-[#fd7501]"
            >
              Request a viewing
            </Link>
            <a
              href="https://wa.me/911234567890"
              className="inline-flex w-full items-center justify-center border border-[#071b59] px-6 py-3.5 text-xs font-semibold tracking-[1.2px] text-[#071b59] uppercase transition-colors hover:bg-[#071b59] hover:text-white"
            >
              WhatsApp an advisor
            </a>
          </div>

          <small className="mt-5 block text-xs text-[#78818a]">
            Property ID: M-{p.slug.slice(0, 5).toUpperCase()}
          </small>
        </aside>
      </div>
    </section>
  );
}
