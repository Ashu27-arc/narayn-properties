"use client";
import { useState } from "react";
import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";

export default function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <section className="mx-auto grid w-[min(1180px,calc(100%-48px))] gap-12 py-16 md:py-24 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
      <div>
        <div className="mb-4 inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-[2px] text-[#fd7501] uppercase">
          <span className="h-[1px] w-6 bg-[#fd7501]" /> WE’RE HERE TO HELP
        </div>
        <h1 className="font-['Playfair_Display',serif] text-4xl font-medium leading-[1.1] tracking-[-0.02em] text-[#071b59] md:text-6xl">
          Let’s talk about
          <br />
          <em className="italic text-[#fd7501]">what’s next.</em>
        </h1>
        <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[#78818a]">
          Tell us a little about what you’re looking for. A member of our team
          will be in touch.
        </p>

        <div className="mt-10 space-y-5 border-t border-[#e6e5e0] pt-8 text-sm text-[#17233f]">
          <div className="flex items-center gap-3.5">
            <Mail size={18} className="shrink-0 text-[#fd7501]" />
            <a
              href="mailto:hello@narayanproperties.in"
              className="transition-colors hover:text-[#fd7501]"
            >
              hello@narayanproperties.in
            </a>
          </div>
          <div className="flex items-center gap-3.5">
            <Phone size={18} className="shrink-0 text-[#fd7501]" />
            <a
              href="tel:+917015267774"
              className="transition-colors hover:text-[#fd7501]"
            >
              +91 7015267774
            </a>
          </div>
          <div className="flex items-center gap-3.5">
            <MapPin size={18} className="shrink-0 text-[#fd7501]" />
            <span>Faridabad, Haryana, India</span>
          </div>
        </div>
      </div>

      <form
        className="border border-[#e6e5e0] bg-[#f7f7f4] p-7 sm:p-10"
        onSubmit={(e) => {
          e.preventDefault();
          setSent(true);
        }}
      >
        <h2 className="mb-6 font-['Playfair_Display',serif] text-2xl font-medium text-[#071b59]">
          Start a conversation
        </h2>

        <div className="grid gap-5 sm:grid-cols-2">
          <label className="flex flex-col gap-2 text-xs font-semibold tracking-wider text-[#17233f] uppercase">
            Your name
            <input
              required
              placeholder="Full name"
              className="border border-[#e6e5e0] bg-white px-4 py-3 text-sm font-normal normal-case tracking-normal text-[#17233f] outline-none transition-colors focus:border-[#071b59]"
            />
          </label>
          <label className="flex flex-col gap-2 text-xs font-semibold tracking-wider text-[#17233f] uppercase">
            Email address
            <input
              type="email"
              required
              placeholder="you@example.com"
              className="border border-[#e6e5e0] bg-white px-4 py-3 text-sm font-normal normal-case tracking-normal text-[#17233f] outline-none transition-colors focus:border-[#071b59]"
            />
          </label>
        </div>

        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <label className="flex flex-col gap-2 text-xs font-semibold tracking-wider text-[#17233f] uppercase">
            Phone number
            <input
              type="tel"
              placeholder="+91"
              className="border border-[#e6e5e0] bg-white px-4 py-3 text-sm font-normal normal-case tracking-normal text-[#17233f] outline-none transition-colors focus:border-[#071b59]"
            />
          </label>
          <label className="flex flex-col gap-2 text-xs font-semibold tracking-wider text-[#17233f] uppercase">
            I’m interested in
            <select className="border border-[#e6e5e0] bg-white px-4 py-3 text-sm font-normal normal-case tracking-normal text-[#17233f] outline-none transition-colors focus:border-[#071b59]">
              {/* <option>Buying a property</option>
              <option>Renting a property</option> */}
              <option>Commercial property</option>
              <option>Selling a property</option>
              <option>Other</option>
            </select>
          </label>
        </div>

        <label className="mt-5 flex flex-col gap-2 text-xs font-semibold tracking-wider text-[#17233f] uppercase">
          How can we help?
          <textarea
            rows={5}
            placeholder="Share a few details about your requirements..."
            className="border border-[#e6e5e0] bg-white px-4 py-3 text-sm font-normal normal-case tracking-normal text-[#17233f] outline-none transition-colors focus:border-[#071b59]"
          />
        </label>

        <button
          className="mt-6 inline-flex w-full cursor-pointer items-center justify-center gap-2 bg-[#071b59] px-7 py-3.5 text-xs font-semibold tracking-[1.2px] text-white uppercase transition-colors hover:bg-[#fd7501] sm:w-auto"
          type="submit"
        >
          Send enquiry <ArrowUpRight size={16} />
        </button>

        {sent && (
          <p className="mt-4 border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
            Thank you! This demo form is ready to connect to your backend.
          </p>
        )}

        <small className="mt-4 block text-xs text-[#78818a]">
          By submitting, you agree to be contacted by Narayan Properties.
        </small>
      </form>
    </section>
  );
}
