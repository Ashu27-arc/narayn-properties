"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X, ArrowUpRight } from "lucide-react";
import PopupForm from "@/components/PopupForm";

const links = [
  ["Home", "/"],
  ["About", "/about"],
  ["Sale", "/buy"],
  ["Commercial", "/commercial"],
  ["Agents", "/agents"],
  ["Contact", "/contact"],
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [popupOpen, setPopupOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="site-header">
        <div className="container nav-wrap">
          <Link
            href="/"
            className="brand brand-image"
            aria-label="Narayan Properties home"
          >
            <Image
              src="/narayan-properties-logo.webp"
              alt="Narayan Properties logo"
              width={760}
              height={678}
              priority
            />
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            {links.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className={pathname === href ? "active" : undefined}
              >
                {label}
              </Link>
            ))}
          </nav>
          <div className="nav-actions">
            <a className="nav-phone" href="tel:+917015267774">
              <Phone size={15} /> +91 7015267774
            </a>
            <button
              type="button"
              className="button button-dark nav-cta"
              onClick={() => setPopupOpen(true)}
            >
              Let’s Talk
            </button>
          </div>
          <button
            type="button"
            className="mobile-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {mobileOpen && (
          <div className="mobile-drawer" role="dialog" aria-label="Mobile menu">
            <div className="mobile-drawer-inner container">
              <nav className="mobile-nav-links">
                {links.map(([label, href]) => (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setMobileOpen(false)}
                    className={pathname === href ? "active" : undefined}
                  >
                    <span>{label}</span>
                    <ArrowUpRight size={18} />
                  </Link>
                ))}
              </nav>
              <div className="mobile-drawer-footer">
                <a className="mobile-phone" href="tel:+917015267774">
                  <Phone size={16} /> +91 7015267774
                </a>
                <button
                  type="button"
                  className="button button-dark"
                  onClick={() => {
                    setMobileOpen(false);
                    setPopupOpen(true);
                  }}
                >
                  Let’s Talk <ArrowUpRight size={16} />
                </button>
              </div>
            </div>
          </div>
        )}
      </header>
      <PopupForm open={popupOpen} onClose={() => setPopupOpen(false)} />
    </>
  );
}
