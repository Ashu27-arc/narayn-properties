import Image from "next/image";
import Link from "next/link";
import {
  Building2,
  Users,
  MessageSquare,
  TrendingUp,
  Plus,
  ArrowUpRight,
  MoreHorizontal,
} from "lucide-react";
import { properties } from "@/lib/properties";

export default function Admin() {
  return (
    <section className="grid min-h-screen bg-[#f7f7f4] lg:grid-cols-[260px_1fr]">
      <aside className="flex flex-col border-b border-[#e6e5e0] bg-white p-6 lg:border-r lg:border-b-0">
        <Link href="/" className="mb-8 block w-36">
          <Image
            src="/narayan-properties-logo.webp"
            alt="Narayan Properties"
            width={760}
            height={678}
            className="h-auto w-full object-contain"
          />
        </Link>

        <p className="mb-3 text-[10px] font-semibold tracking-[2px] text-[#78818a] uppercase">
          WORKSPACE
        </p>

        <nav className="flex flex-col gap-1 text-sm">
          <a
            className="bg-[#f7f7f4] px-3.5 py-2.5 font-semibold text-[#071b59]"
            href="#overview"
          >
            Overview
          </a>
          <a
            className="px-3.5 py-2.5 text-[#78818a] transition-colors hover:bg-[#f7f7f4] hover:text-[#071b59]"
            href="#properties"
          >
            Properties
          </a>
          <a
            className="px-3.5 py-2.5 text-[#78818a] transition-colors hover:bg-[#f7f7f4] hover:text-[#071b59]"
            href="#enquiries"
          >
            Enquiries
          </a>
          <a
            className="px-3.5 py-2.5 text-[#78818a] transition-colors hover:bg-[#f7f7f4] hover:text-[#071b59]"
            href="#agents"
          >
            Agents
          </a>
        </nav>

        <div className="mt-auto hidden border-t border-[#e6e5e0] pt-5 text-xs font-medium text-[#071b59] lg:block">
          Demo dashboard
          <br />
          <span className="font-normal text-[#78818a]">
            Connect your own auth to go live.
          </span>
        </div>
      </aside>

      <div className="p-6 md:p-10">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <span className="text-[11px] font-semibold tracking-[2px] text-[#fd7501] uppercase">
              MONDAY, 23 DECEMBER 2026
            </span>
            <h1 className="mt-1 font-['Playfair_Display',serif] text-3xl font-medium text-[#071b59] md:text-4xl">
              Good morning, Admin.
            </h1>
          </div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 border border-[#071b59] px-5 py-2.5 text-xs font-semibold tracking-[1.2px] text-[#071b59] uppercase transition-colors hover:bg-[#071b59] hover:text-white"
          >
            View website <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          <div className="border border-[#e6e5e0] bg-white p-6">
            <span className="flex items-center gap-2 text-xs font-medium text-[#78818a]">
              <Building2 size={16} className="text-[#fd7501]" /> Total
              properties
            </span>
            <strong className="mt-3 block font-['Playfair_Display',serif] text-3xl font-semibold text-[#071b59]">
              24
            </strong>
            <small className="mt-1 block text-xs text-[#78818a]">
              Across all categories
            </small>
          </div>
          <div className="border border-[#e6e5e0] bg-white p-6">
            <span className="flex items-center gap-2 text-xs font-medium text-[#78818a]">
              <MessageSquare size={16} className="text-[#fd7501]" /> New
              enquiries
            </span>
            <strong className="mt-3 block font-['Playfair_Display',serif] text-3xl font-semibold text-[#071b59]">
              18
            </strong>
            <small className="mt-1 block text-xs text-[#78818a]">
              Needs your attention
            </small>
          </div>
          <div className="border border-[#e6e5e0] bg-white p-6">
            <span className="flex items-center gap-2 text-xs font-medium text-[#78818a]">
              <Users size={16} className="text-[#fd7501]" /> Active agents
            </span>
            <strong className="mt-3 block font-['Playfair_Display',serif] text-3xl font-semibold text-[#071b59]">
              08
            </strong>
            <small className="mt-1 block text-xs text-[#78818a]">
              Property specialists
            </small>
          </div>
          <div className="border border-[#e6e5e0] bg-white p-6">
            <span className="flex items-center gap-2 text-xs font-medium text-[#78818a]">
              <TrendingUp size={16} className="text-[#fd7501]" /> Conversion
              rate
            </span>
            <strong className="mt-3 block font-['Playfair_Display',serif] text-3xl font-semibold text-[#071b59]">
              12.8%
            </strong>
            <small className="mt-1 block text-xs text-[#78818a]">
              This month
            </small>
          </div>
        </div>

        <div className="mt-8 border border-[#e6e5e0] bg-white">
          <div className="flex flex-col items-start justify-between gap-4 border-b border-[#e6e5e0] p-6 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-['Playfair_Display',serif] text-xl font-medium text-[#071b59]">
                Recent properties
              </h2>
              <p className="mt-1 text-xs text-[#78818a]">
                Manage your latest property listings
              </p>
            </div>
            <button className="inline-flex cursor-pointer items-center gap-2 bg-[#071b59] px-5 py-2.5 text-xs font-semibold tracking-[1.2px] text-white uppercase transition-colors hover:bg-[#fd7501]">
              <Plus size={16} /> Add property
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#e6e5e0] bg-[#f7f7f4] text-[11px] font-semibold tracking-[1.5px] text-[#78818a] uppercase">
                  <th className="px-6 py-3.5">PROPERTY</th>
                  <th className="px-6 py-3.5">LOCATION</th>
                  <th className="px-6 py-3.5">PRICE</th>
                  <th className="px-6 py-3.5">STATUS</th>
                  <th className="px-6 py-3.5"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e6e5e0]">
                {properties.slice(0, 5).map((p) => (
                  <tr
                    key={p.slug}
                    className="transition-colors hover:bg-[#f7f7f4]/60"
                  >
                    <td className="px-6 py-4">
                      <strong className="block font-medium text-[#071b59]">
                        {p.title}
                      </strong>
                      <small className="text-xs text-[#78818a]">{p.type}</small>
                    </td>
                    <td className="px-6 py-4 text-[#78818a]">{p.location}</td>
                    <td className="px-6 py-4 font-medium text-[#17233f]">
                      {p.price}
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-block bg-[#f7f7f4] px-3 py-1 text-xs font-medium text-[#071b59]">
                        {p.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        className="cursor-pointer p-1 text-[#78818a] transition-colors hover:text-[#071b59]"
                        aria-label="More actions"
                      >
                        <MoreHorizontal size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <p className="mt-6 text-xs text-[#78818a]">
          This is a frontend dashboard preview. Authentication, database
          operations and CRUD APIs need to be connected before production use.
        </p>
      </div>
    </section>
  );
}
