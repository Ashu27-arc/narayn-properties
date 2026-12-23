import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
export default function About() {
  return (
    <section className="inner-page container">
      <div className="eyebrow">
        <span /> A LITTLE ABOUT NARAYAN
      </div>
      <h1>
        Real estate, made
        <br />
        <em>more personal.</em>
      </h1>
      <div className="about-layout">
        <div>
          <p className="large-copy">
            A home is never just a property. It is where everyday moments become
            the stories you keep.
          </p>
          <p className="body-copy">
            Narayan Properties is built around a simple belief: finding the
            right place deserves thoughtful advice, honest conversations and
            attention to the details that matter. We bring local knowledge and a
            people-first approach to every search.
          </p>
          <Link href="/contact" className="button button-dark">
            Meet your property partner <ArrowUpRight size={16} />
          </Link>
        </div>
        <div className="about-photo">
          <Image
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=85"
            alt="Narayan Properties home"
            fill
          />
        </div>
      </div>
      <div className="values-grid">
        <div>
          <span>01</span>
          <h3>Listen first</h3>
          <p>Your priorities shape every recommendation we make.</p>
        </div>
        <div>
          <span>02</span>
          <h3>Know the details</h3>
          <p>Local insight and clear information help you move confidently.</p>
        </div>
        <div>
          <span>03</span>
          <h3>Stay alongside</h3>
          <p>From the first conversation to the keys in your hand.</p>
        </div>
      </div>
    </section>
  );
}
