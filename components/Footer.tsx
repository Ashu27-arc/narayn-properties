import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Instagram, Linkedin, Facebook } from "lucide-react";
export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-top">
        <div>
          <Link
            href="/"
            className="footer-logo"
            aria-label="Narayan Properties home"
          >
            <Image
              src="/narayan-properties-logo.webp"
              alt="Narayan Properties logo"
              width={760}
              height={678}
            />
          </Link>
          <p className="footer-copy">
            Your dream property, our commitment.
            <br />
            Helping you find a place to call home.
          </p>
          <div className="socials">
            <a href="#" aria-label="Instagram">
              <Instagram />
            </a>
            <a href="#" aria-label="LinkedIn">
              <Linkedin />
            </a>
            <a href="#" aria-label="Facebook">
              <Facebook />
            </a>
          </div>
        </div>
        <div>
          <h4>Explore</h4>
          <Link href="/buy">Properties for sale</Link>
          <Link href="/commercial">Commercial</Link>
          <Link href="/agents">Find an agent</Link>
        </div>
        <div>
          <h4>Company</h4>
          <Link href="/about">About us</Link>
          <Link href="/contact">Contact</Link>
          {/* <Link href="/admin">Admin preview</Link> */}
        </div>
        <div>
          <h4>Get in touch</h4>
          <p>
            <a href="mailto:hello@narayanproperties.in">
              hello@narayanproperties.in
            </a>
          </p>
          <p>
            <a href="tel:+917015267774">+91 7015267774</a>
          </p>
          <p>Faridabad, Haryana, India</p>
          <Link className="footer-link" href="/contact">
            Send an enquiry <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© 2026 Narayn Properties. All rights reserved.</span>
        <span>Privacy · Terms · RERA information</span>
      </div>
    </footer>
  );
}
