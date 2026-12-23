import Image from "next/image";
import { Phone, Mail, ArrowUpRight } from "lucide-react";
const agents = [
  {
    name: "Aarav Mehta",
    role: "Senior Property Advisor",
    area: "Noida & Greater Noida",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=700&q=85",
  },
  {
    name: "Rhea Kapoor",
    role: "Luxury Homes Specialist",
    area: "Gurugram & Delhi",
    img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=700&q=85",
  },
  {
    name: "Kabir Sethi",
    role: "Commercial Property Advisor",
    area: "Delhi NCR",
    img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=700&q=85",
  },
];
export default function Agents() {
  return (
    <section className="listing-page container">
      <div className="eyebrow">
        <span /> PEOPLE WHO KNOW PLACE
      </div>
      <h1>
        Good advice.
        <br />
        <em>Better moves.</em>
      </h1>
      <p className="page-intro">
        Meet the people bringing local knowledge and a personal touch to your
        property journey.
      </p>
      <div className="agent-grid">
        {agents.map((a) => (
          <article className="agent-card" key={a.name}>
            <div className="agent-photo">
              <Image src={a.img} alt={a.name} fill sizes="33vw" />
            </div>
            <div className="agent-info">
              <span>{a.role}</span>
              <h3>{a.name}</h3>
              <p>{a.area}</p>
              <a href="/contact">
                Get in touch <ArrowUpRight size={15} />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
