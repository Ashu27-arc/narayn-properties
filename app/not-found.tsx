import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto w-[min(1180px,calc(100%-48px))] py-36 text-center">
      <div className="mb-4 inline-flex items-center justify-center gap-2.5 text-[11px] font-semibold tracking-[2px] text-[#fd7501] uppercase">
        <span className="h-[1px] w-6 bg-[#fd7501]" /> 404
      </div>
      <h1 className="my-3 font-['Playfair_Display',serif] text-5xl font-medium text-[#071b59]">
        Page not found
      </h1>
      <p className="mb-7 text-[#5b6368]">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 bg-[#071b59] px-7 py-3.5 text-xs font-semibold tracking-[1.2px] text-white uppercase transition-colors hover:bg-[#fd7501]"
      >
        Back to home <ArrowUpRight size={16} />
      </Link>
    </section>
  );
}
