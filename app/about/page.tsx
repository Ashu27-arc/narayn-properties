import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function About() {
  return (
    <section className="mx-auto w-[min(1180px,calc(100%-48px))] py-16 md:py-24">
      <div className="mb-4 inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-[2px] text-[#fd7501] uppercase">
        <span className="h-[1px] w-6 bg-[#fd7501]" /> A LITTLE ABOUT NARAYN
      </div>
      <h1 className="font-['Playfair_Display',serif] text-4xl font-medium leading-[1.1] tracking-[-0.02em] text-[#071b59] md:text-6xl">
        Real estate, made
        <br />
        <em className="italic text-[#fd7501]">more personal.</em>
      </h1>

      <div className="mt-12 grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="font-['Playfair_Display',serif] text-2xl leading-relaxed text-[#17233f] md:text-[28px]">
            A home is never just a property. It is where everyday moments become
            the stories you keep.
          </p>
          <p className="mt-6 text-[15px] leading-[1.8] text-[#78818a]">
            Narayn Properties is built around a simple belief: finding the
            right place deserves thoughtful advice, honest conversations and
            attention to the details that matter. We bring local knowledge and a
            people-first approach to every search.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 bg-[#071b59] px-7 py-3.5 text-xs font-semibold tracking-[1.2px] !text-white uppercase transition-colors hover:bg-[#fd7501]"
          >
            Meet your property partner <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#f7f7f4]">
          <Image
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=85"
            alt="Narayan Properties home"
            fill
            className="object-cover"
          />
        </div>
      </div>

      <div className="mt-20 grid gap-8 border-t border-[#e6e5e0] pt-12 md:grid-cols-3 md:gap-12">
        <div>
          <span className="font-['Playfair_Display',serif] text-sm font-semibold tracking-widest text-[#fd7501]">
            01
          </span>
          <h3 className="mt-3 font-['Playfair_Display',serif] text-2xl font-medium text-[#071b59]">
            Listen first
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#78818a]">
            Your priorities shape every recommendation we make.
          </p>
        </div>
        <div>
          <span className="font-['Playfair_Display',serif] text-sm font-semibold tracking-widest text-[#fd7501]">
            02
          </span>
          <h3 className="mt-3 font-['Playfair_Display',serif] text-2xl font-medium text-[#071b59]">
            Know the details
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#78818a]">
            Local insight and clear information help you move confidently.
          </p>
        </div>
        <div>
          <span className="font-['Playfair_Display',serif] text-sm font-semibold tracking-widest text-[#fd7501]">
            03
          </span>
          <h3 className="mt-3 font-['Playfair_Display',serif] text-2xl font-medium text-[#071b59]">
            Stay alongside
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#78818a]">
            From the first conversation to the keys in your hand.
          </p>
        </div>
      </div>
    </section>
  );
}
