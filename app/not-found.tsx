import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="section container" style={{ textAlign: "center", paddingTop: 140, paddingBottom: 140 }}>
      <div className="eyebrow" style={{ justifyContent: "center" }}>
        <span /> 404
      </div>
      <h1 style={{ fontSize: 48, margin: "12px 0 16px" }}>Page not found</h1>
      <p style={{ color: "#5b6368", marginBottom: 28 }}>
        The page you are looking for does not exist or has been moved.
      </p>
      <Link href="/" className="button button-dark">
        Back to home <ArrowUpRight size={16} />
      </Link>
    </section>
  );
}
