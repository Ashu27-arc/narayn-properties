import Image from "next/image";
import Link from "next/link";
import { Menu, Phone } from "lucide-react";
const links = [
  ["Home", "/"],
  ["About", "/about"],
  ["Buy", "/buy"],
  ["Rent", "/rent"],
  ["Commercial", "/commercial"],
  // ["Agents", "/agents"],
  ["Contact", "/contact"],

];
export default function Header() {
  return (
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
        <nav className="desktop-nav">
          {links.map(([label, href]) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="nav-actions">
          <a className="nav-phone" href="tel:+911234567890">
            <Phone size={15} /> +91 12345 67890
          </a>
          <Link href="/contact" className="button button-dark nav-cta">
            Let’s Talk
          </Link>
        </div>
        <button className="mobile-menu" aria-label="Menu">
          <Menu />
        </button>
      </div>
    </header>
  );
}
