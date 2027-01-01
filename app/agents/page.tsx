import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const agents = [
  {
    name: "Aarav Mehta",
    role: "Senior Property Advisor",
    area: "Faridabad & Surajkund",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=700&q=85",
  },
  {
    name: "Rhea Kapoor",
    role: "Luxury Homes Specialist",
    area: "Mathura & Vrindavan",
    img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=700&q=85",
  },
  {
    name: "Kabir Sethi",
    role: "Commercial Property Advisor",
    area: "Faridabad, Mathura & Vrindavan",
    img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=700&q=85",
  },
];

export default function Agents() {
  return (
    <section className="mx-auto w-[min(1180px,calc(100%-48px))] py-16 md:py-24">
      <div className="mb-4 inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-[2px] text-[#fd7501] uppercase">
        <span className="h-[1px] w-6 bg-[#fd7501]" /> PEOPLE WHO KNOW PLACE
      </div>
      <h1 className="font-['Playfair_Display',serif] text-4xl font-medium leading-[1.1] tracking-[-0.02em] text-[#071b59] md:text-6xl">
        Good advice.
        <br />
        <em className="italic text-[#fd7501]">Better moves.</em>
      </h1>
      <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#78818a]">
        Meet the people bringing local knowledge and a personal touch to your
        property journey.
      </p>

      <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {agents.map((a) => (
          <article
            className="group overflow-hidden border border-[#e6e5e0] bg-white"
            key={a.name}
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#f7f7f4]">
              <Image
                src={a.img}
                alt={a.name}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-6">
              <span className="text-[11px] font-semibold tracking-[1.5px] text-[#fd7501] uppercase">
                {a.role}
              </span>
              <h3 className="mt-1.5 font-['Playfair_Display',serif] text-2xl font-medium text-[#071b59]">
                {a.name}
              </h3>
              <p className="mt-1 text-sm text-[#78818a]">{a.area}</p>
              <a
                href="/contact"
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#071b59] uppercase transition-colors hover:text-[#fd7501]"
              >
                Get in touch <ArrowUpRight size={15} />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
